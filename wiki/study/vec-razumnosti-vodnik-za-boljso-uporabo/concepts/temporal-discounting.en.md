---
type: "concept"
title: "Temporal discounting"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 2
lang: "en"
confidence: "high"
tags: ["concept", "discounting", "self-control", "precommitment"]
updated: "2026-12-15"
---
# Temporal discounting

## Definition

**Temporal discounting** is valuing a reward less the further in the future it lies. It becomes a problem when it is **myopic** (hyperbolic): very steep over short delays and shallow over long ones, so that a person's preferences **reverse** as the moment of choice approaches.

## In plain language

Choosing €100 today over €110 next year can be perfectly reasonable: you might need it now, inflation exists, you might not be around. What's irrational is choosing €110 in 366 days over €100 in 365 days (patient, from a distance) and then, a year later, switching to €100 today over €110 tomorrow. Same trade-off, opposite choice, only because "now" got closer.

## In the book

Pinker treats discounting as the most common case of [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/reason-and-goals.en|conflicting goals]]: the self now against the self later. He discusses the **marshmallow test** (Walter Mischel: children who could wait for two treats rather than eat one) and the idea that impatience predicts outcomes later in life *(⚠️ check how Pinker treats the later replications)*. The rational remedy is **precommitment**: arranging things in advance so the short-sighted self can't choose. Ulysses had himself tied to the mast to hear the Sirens without steering onto the rocks; we use automatic savings, alarm clocks across the room, and not keeping sweets at home.

## The math

With **exponential** discounting, a reward *V* after delay *t* is worth *V·e^(−kt)*. The ratio between two rewards a fixed time apart never changes with distance, so preferences never reverse.

With **hyperbolic** discounting, it is worth *V / (1 + kt)*. Example with *k* = 0.2 per day:

| Choice | Value of €100 | Value of €110 (one day later) | Preferred |
|---|---|---|---|
| today vs. tomorrow | 100 | 110 / 1.2 = 91.7 | €100 now |
| in 365 vs. 366 days | 100 / 74 = 1.35 | 110 / 74.2 = 1.48 | €110 later |

The same one-day wait costs a lot when it starts now and almost nothing when it starts in a year. That inconsistency is the irrational part. *(background)*

## Common misunderstandings

- **"Any discounting is irrational."** No: uncertainty, mortality and opportunity cost justify some discounting. Only inconsistent discounting defeats your own goals.
- **"Self-control is a matter of willpower."** Precommitment shows that design beats willpower: change the situation, not the will.
- **"The marshmallow test proved that patience is destiny."** Larger follow-ups (Watts, Duncan and Quan, 2018) found much weaker effects once family background was controlled for. *(background)*

## Going deeper

- **Quasi-hyperbolic (β–δ) model**: economists (Laibson) model present bias with an extra discount factor β for everything not "now". *(background)*
- **Social discounting.** Discount rates used in climate policy (Stern vs. Nordhaus) are a public version of the same question: how much is the future worth? *(background)*

## Connections

- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/wisdoms/expand-time-horizons.en|expand time horizons]] and [[study/thinking-in-systems-a-primer/traps/shifting-the-burden.en|shifting the burden]] (the quick fix now, the cost later). *(Claude's connection)*
- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/rational-ignorance.en|Rational incapacity]] is precommitment used against others; here it is used against yourself.
- [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): phone-free schools are a collective precommitment against designed-in impulsivity. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/02-rationality-and-irrationality.en|Ch. 2]].

## Recall questions

> [!question]- When is discounting the future rational, and when not?
> Rational when it reflects real uncertainty, mortality or opportunity cost and is consistent over time; irrational when it is myopic (hyperbolic) and makes preferences reverse as the choice gets closer.

> [!question]- Why does hyperbolic discounting produce preference reversals but exponential does not?
> Under exponential discounting the ratio of values of two rewards a fixed delay apart is the same at any distance; under hyperbolic the near delay is weighted far more heavily than the same delay in the future.

> [!question]- What is precommitment? Give an example.
> Restricting your future options in advance so your short-sighted self can't choose badly: Ulysses tied to the mast, automatic transfer to savings, not buying sweets.

> [!question]- What did later research find about the marshmallow test?
> Much weaker links to later outcomes once family background and early ability were controlled for.

## Confidence

**High** for the concept and the math; check Pinker's treatment of the marshmallow test.

> [!warning] ⚠️ Check against the book
> - How Pinker presents the marshmallow test and whether he mentions the replication problems.
