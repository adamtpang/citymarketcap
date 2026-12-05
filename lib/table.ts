import type { RankedCity } from "./cities";

/** The slim, serializable row the homepage table needs. */
export type TableRow = {
  slug: string;
  rank: number;
  name: string;
  country: string;
  definitionShort: string;
  isCityState: boolean;
  wealthEstimate: number;
  populationWealth: number;
  gdp: number;
  population: number;
  gdpShare: number;
};

export type SortKey = Exclude<keyof TableRow, "slug" | "country" | "definitionShort" | "isCityState">;

export function toTableRow(c: RankedCity): TableRow {
  return {
    slug: c.slug,
    rank: c.rank,
    name: c.name,
    country: c.country,
    definitionShort: c.definitionShort,
    isCityState: c.isCityState,
    wealthEstimate: c.metrics.wealthEstimate.value,
    populationWealth: c.metrics.populationWealth.value,
    gdp: c.metrics.gdp.value,
    population: c.metrics.population.value,
    gdpShare: c.metrics.gdpShare.value,
  };
}

/** Sort a copy of the rows. Ties fall back to the default rank so order is stable. */
export function sortRows(rows: TableRow[], key: SortKey, descending: boolean): TableRow[] {
  const dir = descending ? -1 : 1;
  return [...rows].sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    const cmp = typeof av === "string" && typeof bv === "string" ? av.localeCompare(bv) : Number(av) - Number(bv);
    return cmp !== 0 ? cmp * dir : a.rank - b.rank;
  });
}
