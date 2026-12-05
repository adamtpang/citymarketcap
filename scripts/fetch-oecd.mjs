// Fetches OECD functional urban area (FUA) economy data and writes
// data/oecd-fua.json for the largest metros by GDP in the reference year.
//
// Run: node scripts/fetch-oecd.mjs
// Source: OECD Data Explorer, dataflow OECD.CFE.EDS DSD_FUA_ECO@DF_ECONOMY 1.1
// (public SDMX API, no key needed).

import { writeFileSync } from "node:fs";

const YEAR = "2021"; // most recent year every large FUA reports
const TOP_N = 25;

const ECO_URL =
  "https://sdmx.oecd.org/public/rest/data/OECD.CFE.EDS,DSD_FUA_ECO@DF_ECONOMY,1.1/.A.GDP..?startPeriod=2018&dimensionAtObservation=AllDimensions";
// Population by age and sex flow, used only where GDP per person is missing.
const POP_URL = (code) =>
  `https://sdmx.oecd.org/public/rest/data/OECD.CFE.EDS,DSD_FUA_DEMO@DF_AGE_SEX,1.4/${code}.A.POP.PS._T._T._Z.FUA._Z?startPeriod=${YEAR}&endPeriod=${YEAR}&dimensionAtObservation=AllDimensions`;

const HEADERS = {
  Accept: "application/vnd.sdmx.data+csv; charset=utf-8; labels=both",
  // Node's default "Accept-Language: *" makes the OECD API answer 500.
  "Accept-Language": "en",
  "User-Agent": "citymarketcap-data-script",
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  const [header, ...body] = rows;
  const keys = header.map((h) => h.split(":")[0].trim());
  return body.filter((r) => r.length === keys.length).map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]])));
}

const code = (v) => v.split(":")[0].trim();
const label = (v) => v.slice(v.indexOf(":") + 1).trim();

async function getCsv(url) {
  // The OECD API sometimes answers 500 or 429 under load, so retry a few times.
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return parseCsv(await res.text());
    if (attempt >= 8) throw new Error(`${res.status} ${url}`);
    await new Promise((r) => setTimeout(r, 3000 * attempt));
  }
}

const eco = await getCsv(ECO_URL);
const byArea = new Map();
for (const r of eco) {
  if (r.TIME_PERIOD !== YEAR || code(r.TERRITORIAL_LEVEL) !== "FUA") continue;
  const id = code(r.REF_AREA);
  const entry = byArea.get(id) ?? { oecdCode: id, oecdName: label(r.REF_AREA) };
  entry[code(r.UNIT_MEASURE)] = Number(r.OBS_VALUE);
  byArea.set(id, entry);
}

const top = [...byArea.values()]
  .filter((e) => typeof e.USD_PPP === "number" && typeof e.PT_NAT === "number")
  .sort((a, b) => b.USD_PPP - a.USD_PPP)
  .slice(0, TOP_N);

const out = [];
for (const e of top) {
  let population;
  let populationMethod;
  if (typeof e.USD_PPP_PS === "number") {
    population = Math.round((e.USD_PPP * 1e6) / e.USD_PPP_PS);
    populationMethod = "derived";
  } else {
    // Same FUA code in the demography flow. Checked for London: the 2020 values
    // in both flows agree, so the boundaries match.
    const pop = await getCsv(POP_URL(e.oecdCode));
    const total = pop.find((r) => code(r.MEASURE) === "POP" && code(r.AGE) === "_T" && code(r.SEX) === "_T");
    if (!total) throw new Error(`No population for ${e.oecdCode}`);
    population = Number(total.OBS_VALUE);
    populationMethod = "direct";
  }
  out.push({
    oecdCode: e.oecdCode,
    oecdName: e.oecdName,
    countryPrefix: e.oecdCode.match(/^[A-Z]+/)[0],
    year: Number(YEAR),
    gdpUsdPppMillions: e.USD_PPP,
    gdpPerPersonUsdPpp: e.USD_PPP_PS ?? null,
    gdpSharePct: e.PT_NAT,
    population,
    populationMethod,
  });
}

const file = {
  source: "OECD Data Explorer, Economy - FUAs (DSD_FUA_ECO@DF_ECONOMY 1.1)",
  sourceUrl: "https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_FUA_ECO%40DF_ECONOMY&df[ag]=OECD.CFE.EDS",
  apiUrl: ECO_URL,
  retrieved: new Date().toISOString().slice(0, 10),
  year: Number(YEAR),
  metros: out,
};
writeFileSync(new URL("../data/oecd-fua.json", import.meta.url), JSON.stringify(file, null, 2) + "\n");
console.log(`Wrote ${out.length} metros`);
for (const m of out) console.log(m.oecdCode, m.oecdName, m.gdpSharePct, m.population, m.populationMethod);
