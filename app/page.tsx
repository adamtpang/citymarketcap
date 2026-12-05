import Link from "next/link";
import { CityTable } from "@/components/CityTable";
import { SourceList } from "@/components/SourceList";
import { CITIES, REFERENCE, SOURCES } from "@/lib/cities";
import { toTableRow } from "@/lib/table";

export default function Home() {
  const rows = CITIES.map(toTableRow);
  const top = CITIES[0];
  return (
    <div>
      <h1 className="max-w-4xl font-serif text-[2rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">
        {top.name} tops our estimate of the wealth cities hold
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
        An estimate for {CITIES.length} large cities: each country&apos;s average wealth per adult, times its adults,
        times the city&apos;s share of national output. Every input is sourced.{" "}
        <Link href="/methodology" className="link">
          Read the method
        </Link>
        .
      </p>
      <p className="mt-3 text-sm text-muted">
        Estimates in US dollars, {REFERENCE.wealthAsOf}. Metro areas as drawn by the OECD; Singapore and Hong Kong are
        whole city-states.
      </p>

      <div className="mt-8 sm:mt-10">
        <CityTable rows={rows} />
      </div>

      <section className="mt-12 grid gap-8 text-sm text-muted md:grid-cols-2">
        <div>
          <h2 className="mb-2 border-t border-foreground pt-3 font-serif text-lg font-semibold text-foreground">
            Reading the table
          </h2>
          <ul className="list-disc space-y-1.5 pl-4">
            <li>
              <strong className="text-foreground">Est. wealth</strong> ranks the list: average wealth per adult × adults
              in the country × the city&apos;s share of national GDP. An estimate, as of {REFERENCE.wealthAsOf}. The bar
              is drawn to scale.
            </li>
            <li>
              <strong className="text-foreground">GDP</strong> is one year of output in {REFERENCE.metroYear} (a flow),
              not a value. It is shown for scale and never added to wealth.
            </li>
            <li>
              A second estimate, population × average wealth, is on every city page next to its inputs.
            </li>
            <li>Figures are rounded to three significant digits. The inputs do not support more precision.</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-2 border-t border-foreground pt-3 font-serif text-lg font-semibold text-foreground">
            Sources
          </h2>
          <SourceList sources={Object.values(SOURCES)} />
        </div>
      </section>
    </div>
  );
}
