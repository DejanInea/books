---
type: "concept"
title: "Regression to the mean"
book: "thinking-fast-and-slow"
chapter: 17
lang: "en"
confidence: "high"
tags: ["concept", "regression", "correlation", "chance", "statistics"]
updated: "2026-12-23"
---
# Regression to the mean

## Definition

Whenever two measures aren't perfectly related (correlation r < 1), at extreme values of one measure the values of the other are **on average closer to the mean** ([[study/thinking-fast-and-slow/chapters/17-regression.en|ch. 17]]). Regression isn't a force and has no cause; it follows from a result being made of a lasting factor (talent) and a transient one (luck).

## The math

For standardized measures (z-scores), the best prediction of the second measure is:

**ẑ₂ = r × z₁**

| Correlation r | First result z₁ = +2 | Prediction z₂ | Regression |
|---|---|---|---|
| 1 | +2 | +2 | none (pure talent) |
| 0.5 | +2 | +1 | halfway |
| 0 | +2 | 0 | complete (pure luck) |

**Talent and luck.** If result = talent + luck and both are equally spread out, r = 0.5: the group with the best results had on average more talent **and** more luck; the luck doesn't recur the second time.

## Where it shows up

| Example | Wrong causal explanation | Regression |
|---|---|---|
| flight instructors | punishment works, praise hurts | an extreme performance is followed by a more average one |
| golf, day 2 | pressure, complacency | day one's luck doesn't recur |
| *Sports Illustrated* cover | a "jinx" | you get on the cover after an exceptional season |
| depressed children and a drink | the drink cures | extreme cases improve by themselves |
| intelligent women and husbands | stories about partner choice | imperfect correlation between partners |

## Try it yourself

Select the top 10% and look at their second result; then set the correlation to 1 and to 0.

> [!sim] regression

## How to defend yourself

1. When things improve or worsen after an extreme result, think of regression first.
2. For any intervention on extreme cases, demand a **control group**.
3. Make predictions regressive (→ [[study/thinking-fast-and-slow/practices/corrected-prediction.en|correcting predictions]]).

## Analysis

**Why it's so hard to see.** System 1 explains every change with a cause; regression has no cause, so there's no story for it. Experts often miss it too: Galton took years to understand it, and it still turns up in evaluations of policies, treatments and leaders. *(Claude's assessment)*

**Regression in systems.** In evaluating interventions (e.g. more police at hot spots), regression is a common source of apparent successes: we intervene where the year was exceptionally bad. *(Claude's connection)*

## Self-test questions

> [!question]- What is the best prediction of the second result if the first is z₁ = +2 and the correlation is 0.5?
> z₂ = r × z₁ = +1.

> [!question]- Why is there no regression with perfect correlation?
> Because the result is determined by the lasting factor alone, with no luck; the second result equals the first.

> [!question]- What do the "cover jinx" and improvement after treating extreme cases have in common?
> Both can be pure regression to the mean: selection on an extreme result, followed by a more average one.

## Links

- **In this book:** [[study/thinking-fast-and-slow/practices/corrected-prediction.en|correcting predictions]], [[study/thinking-fast-and-slow/biases/law-of-small-numbers.en|the law of small numbers]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean.en|Regression to the mean]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy.en|Regression fallacy]] (Pinker).

## Reliability

**High.** A statistical fact.
