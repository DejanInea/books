---
type: "concept"
title: "Purpose (function)"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["basics", "goals"]
updated: "2026-12-14"
---
# Purpose (function)

> [!abstract] Definition
> A system's **purpose** (for human systems) or **function** (for non-human ones) is what it reliably achieves. It is best **deduced from behavior, not from rhetoric or stated goals**.

## In plain language

The purpose of a thermostat is to hold a temperature. The function of a digestive system is to break down food and move nutrients into the body. Those are easy. With human systems it gets interesting, because the stated purpose and the actual one often differ.

A government that says its priority is the environment but spends almost nothing on it has a revealed purpose that isn't environmental protection. A school that says it develops curiosity but grades only test recall has a revealed purpose of producing test recall. Meadows' rule of thumb: **watch what the system does for a while.** That tells you the purpose.

Purposes are often **not intended by anyone**. Nobody wants traffic jams, unemployment or an arms race, but the systems that produce them act as if that were their purpose. Purposes also **nest**: each player wants to win, the team wants to win, the league wants to sell tickets, the sport wants to survive. Sub-purposes can conflict with the overall one, which Meadows later calls *suboptimisation* ([[study/thinking-in-systems-a-primer/concepts/hierarchy.en|hierarchy]]).

## Why it matters

Purpose is the **most influential** of a system's three parts. Change it and everything else reorganises: the same elements, with rewired interconnections, start producing something different. That's why [[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3 goals]] sits near the top of the leverage points.

## Diagram

Stated vs. revealed purpose. The behavior follows the feedback that is actually measured and rewarded.

```mermaid
flowchart LR
  S["Stated purpose<br/>'customer satisfaction'"] -. "words" .-> X(("?"))
  M["What is measured and rewarded<br/>monthly sales"] --> D["Decisions<br/>(discounts, pushy upsells)"]
  D --> B["Observed behavior<br/>sales up, complaints up"]
  B --> R["Revealed purpose<br/>= monthly sales"]
```

## Behavior over time

Purpose shows up as the **goal** a balancing loop seeks. In the [[study/thinking-in-systems-a-primer/zoo/thermostat.en|thermostat]] the purpose is the setting, and the room temperature is pulled toward it. Change the goal and the same structure tracks the new goal.

<!-- auto:bot:thermostat:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Thermostat: two competing balancing loops"
  x-axis "hours" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 13.9, 15.6, 16.3, 16.6, 16.8, 16.8, 16.8, 16.8, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Lines: blue = Room temperature (°C) · orange = Thermostat setting (°C)*
<!-- /auto:bot:thermostat:baseline -->

*The room (blue) is pulled toward the purpose built into the system, the thermostat setting (orange).*

## Examples

| Area | Stated purpose | Revealed purpose (from behavior) |
|---|---|---|
| **Everyday** | "I want to read more books" | Evenings go to the phone → the revealed purpose is easy entertainment |
| **Business / work** | "We value quality" | Releases ship on the date whatever the bug count → the date is the purpose |
| **Society** | A health system "for health" | Pays per procedure → maximises procedures, not health |
| **Environment** | Fishing quotas "for sustainability" | Quotas set above scientific advice every year → short-term catch is the purpose |
| **Technology** | A social app "to connect people" | Optimised for time-on-app → engagement is the purpose |

## Common misunderstandings

- **"Purpose = what the mission statement says."** No. It's what the behavior shows.
- **"If the purpose is bad, someone chose it."** Often nobody did. It emerges from interconnections and incentives.
- **"A system has one purpose."** Systems nest, and sub-systems have their own purposes, which may pull against the whole.
- **"Revealed purpose means hypocrisy."** Sometimes. More often people sincerely want the stated goal, but the structure rewards something else.

## Going deeper

**POSIWID.** The cybernetician Stafford Beer coined the phrase "**the purpose of a system is what it does**" (POSIWID). It's a stronger version of Meadows' principle. Used carefully it's a diagnostic tool; used carelessly it can become cynicism. Meadows' version, *deduce* the purpose from behavior, keeps it as a hypothesis to test. *(background)*

**Goodhart and Campbell.** Once a measure becomes the goal, the system's purpose quietly shifts to the measure. Goodhart's law in economics and Campbell's law in social policy describe how this corrupts both the indicator and the behavior. That is exactly [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|seeking the wrong goal]] in Ch. 5. *(background)*

**In this library** *(Claude's connections)*: [[books/zacni-z-zakaj-kako-nas-veliki|Začni z zakaj]] (Sinek) is a management book about making the stated purpose *become* the operating one. In Meadows' terms, it aligns interconnections with purpose. [[books/the-infinite-game|The Infinite Game]] argues that organisations choosing a finite goal (winning a quarter) over an infinite one (staying in the game) shift their whole behavior. That is a purpose change at the top of the leverage hierarchy.

## Connections

[[study/thinking-in-systems-a-primer/concepts/system.en|System]] · [[study/thinking-in-systems-a-primer/concepts/elements.en|Elements]] · [[study/thinking-in-systems-a-primer/concepts/interconnections.en|Interconnections]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] (purpose as goal) · [[study/thinking-in-systems-a-primer/concepts/hierarchy.en|Hierarchy]] (suboptimisation) · [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|Seeking the wrong goal]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3 goals]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- How do you find out a system's purpose?
> Watch its behavior over time. The purpose is what it reliably produces, not what it claims.

> [!question]- Why is purpose the most powerful of the three parts?
> It organises everything else. Change the goal and the same elements and links get rewired to pursue it.

> [!question]- What is suboptimisation?
> When a sub-system's purpose (a department's target, a player's personal stats) dominates at the expense of the whole system's purpose.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - The government example ("says it cares about the environment but allocates little money") is, I believe, close to Meadows' own example. Check the details.
