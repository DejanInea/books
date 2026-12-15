---
type: "concept"
title: "Expected utility"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 6
lang: "en"
confidence: "high"
tags: ["concept", "decision-making", "von-neumann-morgenstern", "risk"]
updated: "2026-12-15"
---
# Expected utility

## Definition

The **expected utility** of an option is the average of the utilities of its possible outcomes, weighted by their probabilities: EU = Σ *pᵢ · u(xᵢ)*. Expected-utility theory says to choose the option with the highest expected utility.

The key difference from **expected value** (Σ *pᵢ · xᵢ*): what goes into the sum is not the amount but how much the amount *means to you*. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/diminishing-marginal-utility.en|diminishing marginal utility]]

## Why it is a standard of rationality

Von Neumann and Morgenstern (1944) proved that if choices satisfy a few axioms, there is a utility function such that the person behaves as if maximising expected utility. The main axioms *(background; ⚠️ check Pinker's names)*:

| Axiom | Content | What happens if you violate it |
|---|---|---|
| Completeness (comparability) | For any pair of options you prefer one or are indifferent. | You can't choose. |
| Transitivity | A > B and B > C ⇒ A > C. | You become a "money pump". |
| Continuity | Between a better and a worse outcome there is a lottery as good as the middle one. | Infinite values (nothing is "worth any risk"). |
| Independence | If A > B, then (A with probability p, else C) > (B with probability p, else C). | The Allais paradox; the decision changes because of an irrelevant shared component. |

The axioms don't tell you what to value. They only say your choices shouldn't undercut each other.

## Try it

The tool compares three standards on the same choice: expected value, expected utility (with concave utility of the final state), and prospect theory.

> [!sim] risk

Notice: expected utility **does not depend on the frame**. It gives the same answer to both disease presets, because the final states are the same; prospect theory flips. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/framing-effect.en|framing effect]]

## The Allais paradox *(background)*

- Choice 1: **A** = 1 million for sure; **B** = 10 % chance of 5 million, 89 % of 1 million, 1 % of nothing. Most choose A.
- Choice 2: **C** = 11 % chance of 1 million, else nothing; **D** = 10 % chance of 5 million, else nothing. Most choose D.

Remove the shared component (89 % of 1 million in A and B; 89 % of nothing in C and D) and the pairs are identical, so anyone who picks A should pick C. Certainty in A has a special pull that expected utility doesn't capture (the **certainty effect**).

## Critiques and debates

- **Description or norm?** As a description of behaviour the theory fails (Allais, framing). As a norm it is stronger, but contested there too: is regret a legitimate part of utility? If so, choosing A in Allais may be rational.
- **Where do the probabilities come from?** Savage (1954) extended the theory to subjective probabilities; under radical uncertainty (Knight, Keynes) we have no numbers at all. *(background)*
- **Measuring utility.** Utility is defined from choices, which risks circularity ("he chose it, so he maximised utility").

## Common misunderstandings

- **"Expected utility means selfishness or money."** Utility can include anything: others' welfare, morality, peace of mind.
- **"It is rational to maximise expected value."** Not if utility is concave; insurance is then rational even though its expected value is negative.
- **"The theory says people compute probabilities."** It only says a rational chooser behaves *as if* they did.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en|prospect theory]] (the descriptive alternative), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/rationality.en|rationality]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection.en|signal detection]] (the same logic: probability × cost).
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/06-risk-and-reward.en|Ch. 6]]

## Recall questions

> [!question]- How does expected utility differ from expected value?
> Instead of amounts it averages the utilities of the amounts (how much each outcome means to you), weighted by probabilities.

> [!question]- Which axiom does the Allais paradox violate?
> Independence.

> [!question]- Why can insurance be rational even though its expected value is negative?
> Because utility is concave: a sure small loss (the premium) has higher expected utility than a small chance of a ruinous loss.

> [!question]- Does expected-utility theory tell you what to value?
> No; it only requires your choices to be consistent.

## Confidence

**High** for the theory; check Pinker's selection of axioms in the book.
