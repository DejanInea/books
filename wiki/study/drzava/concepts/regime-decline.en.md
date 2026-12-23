---
type: "concept"
title: "Five constitutions, five souls"
book: "drzava"
chapter: 8
lang: "en"
confidence: "high"
tags: ["concept", "constitutions", "decline", "Polybius", "simulation"]
updated: "2026-12-23"
---
# Five constitutions, five souls (Books VIII–IX)

## Overview

| Constitution | Ruling part of the soul | What it values | How it falls | Man | Rank of happiness |
|---|---|---|---|---|---|
| **Aristocracy** (kingship) | reason | wisdom | a mistake with the nuptial number, faction | aristocratic | 1 |
| **Timocracy** | spirit | honour, victory | secret greed, hoarding gold | timocratic | 2 |
| **Oligarchy** | necessary desires | wealth | insatiability; the poor and the drones | oligarchic | 3 |
| **Democracy** | all desires equally | freedom, equality | excessive freedom | democratic | 4 |
| **Tyranny** | lawless passion | (nothing: fear and power) | (it falls into nothing else) | tyrannical | 5 |

Each constitution **falls through what it takes to be the highest good**, pushed to excess (562b–c). Each type of man is the **son** of the previous one, rebelling against his father.

## Simulation: why is there no way back?

> [!sim] regimes

