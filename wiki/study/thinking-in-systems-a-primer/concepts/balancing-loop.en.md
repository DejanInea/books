---
type: "concept"
title: "Balancing loop"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["feedback", "goal-seeking"]
updated: "2026-12-14"
---
# Balancing loop (B)

> [!abstract] Definition
> A **balancing feedback loop** is goal-seeking. It compares a stock with a goal and adjusts a flow to **close the gap**, which stabilises the stock and resists change in either direction.

## In plain language

A hot cup of coffee cools toward room temperature, and an iced coffee warms toward it. The bigger the gap between the coffee and the room, the faster the heat flows, so the coffee approaches room temperature quickly at first and then more and more slowly. The "goal" here is just physics, but the structure is the same as a thermostat, a hungry person looking for food, or a manager reordering stock when shelves get low.

Every balancing loop has the same parts: a **stock**, a **goal** (explicit or implicit), a way of **perceiving the gap**, and a **response** that changes a flow in proportion to that gap. Wherever you find a system that "wants" to stay somewhere, such as a body temperature, a budget, a market price or a habit, there is a balancing loop.

Balancing loops are sources of **stability and resistance to change**. That's good when you want stability and frustrating when you want change: push a system away from its goal and its balancing loops push back.

## Why it matters

- **It explains resistance.** A policy that pushes a stock away from what the system's actors want triggers balancing loops that undo it. That's the core of [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|policy resistance]].
- **Goals are leverage.** If you change the goal of a balancing loop, the same structure tracks the new goal. That's why [[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3 goals]] rank so high.
- **Gaps close asymptotically.** Proportional correction means the last bit of the gap takes the longest. Expecting a linear approach leads to impatience and over-correction.
- **Competing balancing loops settle in between.** If another loop pulls the stock toward a different goal (heat leaking outside), the stock settles *short of* the goal. Meadows' thermostat example shows this.

## Diagram

A thermostat as a causal loop diagram (B1), with a competing balancing loop (B2): heat leaking to the outside.

```mermaid
flowchart LR
  T["Room temperature"] -->|"−"| G1["Gap to setting"]
  SP["Thermostat setting"] -->|"+"| G1
  G1 -->|"+"| H["Furnace heat in"]
  H -->|"+ · B1"| T
  T -->|"+"| G2["Gap to outside"]
  OUT["Outside temperature"] -->|"−"| G2
  G2 -->|"+"| L["Heat loss"]
  L -->|"− · B2"| T
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

## Behavior over time

**Goal-seeking.** The room warms quickly when far from the setting and ever more slowly as it approaches. Note that it settles about 1 °C *below* the setting (18 °C), because the heat-loss loop B2 pulls toward the outside temperature.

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

When it's colder outside, B2 is stronger and the room settles further below the setting:

<!-- auto:bot:thermostat:cold -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Thermostat: two competing balancing loops"
  x-axis "hours" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 12.7, 13.8, 14.3, 14.6, 14.6, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Lines: blue = Room temperature (°C) · orange = Thermostat setting (°C)*
<!-- /auto:bot:thermostat:cold -->

> [!sim] thermostat
> Interactive: [Thermostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat). Change the insulation and the outside temperature; watch where the room settles and which loop dominates.

## Examples

| Area | Stock | Goal | Gap-closing response |
|---|---|---|---|
| **Everyday** | Phone battery | "enough to get through the day" | charge when it drops below ~30 % |
| **Personal / health** | Blood sugar | ~5 mmol/L | insulin release / hunger |
| **Business / work** | Inventory | target stock level | reorder in proportion to the shortfall |
| **Business / work** | Team workload | "sustainable pace" | say no, reprioritise, hire |
| **Environment** | Predator population | what the prey can support | starvation and lower births when prey is scarce |
| **Technology** | Server CPU load | 60 % | autoscaler adds or removes instances |
| **Society** | Inflation | central bank target (~2 %) | interest rates up or down |

## Common misunderstandings

- **"Balancing loops are good."** They hold any goal, including bad ones: a stable poverty trap, an organisation that always returns to old habits.
- **"The stock will reach the goal."** Not if a competing loop pulls elsewhere (thermostat) or the response is limited (the furnace has a maximum).
- **"Stronger correction is better."** With delays, an aggressive response overshoots and oscillates ([[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|inventory with delays]]).
- **"The goal is written down somewhere."** Many goals are implicit: social norms, what "feels normal", the level people are used to.

## Going deeper

**The mathematics: exponential decay toward a goal.** With proportional correction, the gap shrinks by the same *fraction* per unit of time: gap(t) = gap(0)·e^(−t/τ), where τ (the time constant) = 1 ÷ correction rate. After τ the gap is down to about 37 %, after 3τ to about 5 %. That gives a practical rule: **a balancing loop takes roughly 3–4 time constants to get "basically there".** *(background)*

**Why the thermostat undershoots.** With proportional heating k·(setting − T) and loss l·(T − outside), the room settles where they're equal: T* = (k·setting + l·outside) ÷ (k + l). It always lies between the setting and the outside temperature, closer to whichever loop is stronger. Engineers fix the gap with *integral* control (keep adding heat as long as any gap persists), which is the "I" in PID controllers. Meadows' fix is the human version: set the thermostat a bit higher than you want. *(background; ⚠️ check Meadows' advice)*

**Goal erosion.** If the goal of a balancing loop is allowed to depend on the stock's actual past performance, the loop can drift: "we never hit the target, so let's lower it". That's the trap [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance.en|drift to low performance]].

**In this library** *(Claude's connections)*: [[books/odresitev-revolucionarno-znanstveno-dokazano-zdravljenje-kronicne|Odrešitev]] (Gordon & Ziv) treats chronic pain as a balancing loop whose "goal" (danger alarm) got stuck. The therapy resets the goal rather than fighting the stock. [[books/emocije-razumevanje-custev-v-psihoterapiji|Emocije]] (Milivojević) describes emotions as signals of a gap between the situation and a person's wishes, which is the perception step of a balancing loop.

## Connections

[[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|Feedback loop]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/zoo/thermostat.en|Thermostat]] · [[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|Policy resistance]] · [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance.en|Drift to low performance]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops.en|#8 balancing loops]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3 goals]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- Name the four parts of any balancing loop.
> A stock, a goal, a perception of the gap between them, and a response that changes a flow to close the gap.

> [!question]- Why does a room heated by a thermostat settle slightly below the setting?
> A second balancing loop, heat loss to the outside, pulls toward the outside temperature. The room settles where furnace heat equals heat loss, which is below the setting.

> [!question]- Why does a coffee cup cool fast at first and slowly later?
> The cooling rate is proportional to the gap with room temperature. As the gap shrinks, so does the flow.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - The coffee cup example (cooling and warming toward room temperature) is in Ch. 1. The thermostat with heat loss is in Ch. 2 (systems zoo).
> - Meadows' practical advice about the thermostat setting: check what she suggests (I believe setting the goal a little beyond the desired level, or accounting for the leak).
