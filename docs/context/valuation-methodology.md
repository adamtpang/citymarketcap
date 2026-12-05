# Valuation methodology

There is no official, single "market cap" for a city. Each method below answers a different question. The site should name the method, show whether the result is a stock (a level of wealth or asset value) or a flow (output or tax in one year), and keep methods in separate columns or clearly marked views.

Balaji's interview sketch (see [balaji-transcript-notes.md](balaji-transcript-notes.md)) is the first pair: population times average net worth, or land area times price per unit of area. Those are starting points, not the only honest approaches.

Every figure that ships must include: the method, the city definition, the unit and currency, the as-of date, the source links, and, if it is an estimate, the inputs and formula. If those cannot be shown, drop the figure.

## 0. Define the city first

Before any math, pick a unit and stick to it inside one ranking.

| Unit | What it usually means | Why it bites |
| --- | --- | --- |
| City proper | The legal municipality | Singapore as a city-state is clean. "New York City" and "Shanghai" are not comparable to "San Francisco city" versus the Bay Area. |
| Metropolitan area | A labor-market or commuting region (US MSA, OECD functional urban area, EU metro region) | Better for economy-size comparisons. Boundaries still differ by country. |
| Urban agglomeration / urban area | The built-up lights-and-buildings footprint | Useful for density and land value. Often differs from both the legal city and the metro. |