The model is **illustrative** (Claude's). Five stocks: the share of citizens in whose soul each part rules. In each generation some sons turn against their father's type (corruption), and more and more imitate the rising type, so each constitution takes over in turn. The city's constitution is the type with the largest share.

**Default (Plato):** timocracy takes over after about 1.7 generations, oligarchy at 3.4, democracy at 5, tyranny at 6.5; by the end 95 % of souls are tyrannical.

<!-- auto:bot:regimes:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a, #8a6d1f, #7a5c99"}}}}%%
xychart-beta
  title "The decline of constitutions (Republic VIII–IX)"
  x-axis "generations" [0, 0.8, 1.6, 2.4, 3.2, 4, 4.8, 5.6, 6.4, 7.2, 8, 8.8, 9.6, 10.4, 11.2, 12, 12.8, 13.6, 14.4, 15.2, 16]
  y-axis "" 0 --> 100
  line [100, 83.5, 46.2, 15.9, 5.74, 3.25, 2.48, 2.1, 1.82, 1.59, 1.4, 1.24, 1.1, 0.98, 0.88, 0.79, 0.71, 0.64, 0.57, 0.52, 0.47]
  line [0, 16, 49.7, 66, 44.4, 18, 7.26, 4.33, 3.48, 3.09, 2.81, 2.57, 2.33, 2.12, 1.92, 1.74, 1.57, 1.43, 1.29, 1.17, 1.07]
  line [0, 0.51, 3.94, 17.2, 45.3, 61.3, 44.3, 19.7, 8.48, 5.36, 4.64, 4.49, 4.45, 4.4, 4.34, 4.25, 4.14, 4.02, 3.88, 3.74, 3.59]
  line [0, 0.01, 0.15, 0.92, 4.34, 16.4, 41.5, 57.6, 42.3, 17, 4.79, 1.31, 0.48, 0.29, 0.25, 0.23, 0.22, 0.22, 0.21, 0.2, 0.19]
  line [0, 0, 0, 0.04, 0.22, 1.04, 4.41, 16.3, 43.9, 72.9, 86.4, 90.4, 91.6, 92.2, 92.6, 93, 93.4, 93.7, 94, 94.4, 94.7]
```

*Lines: blue = Aristocratic (reason) · orange = Timocratic (honour) · green = Oligarchic (money) · ochre = Democratic (freedom) · purple = Tyrannical (lawless desire)*
<!-- /auto:bot:regimes:baseline -->

**Philosophical education (strength 1):** the city slides into timocracy and oligarchy, but the remaining philosophers pull it back to aristocracy (around generation 7); it never reaches democracy or tyranny. This is Claude's addition: Plato thinks even the best education can't prevent the mistake with the nuptial number.

<!-- auto:bot:regimes:education -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a, #8a6d1f, #7a5c99"}}}}%%
xychart-beta
  title "The decline of constitutions (Republic VIII–IX)"
  x-axis "generations" [0, 0.8, 1.6, 2.4, 3.2, 4, 4.8, 5.6, 6.4, 7.2, 8, 8.8, 9.6, 10.4, 11.2, 12, 12.8, 13.6, 14.4, 15.2, 16]
  y-axis "" 0 --> 100
  line [100, 88.9, 71.3, 50.4, 32.9, 23.1, 20.6, 23.5, 30.2, 38.1, 44.4, 46.4, 43.8, 38.5, 33, 29.5, 28.7, 30.4, 33.6, 37.1, 39.6]
  line [0, 10.8, 27.2, 44.9, 54.6, 49.2, 33, 19.5, 13.8, 13.5, 16.7, 22.5, 29.4, 35.2, 37.3, 34.8, 29.4, 24.4, 21.6, 21.1, 22.6]
  line [0, 0.31, 1.48, 4.5, 11.7, 25.4, 40.1, 42.7, 32.3, 20.3, 12.9, 9.93, 9.86, 12.2, 16.6, 22.1, 26.2, 26.8, 24.1, 20.4, 17.4]
  line [0, 0.01, 0.05, 0.21, 0.71, 2.15, 5.9, 13.2, 21.1, 23.3, 19.4, 14, 9.98, 7.8, 7.17, 7.87, 9.69, 12, 13.6, 13.7, 12.4]
  line [0, 0, 0, 0.01, 0.04, 0.13, 0.4, 1.12, 2.62, 4.78, 6.6, 7.24, 6.95, 6.38, 5.94, 5.77, 5.93, 6.41, 7.12, 7.77, 8.05]
```

*Lines: blue = Aristocratic (reason) · orange = Timocratic (honour) · green = Oligarchic (money) · ochre = Democratic (freedom) · purple = Tyrannical (lawless desire)*
<!-- /auto:bot:regimes:education -->

**Polybius' cycle (30 %/generation):** tyranny falls, rule by the best is restored and the sequence starts again (timocracy and oligarchy return around generation 11).

<!-- auto:bot:regimes:cycle -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a, #8a6d1f, #7a5c99"}}}}%%
xychart-beta
  title "The decline of constitutions (Republic VIII–IX)"
  x-axis "generations" [0, 0.8, 1.6, 2.4, 3.2, 4, 4.8, 5.6, 6.4, 7.2, 8, 8.8, 9.6, 10.4, 11.2, 12, 12.8, 13.6, 14.4, 15.2, 16]
  y-axis "" 0 --> 100
  line [100, 83.5, 46.2, 15.9, 5.76, 3.35, 2.99, 4.13, 8.18, 15.9, 24.4, 29.7, 29.7, 25.2, 19.6, 15.6, 13.9, 14, 15.2, 17.4, 20.3]
  line [0, 16, 49.7, 66, 44.4, 18, 7.31, 4.52, 4.17, 5.18, 7.94, 13.2, 20.9, 28.7, 31.9, 27.8, 19.6, 12.7, 9.05, 7.81, 8.21]
  line [0, 0.51, 3.94, 17.2, 45.3, 61.3, 44.3, 19.4, 7.88, 4.49, 3.86, 4.5, 6.53, 10.9, 18.8, 29.6, 38.5, 40.1, 34.2, 26, 19.5]
  line [0, 0.01, 0.15, 0.92, 4.35, 16.4, 41.8, 59.6, 49.5, 26.9, 11.9, 5.43, 3.02, 2.32, 2.69, 4.32, 7.9, 13.7, 20, 23, 21]
  line [0, 0, 0, 0.04, 0.19, 0.89, 3.63, 12.3, 30.3, 47.6, 52, 47.2, 39.9, 32.9, 27, 22.7, 20, 19.5, 21.5, 25.8, 31]
```

*Lines: blue = Aristocratic (reason) · orange = Timocratic (honour) · green = Oligarchic (money) · ochre = Democratic (freedom) · purple = Tyrannical (lawless desire)*
<!-- /auto:bot:regimes:cycle -->

## What the model shows and what it doesn't

- **Speed doesn't change the order:** at 3 % corruption tyranny arrives in generation 8.9, at 25 % in 4.8, but the order stays. Plato's claim is about **logic**, not time.
- **Tyranny is an absorbing state:** in Plato there is no way out of it; that's why Book IX is a verdict, not a continuation of the story.
- **The model knows no history:** Aristotle objected that constitutions change in every direction (*Politics* V, 12) *(background)*.

## Analysis

**Meadows and decline.** Each constitution is a **reinforcing loop** that runs away without a balancing loop (more honour → more war → more plunder → more greed). Meadows would say Plato's city lacks feedback that would correct the rulers' mistake; the only balancing loop is education ([[study/thinking-in-systems-a-primer/index.en|Thinking in Systems]]). *(Claude's connection)*

**Diamond and collapse.** *Collapse* looks for the causes of collapse in the environment and in the decisions of elites; Plato looks for them in the **souls** of the rulers. Both agree that elites who insulate themselves from consequences speed up the fall ([[books/propad-civilizacij-kako-druzbe-izberejo-pot|Collapse]]). *(Claude's connection)*

## Self-test questions

> [!question]- Why does each constitution fall?
> Through what it takes to be the highest good, pushed to excess: honour, wealth, freedom.

> [!question]- Which part of the soul rules the oligarchic man, and which the democratic?
> In the oligarchic man the necessary desires (money, saving); in the democratic man all desires equally, necessary and unnecessary.

> [!question]- What does changing the speed of corruption show in the simulation?
> That speed changes only when tyranny arrives, not the order of the constitutions.

> [!question]- How does Polybius' cycle differ from Plato's sequence?
> In Polybius the sequence repeats in a cycle (tyranny falls and it starts again); in Plato tyranny is the end state.

## Links

- **In this book:** [[study/drzava/chapters/08-decline-of-regimes.en|Book VIII]], [[study/drzava/concepts/tripartite-soul.en|the three parts of the soul]] (image-of-the-soul tool), [[study/drzava/concepts/tyrannical-soul.en|the tyrannical soul]], [[study/drzava/concepts/democracy-critique.en|the critique of democracy]].
- **Library:** [[study/thinking-in-systems-a-primer/index.en|Thinking in Systems]] (Meadows), [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Collapse]] (Diamond).

## Reliability

**High** for Plato's sequence; the model and its numbers are Claude's illustration.
