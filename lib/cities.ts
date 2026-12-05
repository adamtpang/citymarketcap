import citiesFile from "@/data/cities.json";
import oecd from "@/data/oecd-fua.json";
import ubs from "@/data/ubs-gwr-2026.json";
import wpp from "@/data/un-wpp-adults.json";
import worldBank from "@/data/world-bank-city-states.json";
import type { City, Metric, SourceRef } from "./types";

type Iso = keyof typeof ubs.averageWealthPerAdultUsd;

export const SOURCES = {
  oecdEconomy: {
    name: "OECD, Economy - FUAs (metropolitan database)",
    url: oecd.sourceUrl,
    retrieved: oecd.retrieved,
  },
  oecdPopulation: {
    name: "OECD, Population by age and sex - Cities and FUAs",
    url: "https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_FUA_DEMO%40DF_AGE_SEX&df[ag]=OECD.CFE.EDS",
    retrieved: oecd.retrieved,
  },
  ubs: {
    name: "UBS Global Wealth Report 2026, \"Wealth per adult: the top 30\" (PDF page 14)",
    url: ubs.sourceUrl,
    retrieved: ubs.retrieved,
  },
  wpp: {
    name: "UN World Population Prospects 2024, medium variant",
    url: wpp.sourceUrl,
    retrieved: wpp.retrieved,
  },
  worldBankGdp: {
    name: "World Bank, GDP, PPP (current international $)",
    url: worldBank.series["NY.GDP.MKTP.PP.CD"].url,
    retrieved: worldBank.retrieved,
  },
  worldBankPopulation: {
    name: "World Bank, Population, total",
    url: worldBank.series["SP.POP.TOTL"].url,
    retrieved: worldBank.retrieved,
  },
} satisfies Record<string, SourceRef>;

export const REFERENCE = {
  metroYear: oecd.year,
  wealthAsOf: "end of 2025",
  adultsYear: wpp.year,
};

const CITY_DEFINITION_SHORT = {
  metro: "Metro area (OECD FUA)",
  cityState: "Whole city-state",
};

function wealthPerAdult(iso: Iso, countryName: string): Metric {
  return {
    id: "wealthPerAdult",
    label: `Average wealth per adult, ${countryName}`,
    value: ubs.averageWealthPerAdultUsd[iso],
    unit: "USD",
    kind: "stock",
    status: "official",
    asOf: REFERENCE.wealthAsOf,
    sources: [SOURCES.ubs],
    note: "Mean net wealth per adult (aged 20 and over), nominal US dollars.",
  };
}

function nationalAdults(iso: Iso, countryName: string): Metric {
  return {
    id: "nationalAdults",
    label: `Adults aged 20 and over, ${countryName}`,
    value: wpp.countries[iso].adults20plus,
    unit: "persons",
    kind: "count",
    status: "derived",
    asOf: String(wpp.year),
    sources: [SOURCES.wpp],
    formula: "Sum of the UN age groups 20-24 and older",
    inputs: [],
    note: "Mid-year projection. UBS uses the same 20+ definition of an adult.",
  };
}

function nationalPopulation(iso: Iso, countryName: string): Metric {
  return {
    id: "nationalPopulation",
    label: `Total population, ${countryName}`,
    value: wpp.countries[iso].population,
    unit: "persons",
    kind: "count",
    status: "official",
    asOf: String(wpp.year),
    sources: [SOURCES.wpp],
    note: "Mid-year projection.",
  };
}

