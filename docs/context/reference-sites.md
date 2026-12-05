# Reference sites

Borrow structure and tone, not branding, and not other people's data dumps. The goal is a table that a visitor understands in a few seconds, with a path into sources.

## CoinMarketCap (https://coinmarketcap.com)

What to borrow:

- A dense, ranked table as the entire homepage, not a marketing landing page
- Sticky column headers, a search box, and click-through from a row to a detail page
- A very obvious headline number (here, a city's estimated value instead of global crypto market cap)
- Clear units, and a way to change the sort column
- Sparklines or change columns only if the underlying series is real and dated. Do not invent a 24-hour "city price" move

What not to borrow: casino-like clutter, unverified "trending" widgets, or a fake ticker.

## CompaniesMarketCap (https://companiesmarketcap.com)

What to borrow:

- Almost nothing except the table. This is the closest visual analogue: rank, name, market cap, price, and a few extra columns
- Country flags or country names next to the city
- Category or country pages later (region, country, method), once the main table works
- Plain typography and high information density

What not to borrow: any bulk dataset, unless license terms are checked and Adam says yes.

## Forbes billionaires (https://www.forbes.com/billionaires/)

What to borrow:

- The idea that a ranked "net worth" list can be a media object people return to
- A visible methodology link, and an as-of date on the estimate
- Rank, name, a single headline number, and a short set of supporting fields

What not to borrow: a personality-photo grid as the main UI, or a tone that presents estimates as audited facts. Forbes itself is an estimate list. Our bar on sources should be at least as strict.

## Countries by GDP (IMF, World Bank, and familiar public tables)

What to borrow:

- Year-stamped official statistics, with the publisher named in the column or footnote
- A simple table that distinguishes nominal levels from per-person figures
- The habit of linking the methodology to a named statistical release

Examples of official entry points: [IMF World Economic Outlook](https://www.imf.org/en/Publications/WEO), [World Bank Open Data](https://data.worldbank.org/). These series are national, not urban. Use them for context or for city-states, not as a silent stand-in for metro GDP.

## countriesmarketcap.com (Adam's sibling site)

Live: https://countriesmarketcap.com
Repo: https://github.com/adamtpang/countriesmarketcap.com
Local: `C:\Users\adamp\Aether\countriesmarketcap.com`

What to borrow:

- The one-line framing: a CoinMarketCap-style leaderboard, but for a unit that does not already have a ticker
- A ranked table with market cap as the default sort, plus GDP, population, and similar supporting columns
- An explicit methodology note next to the numbers
- Next.js, Tailwind, and a Vercel deploy, which is also the recommended stack here

What not to borrow: the country dataset itself. Those figures were compiled for countries, and the repo's own methodology comment describes estimates (UBS Global Wealth Report, OECD, IMF, and, where needed, a wealth-to-GDP multiplier). Re-check and re-source anything that would appear on citymarketcap, including any country-level context numbers.

## Practical UI notes for the MVP

- Homepage = the table, a one-sentence explanation, and links to methodology and a city
- Detail page = the headline number, other methods, the city definition, sources, and as-of dates
- Methodology page = first-class navigation item
- Mobile: the table can scroll horizontally, but rank, name, and the headline value should stay readable
- No dummy ranks. A short, fully sourced list is better than a long, hollow one
