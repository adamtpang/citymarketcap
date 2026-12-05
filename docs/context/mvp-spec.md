# MVP spec

Build a small, honest first version. Replace the placeholder `index.html` with a Next.js app in this repository. A short list of fully sourced cities is better than a long list with holes.

## Goals

A visitor can:

1. See a ranked table of cities and understand the default number in one sentence
2. Sort the table by the main columns
3. Open a city page and see the inputs, the city definition, as-of dates, and sources
4. Open a methodology page that explains each method and why methods disagree

## Non-goals for v1

- User accounts, watchlists, or portfolios
- Live tickers, fake 24-hour change, or unsourced "trending cities"
- Tokenizing cities, fundraising, or network-state tooling
- Paid data integrations
- Automatic daily scraping at scale (a checked-in, dated dataset is enough)
- Matching CoinMarketCap feature-for-feature

## Pages

### 1. Home: ranked table (`/`)

- Title and a one-sentence explanation, plus a visible link to methodology
- Table columns, in roughly this order:
  - Rank (by the default method)
  - City, with country
  - Default valuation (stock, USD), with an as-of date somewhere on the row or in a header
  - At least two supporting columns, for example population and GMP / metro GDP, or public-company cap, each labeled as stock or flow
  - City definition, if it is not uniform and obvious
- Sorting on the numeric columns and on the city name
- A simple search or filter (by city name or country) if it stays lightweight
- Clicking a row goes to the city page
- No row without a sourced or explicitly estimated headline value

### 2. City detail (`/city/[slug]`)

- City name, country, and the definition used (metro, city proper, or other)
- Headline valuation, method name, as-of date, currency
- Other methods, each with the same honesty rules
- The formula and inputs when the number is an estimate
- Source links
- Population and any other supporting official series
- Optional: a short, dated comparison (for example versus a public company's market cap), only with sources
- Optional: a quote from the Balaji interview if the city is Singapore, Dubai, or Shenzhen, clearly attributed and not used as the data

### 3. Methodology (`/methodology`)

- The content of `valuation-methodology.md`, edited for the site and kept in sync
- The default method, and why
- How city definitions are handled
- The source rule, in plain words
- A short, attributed summary of the interview sketch, with a link to the video, and a statement that those numbers are not the dataset
- Last-updated date for the methodology itself

### 4. About / sources (`/about` or a section on methodology)

- What the project is
- Link to the GitHub repo
- Link to countriesmarketcap.com as a sibling, without implying the numbers are shared
- Credit for the interview as inspiration: the 3 December 2026 Nikhil Kamath conversation with Balaji Srinivasan

Keep legal pages (privacy, contact) only if they are needed for the Vercel site or for analytics Adam already uses. Do not add analytics or tracking without his yes.

## Data for v1

- A documented city list, stored in the repo (TypeScript, JSON, or CSV plus a schema), not hidden in a spreadsheet
- Start with a set you can actually source, for example a handful of large metros and city-states that appear in the interview or have clean official series (Singapore, New York, and others only if the sources are real)
- Every field follows the source record shape in `data-sources.md`
- A test or lint step that fails if a displayed number has no source URL and no estimate-inputs label

## Visual direction

- Information-dense, calm, and closer to CompaniesMarketCap or countriesmarketcap.com than to a marketing landing page
- Plain typography, obvious rank and value, readable on a phone
- No em dashes in the UI copy
- No fake precision (do not show "$3,847,222,019,441" from a two-input estimate)

## Acceptance checks

- `npm run build` succeeds
- The table renders with at least a small sourced dataset, or an explicit empty state that points at methodology, never with invented ranks
- Each visible number has a source link or an estimate label with inputs
- Methodology is reachable from the header on every page
- citymarketcap.vercel.app serves the app only after Adam approves replacing the placeholder (the placeholder may stay live until then)
- No secrets in the repo