function buildCity(raw: (typeof citiesFile.cities)[number]): City {
  const iso = raw.country as Iso;
  const countryName = citiesFile.countries[iso].name;
  const notes: string[] = [];

  let gdp: Metric;
  let population: Metric;
  let gdpShare: Metric;
  let definition: string;
  let definitionShort: string;

  if (raw.oecdCode) {
    const m = oecd.metros.find((x) => x.oecdCode === raw.oecdCode);
    if (!m) throw new Error(`No OECD row for ${raw.oecdCode}`);
    definitionShort = CITY_DEFINITION_SHORT.metro;
    definition = `OECD functional urban area "${m.oecdName}" (code ${m.oecdCode}): a densely built city plus the commuting zone around it. The OECD draws these boundaries the same way in every member country.`;

    gdp = {
      id: "gdp",
      label: "Metro GDP",
      value: m.gdpUsdPppMillions * 1e6,
      unit: "USD_PPP",
      kind: "flow",
      status: "official",
      asOf: String(m.year),
      sources: [SOURCES.oecdEconomy],
      note: "Output in one year, in US dollars at purchasing power parity. A flow, not a measure of what the city is worth.",
    };

    gdpShare = {
      id: "gdpShare",
      label: "Share of national GDP",
      value: m.gdpSharePct,
      unit: "percent",
      kind: "ratio",
      status: "official",
      asOf: String(m.year),
      sources: [SOURCES.oecdEconomy],
      note: "Published by the OECD to one decimal place.",
    };

    if (m.populationMethod === "derived" && m.gdpPerPersonUsdPpp) {
      population = {
        id: "population",
        label: "Metro population",
        value: m.population,
        unit: "persons",
        kind: "count",
        status: "derived",
        asOf: String(m.year),
        sources: [SOURCES.oecdEconomy],
        formula: "Metro GDP ÷ metro GDP per person",
        inputs: [
          gdp,
          {
            id: "gdpPerPerson",
            label: "Metro GDP per person",
            value: m.gdpPerPersonUsdPpp,
            unit: "USD_PPP",
            kind: "flow",
            status: "official",
            asOf: String(m.year),
            sources: [SOURCES.oecdEconomy],
          },
        ],
        note: "Both inputs come from the same OECD table, so the population covers exactly the same boundary as the GDP figure.",
      };
    } else {
      population = {
        id: "population",
        label: "Metro population",
        value: m.population,
        unit: "persons",
        kind: "count",
        status: "official",
        asOf: String(m.year),
        sources: [SOURCES.oecdPopulation],
        note: "Taken from the OECD population table because the economy table has no 2021 GDP per person for this metro. Same OECD code; the 2020 values in both tables agree, so the boundary matches.",
      };
    }

    if (iso === "IRL") {
      notes.push(
        "Irish GDP is inflated by the booked profits of large multinationals, many headquartered around Dublin. That pushes Dublin's share of national GDP (and so its wealth estimate) up. The population method gives a much lower figure.",
      );
    }
  } else {
    definitionShort = CITY_DEFINITION_SHORT.cityState;
    definition = `The whole territory of ${countryName}. As a city-state, its city, metro area and national boundaries are the same unit, so national statistics describe the city directly.`;
    const wbIso = iso as "SGP" | "HKG";

    gdp = {
      id: "gdp",
      label: "GDP",
      value: worldBank.series["NY.GDP.MKTP.PP.CD"].values[wbIso],
      unit: "USD_PPP",
      kind: "flow",
      status: "official",
      asOf: String(worldBank.year),
      sources: [SOURCES.worldBankGdp],
      note: "Output in one year at purchasing power parity (current international dollars). The OECD metro table does not cover city-states, so this comes from the World Bank. Close in concept to the OECD figures, but not from the same table.",
    };
    population = {
      id: "population",
      label: "Population",
      value: worldBank.series["SP.POP.TOTL"].values[wbIso],
      unit: "persons",
      kind: "count",
      status: "official",
      asOf: String(worldBank.year),
      sources: [SOURCES.worldBankPopulation],
    };
    gdpShare = {
      id: "gdpShare",
      label: "Share of national GDP",
      value: 100,
      unit: "percent",
      kind: "ratio",
      status: "derived",
      asOf: String(worldBank.year),
      sources: [SOURCES.worldBankGdp],
      formula: "The city is the whole territory, so its share is 100% by definition",
      inputs: [],
    };
  }

  const wpa = wealthPerAdult(iso, countryName);
  const adults = nationalAdults(iso, countryName);
  const natPop = nationalPopulation(iso, countryName);

  const wealthEstimate: Metric = {
    id: "wealthEstimate",
    label: "Estimated household wealth",
    value: wpa.value * adults.value * (gdpShare.value / 100),
    unit: "USD",
    kind: "stock",
    status: "estimate",
    asOf: REFERENCE.wealthAsOf,
    sources: [SOURCES.ubs, SOURCES.wpp, gdpShare.sources[0]],
    formula: "Average wealth per adult × number of adults in the country × city's share of national GDP",
    inputs: [wpa, adults, gdpShare],
    note: "Assumes the city holds the same share of its country's household wealth as it does of its output. The GDP share is from an earlier year than the wealth figure and is assumed to hold.",
  };

  const adultShare = adults.value / natPop.value;
  const populationWealth: Metric = {
    id: "populationWealth",
    label: "Population × average wealth",
    value: population.value * adultShare * wpa.value,
    unit: "USD",
    kind: "stock",
    status: "estimate",
    asOf: REFERENCE.wealthAsOf,
    sources: [SOURCES.ubs, SOURCES.wpp, ...population.sources],
    formula: "City population × national share of adults × average wealth per adult",
    inputs: [population, adults, natPop, wpa],
    note: "Balaji Srinivasan's first sketch. It assumes residents are as wealthy as their country's average adult, so it undercounts rich cities and overcounts poorer ones.",
  };

  return {
    slug: raw.slug,
    name: raw.name,
    country: countryName,
    countryIso3: iso,
    definitionShort,
    definition,
    oecdCode: raw.oecdCode,
    isCityState: !raw.oecdCode,
    metrics: { wealthEstimate, populationWealth, gdp, population, gdpShare },
    notes,
  };
}

export type RankedCity = City & { rank: number };

/** All cities, ranked by the default method (estimated household wealth). */
export const CITIES: RankedCity[] = citiesFile.cities
  .map(buildCity)
  .sort((a, b) => b.metrics.wealthEstimate.value - a.metrics.wealthEstimate.value)
  .map((c, i) => ({ ...c, rank: i + 1 }));

export function getCity(slug: string): RankedCity | undefined {
  return CITIES.find((c) => c.slug === slug);
}
