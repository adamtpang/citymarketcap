"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { formatPercent, formatPersons, formatUsd } from "@/lib/format";
import { sortRows, type SortKey, type TableRow } from "@/lib/table";

type Column = {
  key: SortKey;
  label: string;
  sub?: string;
  numeric: boolean;
  /** Hidden on phones; the city page carries these figures. */
  wide?: boolean;
};

const COLUMNS: Column[] = [
  { key: "rank", label: "Rank", numeric: false },
  { key: "name", label: "City", numeric: false },
  { key: "wealthEstimate", label: "Est. wealth", sub: "estimate, USD", numeric: true },
  { key: "gdp", label: "GDP", sub: "per year, PPP", numeric: true, wide: true },
  { key: "population", label: "People", numeric: true, wide: true },
  { key: "gdpShare", label: "GDP share", sub: "of country", numeric: true, wide: true },
];

/** A thin bar drawn to scale against the largest estimate in the whole list. */
function WealthBar({ value, max }: { value: number; max: number }) {
  return (
    <div className="h-[3px] w-full" aria-hidden>
      <div className="h-full bg-accent" style={{ width: `${Math.max((value / max) * 100, 0.5)}%` }} />
    </div>
  );
}

export function CityTable({ rows }: { rows: TableRow[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [descending, setDescending] = useState(false);
  const max = useMemo(() => Math.max(...rows.map((r) => r.wealthEstimate)), [rows]);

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
      setDescending(col.numeric);
    }
  }

  function header(col: Column, extra = "") {
    const active = col.key === sortKey;
    return (
      <th
        key={col.key}
        scope="col"
        aria-sort={active ? (descending ? "descending" : "ascending") : "none"}
        className={`sticky top-[var(--masthead-h)] z-10 border-b border-foreground bg-background px-2 pb-2.5 pt-3 align-bottom font-semibold ${col.numeric ? "text-right" : "text-left"} ${col.wide ? "hidden md:table-cell" : ""} ${extra}`}
      >
        <button
          type="button"
          onClick={() => onSort(col)}
          className={`inline-flex flex-col py-1 hover:text-accent active:scale-[0.97] ${col.numeric ? "items-end" : "items-start"}`}
        >
          <span className="whitespace-nowrap">
            {col.label}
            <span aria-hidden className={`turn ml-1 w-2 text-accent ${active ? "" : "invisible"}`} style={{ transform: descending ? "rotate(180deg)" : "none" }}>
              ↑
            </span>
          </span>
          {col.sub && <span className="whitespace-nowrap text-xs font-normal text-muted">{col.sub}</span>}
        </button>
      </th>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex w-full items-center gap-2 border border-line bg-background px-3 py-2 text-[15px] [transition:border-color_var(--dur-quick)_var(--ease)] focus-within:border-foreground sm:w-72">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-muted" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <span className="sr-only">Search cities</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${rows.length} cities or a country`}
            className="w-full bg-transparent outline-none placeholder:text-muted focus-visible:outline-none"
          />
        </label>
        <p className="text-sm text-muted">
          {visible.length === rows.length ? `${rows.length} cities` : `${visible.length} of ${rows.length} cities`}. Click
          a column to sort.
        </p>
      </div>

      <table className="w-full border-separate border-spacing-0 text-base tabular-nums">
        <thead>
          <tr>
            {header(COLUMNS[0], "w-14")}
            {header(COLUMNS[1])}
            {header(COLUMNS[2], "w-28")}
            <th scope="col" className="sticky top-[var(--masthead-h)] z-10 hidden w-[22%] border-b border-foreground bg-background lg:table-cell">
              <span className="sr-only">Estimated wealth, drawn to scale</span>
            </th>
            {header(COLUMNS[3])}
            {header(COLUMNS[4])}
            {header(COLUMNS[5])}
          </tr>
        </thead>
        <tbody>
          {visible.map((r) => (
            <tr
              key={r.slug}
              onClick={() => router.push(`/city/${r.slug}`)}
              className="cursor-pointer [&>td]:border-b [&>td]:border-line hover:[&>td]:bg-panel"
            >
              <td className="px-2 py-3 align-baseline font-serif text-xl text-accent">{r.rank}</td>
              <td className="px-2 py-3 align-baseline">
                <Link href={`/city/${r.slug}`} className="font-semibold hover:text-accent" onClick={(e) => e.stopPropagation()}>
                  {r.name}
                </Link>
                <span className="block text-sm text-muted sm:inline sm:text-base">
                  <span className="hidden sm:inline">, </span>
                  {r.isCityState ? "city-state" : r.country}
                </span>
                <div className="mt-2 lg:hidden">
                  <WealthBar value={r.wealthEstimate} max={max} />
                </div>
              </td>
              <td className="px-2 py-3 text-right align-baseline font-bold">{formatUsd(r.wealthEstimate)}</td>
              <td className="hidden px-2 py-3 align-middle lg:table-cell">
                <WealthBar value={r.wealthEstimate} max={max} />
              </td>
              <td className="hidden px-2 py-3 text-right align-baseline md:table-cell">{formatUsd(r.gdp)}</td>
              <td className="hidden px-2 py-3 text-right align-baseline md:table-cell">{formatPersons(r.population)}</td>
              <td className="hidden px-2 py-3 text-right align-baseline md:table-cell">{formatPercent(r.gdpShare)}</td>
            </tr>
          ))}
          {visible.length === 0 && (
            <tr>
              <td colSpan={7} className="px-2 py-10 text-center text-muted">
                No city matches &ldquo;{query}&rdquo;. The list is short on purpose; see the{" "}
                <Link href="/methodology#coverage" className="link">
                  coverage notes
                </Link>
                .
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
