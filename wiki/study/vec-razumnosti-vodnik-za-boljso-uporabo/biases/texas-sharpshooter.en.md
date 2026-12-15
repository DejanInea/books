---
type: "bias"
title: "Texas sharpshooter fallacy"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "en"
confidence: "high"
tags: ["bias", "post-hoc", "coincidence", "p-hacking"]
updated: "2026-12-15"
---
# Texas sharpshooter fallacy

## The error

Finding a pattern **after** looking at the data and then treating its improbability as evidence. Named after a Texan who fires at a barn wall and then paints a target around the tightest cluster of holes. Pinker calls the underlying mistake confusing **prior and post hoc probabilities**. *(⚠️ check Pinker's term)*

## Classic examples

- **Coincidences**: you think of a friend and the phone rings. The probability of *that* call at *that* moment is tiny; the probability that *some* such coincidence happens to *someone* among millions of people each day is near 1.
- **The birthday problem**: in a group of 23 people, the chance that two share a birthday is over 50 %, because there are 253 pairs. *(background)*
- **Psychic "hits"** and Nostradamus' "predictions", matched to events after the fact.
- **Cancer clusters** and "unlucky" towns, selected from thousands of places. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|randomness]]

## In science

The same error, done with statistics, is **p-hacking** and the **garden of forking paths**: test many outcomes, subgroups or analyses and report the one that came out "significant". With 20 independent tests at *p* < 0.05, one false positive is expected. This is a major cause of the **replication crisis**. The remedy is **pre-registration**: state the hypothesis and analysis before seeing the data. *(background)* → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]]

## Why the mind does it

We are built to notice patterns and to be surprised by them, not to count all the non-patterns we ignored. Every coincidence is vivid; the millions of non-coincidences leave no memory.

## The tool that fixes it

- **Ask: how many chances were there for something like this to happen?**
- **Specify the target before shooting**: decide what would count as evidence before looking.
- **Replicate**: a real effect shows up again in new data; a painted target doesn't.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|Randomness]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conspiracy-thinking.en|conspiracy thinking]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|seeking the wrong goal]]: when "significant results" become the goal of research, p-hacking follows. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/04-probability-and-randomness.en|Ch. 4]].

## Recall questions

> [!question]- What is the Texas sharpshooter fallacy?
> Drawing the target around the data after the fact, then treating the pattern's improbability as evidence.

> [!question]- Why is it not surprising that two of 23 people share a birthday?
> There are 253 pairs, so the chance of at least one match exceeds 50 %.

> [!question]- How does p-hacking relate to the Texas sharpshooter?
> Running many analyses and reporting the significant one is choosing the target after seeing the shots.

> [!question]- What is the remedy in science?
> Pre-registration of hypotheses and analyses, and replication in new data.

## Confidence

**High.** Check Pinker's terminology and examples.

> [!warning] ⚠️ Check against the book
> - Whether Pinker uses the term "Texas sharpshooter" and which coincidence examples he gives.
