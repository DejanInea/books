---
type: "chapter"
title: "Ch. 9 Correlation and Causation"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "en"
confidence: "medium"
tags: ["chapter", "correlation", "causation", "regression", "experiments"]
updated: "2026-12-15"
---
# Chapter 9: Correlation and Causation

## Summary

"Correlation is not causation" is one of the best-known phrases in critical thinking, but Pinker shows it is only the beginning. The chapter answers three questions:
1. what correlation is;
2. why it misleads us;
3. how we can nonetheless infer causes from data.

**Correlation** measures how closely two variables move together; Pinker explains it with scatterplots and Galton's story of the heights of parents and children. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation.en|correlation]]

Galton's data also give us one of the most misunderstood truths in statistics: **regression to the mean**. When two measurements are not perfectly correlated, extreme scores are on average less extreme when measured again. The reason is no mysterious force; an extreme score is partly luck, and luck doesn't repeat. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean.en|regression to the mean]]

> [!sim] regression

People constantly mistake regression for a causal effect: flight instructors conclude that criticism works and praise backfires; remedies taken when we feel worst seem to work; the "cover jinx" supposedly ruins athletes. This is the **regression fallacy**. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy.en|regression fallacy]]

What about causation? Pinker defines it with **counterfactuals**: X caused Y if Y would not have happened without X. The trouble is that we never see both worlds at once. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation.en|causation and counterfactuals]]

Correlation without causation arises for two main reasons:
- **A confounding variable** (a third factor causes both, e.g. hot weather raises ice-cream sales and drownings).
- **Reverse causation** (Y causes X).

A related trap is **selection**: when we look only at a selected part of the population, a link can appear that doesn't exist in the whole. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding.en|confounding and reverse causation]]

> [!sim] confounder

The remedy is the **experiment**. **Randomisation** cuts every path by which a third factor could influence who gets the treatment. Where an experiment is impossible or unethical, we turn to **natural experiments** (where chance does the randomising for us) and to statistical control of confounders (multiple regression), which is only as good as our list of confounders. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments.en|randomised and natural experiments]]

Pinker closes the chapter with a thought about **multiple causes**: most outcomes (health, success, crime) have many causes, which either add up or **interact**. When they interact, the question "how much is due to genes and how much to environment" makes no sense, just as it would make no sense to ask how much of a rectangle's area is due to its length and how much to its width. *(⚠️ check whether Pinker uses this example)*

## Key ideas

- **Correlation measures co-movement**, not slope and not causation; r² is the share of variance explained.
- **Regression to the mean** is unavoidable whenever correlation is imperfect; it is not a causal effect.
- **Causation is counterfactual**: what would have happened without the cause.
- **Confounders, reverse causation and selection** create correlations without causation.
- **Randomisation** is the most reliable way to remove confounders; natural experiments are the next best thing.

## Numbers from the tools

| Tool | Setting | Result |
|---|---|---|
| Regression | correlation 0.5, top 10 % | mean 127.5 on test 1, 112.7 on test 2 (prediction: 100 + 0.5 × 27.5 ≈ 114) |
| Regression | correlation 0.5, bottom 10 % | 72.9 → 90.0 |
| Confounder | ice cream and drowning | correlation 0.59; controlling for temperature the slope is 0.0 |
| Confounder | hidden benefit | naive slope 0.00; controlling for severity 0.39 (true effect 0.4) |

## What to look for when rereading

- Which spurious correlations Pinker cites.
- How he explains **regression** (Galton, the flight instructors, the "sophomore slump").
- Whether he mentions Pearl's causal framework, Simpson's paradox and natural experiments.

## Self-check questions

> [!question]- Why does regression to the mean happen?
> Because an extreme score is partly luck (noise), which doesn't repeat when measured again; it happens whenever the correlation between the measurements is imperfect.

> [!question]- How does Pinker define causation?
> Counterfactually: X caused Y if Y would not have happened without X.

> [!question]- Name three reasons why correlation is not causation.
> A confounding variable, reverse causation, selection (a biased sample); and of course chance.

> [!question]- Why does randomisation remove confounders?
> Because chance decides who gets the treatment, so the treatment can't be linked to any other factor.

> [!question]- Why does "how much is due to genes and how much to environment" sometimes make no sense?
> Because when causes interact, their effects multiply rather than add, and can't be split into shares.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|randomness]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|feedback loop]]: in systems with feedback, X and Y often cause each other, so "correlation or causation" becomes "which loop". *(Claude's connection)*

## Confidence

**Medium.** The statistics are standard; Pinker's examples and the chapter's scope (e.g. Pearl, Simpson) need checking.

> [!warning] ⚠️ Check against the book
> - Which spurious correlations and examples of regression Pinker cites.
> - Whether he mentions Pearl, Simpson's paradox and natural experiments.
> - Whether he uses the rectangle-area example for interacting causes.
