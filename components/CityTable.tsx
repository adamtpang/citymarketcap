"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { formatPercent, formatPersons, formatUsd } from "@/lib/format";
import { sortRows, type SortKey, type TableRow } from "@/lib/table";

type Column = {
  key: SortKey;
  label: string;
  sub: string;
  numeric: boolean;
  estimate?: boolean;
};

const COLUMNS: Column[] = [
  { key: "rank", label: "#", sub: "", numeric: true },
  { key: "name", label: "City", sub: "", numeric: false },
  { key: "wealthEstimate", label: "Est. wealth", sub: "stock, USD", numeric: true, estimate: true },
  { key: "populationWealth", label: "Pop. × avg wealth", sub: "stock, USD", numeric: true, estimate: true },
  { key: "gdp", label: "GDP", sub: "flow, USD PPP", numeric: true },
  { key: "population", label: "Population", sub: "people", numeric: true },
  { key: "gdpShare", label: "GDP share", sub: "of country", numeric: true },
];

export function CityTable({ rows }: { rows: TableRow[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [descending, setDescending] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? rows.filter((r) => r.name.toLowerCase().includes(q) || r.country.toLowerCase().includes(q))
      : rows;
    return sortRows(filtered, sortKey, descending);
  }, [rows, query, sortKey, descending]);

  function onSort(col: Column) {
    if (col.key === sortKey) {
      setDescending(!descending);
    } else {
      setSortKey(col.key);
      // Big numbers first by default; rank and name read top to bottom.
      setDescending(col.numeric && col.key !== "rank");
    }
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm">
          <span className="sr-only">Search cities</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city or country"
            className="w-64 rounded-md border border-line bg-background px-3 py-1.5 text-sm outline-none focus:border-accent"
          />
        </label>
        <p className="text-xs text-muted">
          {visible.length} of {rows.length} cities. Click a column to sort.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[760px] border-collapse text-sm tabular-nums">
          <thead className="sticky top-0 bg-panel text-left">
            <tr>
              {COLUMNS.map((col) => {
                const active = col.key === sortKey;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={active ? (descending ? "descending" : "ascending") : "none"}
                    className={`border-b border-line px-3 py-2 font-medium ${col.numeric && col.key !== "rank" ? "text-right" : ""} ${col.key === "name" ? "sticky left-0 bg-panel" : ""}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSort(col)}
                      className={`inline-flex flex-col ${col.numeric && col.key !== "rank" ? "items-end" : "items-start"} hover:text-accent`}
                    >
                      <span className="whitespace-nowrap">
                        {col.label}
                        {active && <span aria-hidden> {descending ? "↓" : "↑"}</span>}
                      </span>
                      {(col.sub || col.estimate) && (
                        <span className="whitespace-nowrap text-[11px] font-normal text-muted">
                          {col.estimate && (
                            <span className="mr-1 rounded bg-amber-100 px-1 text-[10px] font-semibold uppercase text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                              estimate
                            </span>
                          )}
                          {col.sub}
                        </span>
                      )}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr
                key={r.slug}
                onClick={() => router.push(`/city/${r.slug}`)}
                className="cursor-pointer border-b border-line last:border-0 hover:bg-panel"
              >
                <td className="px-3 py-2.5 text-muted">{r.rank}</td>
                <td className="sticky left-0 bg-background px-3 py-2.5">
                  <Link
                    href={`/city/${r.slug}`}
                    className="font-medium hover:text-accent"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {r.name}
                  </Link>
                  <div className="text-xs text-muted">
                    {r.country} · {r.definitionShort}
                  </div>
                </td>
                <td className="px-3 py-2.5 text-right font-semibold">{formatUsd(r.wealthEstimate)}</td>
                <td className="px-3 py-2.5 text-right">{formatUsd(r.populationWealth)}</td>
                <td className="px-3 py-2.5 text-right">{formatUsd(r.gdp)}</td>
                <td className="px-3 py-2.5 text-right">{formatPersons(r.population)}</td>
                <td className="px-3 py-2.5 text-right">{formatPercent(r.gdpShare)}</td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length} className="px-3 py-8 text-center text-muted">
                  No city matches &ldquo;{query}&rdquo;. The v1 list is short on purpose; see the{" "}
                  <Link href="/methodology#coverage" className="underline">
                    coverage notes
                  </Link>
                  .
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
