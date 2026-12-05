# Vision

## One-line

Rank cities the way markets already rank coins, companies, people, and countries: one comparable number, with the method and sources in the open.

## Why this exists

Adam watched Balaji Srinivasan, in conversation with Nikhil Kamath, talk through how you might value a city. Balaji's point was not that there is already a precise, official "market cap" for Singapore or Dubai. It was that cities can be thought about in the same quantitative way as companies and currencies, which makes "starting a new city" feel like a thing you can actually plan, rather than a metaphor.

citymarketcap takes that idea and turns it into a public leaderboard. If Forbes can rank people, CoinMarketCap can rank coins, CompaniesMarketCap can rank firms, and GDP tables can rank countries, a city list should exist too. The work is to make the number honest: sourced, dated, and explicit about what "a city" means.

## What "value" means here

There is no single official market cap for a city. Different methods answer different questions:

- How rich are the people who live there?
- How valuable is the land and the buildings?
- How large is the local economy (output per year, not a stock of wealth)?
- How much public-company value is headquartered there?
- What tax base can the local government draw on?

The product should let people see more than one method, pick a default for the main ranking, and never pretend a flow (GDP) is the same thing as a stock (wealth or real estate value). The methodology page is part of the product, not a footnote.

## Related work in this folder

Adam already ships [countriesmarketcap.com](https://countriesmarketcap.com) (repo: [adamtpang/countriesmarketcap.com](https://github.com/adamtpang/countriesmarketcap.com)). That site ranks countries by estimated national net wealth, plus GDP, debt-to-GDP, and population. citymarketcap should feel like a sibling, not a copy, and it must not reuse those country figures as city figures.

## What this is not

- Not a claim that a city can be bought or sold at the number on the page
- Not a network-state advocacy site, even though the interview that sparked it goes there
- Not a place to publish unsourced "trillion dollar city" headlines
- Not a private data room or a paid terminal, at least not for the MVP

## Success for the first version

A visitor can open citymarketcap.vercel.app, understand the default ranking in a few seconds, click a city, see the inputs and sources, and open a methodology page that explains why two methods disagree.
