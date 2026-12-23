---
type: "study"
title: "The cab problem"
book: "thinking-fast-and-slow"
chapter: 16
lang: "en"
confidence: "high"
tags: ["study", "bayes", "base-rates", "causality"]
updated: "2026-12-23"
---
# The cab problem

## The task

Two cab companies operate in a city: **Green** (85% of cabs) and **Blue** (15%). A cab was involved in a hit-and-run at night. A witness identified the cab as **Blue**. The court tested the witness under the same conditions: the witness correctly identified each color **80%** of the time. What is the probability that the cab was Blue ([[study/thinking-fast-and-slow/chapters/16-causes-statistics.en|ch. 16]])?

The most common answer: **80%**. The correct answer: **41%**.

## The calculation on 1,000 accidents

| | Cab was Blue (150) | Cab was Green (850) |
|---|---|---|
| Witness says "Blue" | 0.8 × 150 = **120** | 0.2 × 850 = **170** |
| Witness says "Green" | 30 | 680 |

Of the 290 cases in which the witness says "Blue," the cab really was Blue in 120: 120 / 290 = **41%**.

With odds: prior odds 15 : 85; likelihood ratio 0.8 / 0.2 = 4; posterior odds 60 : 85, which is 41%.

## Two versions

| Version | How the base rate is given | Answers |
|---|---|---|
| **Statistical** | 85% of cabs are Green | most ignore the base rate (80%) |
| **Causal** | Green cabs cause 85% of accidents | answers are close to correct |

Mathematically the versions are identical. But in the causal one, the base rate says something about the **drivers** (Green drivers are reckless), so System 1 fits it into the story of this accident.

## Try it yourself

Set the base rate to **15%**, sensitivity to **80%** and the false-positive rate to **20%**: the tool shows 41%.

> [!sim] bayes

## Analysis

**Causal base rates and stereotypes.** The lesson cuts both ways: causal base rates improve reasoning, but they're also the mechanism of stereotypes. Kahneman notes that the social norm against stereotyping sometimes leads to worse judgments; it's the same tension Pinker discusses as "forbidden base rates." → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates.en|forbidden base rates]] *(Claude's connection)*

**Natural frequencies.** The table with 1,000 accidents is exactly what Gigerenzer recommends: with natural frequencies, far more people solve the problem. *(background)*

## Self-test questions

> [!question]- What is the correct probability that the cab was Blue, and why not 80%?
> 41%: Blue cabs are rare, so among the 290 cases where the witness says "Blue," 170 are misidentified Green cabs.

> [!question]- Why do people take the base rate into account more in the causal version?
> Because a causal base rate says something about the individual case (reckless drivers) and fits into the story.

## Links

- **In this book:** [[study/thinking-fast-and-slow/biases/representativeness.en|representativeness]], [[study/thinking-fast-and-slow/chapters/16-causes-statistics.en|chapter 16]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies.en|Natural frequencies]] (Pinker).

## Reliability

**High.** The calculation is checked; the differences between versions are well established.
