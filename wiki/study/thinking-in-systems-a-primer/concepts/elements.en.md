---
type: "concept"
title: "Elements"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["basics"]
updated: "2026-12-14"
---
# Elements

> [!abstract] Definition
> **Elements** are the parts of a system you can list: the players, cells, people, machines, trees, accounts. They are the most visible part of a system, and usually the **least decisive** for how it behaves.

## In plain language

Ask someone to describe a system and they'll start with its elements: "A university has students, professors, buildings, a library…" Elements are concrete and countable, and they can be intangible too: school pride, a reputation, academic prowess.

Meadows' surprising claim is that you can usually **replace every element and keep the same system**. A football team that turns over all its players over a decade is still recognisably the same team, playing the same game under the same rules. Your body replaces most of its cells over the years and stays you. A government department with entirely new staff tends to behave like the old one.

This doesn't mean elements are irrelevant. It means their influence on behavior is weaker than that of the interconnections and purpose, *unless* changing an element also changes a relationship or a goal. A new CEO who only fills the chair changes little. A new CEO who rewrites the incentive scheme changes the system, through the interconnections.

## Why it matters

It explains a recurring disappointment: **firing people, reshuffling teams, or electing new faces often changes less than hoped.** If the rules, information flows and goals stay the same, the new elements are pressed into the old behavior. It also points to where to look instead.

## Diagram

Two teams with different players but the same rules produce the same kind of game.

```mermaid
flowchart TB
  subgraph Y1["Year 1"]
    A1["Players A, B, C"] --> R1["Same rules of the game"]
  end
  subgraph Y10["Year 10"]
    A2["Players X, Y, Z"] --> R2["Same rules of the game"]
  end
  R1 --> G["Same kind of behavior"]
  R2 --> G
```

## Behavior over time

No characteristic pattern of its own. Swapping elements while the structure stays the same typically leaves the [[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph.en|behavior-over-time]] pattern unchanged, apart from noise.

## Examples

| Area | Elements changed | Why behavior stayed the same |
|---|---|---|
| **Everyday** | You switch to a new phone | Same apps, notifications and habits → same screen time |
| **Business / work** | A team is fully restaffed | Same targets, same tools, same deadlines → same firefighting |
| **Politics / society** | A new party wins the election | Same budget rules, same bureaucracy, same lobby structure → similar policies |
| **Health** | Your body's cells are replaced | Same DNA and regulatory feedback → same you |
| **Technology** | A codebase gets a new team | Same architecture and release process → same kinds of bugs |

## Common misunderstandings

- **"Elements don't matter."** They matter when they are *also* interconnections or goals in disguise, such as a leader who sets the culture or a keystone species. Meadows' claim is about typical relative influence.
- **"People are just elements."** People are elements, but they also perceive, decide and can change rules. Their capacity to rewire the system is far more important than their identity as parts.
- **"Better people will fix it."** Sometimes. More often, good people in a bad structure produce bad outcomes.

## Going deeper

- **The ecological exception.** Keystone species (wolves in Yellowstone, sea otters in kelp forests) show that some elements carry many interconnections. Removing them changes the whole web. Meadows' ordering holds for typical elements, not hubs. *(background)*
- **Personnel vs. policy.** W. Edwards Deming estimated that most quality problems (he said 94 %) come from the system rather than from workers. It's a famous number, though more a heuristic than a measurement. It's the same idea in management form. *(background ⚠️ the number is Deming's estimate, not data)*
- **In this library** *(Claude's connection)*: [[books/steve-jobs|Steve Jobs]] (Isaacson) is a counterexample worth arguing with. Apple's change after Jobs' return looks like an element changing a system, but on closer reading he changed goals and interconnections (product line, design authority, reporting lines). In Meadows' terms, he operated as a goal-setter, not just a player.

## Connections

[[study/thinking-in-systems-a-primer/concepts/system.en|System]] · [[study/thinking-in-systems-a-primer/concepts/interconnections.en|Interconnections]] · [[study/thinking-in-systems-a-primer/concepts/purpose.en|Purpose]] · [[study/thinking-in-systems-a-primer/leverage/lp-12-numbers.en|#12 numbers]] (changing elements and parameters is the weakest lever) · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- Why is replacing elements usually the weakest way to change a system?
> Behavior is produced mainly by interconnections and purpose. New elements in the old structure are pressed into the old behavior.

> [!question]- When can changing an element change the whole system?
> When the element also changes interconnections or goals, for example a leader who rewrites incentives, or a keystone species.

> [!question]- Give an intangible element of a university.
> Its reputation, school spirit, or academic standards.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Which examples Meadows uses for intangible elements (I believe "school pride" and "academic prowess" for a university).
