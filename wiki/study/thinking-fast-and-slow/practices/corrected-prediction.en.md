---
type: "practice"
title: "Correcting intuitive predictions"
book: "thinking-fast-and-slow"
chapter: 18
lang: "en"
confidence: "high"
tags: ["practice", "predictions", "regression", "correlation"]
updated: "2026-12-23"
---
# Correcting intuitive predictions

## Why

Intuitive predictions are **nonregressive**: by intensity matching, System 1 maps an impression of the evidence ("exceptional") onto the outcome scale ("exceptional outcome"), as if the evidence were perfectly reliable ([[study/thinking-fast-and-slow/chapters/18-taming-predictions.en|ch. 18]]).

## The four-step procedure

| Step | Question | Julie |
|---|---|---|
| 1. Baseline | What is the average outcome? | average GPA 3.0 |
| 2. Intuition | Which outcome matches the impression of the evidence? | 3.8 |
| 3. Correlation | How strongly does the evidence predict the outcome? | r ≈ 0.3 |
| 4. Move | baseline + r × (intuition − baseline) | 3.0 + 0.3 × 0.8 = **3.24** |

**Examples of correlations and moves:**

| r | Prediction (baseline 3.0, intuition 3.8) | Meaning |
|---|---|---|
| 1 | 3.8 | evidence perfectly reliable |
| 0.5 | 3.4 | halfway |
| 0.3 | 3.24 | close to the baseline |
| 0 | 3.0 | evidence tells nothing |

## Worksheet

1. What am I predicting? What is the reference group?
2. Baseline (the group's average): ……
3. My intuitive prediction: ……
4. How well does this kind of evidence predict the outcome (0–1)? ……
5. Corrected prediction = 2 + 4 × (3 − 2): ……
6. Do I have a reason to accept an extreme prediction (e.g. the cost of missing an exceptional case)?

## When an extreme prediction

- **Venture capital:** the cost of missing the next Google is greater than the cost of many wrong bets; nonregressive predictions can make sense if they're conscious.
- **A conservative banker:** in lending, an error in the other direction is costlier; a regressive prediction is essential.

## Comparing two candidates

The correction shrinks the gap between a promising and an average candidate but **keeps the ranking**. For a choice (who is better) the correction changes nothing; for estimating the outcome (how much better) it is crucial.

## Analysis

**Nothing to do with the forecaster's bias.** A nonregressive prediction isn't "optimistic": it predicts an extremely bad outcome just as readily as an extremely good one. The correction reduces errors in both directions. *(Claude's assessment)*

**From a statistical viewpoint.** The procedure is a prediction from a linear regression with standardized variables (ẑ = r × z); r is estimated from experience or data. → [[study/thinking-fast-and-slow/concepts/regression-to-the-mean.en|regression to the mean]] *(background)*

## Self-test questions

> [!question]- What is the corrected prediction if the baseline is 50, the intuition 80 and the correlation 0.5?
> 50 + 0.5 × (80 − 50) = 65.

> [!question]- When does it make sense to accept a nonregressive prediction?
> When the cost of missing an exceptional case is much greater than the cost of wrong bets, and only as a conscious choice.

> [!question]- Does the correction change the ranking of two candidates?
> No; it shrinks the gap between them, but the ranking stays.

## Links

- **In this book:** [[study/thinking-fast-and-slow/concepts/regression-to-the-mean.en|regression to the mean]], [[study/thinking-fast-and-slow/practices/outside-view.en|the outside view]].
- **Guides:** [[study/premisli-se-enkrat-zakaj-je-dobro/studies/superforecasters.en|Superforecasters]] (Think Again).

## Reliability

**High.** The procedure is statistically sound.
