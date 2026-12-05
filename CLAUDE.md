# CLAUDE.md - citymarketcap

Context for Claude (and anyone else) building this repo. Adam asked Engineering to set up the repository, the GitHub remote, a placeholder at citymarketcap.vercel.app, and these markdown files. The actual product should be built from this handoff. Do not wait for more orchestration before starting the app, unless a decision in here is blocked on Adam.

## What this is

citymarketcap is a public ranked list of cities by estimated value, similar to how CoinMarketCap ranks coins, CompaniesMarketCap ranks companies, Forbes ranks people, and GDP tables rank countries. Adam also already has countriesmarketcap.com, which ranks countries by estimated national net wealth. This project is the city-level version of that idea.

The spark is Balaji Srinivasan, in a 3 December 2026 interview with Nikhil Kamath, arguing that you can put a valuation on a city the way you would on a company or a currency, as a motivating number. He sketched two methods for Singapore: population times average net worth per person, or land area times price per square meter. Those remarks are inspiration, not a dataset. See `docs/context/balaji-transcript-notes.md` and the full transcript.

Live URL: https://citymarketcap.vercel.app
GitHub: https://github.com/adamtpang/citymarketcap
Local path on bubba: `C:\Users\adamp\Aether\citymarketcap`

## Recommended stack

- Next.js App Router, TypeScript, Tailwind CSS
- Static or mostly static pages are fine for the MVP if the dataset is small and checked in (or loaded from public files)
- Deploy on Vercel, project name `citymarketcap`, production alias `citymarketcap.vercel.app`
- Scope for Vercel CLI: `adamtpangs-projects` (this is Adam's existing team; do not create a new paid team or plan)
- Look at `C:\Users\adamp\Aether\countriesmarketcap.com` for a close product and visual reference, then make this site its own thing rather than a fork

Keep the first version simple. A clear table, city pages, sorting, and a methodology page matter more than accounts, charts, or animation.

## Hard rules

1. Every number on the site, in charts, or in copy must be backed by a source link, or clearly labeled as an estimate with the inputs shown. Untraceable figures get dropped. This is not optional.
2. Balaji's interview numbers (for example "three to four trillion" for Singapore, or "five trillion" later in the same talk) are his estimates. They may be quoted on a methodology or about page, attributed and timestamped, but they are not sources for the ranked table.
3. Say which city definition you are using: city proper, metropolitan area, urban agglomeration, or another official unit. Do not mix definitions in one ranked column.
4. Show an as-of date and a currency (USD unless Adam says otherwise) on every valuation.
5. Plain words. No em dashes.
6. No secrets in git. Never commit `.env`, API keys, tokens, or credential files. Use `.env.example` with empty values if a key is needed later. Ask Adam before signing up for any paid data or tool.
7. Do not invent quotes, populations, prices, or GDP figures. If a source cannot be fetched, say so and leave a placeholder, or omit the row.
8. Do not publish a private street address, or anyone's private financial information.
9. No production deploy or merge beyond what Adam already approved, unless he asks. He asked for the initial repo, GitHub, and citymarketcap.vercel.app placeholder. Later production deploys need his yes. Fleet practice on his Vercel account: prefer a manual `vercel deploy --prod --scope adamtpangs-projects` from a clean, pushed commit, rather than assuming every git push should go to production.
10. Do not register domains, contact people, or spend money without Adam's yes.

## What to build first

Follow `docs/context/mvp-spec.md`:

- A ranked table of cities
- A detail page per city
- Sorting (and simple search or filters if they stay lightweight)
- A methodology page that explains each valuation method and its sources

The current `index.html` is only a placeholder so the Vercel URL resolves. Replace it with the Next.js app.

## Suggested build order

1. Read every file under `docs/context/`.
2. Choose a first city set that has public, comparable data (for example a short list of large metros) and write the dataset with source URLs and as-of dates next to every field.
3. Scaffold the Next.js app in this repo (do not create a second repo).
4. Ship the table, detail pages, sorting, and methodology page.
5. Add tests for formatting, ranking, and "every number has a source or an estimate label."
6. Open a PR if the work is mid-flight; only ship to production when Adam says to replace the placeholder.

## Verify (once the app exists)

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
```

Use a local install only, in this repo. Do not install tools globally on bubba.
