---
type: "concept"
title: "Survival: staying in the game"
book: "psihologija-denarja-brezcasni-nauki-o-premozenju"
chapter: 5
lang: "en"
confidence: "medium"
tags: ["concept", "survival", "leverage", "ruin", "tool"]
updated: "2026-12-23"
---
# Survival: staying in the game

## Definition

**Survival** means no event can knock you out of the game: no forced selling in a downturn, no bankruptcy, no job loss without a cushion. Housel ranks it above returns: what makes the biggest difference is the ability to stick around for a long time without being wiped out or forced to give up ([[study/psihologija-denarja-brezcasni-nauki-o-premozenju/chapters/05-staying-wealthy.en|ch. 5]]; [collabfund.com, 2022](https://collabfund.com/blog/getting-wealthy-vs-staying-wealthy/)). In the 2018 essay he quotes Buffett, "In order to succeed, you must first survive", and Taleb, "You can be risk loving and yet completely averse to ruin" ([collabfund.com, 2018](https://collabfund.com/blog/the-psychology-of-money/)).

## Tool: leverage and ruin

> [!sim] ruin

The tool simulates 2,000 investors over 30 years in the same market (7 % a year on average, volatility 16 %, a 5 % chance each year of a 35 % crash). Borrowing costs 3 %. Anyone who hits zero is out for good. The table compares levels of leverage.

**Defaults (seed 1):**

| Leverage | Median result | Average result | Ruined |
|---|---|---|---|
| 1× | 3.1× | 4.8× | 0 % |
| 1.5× | 2.3× | 6.7× | 1 % |
| 2× | 1.0× | 8.9× | 15 % |
| 3× | 0 | 19.2× | 58 % |

With leverage **the average rises while the median falls**: the average is carried by a few lucky survivors, while the typical investor loses. That's exactly Housel's difference between "getting wealthy" (the average) and "staying wealthy" (your only outcome).

**Try this:**
- Set the crash chance to 0: 2× leverage looks smart (median 6.2× vs 5.6×). That's the world the leveraged investor imagines; even there, 3× ruins a fifth through ordinary volatility.
- Raise the crash size to 50 %: at 2× leverage any crash wipes you out.

## What the tool shows (and what it doesn't)

| It shows | It doesn't show |
|---|---|
| Ruin is irreversible, so the average hides it | Margin calls before zero (in reality you're out sooner) |
| Median and average diverge with leverage | Psychological ruin: panic selling without leverage |
| Leverage only makes sense in a world without crashes | The optimal leverage for your situation |

*(Claude's assessment)*

## Analysis

**Ergodicity and the Kelly criterion.** When ruin is possible, what matters isn't the expected return but **the growth one person experiences over time** (the geometric mean). For log growth the optimal Kelly fraction is roughly μ / σ² *(background)*; any more leverage lowers long-run growth even as it raises the average. Housel gets there without a formula, by wanting to be financially unbreakable. *(Claude's connection)*

**Psychological ruin.** For most people the threat isn't leverage but **selling at the bottom**: an investor with no debt who sells everything in a 40 % fall and never buys back is just as much out of the game. Room for error (cash, low fixed costs) protects you from your own emotions too. *(Claude's assessment)*

**Long-Term Capital Management (1998).** A classic case: a fund with two Nobel laureates and leverage of about 25 : 1 *(background)* had models that got the average right but not the tail; it lost $4.6 billion in a few weeks *(background)*. *(Claude's connection)*

## Self-test questions

> [!question]- Why does Housel rank survival above returns?
> Because compounding needs time, and time needs survival: ruin ends compounding for good, while a low return only slows it.

> [!question]- What happens to the average and the median in the tool as you raise leverage?
> The average rises (a few lucky survivors get very rich) while the median falls and the share ruined grows: the typical investor is worse off.

> [!question]- What does Taleb's line "you can be risk loving and yet completely averse to ruin" mean?
> That you can accept volatility and risk for higher returns, but never on a scale that could knock you out of the game for good.

## Links

- **In this book:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/studies/livermore-and-germansky.en|Livermore and Germansky]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/room-for-error.en|room for error]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/compounding.en|compounding]].
- **Guides:** [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] (Meadows), [[study/thinking-fast-and-slow/practices/risk-policies.en|Risk policies]] (Kahneman).

## Reliability

**Medium.** The concept and quotes are from the sources; the tool and figures are Claude's illustration.
