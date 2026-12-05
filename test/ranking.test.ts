import { describe, expect, test } from "vitest";
import { CITIES } from "@/lib/cities";
import { sortRows, toTableRow } from "@/lib/table";

describe("default ranking", () => {
  test("ranks are 1..n with no gaps", () => {
    expect(CITIES.map((c) => c.rank)).toEqual(CITIES.map((_, i) => i + 1));
  });

  test("is ordered by estimated wealth, largest first", () => {
    for (let i = 1; i < CITIES.length; i++) {
      expect(CITIES[i - 1].metrics.wealthEstimate.value).toBeGreaterThanOrEqual(CITIES[i].metrics.wealthEstimate.value);
    }
  });

  test("slugs are unique and URL-safe", () => {
    const slugs = CITIES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  test("the estimate equals the product of its inputs", () => {
    for (const c of CITIES) {
      const [wpa, adults, share] = c.metrics.wealthEstimate.inputs!;
      expect(c.metrics.wealthEstimate.value).toBeCloseTo(wpa.value * adults.value * (share.value / 100), -3);
    }
  });

  test("city-states take 100% of national wealth", () => {
    for (const c of CITIES.filter((x) => x.isCityState)) {
      expect(c.metrics.gdpShare.value).toBe(100);
    }
  });
});

describe("table sorting", () => {
  const rows = CITIES.map(toTableRow);

  test("sorts numbers descending", () => {
    const sorted = sortRows(rows, "population", true);
    for (let i = 1; i < sorted.length; i++) expect(sorted[i - 1].population).toBeGreaterThanOrEqual(sorted[i].population);
  });

  test("sorts names alphabetically", () => {
    const names = sortRows(rows, "name", false).map((r) => r.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  test("does not mutate the input", () => {
    const before = rows.map((r) => r.slug);
    sortRows(rows, "gdp", true);
    expect(rows.map((r) => r.slug)).toEqual(before);
  });
});
