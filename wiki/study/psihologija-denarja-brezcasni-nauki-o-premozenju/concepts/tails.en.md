---
type: "concept"
title: "Tail events"
book: "psihologija-denarja-brezcasni-nauki-o-premozenju"
chapter: 6
lang: "en"
confidence: "medium"
tags: ["concept", "tails", "power-law", "diversification", "tool"]
updated: "2026-12-23"
---
# Tail events

## Definition

**Tail events** are rare, extreme outcomes at the ends of a distribution. Housel argues that in money, business and culture **tails drive everything**: a rare few companies, decisions or days produce most outcomes, and most attempts produce nothing ([[study/psihologija-denarja-brezcasni-nauki-o-premozenju/chapters/06-tails.en|ch. 6]]; [collabfund.com](https://collabfund.com/blog/tails-you-win/)).

## Tool: a few companies make almost all the return

> [!sim] tails

The tool creates 3,000 companies held for decades; each ends at a random multiple of its starting value (a lognormal distribution). The parameters are calibrated so that **40 %** of companies lose at least 70 % (as in J.P. Morgan's Russell 3000 data) and the average company multiplies by a chosen factor.

**Defaults (seed 1):** the top **7 %** of companies produce about **89 %** of all gains. The index (all companies, equally weighted) multiplies by **8.6×**, but a typical portfolio of **10 random stocks** only by **3.5×**; only **a quarter** of such portfolios beat the index.

**Try this:**
- Raise the portfolio to **100** companies: the typical result rises to **7.1×**, close to the index. Diversification makes sure you own the tails.
- Lower the share of big losers to **20 %**: the top 7 % now produce 72 % of gains; tails matter less.

## What the tool shows (and what it doesn't)

| It shows | It doesn't show |
|---|---|
| The average (the index) is far above the typical outcome | The real distribution (a power-law tail is even fatter) |
| A small portfolio mostly misses the winners | Skill in picking (the tool picks at random) |
| Diversification raises the **typical** outcome, not just lowers risk | Market-cap weighting, taxes, costs |

*(Claude's assessment)*

## Analysis

**Why the typical portfolio does badly.** In a skewed distribution the **median** is far below the **mean**. A small random sample will most likely contain mostly typical companies and no exceptional winner. That's one reason most active managers lag the index over the long run (S&P SPIVA reports *(background)*): not necessarily from lack of skill, but because concentrated portfolios miss the tails more often. *(Claude's assessment)*

**Tails in time.** The same holds for trading days: miss a handful of the best days in a decade and returns drop sharply, and the best days often come right after the worst *(background)*. That's a practical reason Housel stresses holding on in a panic. *(Claude's connection)*

**Kahneman: rare events.** Kahneman's [[study/thinking-fast-and-slow/biases/rare-events.en|rare events]] shows that people either ignore rare events or overweight them; with stock-market tails, often both: we overrate our chance of picking the next Apple and underrate that most of our picks will fail. *(Claude's connection)*

## Self-test questions

> [!question]- What does "tails drive everything" mean?
> That a rare few extreme outcomes (companies, decisions, days) produce most of the overall result, while most attempts produce little or nothing.

> [!question]- Why does a typical ten-stock portfolio do worse than the index in the tool?
> Because the distribution is skewed: most of the return comes from a rare few companies, which a small random portfolio most likely doesn't contain.

> [!question]- What did Bessembinder (2018) show?
> That all the US stock market's net wealth creation above Treasury bills since 1926 came from 4 % of stocks.

## Links

- **In this book:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/luck-and-risk.en|luck and risk]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/volatility-fee.en|volatility is a fee]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/practices/money-rules.en|my money rules]].
- **Guides:** [[study/thinking-fast-and-slow/biases/rare-events.en|Rare events]] (Kahneman), [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|Success to the successful]] (Meadows).

## Reliability

**Medium.** The statistics are from Housel's essay; the tool and distribution are Claude's simplification.
