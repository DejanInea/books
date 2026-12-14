---
type: "leverage-point"
title: "12. Numbers"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "parameters"]
updated: "2026-12-14"
---
# 12. Numbers: constants and parameters

> [!abstract] What it is
> **Parameters**: the numbers that set the size of flows and the levels of goals: subsidies, taxes, standards, budgets, interest rates, speed limits, staffing levels. Meadows puts them at the **bottom** of her list: they get almost all of our attention, but they rarely change how a system behaves.

## In plain language

Most public debate is about numbers: should the tax be 20 % or 22 %, the budget up 3 % or 5 %, the minimum wage 1,000 or 1,100? These things matter to the people affected, but they leave the **structure** of the system untouched: the same stocks, the same loops, the same goals, the same people deciding. A system that behaved badly at 20 % usually behaves badly at 22 % too, just a bit more or less so.

Meadows' image: putting effort into parameters is often like rearranging the deck chairs on the Titanic. Numbers are where people feel they're doing something, because numbers are easy to change and easy to argue about.

## Why it sits at the bottom of the list

- **Parameters don't change the behavior type.** Exponential growth stays exponential, oscillation stays oscillation, overshoot stays overshoot; only the timing and size change.
- **Systems tend to be insensitive to most parameters.** The feedback loops compensate: if you raise one number, the loops pull other things back.
- **Exception:** a parameter matters when it pushes the system across a threshold that switches loop dominance, or when it changes one of the higher leverage points: the size of a buffer (#11), the length of a delay (#9), the gain of a loop (#7, for example an interest rate in a reinforcing loop).

## Examples

| Area | Parameter change | What it does / doesn't do |
|---|---|---|
| **Personal** | Saving 10 % instead of 8 % | helps a little; the habits behind spending don't change |
| **Work** | A 5 % higher sales target | more pressure, same system; may trigger [[study/thinking-in-systems-a-primer/traps/rule-beating.en|rule beating]] |
| **Society** | Raising a pollution fine slightly | as long as paying is cheaper than changing, nothing changes |
| **Environment** | A slightly larger fishing quota or a slightly smaller one | shifts the timing of collapse, unless it crosses the sustainability threshold |
| **Technology** | Doubling a timeout | hides a problem rather than fixing it |

## In the models

The oil company model shows how weak a parameter can be. Even **four times** as much oil only moves the peak about 14 years later; the shape (growth, peak, decline) stays the same.

<!-- auto:bot:nonrenewable:quadruple -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Non-renewable resource: oil company capital + oil"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [5, 8.16, 13.3, 21.5, 34.3, 53.3, 79.4, 110, 133, 130, 94.6, 51.9, 25.7, 13.4, 7.52, 4.48, 2.82, 1.86, 1.27, 0.89, 0.64]
  line [5, 8.22, 13.5, 22, 35.4, 56.3, 87, 128, 176, 213, 218, 187, 146, 114, 88.7, 69, 53.8, 41.9, 32.6, 25.4, 19.8]
```

*Lines: blue = Extraction (units/yr) · orange = Capital (rigs)*
<!-- /auto:bot:nonrenewable:quadruple -->

> [!sim] nonrenewable
> Interactive: [Non-renewable resource](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/nonrenewable). Change the resource size: the timing moves, the pattern doesn't.

## Pitfalls

- **Endless parameter fights.** Political conflict often concentrates on numbers precisely because they don't threaten the structure.
- **Mistaking a threshold for a parameter.** Near a tipping point (fish stock, pasture), a small number change *can* change everything. Know where the thresholds are.

## Going deeper

**Sensitivity analysis.** System dynamics modellers routinely find that model behavior is robust to most parameter changes and sensitive to a few: those that affect loop gains, delays or thresholds. That is the technical basis of Meadows' ranking. *(background)*

**Meadows' own caution.** She presents the list as tentative and the ranking as approximate; she also stresses that parameters can become leverage points when they interact with higher-level structure. *(⚠️ check wording)*

**In this library** *(Claude's connections)*: [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott): states can easily see and adjust numbers (tax rates, quotas) and tend to mistake them for control over the much richer system underneath.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers.en|#11 Buffers]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity.en|Nonlinearity]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- Why are parameters a weak leverage point?
> They change the size and timing of behavior but not its type; the loops and goals stay the same.

> [!question]- When can a parameter become a strong leverage point?
> When it crosses a threshold that shifts loop dominance, or changes a delay, buffer or loop gain.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - The "deck chairs on the Titanic" image and her examples (I believe the US federal budget debate). Check.
