import type { Metric, Unit } from "./types";

/** Round to a number of significant digits. */
export function roundSig(value: number, digits = 3): number {
  if (value === 0 || !Number.isFinite(value)) return value;
  const magnitude = Math.floor(Math.log10(Math.abs(value)));
  const factor = Math.pow(10, digits - 1 - magnitude);
  return Math.round(value * factor) / factor;
}

const SUFFIXES: [number, string][] = [
  [1e12, "T"],
  [1e9, "B"],
  [1e6, "M"],
  [1e3, "K"],
];

/** Compact number with three significant digits, for example 14.9T or 680B. */
export function compact(value: number, digits = 3): string {
  const abs = Math.abs(value);
  for (let i = 0; i <= SUFFIXES.length; i++) {
    const [size, suffix] = SUFFIXES[i] ?? [1, ""];
    if (abs < size) continue;
    const scaled = roundSig(value / size, digits);
    // Rounding can carry over, for example 999.6B becomes 1000B. Use the next unit up.
    if (Math.abs(scaled) >= 1000 && i > 0) {
      const [biggerSize, biggerSuffix] = SUFFIXES[i - 1];
      return `${trimZeros(roundSig(value / biggerSize, digits))}${biggerSuffix}`;
    }
    return `${trimZeros(scaled)}${suffix}`;
  }
  return trimZeros(roundSig(value, digits));
}

function trimZeros(n: number): string {
  return String(Number(n.toPrecision(15)));
}

export function formatUsd(value: number): string {
  return `$${compact(value)}`;
}

export function formatPersons(value: number): string {
  return compact(value);
}

export function formatPercent(value: number): string {
  return `${trimZeros(roundSig(value, 3))}%`;
}

/** Exact-ish value for detail pages: full digits for counts and per-adult money. */
export function formatFull(value: number, unit: Unit): string {
  if (unit === "percent") return formatPercent(value);
  const whole = Math.round(value).toLocaleString("en-US");
  return unit === "persons" ? whole : `$${whole}`;
}

export function formatMetric(m: Metric): string {
  switch (m.unit) {
    case "USD":
    case "USD_PPP":
      return formatUsd(m.value);
    case "persons":
      return formatPersons(m.value);
    case "percent":
      return formatPercent(m.value);
  }
}

/** Whether a metric value is large enough that the compact form is the honest one. */
export function isAggregate(m: Metric): boolean {
  return Math.abs(m.value) >= 1e6;
}

export const UNIT_LABEL: Record<Unit, string> = {
  USD: "US dollars, nominal",
  USD_PPP: "US dollars at purchasing power parity",
  persons: "people",
  percent: "percent",
};
