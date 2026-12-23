---
type: "concept"
title: "Enough and the moving goalposts"
book: "psihologija-denarja-brezcasni-nauki-o-premozenju"
chapter: 3
lang: "en"
confidence: "medium"
tags: ["concept", "enough", "expectations", "simulation"]
updated: "2026-12-23"
---
# Enough and the moving goalposts

## Definition

**Enough** is the state in which more money wouldn't meaningfully improve your life, while risking more could endanger what you have ([[study/psihologija-denarja-brezcasni-nauki-o-premozenju/chapters/03-never-enough.en|ch. 3]]). **Moving goalposts** are what happens when every rise in income raises expectations too, so the feeling of "enough" never arrives.

Housel sums it up as an equation: **happiness is just results minus expectations** (*source: summary on sloww.co*). The most reliable path to more happiness is therefore often **lower expectations**, not better results.

## Simulation: income, expectations and satisfaction

> [!sim] goalposts

The model is **illustrative** (Claude's formalization, not Housel's):
- **income** I grows by a chosen percentage a year (starting at 100);
- **expectations** E (= the lifestyle you feel you need, and spend) move at speed *a* toward a **reference point**: peers × I, where peers says whom you compare yourself to (1 = people like you, 1.2 = people who earn 20 % more);
- **satisfaction** = (I − E) / I: the share of income left over above expectations;
- **savings** are a stock: dS/dt = I − E (if E > I, it's debt).

**Defaults (income +5 % a year, adaptation 0.5, peers 1):** income more than quadruples in 30 years (**447**), but satisfaction settles at only about **9 %**: expectations run just behind income.

<!-- auto:bot:goalposts:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Never enough: income, expectations and satisfaction"
  x-axis "years" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 500
  line [100, 108, 116, 125, 135, 145, 157, 169, 182, 196, 212, 228, 246, 265, 285, 308, 332, 357, 385, 415, 447]
  line [100, 102, 108, 115, 123, 132, 143, 154, 166, 178, 192, 207, 223, 241, 259, 280, 301, 325, 350, 377, 407]
```

*Lines: blue = Income (start = 100) · orange = Expectations and spending*
<!-- /auto:bot:goalposts:baseline -->

**The comparison ladder (peers 1.2):** the same income growth leaves you at **−9 %**, always short; after 30 years you're **6.1 years** of starting income in debt.

<!-- auto:bot:goalposts:ladder -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Never enough: income, expectations and satisfaction"
  x-axis "years" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 500
  line [100, 108, 116, 125, 135, 145, 157, 169, 182, 196, 212, 228, 246, 265, 285, 308, 332, 357, 385, 415, 447]
  line [100, 113, 125, 136, 147, 158, 171, 184, 199, 214, 231, 249, 268, 289, 311, 336, 362, 390, 420, 453, 488]
```

*Lines: blue = Income (start = 100) · orange = Expectations and spending*
<!-- /auto:bot:goalposts:ladder -->

**Try this:**
- Peers **0.8** (living below your means): satisfaction **27 %**, savings of **18 years** of starting income. The saving comes from expectations, not income.
- Income growth **0**: satisfaction falls to **0** and stays there. A raise feels good only until expectations catch up.

## What the model shows (and what it doesn't)

| The model shows | The model doesn't show |
|---|---|
| Income growth alone doesn't bring lasting satisfaction | That income doesn't matter (at low incomes it matters a lot) |
| Comparing upward is as powerful as growth itself | Non-financial sources of satisfaction (relationships, meaning) |
| The same income produces savings or debt depending on expectations | That expectations can be deliberately stopped |

*(Claude's assessment)*

## Analysis

**The math of the treadmill.** In the model, steady-state satisfaction at peers 1 is about g / (a + g), where g is income growth and a the speed of adaptation: 0.05 / 0.55 ≈ 9 %. So satisfaction depends on the **rate of growth**, not the level of income; when growth stops, it vanishes. That's a formal version of Housel's claim that more money doesn't help if expectations rise with it. *(Claude's assessment)*

> [!contradiction]
> Research on income and happiness isn't unanimous. The Easterlin paradox (1974) says rising national income doesn't raise happiness in the long run, which fits Housel. Kahneman and Deaton (2010) found a plateau in experienced well-being at about $75,000 a year, but Killingsworth (2021) and the joint study by Killingsworth, Kahneman and Mellers (2023) showed that for most people well-being keeps rising with the logarithm of income above that point. So income helps, but **logarithmically**, and comparison still matters. *(background)* See also Kahneman's [[study/thinking-fast-and-slow/concepts/experienced-well-being.en|experienced well-being]].

**A systems view.** Expectations are a **stock adjusting toward a moving goal**: Meadows's [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance.en|drift to low performance]] in reverse: instead of the standard drifting down, it drifts up. *(Claude's connection)*

## Self-test questions

> [!question]- How does Housel define happiness in chapter 3?
> As results minus expectations: if expectations rise as fast as results, happiness doesn't increase.

> [!question]- What does the simulation show when you compare yourself with people who earn 20 % more?
> That the same income growth leaves you with negative satisfaction (about −9 %) and in debt: comparison is as powerful as income growth.

> [!question]- What does steady-state satisfaction depend on in the model?
> On the rate of income growth relative to the speed at which expectations adapt (about g / (a + g)), not on the level of income; when growth stops, satisfaction disappears.

## Links

- **In this book:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/rich-vs-wealthy.en|rich vs. wealthy]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/man-in-the-car.en|man in the car paradox]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/saving-without-a-goal.en|saving without a goal]].
- **Guides:** [[study/thinking-fast-and-slow/concepts/experienced-well-being.en|Experienced well-being]] (Kahneman), [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance.en|Drift to low performance]] (Meadows).

## Reliability

**Medium.** The equation and concept come from the book; the model and figures are Claude's illustration; the income-happiness research is background.
