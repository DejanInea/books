---
type: "concept"
title: "Statistical significance"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 7
lang: "en"
confidence: "medium"
tags: ["concept", "statistics", "p-value", "replication-crisis"]
updated: "2026-12-15"
---
# Statistical significance

## Definition

A result is **statistically significant** when its **p-value** is below a pre-set threshold *α* (usually 0.05). The **p-value** is the probability of getting data as extreme as, or more extreme than, what was observed *if the null hypothesis were true* (e.g. "the drug has no effect").

In symbols: *p = P(data this extreme | H₀)*. It is **not** *P(H₀ | data)*.

## The same framework as signal detection

Neyman and Pearson designed testing as a decision rule with two kinds of error:

| | Reject H₀ ("there is an effect") | Don't reject H₀ |
|---|---|---|
| **Effect present** | hit (power, 1 − β) | Type II error (β) |
| **No effect** | Type I error (α) | correct rejection |

*α* is the permitted false-alarm rate, **power** is the hit rate. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection.en|signal detection]]

## Why a significant result is often not true

Because the test knows nothing about the **base rate** at which tested hypotheses are true. If we test many hypotheses of which only one in ten is true, the share of true ones among the "significant" results is:

| Share of true hypotheses | Power | Share true among significant (α = 0.05) |
|---|---|---|
| 50 % | 80 % | 94 % |
| 10 % | 80 % | 64 % |
| 10 % | 35 % | 44 % |
| 1 % | 80 % | 14 % |

This is the core of Ioannidis's paper *Why Most Published Research Findings Are False* (2005). Power around 35 % is not unusual in small-sample psychology. *(background)* → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]]

Sharper still: even with a 50 % prior, a result at *p* = 0.05 leaves the null hypothesis **at least about 29 %** posterior probability (Sellke, Bayarri and Berger 2001; the −e·p·ln p bound). At *p* = 0.005 the bound falls to about 7 %. Hence the proposal of a stricter 0.005 threshold. *(background)*

## How significance gets abused

- **p-hacking**: try many analyses, subgroups and outcomes, and report the one that "works". With 20 independent tests and no real effect, the chance of at least one significant result is 64 %. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]]
- **Publication bias**: significant results get into journals, non-significant ones stay in the file drawer.
- **Significant ≠ important**: with a huge sample, even a negligible effect is significant. Always ask for the **effect size** and confidence interval.
- **Non-significant ≠ no effect**: with low power a miss is likely.

## The replication crisis

An attempt to replicate 100 psychology studies (Open Science Collaboration 2015) obtained a significant result in only about 36 % of cases. Responses include **pre-registration** of analyses, larger samples, open data, and **registered reports** (a journal accepts the paper before the results are in). *(background; ⚠️ check how Pinker connects this)*

## Common misunderstandings

- **"p = 0.05 means a 5 % chance the result is due to chance."** No; it is the probability of the data assuming chance.
- **"p = 0.05 means a 95 % chance the result will replicate."** No; the chance of replication is often around 50 % or less.
- **"A non-significant result proves there is no effect."** No; absence of evidence isn't evidence of absence, especially with low power.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]] (what a p-value doesn't give you), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection.en|signal detection]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|randomness]].
- [[books/premisli-se-enkrat-zakaj-je-dobro|Think Again]] (Grant): "think like a scientist" assumes scientific findings are reliable; the replication crisis shows where they aren't. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/07-hits-and-false-alarms.en|Ch. 7]]

## Recall questions

> [!question]- What is a p-value?
> The probability of data as extreme as, or more extreme than, observed, assuming the null hypothesis is true.

> [!question]- What are Type I and Type II errors in signal-detection language?
> Type I = false alarm (α); Type II = miss (β); power = hit rate.

> [!question]- If only one in ten tested hypotheses is true and power is 80 %, what share of significant results is true?
> About 64 %.

> [!question]- What is p-hacking?
> Trying many analyses and reporting only those that give p < 0.05.

> [!question]- Why doesn't "significant" mean "important"?
> Because with a large sample even a tiny effect is significant; effect size is what matters.

## Confidence

**Medium.** The statistics are standard; check where and how Pinker treats them.

> [!warning] ⚠️ Check against the book
> - Whether statistical significance is in Ch. 7 or Ch. 9 (correlation and causation).
> - How Pinker connects the misreading of p-values with the replication crisis.
