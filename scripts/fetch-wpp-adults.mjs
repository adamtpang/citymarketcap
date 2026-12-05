// Computes total population and adults (aged 20 and over, the UBS Global Wealth
// Report definition of an adult) per country from UN World Population
// Prospects 2024, medium variant, for the reference year. Writes
// data/un-wpp-adults.json.
//
// Run: node scripts/fetch-wpp-adults.mjs
// The source file is about 30 MB compressed and is streamed, not saved.

import { writeFileSync } from "node:fs";
import { createGunzip } from "node:zlib";
import { Readable } from "node:stream";
import { createInterface } from "node:readline";

const YEAR = "2025";
const COUNTRIES = ["USA", "JPN", "KOR", "FRA", "GBR", "ESP", "ITA", "DEU", "IRL", "SGP", "HKG"];
const URL_ =
  "https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_PopulationByAge5GroupSex_Medium.csv.gz";
const UNDER_20 = new Set(["0-4", "5-9", "10-14", "15-19"]);

const res = await fetch(URL_);
if (!res.ok) throw new Error(`${res.status} ${URL_}`);
const lines = createInterface({ input: Readable.fromWeb(res.body).pipe(createGunzip()) });

// Split one CSV line, respecting quoted fields such as "China, Hong Kong SAR".
function splitCsvLine(line) {
  const out = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      out.push(field);
      field = "";
    } else field += c;
  }
  out.push(field);
  return out;
}

let cols;
const totals = Object.fromEntries(COUNTRIES.map((c) => [c, { total: 0, adults: 0 }]));
for await (const line of lines) {
  const f = splitCsvLine(line);
  if (!cols) {
    cols = Object.fromEntries(f.map((name, i) => [name.replace(/^\uFEFF/, ""), i]));
    continue;
  }
  const iso = f[cols.ISO3_code];
  if (!(iso in totals) || f[cols.Time] !== YEAR || f[cols.Variant] !== "Medium") continue;
  const persons = Number(f[cols.PopTotal]) * 1000; // file is in thousands
  totals[iso].total += persons;
  if (!UNDER_20.has(f[cols.AgeGrp])) totals[iso].adults += persons;
}

const countries = Object.fromEntries(
  Object.entries(totals).map(([iso, t]) => {
    if (!t.total) throw new Error(`No WPP rows for ${iso}`);
    return [iso, { population: Math.round(t.total), adults20plus: Math.round(t.adults) }];
  }),
);

writeFileSync(
  new URL("../data/un-wpp-adults.json", import.meta.url),
  JSON.stringify(
    {
      source: "UN World Population Prospects 2024, population by 5-year age group, medium variant",
      sourceUrl: "https://population.un.org/wpp/downloads",
      fileUrl: URL_,
      retrieved: new Date().toISOString().slice(0, 10),
      year: Number(YEAR),
      note: "Mid-year projection. Adults are people aged 20 and over, matching the UBS Global Wealth Report.",
      countries,
    },
    null,
    2,
  ) + "\n",
);
console.log(countries);
