---
type: "bias"
title: "Gambler's fallacy"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "en"
confidence: "high"
tags: ["bias", "independence", "randomness", "hot-hand"]
updated: "2026-12-15"
---
# Gambler's fallacy

## The error

Believing that after a run of one outcome of an **independent** random process, the other outcome becomes "due". After five reds at roulette, black feels more likely; it isn't.

## Classic example

At the Monte Carlo casino in 1913, black came up 26 times in a row on a roulette wheel; gamblers lost millions betting on red, sure that the streak had to end. Each spin still had the same odds. *(background)*

## Why the mind does it

- **Representativeness**: we expect even short sequences to look like the long-run 50–50, so a streak feels "unrepresentative" and in need of correction (Tversky and Kahneman's "law of small numbers").
- **Many real processes do have memory**: drawing cards without replacement, weather, depleting resources. The intuition is right for them and wrong for dice and coins.

## The mirror image: the hot hand

The opposite belief, that a player who has scored several times is "hot" and more likely to score again, was declared a fallacy by Gilovich, Vallone and Tversky (1985). In 2018 Joshua Miller and Adam Sanjurjo showed that the original analysis contained a subtle statistical bias, and corrected data suggest a small real hot-hand effect. A good example of how a famous "bias" can itself be revised. *(background ⚠️ check whether Pinker mentions the reanalysis)*

## The tool that fixes it

- **Ask whether the process has memory.** Coins, dice, roulette and independent draws don't; cards without replacement and people do.
- **The law of large numbers works by dilution, not correction**: an early surplus of reds is not cancelled by blacks, just swamped by thousands of later spins.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|Randomness and clustering]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability.en|conditional probability]] (independence), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean.en|regression to the mean]] (which is real, and often confused with "correction").
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/04-probability-and-randomness.en|Ch. 4]].

## Recall questions

> [!question]- What is the gambler's fallacy?
> Believing that after a streak in an independent random process, the opposite outcome is due.

> [!question]- How does the law of large numbers actually even things out?
> By dilution: early deviations are swamped by many later trials, not cancelled by compensating outcomes.

> [!question]- What happened to the "hot hand fallacy" after 2018?
> Miller and Sanjurjo found a statistical bias in the original analysis; corrected data suggest a small real hot hand.

## Confidence

**High** for the fallacy; check Pinker's treatment of the hot hand.

> [!warning] ⚠️ Check against the book
> - Whether Pinker treats the hot hand as a fallacy or mentions the Miller–Sanjurjo reanalysis.
