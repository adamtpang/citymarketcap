# Data sources

A working list for the build. Confirm coverage, license, and the latest release date before a number goes on the site. Prefer primary official publications over secondary aggregators. If a source requires a paid plan or an account, stop and ask Adam.

## City definitions and population

- [UN World Urbanization Prospects](https://population.un.org/wup/) and the related UN population division publications
- [OECD metropolitan areas / functional urban areas](https://www.oecd.org/en/topics/sub-issues/metropolitan-areas.html)
- [US Census Bureau metropolitan and micropolitan areas](https://www.census.gov/programs-surveys/metro-micro.html)
- [Eurostat metropolitan regions](https://ec.europa.eu/eurostat/web/metropolitan-regions)
- National statistical offices, including [SingStat](https://www.singstat.gov.sg/) for Singapore and the UAE's official statistics for Dubai / the emirates
- [World Bank population and urban indicators](https://data.worldbank.org/) (usually national, sometimes urban aggregates)

## Output and income (flows)

- [BEA GDP by metropolitan area](https://www.bea.gov/data/gdp/gdp-metropolitan-area)
- [BEA personal income by metro and county](https://www.bea.gov/data/income-saving/personal-income-by-county-metro-and-other-areas)
- OECD metropolitan GDP and income tables
- Eurostat regional and metro accounts
- [IMF World Economic Outlook](https://www.imf.org/en/Publications/WEO) for country context and for city-states
- US Census American Community Survey for income and demographics, where metro tables exist

## Wealth and balance sheets (stocks)

- [UBS Global Wealth Report](https://www.ubs.com/global/en/wealthmanagement/insights/global-wealth-report.html)
- Federal Reserve [Distributional Financial Accounts](https://www.federalreserve.gov/releases/z1/dataviz/dfa/)
- Federal Reserve [Survey of Consumer Finances](https://www.federalreserve.gov/econres/scfindex.htm)
- OECD and national financial balance sheets, where published
- Note: city-level wealth almost always has to be estimated from these and labeled as such

## Real estate, land, and prices

- [Zillow Research data](https://www.zillow.com/research/data/) (US housing)
- [HM Land Registry](https://www.gov.uk/government/organisations/land-registry) (England and Wales)
- Singapore [URA](https://www.ura.gov.sg/) and [SLA](https://www.sla.gov.sg/)
- Other national land or valuation agencies, city open-data portals, and official house-price indices
- Research and commercial overviews: [Lincoln Institute of Land Policy](https://www.lincolninst.edu/), [Savills research](https://www.savills.com/research/), [Knight Frank research](https://www.knightfrank.com/research), [MSCI real assets](https://www.msci.com/real-assets) (check licenses; ask before paying)

## Public companies by headquarters

- Exchange directories and issuer lists (NYSE, Nasdaq, LSE, SGX, and others as needed)
- Official filings: [SEC EDGAR](https://www.sec.gov/edgar) and national equivalents
- [CompaniesMarketCap](https://companiesmarketcap.com) as a reference for presentation, not as an assumed-free dataset

## Local government finances and tax base

- City and county annual comprehensive financial reports
- Assessor or cadastre summaries
- [US Census Annual Survey of State and Local Government Finances](https://www.census.gov/programs-surveys/gov-finances.html)
- [MSRB EMMA](https://emma.msrb.org/) for US municipal bond disclosures

## Geospatial and activity proxies

- [NOAA VIIRS night-time lights](https://www.ngdc.noaa.gov/eog/viirs/)
- Official city and national geospatial layers for administrative boundaries and land area (for example US Census TIGER, Eurostat GISCO, national mapping agencies)

## How to record a source in the dataset

For each field on a city row, store at least:

- `value`
- `unit` and `currency` if it is money
- `as_of` date
- `method` or field name
- `city_definition`
- `source_name`
- `source_url`
- `notes` (including "estimate" plus the inputs, or "official series")

If any of those are missing and cannot be filled, drop the field rather than guessing.
