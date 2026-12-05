# citymarketcap

A ranked list of the world's largest cities by estimated household wealth, in the same spirit as [CoinMarketCap](https://coinmarketcap.com), [CompaniesMarketCap](https://companiesmarketcap.com), the Forbes billionaire list, and Adam's own [countriesmarketcap.com](https://countriesmarketcap.com).

The question that started this: if you can put a number on a person, a company, a coin, or a country, can you put a number on a city?

Live site: [citymarketcap.vercel.app](https://citymarketcap.vercel.app) (still the placeholder until this app is deployed)

GitHub: [github.com/adamtpang/citymarketcap](https://github.com/adamtpang/citymarketcap)

## What v1 does

- `/`: 27 cities ranked by estimated household wealth, sortable by every column, with search
- `/city/[slug]`: the estimate, its formula and inputs, a second method, supporting figures, the city definition, and a source link with a retrieval date on every number
- `/methodology`: how every number is calculated, why the methods disagree, and which cities are not covered yet
- `/about`: what the project is

The default estimate is `average wealth per adult × adults in the country × city share of national GDP`. Inputs:

| Input | Source | File |
| --- | --- | --- |
| Metro GDP, GDP per person, share of national GDP (2021) | OECD, Economy - FUAs | `data/oecd-fua.json` |
| Average wealth per adult (end of 2025) | UBS Global Wealth Report 2026 | `data/ubs-gwr-2026.json` |
| Adults aged 20+ and total population by country (2025) | UN World Population Prospects 2024 | `data/un-wpp-adults.json` |
| GDP and population for Singapore and Hong Kong (2021) | World Bank WDI | `data/world-bank-city-states.json` |
| City list, display names, slugs | ours | `data/cities.json` |

The estimates are computed from those inputs in `lib/cities.ts`; nothing is precomputed by hand.

## Refreshing data

```bash
npm run data:oecd   # refetches OECD metro data (public SDMX API, no key)
npm run data:wpp    # refetches UN adult counts (streams a ~30 MB file)
```

The UBS figures are copied by hand from the report table (PDF page 14). Update `data/ubs-gwr-2026.json` when a new report comes out.

## Development

```bash
npm install
npm run dev
npm test
npm run typecheck
npm run lint
npm run build
```

`npm test` fails if any displayed number lacks a source link and retrieval date, if an estimate lacks its formula and inputs, or if an em dash appears in site code, copy or data.

## Context

- [CLAUDE.md](CLAUDE.md): stack, conventions, and hard rules
- [docs/context/](docs/context/README.md): vision, the Balaji interview notes and transcript, methodology options, data sources, reference sites, and the MVP spec

## Related repo

[countriesmarketcap.com](https://github.com/adamtpang/countriesmarketcap.com) is the country-level sibling. It is a layout reference only; none of its numbers are used here.
