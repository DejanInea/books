---
type: "trap"
title: "Policy resistance"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "goals", "fixes-that-fail"]
updated: "2026-12-14"
---
# Policy resistance

> [!abstract] Definition
> When several actors each want the same stock to be at a **different level**, each runs a balancing loop that pulls toward their own goal. Any one actor's push is met by stronger pushes from the others. The result is a system stuck near where it was, with ever greater effort on all sides: **fixes that fail**.

## In plain language

Think of a stock that several parties care about: the supply of drugs on the street, the price of bread, a company's headcount, a child's bedtime. The government wants less of the drug; users want enough of it; dealers want to sell it; police want arrests. Each actor watches the stock, compares it with their own goal and acts on the gap.

When the government cracks down, supply falls, the price rises, dealing becomes more profitable, new dealers come in, users steal more to pay, and the stock drifts back. Every actor is working harder, and nothing has changed except the cost. Meadows calls it **policy resistance**: the system seems to resist the policy, but really it's the other actors' balancing loops pulling back.

The more strongly one party pulls, the harder the others pull. Effort escalates while the stock barely moves. Then if the strongest party suddenly lets go, the stock can swing sharply in the other direction.

## Why it matters

- It explains why **"try harder"** policies so often fail: the war on drugs, price controls, many bans, rigid company rules.
- It reveals the **hidden cost**: a stuck system with high effort on all sides is not neutral; it's expensive and exhausting.
- It shows that the leverage lies in the **goals** of the actors, not the strength of any one push.

## The way out (Meadows)

1. **Let go.** Stop pushing. The other actors' efforts, which were partly a reaction to yours, relax too. The stock may move less than feared, and everyone saves energy. Then talk about everyone's goals.
2. **Find overarching goals.** Look for a goal that all actors can share, so they pull in the same direction. Meadows contrasts two responses to a falling birth rate: Romania's ban on abortion and contraception in 1967, which briefly sent births sharply up (the crude birth rate roughly doubled in a year), then was undone by illegal abortions, abandoned children and orphanages; and Sweden in the 1930s, which made the goal *every child wanted and well cared for* and supported families, a goal people could share. *(⚠️ check details)*

## Diagram

Two balancing loops around one stock, with goals that can't both be met.

```mermaid
flowchart LR
  S["State of the system<br/>(e.g. drug supply)"] -->|"+"| G1["Gap for actor 1<br/>(supply − goal₁)"]
  G1 -->|"+"| A1["Actor 1's effort<br/>(enforcement)"]
  A1 -->|"− · B1"| S
  S -->|"−"| G2["Gap for actor 2<br/>(goal₂ − supply)"]
  G2 -->|"+"| A2["Actor 2's effort<br/>(supplying, smuggling)"]
  A2 -->|"+ · B2"| S
  linkStyle 2 stroke:#2f6f8f,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
```

*Reading it:* each loop has one "−", so both are balancing, but they're balancing toward **different goals**. Whatever one achieves, the other undoes.

## Behavior over time

Characteristic pattern (no simulation here): the stock stays roughly flat, while the effort of each actor rises step by step. When one actor gives up abruptly, the stock jumps toward the other actor's goal, which is often what makes letting go look frightening.

## Examples

| Area | The stock | Actors with different goals | What happens |
|---|---|---|---|
| **Everyday** | Child's bedtime | parent vs. child | more negotiation, same bedtime |
| **Personal / health** | Body weight | strict diet vs. hunger and metabolism | rebound, yo-yo dieting |
| **Business / work** | Headcount in a department | hiring freeze vs. managers' needs | contractors, re-labelled roles |
| **Environment** | Fish catch | quotas vs. fleet capacity | under-reporting, discards |
| **Society** | Drug supply | police vs. dealers and users | higher prices, more crime, supply similar |
| **Technology** | Software installed by employees | IT lockdown vs. people who need tools | shadow IT |

## Common misunderstandings

- **"They just need stronger enforcement."** That raises the others' counter-effort; the result is escalation, not change.
- **"Letting go means giving up."** It's a tactic: it removes the reason for the others' counter-pull, so the conversation about goals can begin.
- **"Policy resistance means people are bad."** Each actor is pursuing a goal that's reasonable from where they stand (see [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|bounded rationality]]).

## Going deeper

**Forrester's original insight.** Jay Forrester, Meadows' teacher, argued in the 1970s that complex social systems are "counter-intuitive": policies often fail or backfire because the system adjusts around them. Policy resistance is the general name for this. *(background)*

**Unintended consequences, Prohibition.** US alcohol prohibition (1920–33) is the textbook case: consumption fell at first, then organised crime, bootlegging and dangerous home-distilled alcohol grew, and enforcement escalated, until the policy was abandoned. *(background)*

**The Romanian case** (Decree 770, 1966). Births roughly doubled in 1967, then fell back over the following years as people found ways around the ban; maternal deaths from illegal abortions rose sharply, and many children ended up in state orphanages. *(background; exact numbers ⚠️)*

**In this library** *(Claude's connections)*: [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott): high-modernist schemes failing because local actors, with their own goals and knowledge, quietly work around them. [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): the body's own balancing loop pushing back against every dose is policy resistance inside one person. [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): pushing people with arguments often hardens them; listening (letting go) changes more minds.

## Connections

[[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|Bounded rationality]] · [[study/thinking-in-systems-a-primer/traps/escalation.en|Escalation]] · [[study/thinking-in-systems-a-primer/traps/rule-beating.en|Rule beating]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3 goals]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5]]

## Recall questions

> [!question]- What is the structure of policy resistance?
> Several balancing loops around the same stock, each pulling toward a different goal.

> [!question]- Why does stronger effort by one actor rarely help?
> The others' gaps grow, so they push back harder; effort escalates and the stock barely moves.

> [!question]- What are Meadows' two ways out?
> Let go (stop pushing so the others can relax too), and find an overarching goal that all actors share.

## Confidence

**High** for the structure and ways out. **Medium** for details of the Romanian and Swedish examples.

> [!warning] ⚠️ Check against the book
> - Romania's decree is from 1966, applied from 1967. Check how Meadows describes the size and duration of the birth increase.
> - Check whether the Sweden example is in this section and how she phrases its goal.
