---
type: "chapter"
title: "Ch. 6 Risk and Reward (Rational Choice and Expected Utility)"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 6
lang: "en"
confidence: "medium"
tags: ["chapter", "decision-making", "expected-utility", "prospect-theory", "risk"]
updated: "2026-12-15"
---
# Chapter 6: Risk and Reward (Rational Choice and Expected Utility)

## Summary

How should you choose rationally when the outcome is uncertain? Pinker presents **rational choice theory** in the form von Neumann and Morgenstern gave it (1944): if your choices obey a few simple rules of consistency (axioms), you behave *as if* you maximise **expected utility**, the sum of the utilities of the outcomes weighted by their probabilities. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility.en|expected utility]]

> [!sim] risk

The axioms look obvious: you can compare options; if you prefer A to B and B to C, you prefer A to C (transitivity); a choice between A and B doesn't depend on an irrelevant third option; two lotteries in a row can be consolidated into one; and so on. Pinker stresses that the theory doesn't say *what* to value, only that your choices should **cohere**. Someone who violates transitivity can be turned into a **"money pump"**: they pay to swap A for B, then B for C, then C for A, and end up where they started, only poorer. *(⚠️ check Pinker's names for the axioms)*

Why utility and not just money? Because **each extra unit is worth less**: the first thousand matters more than the tenth. This is **diminishing marginal utility**, which Daniel Bernoulli used as early as 1738 to resolve the St. Petersburg paradox. It explains **risk aversion** and insurance, and supplies part of the case for redistribution. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/diminishing-marginal-utility.en|diminishing marginal utility]]

The second part of the chapter lists how people violate the theory:
- **The Allais paradox**: we give certainty disproportionate weight (the *certainty effect*).
- **The framing effect**: the same choice described as a gain or as a loss produces opposite decisions (the "Asian disease"). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/framing-effect.en|framing effect]]
- **Loss aversion**: a loss hurts roughly twice as much as an equal gain pleases.
- **Overweighting small probabilities**: we buy lottery tickets and, at the same time, overpriced insurance.

Kahneman and Tversky captured these in **prospect theory** (1979). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en|prospect theory]]

Pinker's verdict is balanced. Some violations are genuine errors: framing is hard to defend, because the decision changes with the words, not the facts. Others show that the theory **misses things people legitimately care about**: regret, anxiety while waiting, the cost of deliberating, the peace of mind certainty brings. Rational choice theory is therefore better as **a benchmark for checking our decisions** than as a description of how we decide. *(⚠️ check the emphasis)*

Part of the chapter also touches on **"sacred values"**: people refuse to put life or health on the same scale as money, although policy does this all the time (for instance when deciding how much to pay for a safer road). Pinker argues it is more rational, and more humane, to make such trade-offs openly. *(⚠️ check whether this is in Ch. 6 or Ch. 2)* → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/rational-ignorance.en|taboos and rational ignorance]]

## Key ideas

- **Rationality under risk is consistency**, not the right goals: the axioms constrain the form of choices, not their content.
- **Expected utility = Σ probability × utility.** Utility, not money.
- **Concave utility** explains risk aversion and insurance without any error.
- **People deviate systematically**: reference dependence, loss aversion, overweighting rare events, framing.
- **Not every deviation is irrational**: the theory may leave out emotions and costs that are real.

## The maths in brief *(background)*

- **Expected utility** of a gamble with probabilities *pᵢ* and outcomes *xᵢ*: EU = Σ *pᵢ u(w + xᵢ)*, where *w* is initial wealth.
- **Certainty equivalent**: the sure amount worth as much as the gamble. With concave utility it is below the expected value; the difference is the **risk premium** (what you'd pay to get rid of the uncertainty).
- **Prospect theory** replaces *u(w + x)* with *v(x)*, the value of a *change* from a reference point, and *pᵢ* with decision weights *w(pᵢ)*. In the tool above: *v(x) = x^0.88* for gains, *−2.25 · (−x)^0.88* for losses (Tversky and Kahneman's 1992 parameters).

## What to look for when rereading

- How Pinker names and illustrates the **axioms**, and which he finds most contestable.
- Which **violations** he cites (Allais, framing, lottery and insurance) and how he judges them.
- Whether he separates "the theory is wrong as a description" from "the theory is wrong as a norm".

## Self-check questions

> [!question]- What does the expected-utility theorem say?
> If choices obey the axioms (comparability, transitivity, independence …), they can be described as if the person maximises expected utility.

> [!question]- What is a "money pump", and which principle does it violate?
> A person with intransitive preferences pays for circular swaps and loses money; it violates transitivity.

> [!question]- Why can risk aversion be perfectly rational?
> Because the utility of money is concave: a loss hurts more than an equal gain pleases, so a sure amount is worth more than a gamble with the same expected value.

> [!question]- What does the Allais paradox show?
> That we give certainty special weight, which violates the independence axiom.

> [!question]- What is Pinker's overall verdict on violations of rational choice theory?
> Some are genuine errors (framing); others show the theory misses things people legitimately care about (regret, anxiety, the cost of deliberation).

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/sunk-cost-fallacy.en|sunk-cost fallacy]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/temporal-discounting.en|temporal discounting]] (choice over time), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic.en|availability heuristic]] (wrong probability estimates that feed into the calculation).
- Next chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/07-hits-and-false-alarms.en|Ch. 7]] applies the same logic (probability × cost) to decisions based on noisy evidence.
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|bounded rationality]]: Meadows shows that individually "rational" choices in a bad structure produce a bad outcome for everyone. *(Claude's connection)*

## Confidence

**Medium.** The theory and the classic violations are well known; Pinker's names for the axioms, his choice of examples and the division of material between chapters need checking.

> [!warning] ⚠️ Check against the book
> - Pinker's names for, and order of, von Neumann and Morgenstern's axioms.
> - Whether sacred values and the value of a life are discussed in Ch. 6 or Ch. 2.
> - Whether Pinker mentions the sunk-cost fallacy in this chapter.
