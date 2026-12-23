---
type: "concept"
title: "Compounding and time"
book: "psihologija-denarja-brezcasni-nauki-o-premozenju"
chapter: 4
lang: "en"
confidence: "medium"
tags: ["concept", "compounding", "time", "simulation"]
updated: "2026-12-23"
---
# Compounding and time

## Definition

**Compounding** is growth in which returns are added to the principal and earn returns themselves the following year. Wealth is a **stock**, returns an **inflow** proportional to the stock: a [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing loop]]. Housel stresses that the most powerful variable in compounding is **time**, not returns ([[study/psihologija-denarja-brezcasni-nauki-o-premozenju/chapters/04-compounding.en|ch. 4]]).

The rule of 72 *(background)*: wealth doubles in roughly 72 / return (%) years; at 6 % in 12 years, at 9 % in 8.

## Simulation: when you start and how long you stay

> [!sim] compound

The model is **illustrative** (Claude's, not Housel's): from age 20 you invest a chosen amount every year until you stop (by default at 65); the investments compound at a chosen real return until age 80, with no withdrawals.

**Defaults (5,000 € a year from 20 to 65, 6 % real):** you put in **225 thousand** and have **1,152 thousand** at 65. Leave it invested to 80 without adding a cent and it grows to **2,829 thousand**: **59 %** of the final sum appears after 65, as with Buffett.

<!-- auto:bot:compound:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Compounding: when you start and how long you stay"
  x-axis "years after age 20" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 3000
  line [0, 16.4, 36, 59.6, 87.7, 121, 162, 210, 268, 337, 419, 518, 637, 779, 948, 1152, 1378, 1650, 1975, 2363, 2829]
  line [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 225, 225, 225, 225, 225]
```

*Lines: blue = Wealth (thousand €) · orange = Money you put in (thousand €)*
<!-- /auto:bot:compound:baseline -->

**Starting 10 years later (at 30):** you put in 175 thousand, only 22 % less, but at 65 you have **595 thousand**, barely half. The first ten years are worth more than the last twenty.

<!-- auto:bot:compound:late -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Compounding: when you start and how long you stay"
  x-axis "years after age 20" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 2000
  line [0, 0, 0, 0, 10.6, 29.1, 51.2, 77.7, 109, 147, 193, 247, 312, 390, 483, 595, 712, 852, 1020, 1221, 1462]
  line [0, 0, 0, 0, 10, 25, 40, 55, 70, 85, 100, 115, 130, 145, 160, 175, 175, 175, 175, 175, 175]
```

*Lines: blue = Wealth (thousand €) · orange = Money you put in (thousand €)*
<!-- /auto:bot:compound:late -->

**Try this:**
- Save only from 20 to 40: you put in **100 thousand** and have **862 thousand** at 65, more than someone who saved from 30 to 65 (**175 thousand** in, **595 thousand**). Time beats amount.
- Set the return to **3 %**: the same savings give only **476 thousand** at 65. Returns count, but time counts at least as much.

## What the model shows (and what it doesn't)

| The model shows | The model doesn't show |
|---|---|
| Early contributions have the most time to grow | Fluctuations and crashes (see [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/survival.en|survival]]) |
| Most of the final sum appears in the last decades | Taxes, fund costs, inflation above the assumption |
| Late investing is hard to make up with bigger amounts | That a 6 % real return is guaranteed |

*(Claude's assessment)*

## Analysis

**Why Buffett wasn't "done" at 65.** With compounding, most of the absolute growth happens in the last period, so an **interruption** (panic selling, ruin, withdrawing early) is the most expensive mistake. Charlie Munger: "The first rule of compounding: never interrupt it unnecessarily" *(background)*. That's the bridge to Housel's chapter 5. *(Claude's connection)*

**Compounding works against you too.** The same mechanism applies to debt (interest on interest on credit cards) and to costs: a fund with fees one percentage point higher a year eats roughly a third of the final value of a lump sum over 40 years (0.99⁴⁰ ≈ 0.67). *(Claude's assessment)*

**Link to Pinker.** People over-discount the future (hyperbolic [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/temporal-discounting.en|temporal discounting]]), so compounding is doubly invisible: it's far away and grows nonlinearly. *(Claude's connection)*

## Self-test questions

> [!question]- Why is compounding a reinforcing loop?
> Because returns (the inflow) are proportional to wealth (the stock): more wealth produces more returns, which produce more wealth.

> [!question]- What does the simulation show about starting to save at 30 instead of 20?
> That you put in only 22 % less but have almost half as much at 65 (595 instead of 1,152 thousand): the first ten years are the most valuable.

> [!question]- What does Munger's rule of compounding mean?
> That you should never interrupt compounding unnecessarily, because most of the absolute growth comes at the end.

## Links

- **In this book:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/survival.en|survival]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/volatility-fee.en|volatility is a fee]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/tails.en|tail events]].
- **Guides:** [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]], [[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] (Meadows), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/temporal-discounting.en|Temporal discounting]] (Pinker).

## Reliability

**Medium.** The concept and the emphasis on time come from the book; the model and figures are Claude's illustration.
