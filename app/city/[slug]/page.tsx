import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InputList, MetricBlock, StatusBadge, shownValue } from "@/components/MetricBlock";
import { CITIES, getCity } from "@/lib/cities";
import { formatMetric } from "@/lib/format";
import { BALAJI_SINGAPORE } from "@/lib/interview";

export function generateStaticParams() {
  return CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/city/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    title: `${city.name}: ${formatMetric(city.metrics.wealthEstimate)} estimated wealth`,
    description: `How citymarketcap estimates the household wealth of ${city.name}, ${city.country}, with every input and source.`,
  };
}

function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default async function CityPage({ params }: PageProps<"/city/[slug]">) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const { wealthEstimate, populationWealth, gdp, population, gdpShare } = city.metrics;

  const glance = [
    { label: "Second estimate: population × average wealth", metric: populationWealth, href: "#second" },
    { label: "Metro GDP, one year", metric: gdp, href: "#supporting" },
    { label: "People", metric: population, href: "#supporting" },
    { label: "Share of national GDP", metric: gdpShare, href: "#supporting" },
  ];

  return (
    <article>
      <div className="flex flex-wrap gap-x-12 gap-y-10">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="text-sm text-muted">
            <Link href="/" className="hover:text-foreground">
              Rankings
            </Link>{" "}
            · Ranked {ordinal(city.rank)} of {CITIES.length}
          </p>
          <h1 className="mt-1 font-serif text-5xl font-semibold leading-none tracking-tight sm:text-6xl">{city.name}</h1>
          <p className="mt-5 max-w-2xl font-serif text-2xl leading-snug sm:text-[1.75rem]">
            Its households hold an estimated{" "}
            <span className="font-bold tabular-nums text-accent">{formatMetric(wealthEstimate)}</span>, at the{" "}
            {wealthEstimate.asOf}, in US dollars.
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
            <StatusBadge status={wealthEstimate.status} /> {wealthEstimate.formula}
          </p>

          <div className="mt-6">
            <InputList inputs={wealthEstimate.inputs ?? []} operators />
          </div>
          <p className="mt-2 text-right font-serif text-xl">
            <span className="mr-2 text-accent">=</span>
            <span className="font-bold tabular-nums">{formatMetric(wealthEstimate)}</span>
          </p>
          {wealthEstimate.note && (
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
              {wealthEstimate.note}{" "}
              <Link href="/methodology#default" className="link">
                Where that breaks
              </Link>
              .
            </p>
          )}
        </div>

        <aside className="min-w-0 flex-[1_1_260px] border-t-[3px] border-foreground pt-3">
          <h2 className="font-semibold">At a glance</h2>
          <dl className="mt-1">
            {glance.map((g) => (
              <div key={g.label} className="border-b border-line py-3">
                <dt className="text-sm text-muted">{g.label}</dt>
                <dd className="mt-0.5 flex items-baseline justify-between gap-2">
                  <span className="font-serif text-xl font-semibold tabular-nums">{shownValue(g.metric)}</span>
                  <a href={g.href} className="link text-sm">
                    {g.metric.status}, {g.metric.asOf}
                  </a>
                </dd>
              </div>
            ))}
            <div className="py-3">
              <dt className="text-sm text-muted">Boundary</dt>
              <dd className="mt-0.5 text-[15px] leading-snug text-ink-soft">{city.definition}</dd>
            </div>
          </dl>
          {city.notes.map((n) => (
            <p key={n} className="mt-2 border-l-[3px] border-accent pl-3 text-[15px] leading-snug">
              {n}
            </p>
          ))}
        </aside>
      </div>

      <section id="second" className="mt-14 scroll-mt-6">
        <h2 className="font-serif text-2xl font-semibold">Another way to value it</h2>
        <p className="mt-1 max-w-3xl text-[15px] text-muted">
          A second estimate using the city&apos;s own population instead of its share of the economy. The two disagree
          because rich metros produce more per person than their country&apos;s average.{" "}
          <Link href="/methodology#disagree" className="link">
            Why the methods differ
          </Link>
          .
        </p>
        <div className="mt-4">
          <MetricBlock metric={populationWealth} />
        </div>
      </section>

      <section id="supporting" className="mt-14 scroll-mt-6">
        <h2 className="font-serif text-2xl font-semibold">Supporting figures</h2>
        <div className="mt-4 grid gap-8">
          <MetricBlock metric={population} />
          <div className="grid gap-8 md:grid-cols-2">
            <MetricBlock metric={gdp} />
            <MetricBlock metric={gdpShare} />
          </div>
        </div>
      </section>

      {city.slug === "singapore" && (
        <section className="mt-14 border-t border-foreground pt-3">
          <h2 className="font-serif text-2xl font-semibold">From the interview that inspired this site</h2>
          <blockquote className="mt-3 border-l-[3px] border-accent pl-4 font-serif text-xl leading-snug">
            &ldquo;{BALAJI_SINGAPORE.quote}&rdquo;
          </blockquote>
          <p className="mt-3 text-[15px] text-muted">
            {BALAJI_SINGAPORE.attribution},{" "}
            <a href={BALAJI_SINGAPORE.url} target="_blank" rel="noopener noreferrer" className="link tabular-nums">
              {BALAJI_SINGAPORE.timestamp}
            </a>
            . A spoken estimate, not a source for the table. Our estimate above is {formatMetric(wealthEstimate)}.
          </p>
        </section>
      )}
    </article>
  );
}
