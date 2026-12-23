---
type: "concept"
title: "Availability cascades"
book: "thinking-fast-and-slow"
chapter: 13
lang: "en"
confidence: "high"
tags: ["concept", "risk", "media", "public-policy", "affect"]
updated: "2026-12-23"
---
# Availability cascades

## Definition

An **availability cascade** (Timur Kuran and Cass Sunstein, 1999) is a self-reinforcing process in which media coverage of an (often minor) danger triggers public concern, which prompts more coverage, which produces more fear, until policy responds with measures out of proportion to the risk ([[study/thinking-fast-and-slow/chapters/13-availability-risk.en|ch. 13]]).

## The loop

```mermaid
flowchart LR
  A[Media coverage] --> B[Ease of recall]
  B --> C[Perceived risk and fear]
  C --> D[Public concern]
  D --> A
  D --> E[Policy response]
  F[Availability entrepreneurs] --> A
```

**Availability entrepreneurs:** individuals and organizations who deliberately keep a stream of news about a danger flowing. Anyone who puts the risk in perspective is accused of a cover-up.

## Examples from the book

| Example | Year | What happened |
|---|---|---|
| Love Canal | 1979 | toxic waste; massive coverage, the Superfund law; the health danger was overstated according to Kahneman |
| Alar | 1989 | a chemical on apples; public fear, withdrawal from the market; the risk was small |
| Terrorism | 2000s | few victims, enormous attention and fear |

## The affect heuristic

Paul Slovic showed that people judge risk and benefit with **one feeling**: what they like seems beneficial and safe; what they dislike seems risky and useless. When told that a technology has large benefits, people also lower its perceived risk, though they learned nothing new about the risk.

## Slovic versus Sunstein

| | Paul Slovic | Cass Sunstein |
|---|---|---|
| Who judges risk | experts and the public each have their own values | experts and cost-benefit analysis |
| Public fear | legitimate; the public distinguishes "good" and "bad" deaths | a distortion that misallocates resources |
| Role of policy | take the public's emotions into account | shield policy from cascades |

**Kahneman's position:** fear is real and causes suffering, so policy must take it into account; at the same time it should be guided by an assessment of the actual risk.

## Analysis

**A cascade as a reinforcing loop.** A cascade is a typical **reinforcing loop** between attention and coverage; only balancing loops, such as public fatigue or a policy measure, stop it. Social media speed the loop up. → [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing loop]] *(Claude's connection)*

> [!question] Was the fear at Love Canal exaggerated?
> Kahneman follows Sunstein's account that the danger was overstated. Other sources stress residents' real health problems; the assessment is disputed. *(background)*

## Self-test questions

> [!question]- What is an availability cascade?
> A self-reinforcing chain between coverage of a danger, public fear and more coverage, leading to disproportionate policy measures.

> [!question]- What is the affect heuristic?
> Judging risk and benefit with one feeling: what we like seems beneficial and safe.

> [!question]- Where do Slovic and Sunstein disagree?
> Slovic regards public fear as a legitimate expression of values; Sunstein sees it as a distortion from which expert analysis should shield policy.

## Links

- **In this book:** [[study/thinking-fast-and-slow/biases/availability.en|availability heuristic]], [[study/thinking-fast-and-slow/biases/rare-events.en|rare events]].
- **Guides:** [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] (Thinking in Systems), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic.en|Availability heuristic]] (Pinker).

## Reliability

**High** for the mechanism; assessments of individual cases (Love Canal) are disputed.
