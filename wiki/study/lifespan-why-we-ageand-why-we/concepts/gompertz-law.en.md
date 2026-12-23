---
type: "concept"
title: "The Gompertz law"
book: "lifespan-why-we-ageand-why-we"
chapter: 3
lang: "en"
confidence: "high"
tags: ["concept", "Gompertz", "mortality", "simulation"]
updated: "2026-12-23"
---
# The Gompertz law

## Definition

In 1825 the British actuary **Benjamin Gompertz** noticed that adult mortality rises **exponentially** with age: in humans the probability of dying within a year doubles roughly every **eight years** (from about age 30 on) *(background)*. In 1860 William Makeham added a constant term for deaths that don't depend on age (accidents, infections). The Gompertz–Makeham law:

**h(a) = A + B · e^(g·a)**, where g = ln 2 / D and D is the doubling time.

The law is the mathematical core of Sinclair's "whack-a-mole" argument in [[study/lifespan-why-we-ageand-why-we/chapters/03-overlooked-epidemic.en|chapter 3]].

## Simulation: cure a disease or slow aging?

> [!sim] gompertz

The model is **illustrative** (Claude's): A = 0.0005 per year, B = 0.00004, D = 8 years. A "cure" reduces the age-related part of mortality by a chosen share at every age; "slowing" slows biological aging (reduces the rate at which e^(g·a) grows).

**Default:** life expectancy about **80.4** years, median age at death **83.8**, **31 %** reach 90.

<!-- auto:bot:gompertz:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Why curing one disease adds little: the Gompertz law"
  x-axis "age (years)" [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]
  y-axis "" 0 --> 100
  line [100, 99.7, 99.3, 98.9, 98.5, 97.9, 97.2, 96.3, 94.8, 92.7, 89.3, 84.1, 76.2, 64.7, 49.2, 31.1, 14.4, 3.94, 0.44, 0.01, 0]
  line [0, 5.99, 12, 17.9, 23.8, 29.7, 35.6, 41.4, 47.1, 52.8, 58.2, 63.4, 68.3, 72.5, 76, 78.4, 79.7, 80.2, 80.3, 80.4, 80.4]
```

*Lines: blue = Still alive (%) · orange = Expected years lived so far*
<!-- /auto:bot:gompertz:baseline -->

**Curing a quarter of age-related deaths (roughly cancer):** only **83.5** years (+3.1). Half (cancer and heart disease): **88.0**.

<!-- auto:bot:gompertz:cure -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Why curing one disease adds little: the Gompertz law"
  x-axis "age (years)" [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]
  y-axis "" 0 --> 100
  line [100, 99.7, 99.3, 99, 98.6, 98.1, 97.5, 96.7, 95.5, 93.8, 91.2, 87.1, 80.8, 71.4, 58.1, 41.2, 23.1, 8.74, 1.7, 0.11, 0]
  line [0, 5.99, 12, 17.9, 23.8, 29.7, 35.6, 41.4, 47.2, 52.9, 58.4, 63.8, 68.9, 73.4, 77.4, 80.4, 82.3, 83.2, 83.5, 83.5, 83.5]
```

*Lines: blue = Still alive (%) · orange = Expected years lived so far*
<!-- /auto:bot:gompertz:cure -->

**Slowing aging by 20 % from birth:** **96.5** years, **71 %** reach 90.

<!-- auto:bot:gompertz:slow -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Why curing one disease adds little: the Gompertz law"
  x-axis "age (years)" [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]
  y-axis "" 0 --> 100
  line [100, 99.7, 99.3, 99, 98.6, 98.1, 97.6, 96.9, 96.1, 95.1, 93.6, 91.5, 88.7, 84.6, 79, 71.2, 61, 48.3, 33.9, 19.9, 8.86]
  line [0, 5.99, 12, 17.9, 23.8, 29.7, 35.6, 41.4, 47.2, 53, 58.6, 64.2, 69.6, 74.8, 79.7, 84.3, 88.2, 91.5, 94, 95.6, 96.5]
```

*Lines: blue = Still alive (%) · orange = Expected years lived so far*
<!-- /auto:bot:gompertz:slow -->

| Scenario | Life expectancy | Reach 90 |
|---|---|---|
| baseline | 80.4 | 31 % |
| cure 25 % | 83.5 | 41 % |
| cure 50 % | 88.0 | 54 % |
| slow 20 % from birth | 96.5 | 71 % |
| slow 20 % from 40 | 87.5 | 53 % |
| slow 20 % from 60 | 83.5 | 42 % |

## Analysis

**Why a cure adds little.** Reducing B by a share f shifts the mortality curve by ln(1/(1−f)) / g years. With f = 0.25 and D = 8 that's 3.3 years: exponential growth quickly "catches up" with the reduction. It's the same logic as [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/compounding.en|compounding]] (Housel), only reversed: a small difference in the **rate** of growth beats a large difference in the starting point. *(Claude's connection)*

**Why the start matters.** Slowing from age 60 adds as much as curing cancer, because most biological aging is already behind us by then. Anti-aging interventions would be most effective in the young, where proving an effect is hardest (too few deaths in trials). *(Claude's assessment)*

**Limits of the law.** After about 100 the rise in mortality slows (a **mortality plateau**), though the plateau's existence is disputed because of errors in age data *(background)*. The doubling time is surprisingly similar across populations; differences between countries lie mainly in B. *(background)*

## Self-test questions

> [!question]- What does the Gompertz law say?
> That adult mortality rises exponentially: the probability of dying within a year doubles roughly every eight years.

> [!question]- How many years does curing a disease that causes a quarter of age-related deaths add, and why so few?
> About 3 years (3.1 in the simulation); because exponential growth catches up with a quarter reduction in mortality within ln(4/3)/ln 2 · 8 ≈ 3.3 years.

> [!question]- Why does slowing aging by 20 % from age 60 add less than from birth?
> Because by 60 most biological aging is already behind us; the effect has fewer years to act on.

## Links

- **In this book:** [[study/lifespan-why-we-ageand-why-we/concepts/aging-as-disease.en|aging as a disease]], [[study/lifespan-why-we-ageand-why-we/concepts/healthspan.en|healthspan]].
- **Guides:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/compounding.en|Compounding]] (Housel), [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] (Meadows).

## Reliability

**High** for the law and Olshansky (background); the simulation is an illustration with checked figures.
