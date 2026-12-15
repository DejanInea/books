---
type: "concept"
title: "Randomness and clustering"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "en"
confidence: "medium"
tags: ["concept", "randomness", "clusters", "patterns"]
updated: "2026-12-15"
---
# Randomness and clustering

## Definition

A **random** process is one whose outcomes can't be predicted from previous outcomes: it has no memory and no pattern beyond its overall probabilities. A key and counter-intuitive property: **random sequences contain clusters and streaks**, more than people expect.

## In plain language

Ask people to write a "random" sequence of 100 coin tosses and they alternate too much: few runs longer than three. A real sequence of 100 tosses usually (about 80 % of the time) contains a run of six or more of the same side, and almost always (97 %) a run of five. Scatter dots randomly on a map and they will clump, leaving empty patches. Our pattern detector sees the clumps and looks for a cause.

## In the book

Pinker uses randomness to explain why people see meaning where there is none: **cancer clusters** near power lines, **streaks** in sport, patterns in the stars. A classic example is the German V-1/V-2 bombing of London in WWII: residents believed the bombs targeted some districts, but a statistical analysis (R. D. Clarke, 1946) showed the hits fitted a random (Poisson) distribution. *(⚠️ check which examples Pinker uses)*

## A quick calculation

How likely is at least one run of 5 heads or 5 tails in 50 tosses? About **82 %**; in 100 tosses, about **97 %** (simulation). So a "streak of five" in a season of 50–100 attempts is expected from chance alone. *(background)*

## Why it matters

- **Clusters invite causal stories.** A town with an unusual number of cancer cases is almost certain to exist somewhere by chance; investigating every one wastes resources, but ignoring all of them could miss a real cause. The statistical question is whether the cluster is more extreme than chance predicts *given how many places we looked*. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]]
- **Apophenia** (seeing patterns in noise) is the price of a pattern-detecting brain: missing a real pattern (a predator) was costlier than seeing a false one. *(background)*

## Common misunderstandings

- **"Random means evenly spread."** Even spreading is a sign of a non-random process (like trees planted in rows).
- **"After a streak, the other outcome is due."** → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy.en|gambler's fallacy]].

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy.en|Gambler's fallacy]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean.en|regression to the mean]] (Ch. 9).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure.en|events, behavior, structure]]: look for patterns over time, but test them against chance before inferring structure. *(Claude's connection)*
- [[books/zajedavski-um-kako-nalezljive-ideje-ubijajo|Zajedavski um]] (Saad): conspiracy theories as pattern-seeking run wild. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/04-probability-and-randomness.en|Ch. 4]].

## Recall questions

> [!question]- Do random sequences tend to alternate or to clump?
> To clump: they contain longer runs and tighter clusters than people expect.

> [!question]- What did the analysis of the WWII bombing of London show?
> That the hits, which seemed targeted, fitted a random (Poisson) distribution.

> [!question]- Why would a brain evolve to over-detect patterns?
> Missing a real pattern (e.g. a predator) was costlier than reacting to a false one.

## Confidence

**Medium.** The statistics are certain; Pinker's specific examples should be checked.

> [!warning] ⚠️ Check against the book
> - Whether Pinker uses the London bombing, cancer clusters and other examples.
