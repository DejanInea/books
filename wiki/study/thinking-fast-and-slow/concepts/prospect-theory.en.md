---
type: "concept"
title: "Prospect theory"
book: "thinking-fast-and-slow"
chapter: 26
lang: "en"
confidence: "high"
tags: ["concept", "prospect-theory", "value-function", "decision-weights", "loss-aversion"]
updated: "2026-12-23"
---
# Prospect theory

## Definition

**Prospect theory** (Kahneman and Tversky, 1979; cumulative version 1992) describes how people actually choose between risky options ([[study/thinking-fast-and-slow/chapters/26-prospect-theory.en|ch. 26]]). It has two parts: a **value function** (how we value outcomes) and **decision weights** (how we weigh probabilities).

## The value function

For a change *x* relative to the reference point:

- gains: *v*(*x*) = *x*^α
- losses: *v*(*x*) = −λ · (−*x*)^α

| Parameter | Meaning | Estimate (1992) |
|---|---|---|
| α | diminishing sensitivity (the curve bends) | 0.88 |
| λ | loss aversion (steepness for losses) | 2.25 |

**Three properties:** (1) a **reference point** at the origin, (2) **concave** for gains and **convex** for losses (diminishing sensitivity), (3) **steeper** for losses (loss aversion).

## Decision weights

*w*(*p*) = *p*^γ / (*p*^γ + (1 − *p*)^γ)^(1/γ), with γ ≈ 0.61 for gains. Small probabilities are overweighted (*w*(0.01) ≈ 0.055), medium and large ones underweighted (*w*(0.5) ≈ 0.42). → [[study/thinking-fast-and-slow/concepts/fourfold-pattern.en|the fourfold pattern]]

## Comparison with expected utility theory

| | Expected utility (Bernoulli, von Neumann–Morgenstern) | Prospect theory |
|---|---|---|
| What we value | final states of wealth | changes relative to a reference point |
| Attitude to risk | aversion everywhere (concave utility) | depends on gain/loss and probability |
| Probabilities | linear | decision weights |
| Role | normative | descriptive |

## Try it yourself

Default (λ = 2.25): a coin flip that loses 100 requires a win of about **251**. With γ = 1 the fourfold pattern disappears; with α = λ = 1 you become an Econ.

> [!sim] prospect

## Analysis

**Blind spots.** Kahneman himself notes that the theory doesn't capture disappointment and regret, and that the reference point isn't always clear (status quo, expectation, goal). *(Claude's assessment)*

> [!contradiction] How general is loss aversion?
> Gal and Rucker (2018) argue that loss aversion is weak or absent for small amounts and without ownership; meta-analyses (e.g. Brown and colleagues, 2024) estimate λ around 1.8–2 with large variation across studies. The general principle stands; its strength depends on circumstances. *(background)*

## Self-test questions

> [!question]- Which two functions make up prospect theory?
> The value function (valuing outcomes relative to a reference point) and the decision-weight function (weighing probabilities).

> [!question]- What do the parameters α and λ mean?
> α measures diminishing sensitivity (curvature), λ loss aversion (how much steeper the function is for losses).

> [!question]- How large must the win be to accept a coin flip that loses 100, with λ = 2.25 and α = 0.88?
> About 251 (100 · λ^(1/α)).

## Links

- **In this book:** [[study/thinking-fast-and-slow/chapters/25-bernoulli.en|Bernoulli's errors]], [[study/thinking-fast-and-slow/concepts/loss-aversion.en|loss aversion]], [[study/thinking-fast-and-slow/concepts/endowment-effect.en|the endowment effect]], [[study/thinking-fast-and-slow/biases/framing.en|framing]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en|Prospect theory]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility.en|Expected utility]] (Pinker).

## Reliability

**High** for the form of the theory; the strength of loss aversion is debated.
