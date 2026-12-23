---
type: "concept"
title: "The fourfold pattern"
book: "thinking-fast-and-slow"
chapter: 29
lang: "en"
confidence: "high"
tags: ["concept", "fourfold-pattern", "decision-weights", "lotteries", "insurance", "lawsuits"]
updated: "2026-12-23"
---
# The fourfold pattern

## Definition

**The fourfold pattern** is prospect theory's prediction of risk attitudes in four combinations: **gain or loss** × **high or low probability** ([[study/thinking-fast-and-slow/chapters/29-fourfold.en|ch. 29]]). It arises from two forces: the shape of the value function (diminishing sensitivity) and decision weights (the possibility and certainty effects).

## The pattern with numbers (the `prospect` tool, prize 10,000)

| | Probability | Expected value | Sure amount worth the same | Risk attitude | Example |
|---|---|---|---|---|---|
| gain | 95% | 9,500 | **7,685** | averse | plaintiff accepts a settlement |
| gain | 5% | 500 | **998** | seeking | lottery |
| loss | 95% | −9,500 | **−7,685** | seeking | defendant rejects a settlement, desperate gamble |
| loss | 5% | −500 | **−998** | averse | insurance |

Computed with λ = 2.25, α = 0.88, γ = 0.61. With **γ = 1** (no probability distortion) the pattern collapses: risk aversion everywhere for gains (9,434 and 332), risk seeking everywhere for losses.

## Why it's costly

Each cell is understandable on its own, but together they lead to systematic losses: we overpay for insurance and lotteries, accept bad settlements and persist in lost battles. Anyone who makes many decisions (insurers, governments, companies) should act like an Econ (→ [[study/thinking-fast-and-slow/practices/risk-policies.en|risk policies]]).

## The lawsuit example

| | Strong case (95%) | Frivolous case (5%) |
|---|---|---|
| plaintiff | risk averse → accepts less | risk seeking ("lottery") |
| defendant | risk seeking → fights on | risk averse ("insurance") → pays |
| outcome | settlement favors the defendant | settlement favors the plaintiff |

> [!sim] prospect

## Analysis

**Insurance as buying peace of mind.** Kahneman acknowledges that with insurance people buy peace of mind and relief from worry, not just expected value; the question is whether the price is reasonable. *(Claude's assessment)*

## Self-test questions

> [!question]- Which cell of the fourfold pattern contains lotteries, and why?
> Low probability of a gain: because small probabilities are overweighted, people seek risk.

> [!question]- What happens to the fourfold pattern when probabilities aren't distorted (γ = 1)?
> The pattern disappears: risk aversion everywhere for gains, risk seeking everywhere for losses.

> [!question]- What sure amount is worth as much as a 95% chance of 10,000 with the default parameters?
> About 7,685, well below the expected value of 9,500.

## Links

- **In this book:** [[study/thinking-fast-and-slow/concepts/prospect-theory.en|prospect theory]], [[study/thinking-fast-and-slow/biases/rare-events.en|rare events]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en|Prospect theory]] (Pinker).

## Reliability

**High.** The pattern is well established in the lab and in the field.
