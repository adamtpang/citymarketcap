import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MetricBlock } from "@/components/MetricBlock";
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

export default async function CityPage({ params }: PageProps<"/city/[slug]">) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const { wealthEstimate, populationWealth, gdp, population, gdpShare } = city.metrics;

  return (
    <article>
      <p className="text-sm text-muted">
        <Link href="/" className="underline underline-offset-2">
          Rankings
        </Link>{" "}
        / #{city.rank} of {CITIES.length}
      </p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">{city.name}</h1>
      <p className="text-muted">
        {city.country} · {city.definitionShort}
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <MetricBlock metric={wealthEstimate} headline />
        <section className="rounded-lg border border-line bg-panel p-4 text-sm">
          <h2 className="font-medium">City definition</h2>
          <p className="mt-1 text-muted">{city.definition}</p>
          <h2 className="mt-4 font-medium">Ranking</h2>
          <p className="mt-1 text-muted">
            #{city.rank} of {CITIES.length} by estimated household wealth, the{" "}
            <Link href="/methodology#default" className="underline underline-offset-2">
              default method
            </Link>
            .
          </p>
          {city.notes.map((n) => (
            <p key={n} className="mt-4 rounded border border-amber-300 bg-amber-50 p-2 text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100">
              {n}
            </p>
          ))}
        </section>
      </div>

      <h2 className="mt-10 text-lg font-semibold">Another way to value it</h2>
      <p className="mt-1 max-w-3xl text-sm text-muted">
        A second estimate using the city&apos;s own population instead of its share of the economy. The two disagree
        because rich metros produce more per person than their country&apos;s average.{" "}
        <Link href="/methodology#disagree" className="underline underline-offset-2">
          Why the methods differ
        </Link>
        .
      </p>
      <div className="mt-3">
        <MetricBlock metric={populationWealth} />
      </div>

      <h2 className="mt-10 text-lg font-semibold">Supporting figures</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-3">
        <MetricBlock metric={gdp} />
        <MetricBlock metric={population} />
        <MetricBlock metric={gdpShare} />
      </div>

      {city.slug === "singapore" && (
        <section className="mt-10 rounded-lg border border-line p-4">
          <h2 className="text-lg font-semibold">From the interview that inspired this site</h2>
          <blockquote className="mt-2 border-l-4 border-line pl-4 text-muted">&ldquo;{BALAJI_SINGAPORE.quote}&rdquo;</blockquote>
          <p className="mt-2 text-sm">
            {BALAJI_SINGAPORE.attribution},{" "}
            <a href={BALAJI_SINGAPORE.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {BALAJI_SINGAPORE.timestamp}
            </a>
            . A spoken estimate, not a source for the table. Our estimate above is{" "}
            {formatMetric(wealthEstimate)}.
          </p>
        </section>
      )}
    </article>
  );
}
