---
type: "chapter"
title: "Ch. 29 The Fourfold Pattern"
book: "thinking-fast-and-slow"
chapter: 29
lang: "en"
confidence: "high"
tags: ["chapter", "fourfold-pattern", "decision-weights", "allais", "risk"]
updated: "2026-12-23"
---
# Chapter 29: The Fourfold Pattern

## Summary

**Decision weights.** We don't weigh probabilities linearly. An increase from 0 to 5% (the **possibility effect**) and from 95 to 100% (the **certainty effect**) feels much larger than one from 60 to 65%. → [[study/thinking-fast-and-slow/concepts/fourfold-pattern.en|the fourfold pattern]]

**The Allais paradox (1952).** At a meeting of economists, Maurice Allais showed that even leading decision theorists (Savage among them) chose in violation of expected utility theory, because they overweighted certainty.

**Weights from research.** Tversky and Kahneman (1992) estimated decision weights; the values below come from their function (γ = 0.61):

| Probability (%) | 1 | 2 | 5 | 10 | 20 | 50 | 80 | 90 | 95 | 98 | 99 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Decision weight | 5.5 | 8.1 | 13.2 | 18.6 | 26.1 | 42.1 | 60.7 | 71.2 | 79.3 | 87.1 | 91.2 |

Rare events are overweighted (1% → 5.5), near-certain ones underweighted (99% → 91.2) (⚠️ the book gives 60.1 for 80%).

**The fourfold pattern.**

| | Gains | Losses |
|---|---|---|
| **High probability** (certainty effect) | 95% chance to win $10,000: fear of disappointment → **risk averse**; accept an unfavorable settlement | 95% chance to lose $10,000: hope to avoid the loss → **risk seeking**; reject a favorable settlement |
| **Low probability** (possibility effect) | 5% chance to win $10,000: hope of a large gain → **risk seeking**; lotteries | 5% chance to lose $10,000: fear of a large loss → **risk averse**; insurance |

**Lawsuits.** A plaintiff with a 95% chance of winning leans toward settling (risk averse); a defendant facing a near-certain loss leans toward fighting on (risk seeking). In **frivolous lawsuits**, the plaintiff with a small chance is willing to gamble (a lottery), while the defendant avoids a small chance of a large loss and pays a settlement; frivolous plaintiffs get more than they should.

**Desperate gambles.** Risk seeking for losses explains why failing firms and armies losing a war take even bigger risks rather than accept the loss.

## Key ideas

- Decision weights overweight small and underweight large probabilities.
- Four combinations (gain/loss × high/low probability) produce four attitudes to risk.
- Risk seeking for losses leads to desperate gambles.
- In the long run, this is costly.

## Pages

- [[study/thinking-fast-and-slow/concepts/fourfold-pattern.en|The fourfold pattern]]

## Analysis

**The tool.** The `prospect` tool computes the fourfold pattern for a prize of 10,000: the sure amount worth as much as a 95% chance of 10,000 is **7,685** (expected value 9,500), and for 5% it is **998** (expected value 500). → [[study/thinking-fast-and-slow/concepts/prospect-theory.en|prospect theory]] *(Claude's connection)*

## What to look for when rereading

- The Allais paradox and the economists' reaction.
- The table of decision weights.
- The frivolous-lawsuit example.

## Self-test questions

> [!question]- What are the possibility effect and the certainty effect?
> Possibility effect: moving from 0 to a small probability feels large; certainty effect: moving from nearly certain to certain feels large.

> [!question]- Why do people buy lottery tickets and insurance at the same time?
> For a small probability of a gain they seek risk (lottery); for a small probability of a loss they avoid it (insurance).

> [!question]- Why do frivolous plaintiffs have an advantage in settlements?
> Because the plaintiff with a small chance seeks risk, while the defendant avoids a small chance of a large loss and prefers to pay.

## Links

- **In this book:** [[study/thinking-fast-and-slow/concepts/prospect-theory.en|prospect theory]], [[study/thinking-fast-and-slow/biases/rare-events.en|rare events]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en|Prospect theory]] (Pinker).

## Reliability

**High.**
