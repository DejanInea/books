---
type: "concept"
title: "Regression to the mean"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "en"
confidence: "high"
tags: ["concept", "statistics", "regression", "galton"]
updated: "2026-12-15"
---
# Regression to the mean

## Definition

**Regression to the mean**: when two measurements are imperfectly related (|*r*| < 1), those who were extreme on the first are, on average, **closer to the mean** on the second. In standardised units, the expected second measurement is *r* times the first:

**E[X₂ | X₁] = μ + r · (X₁ − μ)**

## Why

Every score is **skill + luck**. Among those with an exceptionally high score, people who also had good luck are over-represented. The skill stays; the luck doesn't repeat. At *r* = 1 (pure skill) there is no regression; at *r* = 0 (pure luck) the group falls all the way back to the mean.

> [!sim] regression

In the tool, at a correlation of 0.5, the top 10 % on the first test average 127.5, and 112.7 on the second, without anything happening to them. The bottom 10 % rise from 72.9 to 90.0.

## Galton

In 1886 Francis Galton noticed that very tall parents have, on average, somewhat shorter children, and very short parents somewhat taller ones, and called it "regression towards mediocrity". He thought it was a biological force, but it is pure statistics: it also works **in reverse** (very tall children have, on average, somewhat shorter parents), which proves it isn't causal. *(background)*

## What regression is NOT

- **Not a shrinking of spread.** The population doesn't collapse towards the mean; new extremes replace the old.
- **Not a causal effect.** It needs no mechanism, only imperfect correlation and selection on extremes.
- **Not "evening out".** Luck doesn't come back to settle the account (that would be the gambler's fallacy); it simply doesn't repeat. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy.en|gambler's fallacy]]

## Where we meet it

- **Sport**: the "cover jinx", the "sophomore slump", the rookie of the year who disappoints the next season.
- **Medicine**: we see a doctor when we feel worst; afterwards most of us improve whatever the treatment.
- **Traffic**: speed cameras go where there were unusually many accidents last year; next year there are fewer even without cameras.
- **Business**: last year's best funds are, on average, not this year's best; companies "rescued" by a new CEO after a bad year.
- **Education**: the worst-scoring schools that get extra help improve; the best ones that get an award slip back.

## How to protect yourself

- **A control group** selected on the same criterion (equally extreme), but without the intervention.
- **Don't select on a single measurement**; average several before ranking.
- **Predict regression**: when estimating a future score, start from the mean and move away from it only *r* times as far as the current score is (Kahneman's advice for intuitive predictions).

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy.en|regression fallacy]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation.en|correlation]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments.en|experiments with a control group]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|randomness]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium.en|dynamic equilibrium]]: the population stays stable while individuals move, like a stock with equal inflows and outflows. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation.en|Ch. 9]]

## Recall questions

> [!question]- What is the expected second measurement at correlation r?
> E[X₂ | X₁] = μ + r · (X₁ − μ): the distance from the mean shrinks to r times as much.

> [!question]- Why wasn't Galton's observation a biological force?
> Because it also works in reverse (from children to parents), which a causal effect wouldn't.

> [!question]- Does regression mean the population collapses towards the mean over time?
> No; the spread stays the same, the extremes are just replaced by others.

> [!question]- How do you guard against attributing regression to an intervention?
> With a control group selected on the same criterion but without the intervention.

> [!question]- How would Kahneman advise predicting a future score?
> Start from the mean and move away from it only r times as far as the current score is.

## Confidence

**High.** Mathematically uncontroversial; check which examples Pinker uses.
