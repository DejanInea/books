---
type: "concept"
title: "Natural frequencies"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "en"
confidence: "high"
tags: ["concept", "gigerenzer", "risk-communication", "bayes"]
updated: "2026-12-15"
---
# Natural frequencies

## Definition

**Natural frequencies** present probabilistic information as **counts from a single reference population**, in the order we would experience them: "Of 1,000 women, 10 have breast cancer. Of these 10, 9 test positive. Of the 990 without cancer, 89 also test positive." Compare the same facts as **conditional probabilities**: "prevalence 1 %, sensitivity 90 %, false-positive rate 9 %".

## Why they work

With frequencies, Bayes' rule reduces to counting: positives = 9 + 89 = 98; the share with cancer = 9 / 98 ≈ 9 %. The base rate is built into the numbers, so it can't be neglected. With percentages, you must multiply and normalise in your head, and the base rate easily drops out.

In Gigerenzer and Hoffrage's experiments (1995), the share of correct Bayesian answers rose from roughly 16 % with probabilities to around 46 % with natural frequencies; in later studies with physicians, from about 20 % to about 80 %. *(background)*

Try both formats with the tool:

> [!sim] bayes

## In the book

Pinker uses natural frequencies as evidence that the mind is **not hopeless at Bayesian reasoning**: we evolved to keep track of events, not abstract probabilities of single events, which is a case of [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/ecological-rationality.en|ecological rationality]]. He also takes the practical lesson: doctors, courts and journalists should communicate risk in frequencies. *(⚠️ check the numbers Pinker reports)*

## Practical use

- **Medical risk**: "Out of 1,000 people taking this drug, 3 will have a side effect, compared with 1 without it" beats "the drug triples the risk".
- **Relative vs. absolute risk**: a "50 % increase" from 2 in 10,000 to 3 in 10,000 is one extra case per 10,000; frequency framing exposes this.
- **Icon arrays** (grids of people, as in the tool) are the visual version.

## Common misunderstandings

- **"Frequencies and probabilities are mathematically different."** They are equivalent; the difference is psychological.
- **"Any counts help."** They must be *natural*, from one population, split in sequence. Normalised frequencies ("9 out of 10 sick and 9 out of 100 healthy") bring back the difficulty.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy.en|conjunction fallacy]] (also reduced by frequencies).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|information flows]]: the same information in a better format changes behavior. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/05-beliefs-and-evidence.en|Ch. 5]].

## Recall questions

> [!question]- What are natural frequencies?
> Counts from one reference population, split in the order of experience (e.g. 10 of 1,000 are ill; 9 of those 10 test positive; 89 of the 990 healthy test positive).

> [!question]- Why do they make Bayesian problems easier?
> The base rate is built into the counts, so the answer is a simple ratio of counts.

> [!question]- Why is "the drug doubles the risk" potentially misleading?
> It's a relative risk; if the absolute risk goes from 1 to 2 in 10,000, the real change is tiny.

## Confidence

**High** for the research; check Pinker's figures.

> [!warning] ⚠️ Check against the book
> - The experimental percentages Pinker reports for probabilities vs. frequencies.
