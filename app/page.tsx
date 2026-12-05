import Link from "next/link";
import { CityTable } from "@/components/CityTable";
import { SourceList } from "@/components/SourceList";
import { CITIES, REFERENCE, SOURCES } from "@/lib/cities";
import { toTableRow } from "@/lib/table";

export default function Home() {
  const rows = CITIES.map(toTableRow);
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">The world&apos;s largest cities by estimated wealth</h1>
      <p className="mt-2 max-w-3xl text-muted">
        Each city is ranked by an estimate of the household wealth held by the people who live there: its
        country&apos;s average wealth per adult, times the country&apos;s adults, times the city&apos;s share of the
        national economy.{" "}
        <Link href="/methodology" className="text-accent underline underline-offset-2">
          See how every number is calculated
        </Link>
        .
      </p>
      <p className="mt-3 text-xs text-muted">
        Wealth in nominal US dollars, {REFERENCE.wealthAsOf}. GDP, population and GDP share for {REFERENCE.metroYear}.
        Metro areas are OECD functional urban areas; Singapore and Hong Kong are whole city-states.
      </p>

      <div className="mt-6">
        <CityTable rows={rows} />
      </div>

      <section className="mt-6 grid gap-6 text-xs text-muted sm:grid-cols-2">
        <div>
          <h2 className="mb-1 font-semibold text-foreground">Reading the columns</h2>
          <ul className="list-disc space-y-1 pl-4">
            <li>
              <strong>Est. wealth</strong> (the ranking): average wealth per adult × adults in the country × city share
              of national GDP. An estimate; inputs are on each city page.
            </li>
            <li>
              <strong>Pop. × avg wealth</strong>: city population × share of adults × average wealth per adult. Balaji
              Srinivasan&apos;s sketch. Also an estimate.
            </li>
            <li>
              <strong>GDP</strong> is one year of output (a flow), not a value. It is shown for scale and never mixed into
              the wealth columns.
            </li>
            <li>Figures are rounded to three significant digits. The inputs do not support more precision.</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-1 font-semibold text-foreground">Sources</h2>
          <SourceList sources={Object.values(SOURCES)} />
        </div>
      </section>
    </div>
  );
}
