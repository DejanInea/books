---
type: "concept"
title: "Distance traveled"
book: "hidden-potential-the-science-of-achieving"
chapter: 0
lang: "en"
confidence: "high"
tags: ["concept", "potential", "late-bloomers"]
updated: "2026-12-22"
---
# Distance traveled

## Definition

**Potential** is the capacity to progress; it's measured by the **distance traveled** from the starting point, not by the height someone reaches at a given moment. "Potential is not a matter of where you start, but of how far you travel. We need to focus less on starting points and more on distance traveled" ([[study/hidden-potential-the-science-of-achieving/chapters/00-prologue.en|prologue]]).

The **cardinal error** in assessing potential is focusing on starting points, on the abilities that are immediately visible. If we judge people only by what they can do on day one, their potential remains hidden.

## Two separate variables

| | What it is | What drives it | How we see it |
|---|---|---|---|
| **Starting point** (level) | Where you are today | Prior knowledge, exposure, resources, partly heredity | A test, a snapshot, a CV |
| **Rate of progress** (slope) | How fast you grow | Opportunity, motivation, character skills, scaffolding | Only over time: several measurements, a direction |

The prologue cites research finding that mastering a new concept takes seven or eight practice sessions; students who needed fewer didn't learn faster, they started with more knowledge. The difference was in the **starting point**, not the **slope**. → [[study/hidden-potential-the-science-of-achieving/studies/bloom-talent.en|Bloom's 120]]

## Simulation: head start or learning rate

> [!sim] headstart

The model is simple: skill approaches a ceiling of 100; each year a fixed share of the remaining gap closes (the learning rate). The numbers are illustrative.

**Default:** A starts at 60 with a rate of 0.05, B at 10 with a rate of 0.15. B overtakes A after about 8 years; after 30 years A is at 91, B at 99.

<!-- auto:bot:headstart:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Head start or learning rate: who ends up ahead?"
  x-axis "years" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 100
  line [60, 62.9, 65.6, 68.1, 70.4, 72.5, 74.5, 76.4, 78.1, 79.7, 81.1, 82.5, 83.8, 84.9, 86, 87, 88, 88.8, 89.6, 90.4, 91.1]
  line [10, 28.2, 42.7, 54.3, 63.5, 70.9, 76.8, 81.5, 85.2, 88.2, 90.6, 92.5, 94, 95.2, 96.2, 97, 97.6, 98.1, 98.5, 98.8, 99]
```

*Lines: blue = A: early star · orange = B: late bloomer*
<!-- /auto:bot:headstart:baseline -->

**Same rate (0.10):** B never overtakes, but the gap shrinks from 50 points to 18 after ten years and 2.5 after thirty. This is the shape Grant describes for Chetty's data (the kindergarten test advantage faded) and for chess (intelligence helps novices but hardly matters for advanced players).

<!-- auto:bot:headstart:sameRate -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Head start or learning rate: who ends up ahead?"
  x-axis "years" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 100
  line [60, 65.6, 70.4, 74.5, 78.1, 81.1, 83.8, 86, 88, 89.7, 91.1, 92.3, 93.4, 94.3, 95.1, 95.8, 96.4, 96.9, 97.3, 97.7, 98]
  line [10, 22.6, 33.4, 42.7, 50.7, 57.6, 63.5, 68.6, 73, 76.7, 80, 82.8, 85.2, 87.3, 89, 90.6, 91.9, 93, 94, 94.8, 95.6]
```

*Lines: blue = A: early star · orange = B: late bloomer*
<!-- /auto:bot:headstart:sameRate -->

## Why early advantages fade *(Claude's explanation)*

1. **Ceiling effects:** in domains with limited scope (basic arithmetic, reading), others catch up with the leader.
2. **Accumulated practice:** in chess it takes over 20,000 hours to become a master and 30,000 for grandmaster; over that distance proactivity, discipline and determination decide, not the speed of first understanding.
3. **Regression to the mean:** early measurements are noisy; extremely high or low scores move toward the average when measured again.

The model has an important limit: in domains **without a ceiling** (research, art), an equal rate preserves the absolute gap. That's exactly why Grant stresses the rate so much, i.e. skills and scaffolding.

## Late bloomers

"For every Mozart who makes a big splash early, there are multiple Bachs who ascend slowly and bloom late." People who make major strides are rarely freaks of nature; they're usually **freaks of nurture** ([[study/hidden-potential-the-science-of-achieving/chapters/00-prologue.en|prologue]]).

Galenson (*Old Masters and Young Geniuses*, 2006) distinguishes "conceptual" creators who peak young (Picasso) from "experimental" ones who progress by trial and peak late (Cézanne). Grant already used this in [[books/izvirnost-kako-nekonformisti-spreminjajo-svet|Originals]]. *(background, Claude's connection)*

## Critique

- **Distance is harder to measure than level.** Estimating a slope takes at least three measurements over time and accounting for "headwinds" (obstacles); chapter 9 suggests how. → [[study/hidden-potential-the-science-of-achieving/concepts/slope-over-level.en|slope over level]]
- **Heritability of the rate.** The learning rate is partly heritable too; the book touches on this only indirectly. The practical conclusion stands, though: since starting points predict poorly, it makes more sense to watch growth when judging people. *(background)*

## Self-check questions

> [!question]- What is the "cardinal error" in assessing potential?
> Focusing on starting points, the abilities visible right away; whoever judges people by day one overlooks their potential.

> [!question]- What are "level" and "slope", and which reveals potential better?
> Level is where you are now (a snapshot), slope is how fast you're growing (the direction over time). Slope reveals potential better.

> [!question]- Why does the gap between an early star and a late bloomer shrink even at the same learning rate?
> Because skill approaches a ceiling: whoever is ahead has less room to grow, so the other's deficit shrinks (in domains with a ceiling).

> [!question]- What does "freaks of nurture" mean?
> That people who make major strides are mostly the product of opportunity, motivation and learning, not innate exceptional ability.

## Connections

- [[study/hidden-potential-the-science-of-achieving/chapters/00-prologue.en|Prologue]] · [[study/hidden-potential-the-science-of-achieving/concepts/slope-over-level.en|Slope over level (ch. 9)]] · [[study/hidden-potential-the-science-of-achieving/studies/tennessee-star.en|The kindergarten experiment]]
- [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] (TiS): opportunity → skill → more opportunity; which is why starting points aren't neutral. *(Claude's connection)*

## Confidence

**High** for the concept and quotes (prologue read). The model and the ceiling-effect explanation are Claude's.
