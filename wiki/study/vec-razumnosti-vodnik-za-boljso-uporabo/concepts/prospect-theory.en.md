---
type: "concept"
title: "Prospect theory"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 6
lang: "en"
confidence: "high"
tags: ["concept", "kahneman-tversky", "loss-aversion", "decision-making", "risk"]
updated: "2026-12-15"
---
# Prospect theory

## Definition

**Prospect theory** (Kahneman and Tversky 1979, cumulative version 1992) describes how people *actually* decide under risk. It differs from expected utility in four ways:

1. **Reference point.** We value **changes** (gains and losses) relative to a starting point, not final states.
2. **Loss aversion.** A loss hurts roughly **twice** as much as an equal gain pleases (λ ≈ 2.25).
3. **Diminishing sensitivity.** The value function is concave for gains and **convex for losses**: the difference between €100 and €200 feels bigger than between €1,100 and €1,200, for gains and for losses.
4. **Probability weighting.** We **overweight** small probabilities and underweight medium and large ones; certainty gets special weight.

In the tool: *v(x) = x^0.88* for gains, *v(x) = −2.25 · (−x)^0.88* for losses; weights *w(p) = pᵞ / (pᵞ + (1 − p)ᵞ)^(1/γ)* with γ = 0.61 for gains and 0.69 for losses. At p = 0.1 % the weight is 1.45 %, almost 15 times the probability.

> [!sim] risk

## The fourfold pattern

The theory predicts when we will seek risk and when we will avoid it. The numbers are certainty equivalents from the tool (default parameters):

| | Gains | Losses |
|---|---|---|
| **High probability** | **risk aversion**: a ⅓ chance of saving 600 is worth 174 sure (prefer 200 for sure) | **risk seeking**: a ⅔ chance of 600 deaths feels like 313 sure (prefer the gamble to 400 for sure) |
| **Low probability** | **risk seeking**: a 0.1 % chance of €10,000 is worth €81 (lottery ticket over €10) | **risk aversion**: a 0.1 % chance of losing €10,000 hurts like −€44 (prefer €10 insurance) |

A coin flip of +150 / −100 has positive expected value (+€25) but is worth about −€15 under prospect theory; most people turn it down. Without loss aversion (λ = 1), prospect theory accepts it.

## What it explains *(background)*

- **The endowment effect**: once you are given a mug, you ask about twice as much for it as you would pay (Kahneman, Knetsch and Thaler 1990).
- **Status-quo bias**: a change means some losses and some gains, and losses weigh more.
- **The disposition effect**: investors hold losing stocks too long and sell winners too early.
- **Framing**: shifting the reference point turns the same outcome from a gain into a loss. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/framing-effect.en|framing effect]]

## Critiques and debates

- **Where is the reference point?** The status quo, an expectation, a goal? The theory is loose here, which lets it explain too much. Kőszegi and Rabin (2006) proposed that the reference point is the **expectation**.
- **Is loss aversion that general?** Gal and Rucker (2018) argue it often disappears with small stakes and no emotional investment; the debate is open. *(background)*
- **Description, not norm.** Prospect theory doesn't say this way of deciding is wise; on the contrary, it shows where the same person, given different frames, makes inconsistent decisions.
- **Pinker's view**: some of it may be adapted to the ancestral world (losing food could mean death, while an extra meal meant only a slightly better life). *(⚠️ check whether Pinker offers this evolutionary account)*

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility.en|expected utility]] (the normative theory), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/diminishing-marginal-utility.en|diminishing marginal utility]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/sunk-cost-fallacy.en|sunk-cost fallacy]] (avoiding admitting a loss), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic.en|availability heuristic]] (overweighting rare, vivid events).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance.en|drift to low performance]]: a reference point that moves with past outcomes is the same mechanism by which a goal slides downwards. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/06-risk-and-reward.en|Ch. 6]]

## Recall questions

> [!question]- Name the four ingredients of prospect theory.
> Reference point (we value changes), loss aversion, diminishing sensitivity (concave for gains, convex for losses), probability weighting (overweighting small probabilities).

> [!question]- What is the fourfold pattern?
> At high probabilities we are risk-averse for gains and risk-seeking for losses; at low probabilities the reverse (lotteries and insurance).

> [!question]- What is a typical loss-aversion coefficient?
> About 2 (Tversky and Kahneman: 2.25).

> [!question]- What is the endowment effect?
> We ask more for something we own than we would pay for it, because giving it up is a loss.

> [!question]- Why do people reject a +150 / −100 coin flip despite its positive expected value?
> Loss aversion: losing 100 weighs more than gaining 150.

## Confidence

**High** for the theory and parameters; check Pinker's account.

> [!warning] ⚠️ Check against the book
> - Whether Pinker presents prospect theory by name and with its parameters.
> - Whether he offers an evolutionary explanation of loss aversion.
