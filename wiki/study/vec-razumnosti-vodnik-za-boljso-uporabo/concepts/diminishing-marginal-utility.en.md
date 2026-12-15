---
type: "concept"
title: "Diminishing marginal utility"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 6
lang: "en"
confidence: "high"
tags: ["concept", "utility", "bernoulli", "risk", "inequality"]
updated: "2026-12-15"
---
# Diminishing marginal utility

## Definition

**Marginal utility** is the extra utility from one more unit of a good. **Diminishing marginal utility** means each further unit is worth less than the one before: the first slice of bread means a lot to a hungry person, the tenth almost nothing. The utility function is therefore **concave** (bending downwards).

## Bernoulli and the St. Petersburg paradox *(background)*

The game: toss a coin until it lands heads. If that happens on toss *n*, you win 2ⁿ ducats. The expected value is ½·2 + ¼·4 + ⅛·8 + … = 1 + 1 + 1 + … = **infinite**, yet nobody would pay more than a few ducats to play.

In 1738 Daniel Bernoulli proposed that people value not money but its utility, and that utility grows roughly **logarithmically**. With *u(x) = ln x* the game's expected utility is finite: Σ 2⁻ⁿ · ln 2ⁿ = 2 ln 2, equivalent to a sure **4 ducats**. (A more careful calculation would include initial wealth; the conclusion is the same.)

## Consequences

- **Risk aversion.** With concave utility, a 50 : 50 bet on +100 or −100 is worse than nothing: losing 100 hurts more than gaining 100 pleases. Risk aversion is thus not an error but a mathematical consequence of concavity.
- **Insurance.** You pay a small sure loss (the premium) to avoid a small chance of a ruinous loss. Expected value is negative (the insurer has to make money), but expected utility is positive.
- **Inequality and redistribution.** If a thousand euros means more to a poor person than to a rich one, transferring it raises total utility. This is one of the classic arguments for progressive taxation; the counter-arguments are incentives and property rights. *(background)*
- **Happiness and income.** Life satisfaction rises roughly with the **logarithm** of income: doubling income gives about the same gain whether from 1,000 to 2,000 or from 50,000 to 100,000 (Stevenson and Wolfers 2008; Killingsworth 2021). *(background; ⚠️ check whether Pinker cites this in this chapter)*

## How it works in the tool

In the tool, expected utility uses *u(state) = state^α*. At α = 1 utility is linear and expected utility agrees with expected value ("indifferent"); the lower α, the more curved the function and the more risk-averse the chooser.

> [!sim] risk

## Limits

- **Concavity is not enough for small stakes.** Rabin (2000) showed that if someone turns down a 50 : 50 bet of +110 / −100 at every wealth level, expected-utility theory implies they would also turn down a −1,000 / + infinity bet. Rejecting small bets therefore isn't explained by the diminishing marginal utility of wealth but by **loss aversion**. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en|prospect theory]] *(background)*
- **People sometimes seek risk** (lotteries, gambling), which purely concave utility can't explain.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility.en|expected utility]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en|prospect theory]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/temporal-discounting.en|temporal discounting]] (a similar curvature of value over time).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/nonlinearity.en|nonlinearity]]: concave utility is a nonlinear link between a stock (wealth) and what the stock means. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/06-risk-and-reward.en|Ch. 6]]

## Recall questions

> [!question]- What is the St. Petersburg paradox, and how did Bernoulli resolve it?
> A game with infinite expected value that nobody would pay much for; Bernoulli proposed that the utility of money is logarithmic, so the expected utility is finite (about 4 ducats).

> [!question]- Why does risk aversion follow from diminishing marginal utility?
> Because with concave utility, losing an amount lowers utility more than gaining it raises it.

> [!question]- What argument for redistribution follows from diminishing marginal utility?
> The same sum gives a poor person more utility than a rich person loses, so the transfer raises total utility.

> [!question]- What does Rabin's argument show?
> That rejecting small bets can't be explained by concave utility of wealth; loss aversion is needed.

## Confidence

**High.** The maths and history are well established; check whether Pinker cites the happiness–income data.
