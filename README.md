# citymarketcap

A ranked list of cities by estimated value, in the same spirit as [CoinMarketCap](https://coinmarketcap.com), [CompaniesMarketCap](https://companiesmarketcap.com), the Forbes billionaire list, country GDP rankings, and Adam's own [countriesmarketcap.com](https://countriesmarketcap.com).

The question that started this: if you can put a number on a person, a company, a coin, or a country, can you put a number on a city?

Live site (placeholder until the app is built): [citymarketcap.vercel.app](https://citymarketcap.vercel.app)

GitHub: [github.com/adamtpang/citymarketcap](https://github.com/adamtpang/citymarketcap)

This repository is a context scaffold. The product has not been built yet. Claude should read the files below and then build the app. Do not treat any figure in the interview notes as a number that can appear on the site until it has a public source, or is clearly labeled as an estimate with the inputs shown.

## Context for the build

- [CLAUDE.md](CLAUDE.md): stack, conventions, and hard rules
- [docs/context/README.md](docs/context/README.md): index of the context files
- [docs/context/vision.md](docs/context/vision.md): what this is and why
- [docs/context/balaji-transcript-notes.md](docs/context/balaji-transcript-notes.md): notes and key quotes from the interview that sparked the idea
- [docs/context/balaji-transcript.md](docs/context/balaji-transcript.md): full timed transcript
- [docs/context/valuation-methodology.md](docs/context/valuation-methodology.md): ways to value a city, with candidate sources
- [docs/context/reference-sites.md](docs/context/reference-sites.md): layout patterns to borrow
- [docs/context/data-sources.md](docs/context/data-sources.md): public data sources
- [docs/context/mvp-spec.md](docs/context/mvp-spec.md): first version to ship

## Stack (recommended)

- Next.js (App Router) and TypeScript
- Tailwind CSS
- Deployed on Vercel as the project `citymarketcap`, URL `citymarketcap.vercel.app`

## Local dev (once the app exists)

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Related repo

[countriesmarketcap.com](https://github.com/adamtpang/countriesmarketcap.com) is the country-level sibling. Use it as a layout and product reference. Do not copy its numbers. They need their own sources before anything similar is shown here.
