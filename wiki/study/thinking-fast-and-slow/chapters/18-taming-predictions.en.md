---
type: "chapter"
title: "Ch. 18 Taming Intuitive Predictions"
book: "thinking-fast-and-slow"
chapter: 18
lang: "en"
confidence: "high"
tags: ["chapter", "predictions", "regression", "correlation"]
updated: "2026-12-23"
---
# Chapter 18: Taming Intuitive Predictions

## Summary

**Julie.** Julie is now a college student; she read fluently at age four. What's her GPA? Intuition quickly produces an answer (around 3.7–3.8 out of 4.0) by **intensity matching**: exceptionally early reading maps onto an exceptionally high GPA. The prediction is **nonregressive**: as extreme as if the evidence were perfectly reliable.

**A correction procedure.** Kahneman proposes four steps: → [[study/thinking-fast-and-slow/practices/corrected-prediction.en|correcting predictions]]
1. Estimate the **baseline** (the average GPA of all students, e.g. 3.0).
2. Estimate the **intuitive prediction** that matches the evidence (e.g. 3.8).
3. Estimate the **correlation** between the evidence and the outcome (early reading and college GPA: e.g. 0.3).
4. Move from the baseline toward the intuitive prediction by a share equal to the correlation: 3.0 + 0.3 × 0.8 = **3.24**.

**Two sources of intuition.** Intuitive predictions rest on two System 1 processes: they evaluate the evidence ("exceptional") and translate that evaluation onto the prediction scale by intensity matching; neither takes into account how weak the link between evidence and outcome is.

**A defense of extreme predictions.** Uncorrected predictions are sometimes justified: a venture capitalist is looking for the next Google and mustn't miss it. The correction has a cost, since it rarely predicts an extreme outcome. Kahneman advises making the choice consciously: know that your prediction isn't regressive, and accept that for a reason.

**Two startups.** When comparing a promising and an average startup, corrected predictions shrink the gap between them but keep the ranking.

## Key ideas

- Intuitive predictions are too extreme because they ignore the weak link between evidence and outcome.
- The correction: from the baseline toward the intuition by a share equal to the correlation.
- Corrected predictions are less extreme but more accurate on average.
- An extreme prediction can be a conscious choice, but it mustn't be an unconscious one.

## Pages

- [[study/thinking-fast-and-slow/practices/corrected-prediction.en|Correcting intuitive predictions]]

## Analysis

**Regression in practice.** This chapter is the practical corollary of the previous one: if we understand regression, we must also **make** our predictions regressive. Statistically, the procedure equals prediction from a linear regression with standardized variables. *(background)*

**Superforecasters.** The procedure matches what Tetlock describes in the best forecasters: start at the base rate (the outside view) and adjust for the case's specifics. → [[study/thinking-fast-and-slow/practices/outside-view.en|the outside view]] *(Claude's connection)*

## What to look for when rereading

- The Julie example and the four correction steps.
- Kahneman's defense of extreme predictions in special circumstances.
- How the correction relates to regression in chapter 17.

## Self-test questions

> [!question]- Why is the intuitive prediction for Julie too extreme?
> Because intensity matching maps exceptional evidence onto an exceptional prediction and ignores that the link between early reading and college GPA is weak.

> [!question]- What are the four steps for correcting an intuitive prediction?
> Baseline, intuitive prediction, estimate of the correlation, and a move from the baseline toward the intuition by a share equal to the correlation.

> [!question]- Compute the corrected prediction: baseline 3.0, intuition 3.8, correlation 0.3.
> 3.0 + 0.3 × (3.8 − 3.0) = 3.24.

## Links

- **In this book:** [[study/thinking-fast-and-slow/concepts/regression-to-the-mean.en|regression to the mean]], [[study/thinking-fast-and-slow/practices/outside-view.en|the outside view]].
- **Guides:** [[study/premisli-se-enkrat-zakaj-je-dobro/studies/superforecasters.en|Superforecasters]] (Think Again).

## Reliability

**High.** The procedure is statistically sound.
