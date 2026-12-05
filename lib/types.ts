export type SourceRef = {
  name: string;
  url: string;
  /** ISO date the figure was retrieved from the source. */
  retrieved: string;
};

/**
 * official: a figure published as-is by the source.
 * derived: simple arithmetic on official figures from one source (no assumptions).
 * estimate: our calculation that rests on an assumption, with formula and inputs shown.
 */
export type MetricStatus = "official" | "derived" | "estimate";

/** stock: a level (wealth). flow: a yearly amount (GDP). count: people. ratio: a share. */
export type MetricKind = "stock" | "flow" | "count" | "ratio";

export type Unit = "USD" | "USD_PPP" | "persons" | "percent";

export type Metric = {
  id: string;
  label: string;
  value: number;
  unit: Unit;
  kind: MetricKind;
  status: MetricStatus;
  /** Period the figure describes, for example "2021" or "end of 2025". */
  asOf: string;
  sources: SourceRef[];
  /** Plain-words formula. Required for derived and estimate metrics. */
  formula?: string;
  /** Inputs used by the formula. Required for derived and estimate metrics. */
  inputs?: Metric[];
  note?: string;
};

export type City = {
  slug: string;
  name: string;
  country: string;
  countryIso3: string;
  /** Short label for the table. */
  definitionShort: string;
  /** Full sentence describing the boundary used. */
  definition: string;
  oecdCode: string | null;
  isCityState: boolean;
  metrics: {
    wealthEstimate: Metric;
    populationWealth: Metric;
    gdp: Metric;
    population: Metric;
    gdpShare: Metric;
  };
  notes: string[];
};
