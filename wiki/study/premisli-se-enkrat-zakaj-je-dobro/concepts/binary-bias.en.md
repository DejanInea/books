---
type: "concept"
title: "Binary bias and complexifying"
book: "premisli-se-enkrat-zakaj-je-dobro"
chapter: 8
lang: "en"
confidence: "medium"
tags: ["concept", "polarization", "complexity", "simulation"]
updated: "2026-12-22"
---
# Binary bias and complexifying

## Definition

**Binary bias** is the tendency to compress a continuous range of views or evidence into **two categories** (*source: chapter summaries*; the term comes from Fisher and Keil's 2018 research *(background)*). **Complexifying** is Grant's antidote: you present a contested issue with several views, caveats and contingencies ([[study/premisli-se-enkrat-zakaj-je-dobro/chapters/08-charged.en|ch. 8]]).

## Four tools of complexifying

| Tool | Example *(Claude's examples after the book)* |
|---|---|
| **Range of views** | Instead of "believe / deny", six groups (Six Americas) |
| **Caveats** | "The evidence is strong for X, weaker for Y." |
| **Contingencies** | "This holds for adults; for children we don't know yet." |
| **Mixed emotions** | "I'm excited about this and also worried about…" |

## Simulation: how two camps drift apart or together

> [!sim] polarize

The model is **illustrative** (Claude's formalization). Two camps sit on a 0 to 100 opinion scale at 50 − G/2 and 50 + G/2; the gap G starts at 10 (camps at 45 and 55).
- **The push apart** grows with binary framing: 0.06 · binary · (1 − G/100). As the camps approach the extremes, the push eases off.
- **The pull together** grows with complexity and listening: 0.04 · (1 − binary) + 0.04 · listening.
- The gap grows or shrinks in proportion to itself (a reinforcing loop): G changes at a rate of G · (push − pull).

**Default (binary 0.8, no listening):** the gap grows from 10 to **15.5** in a quarter-year, to **23** in half a year and to **44** in a year, with the camps then at 28 and 72. Nobody changes their mind about facts; the two-sided frame does the work.

<!-- auto:bot:polarize:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Binary or complex: how two camps drift apart or together"
  x-axis "weeks" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 80
  line [45, 44.5, 44, 43.5, 42.9, 42.2, 41.6, 40.8, 40.1, 39.3, 38.4, 37.5, 36.6, 35.6, 34.6, 33.6, 32.6, 31.5, 30.4, 29.4, 28.3]
  line [55, 55.5, 56, 56.5, 57.1, 57.8, 58.4, 59.2, 59.9, 60.7, 61.6, 62.5, 63.4, 64.4, 65.4, 66.4, 67.4, 68.5, 69.6, 70.6, 71.7]
```

*Lines: blue = Camp A · orange = Camp B*
<!-- /auto:bot:polarize:baseline -->

**Complexified (binary 0.3, listening 0.5):** the gap shrinks to **6.6** in a quarter-year, **4.4** in half a year and **2** in a year.

<!-- auto:bot:polarize:complex -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Binary or complex: how two camps drift apart or together"
  x-axis "weeks" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 60
  line [45, 45.4, 45.8, 46.1, 46.4, 46.7, 46.9, 47.2, 47.4, 47.6, 47.8, 48, 48.1, 48.3, 48.4, 48.5, 48.6, 48.7, 48.8, 48.9, 49]
  line [55, 54.6, 54.2, 53.9, 53.6, 53.3, 53.1, 52.8, 52.6, 52.4, 52.2, 52, 51.9, 51.7, 51.6, 51.5, 51.4, 51.3, 51.2, 51.1, 51]
```

*Lines: blue = Camp A · orange = Camp B*
<!-- /auto:bot:polarize:complex -->

**Try this:**
- Keep binary at 0.8 and add listening 0.5: the gap still grows, only more slowly (**20** after a year instead of 44). Listening helps, but the frame matters as much.
- Find the tipping point: without listening, push and pull balance at around **0.4** binary. Below it, the camps converge.

## What the model says (and doesn't) *(Claude's assessment)*

| The model shows | The model doesn't show |
|---|---|
| Polarization is a **reinforcing loop**; a small difference in framing gives large differences within a year | The role of media, algorithms and political incentives in shaping the frame |
| There's a **tipping point**: below it, differences shrink on their own | That some questions really are two-sided (yes/no in a referendum) |
| Framing and listening are **separate levers** | The difference between facts and values |

## Analysis

**Fisher and Keil.** In the original research, people were given continuously distributed data but treated it as binary when drawing conclusions. They overrated differences that crossed the "good/bad" line and underrated equal differences within a category *(background)*. *(Claude's connection)*

**Affective polarization.** Research shows that in the US, opinions on policies diverged less than **hostility** toward the other side grew *(background)*. That supports Grant's thesis that the problem lies more in framing and identity than in content. *(Claude's connection)*

**Escalation in Meadows.** The simulation is a social version of the **escalation** trap: each side responds to the other and together they climb ([[study/thinking-in-systems-a-primer/traps/escalation.en|escalation]]). Meadows proposes a way out through unilateral disarmament or agreement; Grant through complexifying and listening. *(Claude's connection)*

## Self-test questions

> [!question]- What is binary bias?
> The tendency to compress a continuous range of views or evidence into two categories.

> [!question]- Which four tools of complexifying does the guide describe?
> Range of views, caveats, contingencies and mixed emotions.

> [!question]- In the "polarize" simulation, what happens if you add listening but keep a strong binary frame?
> The gap between the camps still grows, only more slowly (20 instead of 44 after a year); the frame matters as much as listening.

> [!question]- Why is polarization a reinforcing loop in the model?
> Because the gap changes in proportion to itself: a larger gap means faster further divergence, as long as the push is stronger than the pull.

## Links

- **In this book:** [[study/premisli-se-enkrat-zakaj-je-dobro/studies/difficult-conversations-lab.en|Difficult Conversations Lab]], [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/quality-listening.en|high-quality listening]], [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/rethinking-cycle.en|rethinking cycle]] (the other simulation).
- **Guides:** [[study/thinking-in-systems-a-primer/traps/escalation.en|Escalation]], [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] (Meadows).

## Reliability

**Medium.** The two concepts are from the book; the model and its numbers are Claude's illustration, and the Fisher and Keil and affective-polarization research is background.