Candidate sources for definitions and populations: [UN World Urbanization Prospects](https://population.un.org/wup/), [OECD metropolitan areas](https://www.oecd.org/en/topics/sub-issues/metropolitan-areas.html), [US Census Bureau metro and micro areas](https://www.census.gov/programs-surveys/metro-micro.html), [Eurostat metropolitan regions](https://ec.europa.eu/eurostat/web/metropolitan-regions), and national statistical offices (for Singapore, [SingStat](https://www.singstat.gov.sg/)).

Do not mix these units in one ranked column.

## 1. Population times average net worth (stock)

**Question:** If you added up a typical resident's wealth, what would the people of this city be "worth"?

**Formula (estimate):** `population × average (or median, clearly labeled) net worth per resident`

**Notes:** This is one of the two methods Balaji used as a motivating sketch for Singapore. Average (mean) net worth is pulled up by the right tail; median may be more typical and will usually be much lower. Household wealth versus per-person wealth are not the same. Residents, citizens, and daytime workers differ, which matters in places like Singapore, Dubai, and Luxembourg. Wealth data is rarely published at city level, so this will often be an estimate from regional or national figures, scaled with care, and labeled as such.

**Candidate sources:** [UBS Global Wealth Report](https://www.ubs.com/global/en/wealthmanagement/insights/global-wealth-report.html) (national wealth, sometimes with some regional detail), Federal Reserve [Distributional Financial Accounts](https://www.federalreserve.gov/releases/z1/dataviz/dfa/) and [Survey of Consumer Finances](https://www.federalreserve.gov/econres/scfindex.htm) (United States), national statistical office balance sheets, and city or metro income data used only as a scaling input, never as a silent substitute for wealth.

## 2. Land area times price per unit area (stock)

**Question:** What is the headline value of the city's land (and, if you include it, the buildings)?

**Formula (estimate):** `area × representative price per square meter` (or per square foot, converted and labeled)

**Notes:** This is Balaji's second sketch. A single average price is crude. A city is a mix of central business district, residential, industrial, and land that is not for sale (parks, roads, military, conservation). Residential price indices are not the same as a complete land-and-building stock. Prefer a method that builds up from official land area plus a documented price index, or from an official or research estimate of aggregate real estate value (method 3), over a one-line average.

**Candidate sources:** national land agencies and city GIS (area), official housing and commercial property indices, [Zillow Research data](https://www.zillow.com/research/data/) (US), UK [HM Land Registry](https://www.gov.uk/government/organisations/land-registry), Singapore [URA](https://www.ura.gov.sg/) and [SLA](https://www.sla.gov.sg/), plus the aggregate sources in method 3.

## 3. Aggregate real estate value (stock)

**Question:** What is the estimated market value of the housing (and, if available, commercial) stock?

**Notes:** Closer to a real estate "market cap" than a single price times total land area. Still an estimate. Housing-only totals miss offices, retail, logistics, and public buildings. Be explicit about what is in and out.

**Candidate sources:** Zillow and other US housing-value research series, [Savills research](https://www.savills.com/research/), [MSCI real assets](https://www.msci.com/real-assets) (often licensed), [Knight Frank](https://www.knightfrank.com/research) city reports, national housing stock accounts, and academic or official papers that estimate the value of urban land (for example work associated with the [Lincoln Institute of Land Policy](https://www.lincolninst.edu/)). Paid datasets need Adam's yes before use. Prefer a public source for the MVP.

## 4. Gross metropolitan product / city GDP (flow)

**Question:** How large is the city's economy in one year?

**Notes:** This is the closest analogue to "countries by GDP." It is a flow, not a stock, so it should not be dropped into a "market cap" column without a label. It is still one of the most widely available comparable city statistics, especially for US metros and OECD metros.

**Candidate sources:** [BEA GDP by metropolitan area](https://www.bea.gov/data/gdp/gdp-metropolitan-area) (United States), OECD metropolitan GDP tables, [Eurostat metro regions](https://ec.europa.eu/eurostat/web/metropolitan-regions), and (with caution, often not fully public) Oxford Economics and Brookings Global Metro Monitor historical reports. National accounts almost never equal a single city's GDP except for city-states.

## 5. Market cap of publicly listed firms headquartered there (stock)

**Question:** If you added up the public companies that call this city home, what would that basket be worth?

**Notes:** This is the CompaniesMarketCap idea, cut by headquarters city. It is a clean, dated, market number, but it is not the value of the city. A firm can be listed in one city, headquartered in another, and earn revenue everywhere. Some huge cities will look small if their biggest employers are private, state-owned, or listed elsewhere.

**Candidate sources:** company headquarters from official filings and exchange directories, market caps from those exchanges or from a dated public snapshot, and as a reference UI (not a silent data dump) [CompaniesMarketCap](https://companiesmarketcap.com). Check license terms before bulk reuse. [SEC EDGAR](https://www.sec.gov/edgar) and other national filing systems are the source of record for headquarters when available.

## 6. Tax base and local public finances (stock or flow, depending on the series)

**Question:** What assessed property value, or what annual tax take, sits under the local government?

**Notes:** Assessed value is a stock, often stale or capped by law, and not always market value. Annual tax revenue is a flow. Both are useful on a city page. Comparability across countries is poor because fiscal systems differ.

**Candidate sources:** city comprehensive annual financial reports, assessor roll summaries, the US Census [Annual Survey of State and Local Government Finances](https://www.census.gov/programs-surveys/gov-finances.html), and equivalent national local-government finance publications.

## 7. Population times income (flow, sometimes used as a rough stock proxy)

**Question:** How large is the local income stream?

**Formula (estimate):** `population × income per capita` (or personal income for the metro, which is already a total)

**Notes:** This is easier to source than net worth but answers a different question. Do not present annual income as if it were wealth. If you ever capitalize income into a stock, the cap rate or multiplier must be shown and justified, and the result must be labeled as an estimate.

**Candidate sources:** [BEA personal income by metropolitan area](https://www.bea.gov/data/income-saving/personal-income-by-county-metro-and-other-areas), US Census / ACS, Eurostat regional accounts, and national statistical offices.

## 8. Other supporting indicators (not a default "market cap")

These can sit on a city page or as secondary sorts. They should not be the unexplained headline number.

- Night-time lights and built-up area as activity or extent proxies: [NOAA VIIRS](https://www.ngdc.noaa.gov/eog/viirs/) and related World Bank or research products
- Municipal bond market and credit ratings, where public: [MSRB EMMA](https://emma.msrb.org/) (US)
- Population growth, housing permits, and employment, from the same official statistical offices already listed

## How to pick a default ranking for the MVP

A reasonable first default is a stock measure that can be explained in one sentence, for a single, consistent city definition, even if coverage is limited. Two practical options:

1. **Aggregate real estate value** for cities where a public estimate or a documented build-up exists, because it is the closest everyday analogue to "what the place is worth."
2. **Population times a sourced wealth or income figure**, clearly labeled, for a short comparable set (for example large metros plus city-states), because it matches the interview's first sketch and is easier to explain.

Ship a method switch (or sortable columns) so GDP and public-company cap are visible without being confused with the default stock number. If coverage is too uneven for a global default, rank a smaller set honestly rather than filling gaps with unsourced guesses.

## Presentation rules

- Default currency: US dollars, with the FX date if a conversion was used
- Use consistent units (billions or trillions) and say which
- Show rank, value, method, city definition, as-of date, and a link or footnote to sources
- If two methods disagree, that is a feature. Show both and explain why
- Interview quotes belong on the methodology or about page, not in the data table
