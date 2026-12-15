---
type: "chapter"
title: "Ch. 4 Probability and Randomness"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "en"
confidence: "medium"
tags: ["chapter", "probability", "randomness", "heuristics"]
updated: "2026-12-15"
---
# Chapter 4: Probability and Randomness

## Summary

Most real reasoning is not about certainties but about likelihoods, so the second tool is **probability**. Pinker starts with **randomness** itself: a random process has no memory and no pattern, yet random sequences contain streaks and clusters that people read as meaningful (cancer clusters, "hot" streaks, bombing patterns). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|randomness and clustering]]

He then separates the **meanings of "probability"**: classical (counting equally likely outcomes), frequentist (long-run proportion), propensity (a physical tendency) and subjective or Bayesian (degree of belief). Much confusion, such as "a 30 % chance of rain" misread as "rain over 30 % of the area", comes from not knowing which one is meant. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/probability-interpretations.en|what probability means]]

Intuition estimates probability with shortcuts. The **availability heuristic** judges frequency by how easily examples come to mind, so vivid, recent, media-covered risks (plane crashes, shark attacks, terrorism) are overestimated and quiet ones (car accidents, heart disease) underestimated. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic.en|availability]]

The basic laws of probability are routinely broken. The **conjunction rule** (A and B can't be more likely than A) is violated in the **Linda problem**. Ignoring **independence** produces the **gambler's fallacy** (and arguably the belief in a "hot hand"). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy.en|conjunction fallacy]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy.en|gambler's fallacy]]

**Conditional probability** (the probability of A given B) is where intuition fails most: the **Monty Hall problem** is the famous showcase. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability.en|conditional probability]]

Finally, **post hoc probabilities**: after something happens, we compute how unlikely that particular outcome was and marvel, forgetting how many other outcomes would have seemed equally remarkable. This is the **Texas sharpshooter fallacy**, which also drives coincidences, "psychic" hits and false scientific discoveries. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]]

*(⚠️ check the order of topics in the chapter)*

## Key ideas

- **Randomness clusters**; streaks are expected, not evidence of a cause.
- **"Probability" has several meanings**; know which one a number refers to.
- **Availability** distorts our sense of risk toward the vivid and recent.
- **P(A and B) ≤ P(A)**, always; stories that add detail feel more likely but are less.
- **Independent events have no memory.**
- **Conditional probabilities are not symmetric**: P(A | B) ≠ P(B | A).
- **Specify the hypothesis before looking at the data**, or every coincidence looks significant.

## What to look for when rereading

- **The examples of risk misperception** and the numbers Pinker gives (e.g. deaths from terrorism vs. other causes).
- **The hot hand**: does Pinker mention the later research suggesting it may be real after all?
- **Monty Hall**: Pinker's explanation and the story of the experts who got it wrong.

## Self-check questions

> [!question]- Why do random sequences look non-random to us?
> Real randomness produces streaks and clusters; we expect more alternation than it gives, so we read patterns into clumps.

> [!question]- Name the four interpretations of probability.
> Classical, frequentist, propensity and subjective (Bayesian).

> [!question]- Why are deaths from terrorism overestimated compared with car crashes?
> Availability: terrorism is vivid and heavily reported, so examples come to mind easily.

> [!question]- What does the conjunction rule say?
> The probability of two things both being true can't exceed the probability of either one.

> [!question]- What is wrong with computing the odds of a coincidence after it happens?
> You pick the target after seeing the outcome; among the many coincidences that could have happened, some almost certainly will.

## Connections

- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure.en|events, behavior, structure]]: reading meaning into single random events is the event-level error. *(Claude's connection)*
- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]] (Ch. 5) builds on conditional probability.

## Confidence

**Medium.** The topics are certain; the order and the examples should be checked.

> [!warning] ⚠️ Check against the book
> - The order of the chapter's sections and which risk statistics Pinker quotes.
> - Whether the hot-hand reanalysis (Miller and Sanjurjo) is mentioned.
