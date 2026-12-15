---
type: "concept"
title: "Conditional probability"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "en"
confidence: "high"
tags: ["concept", "probability", "monty-hall", "independence"]
updated: "2026-12-15"
---
# Conditional probability

## Definition

The **conditional probability** of A given B is the probability that A is true when we know B is true:

**P(A | B) = P(A and B) / P(B)**

Two events are **independent** when knowing one doesn't change the probability of the other: P(A | B) = P(A).

## In plain language

The probability that a random person is a basketball player is tiny; the probability that someone over 2 m tall is a basketball player is much larger. And the probability that a basketball player is over 2 m tall is different again. **P(A | B) and P(B | A) are not the same thing**, and confusing them is one of the most common errors in medicine, law and the news.

## The Monty Hall problem

A game show: three doors, a car behind one, goats behind the others. You pick a door. The host, **who knows where the car is**, opens another door with a goat and offers you a switch. Should you switch?

> [!sim] montyhall

**Yes: switching wins 2/3 of the time.** Your first pick is right 1/3 of the time. The host's choice is not random: he must avoid the car. So when your first pick was wrong (2/3), the remaining closed door is the car. With 10 doors (the host opens 8), switching wins 9/10, which makes the logic easier to see.

The problem became famous when Marilyn vos Savant gave the right answer in *Parade* magazine (1990) and received thousands of letters, many from PhDs, insisting she was wrong; even Paul Erdős reportedly was only convinced by a computer simulation. *(background ⚠️ check which parts of this story Pinker tells)*

## Why intuition fails

- **"Two doors left, so 50–50"**: this treats the host's action as uninformative. But his action is **conditional on where the car is**; that is information.
- **Ignoring the process that generated the data**: if the host opened a door at random and happened to reveal a goat, it really would be 50–50. The probability depends on *how* the evidence came about. *(background)*

## Other everyday traps

- **Inverse confusion**: "Most heroin users first used cannabis" (P(cannabis | heroin) is high) does not mean "most cannabis users go on to heroin" (P(heroin | cannabis) is low).
- **Prosecutor's fallacy**: P(match | innocent) = 1 in a million ≠ P(innocent | match). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]]
- **Assumed independence**: in the Sally Clark case (1999), an expert squared the probability of one cot death to get 1 in 73 million for two, ignoring that deaths in one family are not independent; she was wrongly convicted. *(background)*

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]] (turns P(D | H) into P(H | D)), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy.en|gambler's fallacy]] (independence), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy.en|conjunction fallacy]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|bounded rationality]]: decisions are conditional on the information available. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/04-probability-and-randomness.en|Ch. 4]].

## Recall questions

> [!question]- Define conditional probability.
> P(A | B) = P(A and B) / P(B): the probability of A among the cases where B is true.

> [!question]- Why should you switch in the Monty Hall problem?
> Your first pick is right with probability 1/3; the host, who must avoid the car, leaves it behind the other door whenever your pick was wrong, so switching wins 2/3 of the time.

> [!question]- When would Monty Hall be 50–50?
> If the host opened a door at random and it happened to show a goat.

> [!question]- Give an example of confusing P(A | B) with P(B | A).
> "Most heroin users used cannabis first" read as "most cannabis users move on to heroin"; or the prosecutor's fallacy.

> [!question]- What went wrong in the Sally Clark case?
> Two cot deaths in one family were treated as independent, producing a wildly small probability.

## Confidence

**High** for the concept; check which Monty Hall anecdotes Pinker includes.

> [!warning] ⚠️ Check against the book
> - Which parts of the Monty Hall story (vos Savant, Erdős) Pinker tells, and in which chapter.
