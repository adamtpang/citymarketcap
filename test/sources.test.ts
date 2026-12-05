import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { CITIES } from "@/lib/cities";
import type { Metric } from "@/lib/types";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function checkMetric(m: Metric, path: string) {
  expect(Number.isFinite(m.value), `${path} value is a number`).toBe(true);
  expect(m.asOf, `${path} has an as-of date`).toBeTruthy();
  expect(m.sources.length, `${path} has at least one source`).toBeGreaterThan(0);
  for (const s of m.sources) {
    expect(s.url, `${path} source URL`).toMatch(/^https:\/\//);
    expect(s.name, `${path} source name`).toBeTruthy();
    expect(s.retrieved, `${path} retrieval date`).toMatch(ISO_DATE);
  }
  if (m.status !== "official") {
    expect(m.formula, `${path} is ${m.status}, so it needs a formula`).toBeTruthy();
    expect(Array.isArray(m.inputs), `${path} is ${m.status}, so it needs an inputs list`).toBe(true);
  }
  if (m.status === "estimate") {
    expect(m.inputs!.length, `${path} is an estimate, so its inputs must be shown`).toBeGreaterThan(0);
  }
  for (const input of m.inputs ?? []) checkMetric(input, `${path} > ${input.id}`);
}

describe("every displayed number is sourced or a labeled estimate", () => {
  test.each(CITIES.map((c) => [c.slug, c] as const))("%s", (_slug, city) => {
    for (const [key, metric] of Object.entries(city.metrics)) checkMetric(metric, `${city.slug}.${key}`);
    expect(city.definition, "city definition").toBeTruthy();
  });

  test("the two ranking columns are always estimates", () => {
    for (const c of CITIES) {
      expect(c.metrics.wealthEstimate.status).toBe("estimate");
      expect(c.metrics.populationWealth.status).toBe("estimate");
    }
  });

  test("the ranking column is a stock and GDP is a flow", () => {
    for (const c of CITIES) {
      expect(c.metrics.wealthEstimate.kind).toBe("stock");
      expect(c.metrics.gdp.kind).toBe("flow");
    }
  });

  test("one city definition per kind of unit", () => {
    const definitions = new Set(CITIES.map((c) => c.definitionShort));
    expect(definitions.size).toBeLessThanOrEqual(2);
  });
});

describe("raw data files record their source", () => {
  const dataDir = join(import.meta.dirname, "..", "data");
  for (const file of readdirSync(dataDir).filter((f) => f.endsWith(".json") && f !== "cities.json")) {
    test(file, () => {
      const json = JSON.parse(readFileSync(join(dataDir, file), "utf-8"));
      expect(json.source, "source name").toBeTruthy();
      expect(json.retrieved, "retrieval date").toMatch(ISO_DATE);
    });
  }
});

describe("copy rules", () => {
  function walk(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const p = join(dir, name);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  }

  test("no em dashes in site code, copy or data", () => {
    const root = join(import.meta.dirname, "..");
    const files = ["app", "components", "lib", "data"].flatMap((d) => walk(join(root, d)));
    const offenders = files.filter((f) => readFileSync(f, "utf-8").includes("\u2014"));
    expect(offenders).toEqual([]);
  });
});
