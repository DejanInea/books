---
type: "bias"
title: "Base-rate neglect"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "en"
confidence: "high"
tags: ["bias", "bayes", "representativeness", "medicine"]
updated: "2026-12-15"
---
# Base-rate neglect

## The error

Ignoring how common something is in general (the **base rate**, or prior) when judging a particular case, and relying only on how well the evidence fits.

## Classic examples

- **Medical tests**: with 1 % prevalence, 90 % sensitivity and 9 % false positives, people estimate the chance of disease after a positive test at around 80–90 %; it is about 9 %. Try it:

> [!sim] bayes

- **The cab problem** (Tversky and Kahneman): 85 % of a city's cabs are Green, 15 % Blue. A witness, 80 % reliable, says a hit-and-run cab was Blue. Most people say 80 %; the answer is 41 % (0.15 × 0.8 / (0.15 × 0.8 + 0.85 × 0.2)). *(background)*
- **Tom W.** and **"engineer or lawyer"** studies: people predict someone's field from a personality sketch and ignore how many students are in each field. *(background)*

## Why the mind does it

**Representativeness**: we ask "how much does this look like X?" instead of "how likely is X?". The evidence is specific and vivid; the base rate is abstract and pallid. Base rates are used better when they seem **causal** ("Blue cabs cause 85 % of accidents") than when they are merely statistical. *(background)*

## Why it matters

- **Screening programmes**: mass screening for rare conditions produces many false positives, follow-up harms and anxiety.
- **Security and fraud detection**: even a very accurate detector of rare events (terrorists, fraudsters) flags mostly innocents.
- **Courts**: matching evidence (DNA, fibres) must be weighed against how many people could match.

## The tool that fixes it

- **Start with the base rate**, then adjust for the evidence.
- **Translate into natural frequencies** and count. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies.en|natural frequencies]]
- **Ask: among all the cases with this evidence, how many are X?**

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates.en|forbidden base rates]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy.en|conjunction fallacy]] (also representativeness), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection.en|signal detection]] (Ch. 7).
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/05-beliefs-and-evidence.en|Ch. 5]].

## Recall questions

> [!question]- What is base-rate neglect?
> Ignoring the prior frequency of a category and judging only by how well the evidence fits it.

> [!question]- In the cab problem (15 % Blue, witness 80 % reliable), what is the probability the cab was Blue?
> About 41 %.

> [!question]- Why do very accurate detectors of rare events flag mostly innocents?
> Because the huge number of innocents times a small false-positive rate outnumbers the few real cases.

> [!question]- When are base rates used better?
> When they seem causally relevant rather than merely statistical, and when presented as natural frequencies.

## Confidence

**High.** Classic, well-replicated findings.
