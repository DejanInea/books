---
type: "concept"
title: "Correlation"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "en"
confidence: "high"
tags: ["concept", "statistics", "correlation", "simpson"]
updated: "2026-12-15"
---
# Correlation

## Definition

The (Pearson) **correlation coefficient** *r* measures how closely two variables move together **in a straight line**. It lies between −1 and +1:
- *r* = +1: the points lie exactly on a rising line;
- *r* = 0: no linear relationship;
- *r* = −1: the points lie exactly on a falling line.

Computationally, *r* is the average product of standardised values: *r* = Σ zₓ · zᵧ / n. Its square *r²* is the share of one variable's variance "explained" by the other.

## What correlation is NOT

- **Not a slope.** *r* = 0.9 can go with a very shallow line (small effect, little noise), *r* = 0.3 with a steep one (large effect, lots of noise).
- **Not a general measure of dependence.** Two variables can be perfectly dependent but curved (e.g. *y = x²* over a symmetric range) and have *r* ≈ 0. Always look at the scatterplot; **Anscombe's quartet** is four datasets with the same *r* (0.82) and completely different pictures. *(background)*
- **Not causation.** → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding.en|confounding]]

## How big is a "big" correlation? *(background)*

In psychology, *r* = 0.1 is a small, 0.3 a medium and 0.5 a large effect (Cohen). A correlation of 0.3 explains only 9 % of the variance, but can have large practical consequences when it applies to many people. When judging relationships by eye, people greatly underestimate weak correlations and overestimate strong ones.

## Traps

- **Restricted range**: if you look only at people with high admission-test scores, the correlation between the test and university performance looks small, because the low scores aren't in the sample.
- **Outliers**: a single extreme point can create or destroy a correlation.
- **The ecological fallacy**: a correlation between group averages (countries, regions) doesn't necessarily hold for individuals. Countries that eat more chocolate have more Nobel laureates per capita (Messerli 2012), which says nothing about whether chocolate helps any individual scientist. *(background)*
- **Simpson's paradox**: the relationship within every subgroup can be the opposite of the relationship overall. At Berkeley in 1973 men were admitted at a higher rate than women, yet within most departments there was no difference or women had the edge; women more often applied to departments with low admission rates (Bickel et al. 1975). *(background)*
- **Spurious correlations between time series**: anything that rises over time correlates with everything else that rises over time.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean.en|regression to the mean]] (a consequence of imperfect correlation), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation.en|causation]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding.en|confounding]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]].
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation.en|Ch. 9]]

## Recall questions

> [!question]- What does r² mean, and how much variance does a correlation of 0.3 explain?
> The share of variance explained; 0.3² = 9 %.

> [!question]- Why can a correlation be near zero even though two variables are strongly dependent?
> Because r measures only linear association; a curved relationship (e.g. y = x²) can give r ≈ 0.

> [!question]- What is Simpson's paradox?
> The relationship within each subgroup is the opposite of the relationship in the pooled data, because the groups differ on a third factor.

> [!question]- What is the ecological fallacy?
> Inferring something about individuals from a correlation between group averages.

> [!question]- Why does a restricted range shrink a correlation?
> Because the sample leaves out the part of the range where the relationship would show, while the noise remains.

## Confidence

**High.** Standard statistics; check which examples are Pinker's.
