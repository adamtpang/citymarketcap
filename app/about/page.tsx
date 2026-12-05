import type { Metadata } from "next";
import Link from "next/link";
import { INTERVIEW } from "@/lib/interview";

export const metadata: Metadata = {
  title: "About",
  description: "What citymarketcap is, where the idea came from, and where the data lives.",
};

export default function AboutPage() {
  return (
    <article className="prose-plain max-w-3xl">
      <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">About</h1>
      <p>
        citymarketcap ranks the world&apos;s cities the way CoinMarketCap ranks coins and CompaniesMarketCap ranks
        companies: one comparable number per city, with the method and sources in the open.
      </p>
      <p>
        The number is an estimate of household wealth, not a price. Nobody can buy a city at these figures. The point
        is to make the value of a place something you can reason about, compare and track, and to be honest about how
        rough that reasoning is. The <Link href="/methodology">methodology page</Link> shows every input.
      </p>

      <h2>Where the idea came from</h2>
      <p>
        The site was inspired by Balaji Srinivasan&apos;s conversation with Nikhil Kamath (
        <a href={INTERVIEW.url}>{INTERVIEW.title}</a>, {INTERVIEW.date}), in which he argued that cities can be valued
        the way companies and currencies are. His spoken figures are quoted on the methodology page with timestamps.
        They are not used as data.
      </p>

      <h2>Sibling site</h2>
      <p>
        <a href="https://countriesmarketcap.com">countriesmarketcap.com</a> ranks countries by estimated national
        wealth. The two sites share an idea, not a dataset: none of its country figures are reused here.
      </p>

      <h2>Code and data</h2>
      <p>
        The code and every data file are on GitHub at{" "}
        <a href="https://github.com/adamtpang/citymarketcap">adamtpang/citymarketcap</a>. Each figure records its
        source, link and retrieval date. Corrections and better sources are welcome as issues or pull requests.
      </p>
      <p>This site has no accounts, no ads and no analytics.</p>
    </article>
  );
}
