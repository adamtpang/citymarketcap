import type { Metadata } from "next";
import Link from "next/link";
import { CITIES, REFERENCE, SOURCES, getCity } from "@/lib/cities";
import { formatFull, formatMetric } from "@/lib/format";
import { BALAJI_SINGAPORE, INTERVIEW } from "@/lib/interview";

export const metadata: Metadata = {
  title: "Methodology",
  description: "How citymarketcap estimates the value of a city, which sources it uses, and why methods disagree.",
};

const LAST_UPDATED = "5 December 2026";

export default function MethodologyPage() {
  const ny = getCity("new-york")!;
  const ny_inputs = ny.metrics.wealthEstimate.inputs!;
  const dublin = getCity("dublin")!;
  const sf = getCity("san-francisco")!;
  const singapore = getCity("singapore")!;

  return (
    <article className="prose-plain max-w-3xl">
      <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">Methodology</h1>
      <p className="text-sm text-muted">Last updated {LAST_UPDATED}.</p>

      <p>
        There is no official market cap for a city. You cannot buy shares in Tokyo. What you can do is pick a clear
        question, answer it with public data, and show your working. This page explains the question we answer, the
        data we use, and where the answer is weak.
      </p>

      <h2>The rule for every number</h2>
      <p>
        Every number on this site either comes straight from a named public source, with a link and the date we
        retrieved it, or is labeled <strong>estimate</strong> and shows its formula and inputs. If we cannot trace a
        figure, we drop it. Automated tests in the{" "}
        <a href="https://github.com/adamtpang/citymarketcap">repository</a> fail the build if a displayed number has
        no source.
      </p>
      <p>Every figure carries one of three labels:</p>
      <ul>
        <li>
          <strong>Official</strong>: published as-is by the source.
        </li>
        <li>
          <strong>Derived</strong>: simple arithmetic on official figures from the same source, with no assumption (for
          example, adding up UN age groups).
        </li>
        <li>
          <strong>Estimate</strong>: our calculation, which rests on an assumption we state.
        </li>
      </ul>

      <h2 id="definition">What counts as a city</h2>
      <p>
        &ldquo;New York&rdquo; can mean the five boroughs or the much larger region people commute across. Rankings
        that mix the two are meaningless, so one ranking uses one definition:
      </p>
      <ul>
        <li>
          <strong>Metro areas</strong> use the OECD&apos;s functional urban areas: a densely built city plus its
          commuting zone, drawn the same way in every OECD country.
        </li>
        <li>
          <strong>City-states</strong> (Singapore and Hong Kong) are their whole territory. There, the city, the metro
          area and the national boundary are the same unit, so national statistics describe the city directly.
        </li>
      </ul>

      <h2 id="default">The default ranking: estimated household wealth</h2>
      <p>The question: how much wealth do the households of this city own?</p>
      <p>
        <code>average wealth per adult × adults in the country × city&apos;s share of national GDP</code>
      </p>
      <p>
        The first two terms give the country&apos;s total household wealth: everything people own (homes, savings,
        shares, pensions) minus what they owe. The third term assigns the city a slice of it equal to its slice of the
        national economy. For a city-state that slice is 100%.
      </p>
      <p>Worked example, {ny.name}:</p>
      <ul>
        {ny_inputs.map((i) => (
          <li key={i.id}>
            {i.label}: {formatFull(i.value, i.unit)} ({i.asOf})
          </li>
        ))}
        <li>
          Result: {formatMetric(ny.metrics.wealthEstimate)}, rank #{ny.rank}.
        </li>
      </ul>
      <p>
        <strong>The assumption:</strong> a city holds the same share of its country&apos;s wealth as of its output.
        It is a reasonable first guess, but nobody measures it, which is why this is labeled an estimate. Wealth data is almost never published at city level, so some assumption like this is unavoidable.
      </p>
      <p>
        <strong>Mixed years:</strong> the wealth figures are for the {REFERENCE.wealthAsOf}, the adult counts are UN
        projections for {REFERENCE.adultsYear}, and the GDP shares are for {REFERENCE.metroYear}, the latest year the
        OECD reports for every metro on the list. We assume each city&apos;s share of national GDP has not moved much
        since then.
      </p>

      <h2>The second method: population × average wealth</h2>
      <p>
        <code>city population × share of the country&apos;s people who are adults × average wealth per adult</code>
      </p>
      <p>
        This is the first of the two sketches Balaji Srinivasan offered (see below). It assumes every resident is as
        wealthy as their country&apos;s average adult. It is easy to explain and needs no GDP data, but it treats Seattle
        and Phoenix as equally rich per person.
      </p>

      <h2 id="disagree">Why the two methods disagree</h2>
      <p>
        The default method gives more weight to cities that produce more per person. {sf.name} has{" "}
        {formatMetric(sf.metrics.population)} people but {formatMetric(sf.metrics.gdpShare)} of US GDP, so the default
        method puts it at {formatMetric(sf.metrics.wealthEstimate)}, against{" "}
        {formatMetric(sf.metrics.populationWealth)} by population. The truth may sit in between: productive metros
        tend to be richer, but not all output turns into resident wealth.
      </p>
      <p>
        The GDP share can also mislead. Irish GDP includes very large profits booked by multinationals, so{" "}
        {dublin.name} shows {formatMetric(dublin.metrics.gdpShare)} of Irish GDP. Its default estimate (
        {formatMetric(dublin.metrics.wealthEstimate)}) is likely too high, and its population estimate (
        {formatMetric(dublin.metrics.populationWealth)}) may be the better guide.
      </p>
      <p>
        Both columns are on the rankings table so you can compare them. When two honest methods disagree, the gap tells
        you something.
      </p>

      <h2>What we show but do not rank by</h2>
      <ul>
        <li>
          <strong>GDP</strong> is one year of output, a flow, like a company&apos;s revenue. A city&apos;s value is a
          stock, like a company&apos;s market cap. We show GDP for scale and keep it out of the wealth columns. GDP is
          at purchasing power parity, as the OECD publishes it, so it is not directly comparable with the nominal-dollar
          wealth figures.
        </li>
        <li>
          <strong>Population</strong> for metros is derived from the OECD&apos;s GDP divided by GDP per person, so it
          covers exactly the same boundary as the GDP figure. London is the exception: the OECD has no 2021 GDP per
          person for it, so we use its population table directly (the 2020 values in both tables agree, so the boundary
          matches).
        </li>
      </ul>

      <h2>Methods we did not use (yet)</h2>
      <ul>
        <li>
          <strong>Land area × price per square meter</strong>, Balaji&apos;s second sketch. A single average price
          across parks, ports and penthouses is too crude, and comparable land-value data across countries is not public.
        </li>
        <li>
          <strong>Total real estate value.</strong> Closest to a real &ldquo;market cap&rdquo;, but good city-level
          series are mostly paid or national only.
        </li>
        <li>
          <strong>Market cap of companies headquartered there.</strong> Clean and dated, but it measures firms, not the
          city, and needs licensed data at scale.
        </li>
        <li>
          <strong>Tax base or assessed property value.</strong> Useful on a city page, but fiscal systems are too
          different to compare across countries.
        </li>
      </ul>

      <h2 id="coverage">Which cities are covered</h2>
      <p>
        Version 1 covers {CITIES.length} cities: the 25 largest OECD metro areas by {REFERENCE.metroYear} GDP, plus
        Singapore and Hong Kong. A short list where every input is sourced beats a long one with gaps.
      </p>
      <p>Not yet included, and why:</p>
      <ul>
        <li>
          <strong>Dubai:</strong> it is an emirate, not a metro area or a country, and UBS publishes wealth for the UAE
          as a whole. Splitting UAE wealth between emirates needs a GDP share from Dubai&apos;s statistics centre,
          which we have not yet sourced.
        </li>
        <li>
          <strong>Shanghai, Beijing, Shenzhen:</strong> Chinese city statistics cover municipalities that are much
          larger than the built-up city, and the OECD metro table does not include China. Mixing those units into this
          ranking would break the one-definition rule.
        </li>
        <li>
          <strong>Toronto, Sydney, Mexico City and other OECD metros:</strong> the OECD metro GDP table has no figures
          for Canada, Australia or Mexico.
        </li>
        <li>
          <strong>Countries outside the UBS top 30 by wealth per adult</strong> (for example Poland, so Warsaw): the
          public UBS report only tabulates the top 30.
        </li>
      </ul>

      <h2>Sources</h2>
      <ul>
        {Object.values(SOURCES).map((s) => (
          <li key={s.name}>
            <a href={s.url}>{s.name}</a> (retrieved {s.retrieved})
          </li>
        ))}
      </ul>
      <p>
        The raw extracts live in the <code>data/</code> folder of the repository. The OECD and UN figures can be
        refetched with the scripts in <code>scripts/</code>. The UBS figures were copied by hand from the report table.
      </p>

      <h2 id="interview">Where the idea came from</h2>
      <p>
        On {INTERVIEW.date}, Balaji Srinivasan told Nikhil Kamath that you can put a valuation on a city &ldquo;just
        as a motivating thing&rdquo;, the way you would on a company or a currency. For Singapore he sketched two
        methods, population times average net worth or area times price per square meter, and said:
      </p>
      <blockquote>
        &ldquo;{BALAJI_SINGAPORE.quote}&rdquo; (
        <a href={BALAJI_SINGAPORE.url}>{BALAJI_SINGAPORE.timestamp}</a>)
      </blockquote>
      <p>
        Later in the same conversation he put Singapore at &ldquo;five trillion&rdquo; (
        <a href="https://www.youtube.com/watch?v=FooIE_R_SHg&t=4747s">1:19:07</a>). Those are spoken estimates, not
        data, and they are not used anywhere in the rankings. For comparison, our default method puts Singapore at{" "}
        {formatMetric(singapore.metrics.wealthEstimate)}, at the low end of his range. Watch{" "}
        <a href={INTERVIEW.url}>the full interview</a>.
      </p>

      <p className="mt-10 text-sm">
        <Link href="/">Back to the rankings</Link>
      </p>
    </article>
  );
}
