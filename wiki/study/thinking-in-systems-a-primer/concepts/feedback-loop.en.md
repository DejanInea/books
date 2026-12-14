---
type: "concept"
title: "Feedback loop"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["feedback", "basics"]
updated: "2026-12-14"
---
# Feedback loop

> [!abstract] Definition
> A **feedback loop** is a closed chain of causal connections from a **stock**, through decisions, rules, physical laws or actions that depend on the stock's level, **back to a flow** that changes the same stock.

## In plain language

You check your bank balance (stock), see it's low, and spend less (outflow). Your spending decision depended on the stock and changed the stock. That's a feedback loop. A thermostat reads the room temperature (stock) and switches the heating (inflow). A population (stock) produces births (inflow) in proportion to its size. A rumour spreads faster the more people already know it.

Feedback is how systems **run themselves**. Nobody needs to tell the thermostat when to switch, and nobody needs to plan population growth. The structure does it. That is also why systems persist and resist change: they keep correcting toward their own goals, or keep amplifying their own trends.

There are only **two kinds**:
- **[[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing (B)]]**: oppose change, seek a goal, stabilise.
- **[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing (R)]]**: amplify change in whatever direction it's already going.

Real systems are webs of many loops, and the interesting behavior comes from which loop **dominates** when ([[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|shifting dominance]]).

## Why it matters

Once you see the loops, you stop asking "what caused this?" in a straight line and start asking "what keeps this going?" Feedback turns causes and effects into circles: A causes B, and B, via the stock, causes A. That's why blame is so often misplaced in systems, and why interventions that ignore the loop get absorbed or amplified.

## Diagram

The two basic loops, drawn as causal loop diagrams. The loop's polarity comes from multiplying the signs: an even number of "−" links gives R, an odd number gives B.

```mermaid
flowchart LR
  subgraph R["Reinforcing (R)"]
    direction TB
    S1["Savings balance"] -->|"+"| I1["Interest earned"]
    I1 -->|"+ · R"| S1
  end
  subgraph B["Balancing (B)"]
    direction TB
    T["Coffee temperature"] -->|"+"| G["Gap to room temperature"]
    G -->|"+"| C["Cooling rate"]
    C -->|"− · B"| T
  end
```

## Behavior over time

The two loop types produce the two fundamental shapes: **exponential growth** (R dominant) and **goal-seeking** (B dominant). Combinations produce S-curves, oscillation, and overshoot and collapse ([[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph.en|behavior-over-time graphs]]).

R dominant: growth that feeds itself.

<!-- auto:bot:population:growth -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Population: a reinforcing and a balancing loop"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Population (billions)" 0 --> 30
  line [7, 7.43, 7.89, 8.38, 8.9, 9.45, 10, 10.7, 11.3, 12, 12.8, 13.5, 14.4, 15.3, 16.2, 17.2, 18.3, 19.4, 20.6, 21.9, 23.2]
```

*Lines: blue = Population (billions)*
<!-- /auto:bot:population:growth -->

B dominant: approach to a goal, fast at first, then slower and slower.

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

## Examples

| Area | Loop | Type |
|---|---|---|
| **Everyday** | Hungry → eat → less hungry | B |
| **Personal / habits** | Practice → skill → enjoyment → more practice | R |
| **Business / work** | Good product → word of mouth → users → revenue → better product | R |
| **Business / work** | Overtime → fatigue → errors → more overtime to fix them | R (a vicious one) |
| **Environment** | Arctic ice melts → darker ocean absorbs more heat → more melting | R |
| **Environment** | Predators eat prey → less prey → predators starve → prey recovers | B (with delays → oscillation) |
| **Technology** | Server load → autoscaler adds machines → load per machine falls | B |

## Common misunderstandings

- **"Positive feedback is good, negative is bad."** In systems language, *positive* = reinforcing and *negative* = balancing. Neither is good or bad. Meadows avoids the words for this reason.
- **"Feedback is instant."** Almost every loop contains a [[study/thinking-in-systems-a-primer/concepts/delays.en|delay]], and delays change everything, which is the main lesson of Ch. 2.
- **"Feedback is about communication between people."** In systems, feedback includes physical laws (heat flow), biological processes (births) and rules, not only conversations.
- **"A loop either exists or not."** Loops have *strength*, and their strength changes. Behavior comes from relative strength.

## Going deeper

**Feedback acts only on the future.** Meadows makes a subtle point in the zoo chapter: the information a loop delivers can affect only *future* flows, never the present one. So there is always at least a small delay between the stock and the response. For a balancing loop, the response must account for what will flow in or out *while* it acts, or it will miss its target. *(⚠️ check that this is stated in Ch. 2)*

**Counting signs.** The polarity rule (even number of negative links = reinforcing) is standard causal loop diagram practice, popularised by Senge and Sterman. It's a mechanical check for messy diagrams: trace the loop, count the minuses. *(background)*

**Loop dominance analysis.** In formal system dynamics, researchers (Richardson, Ford, Kampmann and others) developed methods to determine mathematically which loop dominates at each moment. Meadows' "shifting dominance" is the intuitive version. *(background)*

**In this library** *(Claude's connections)*: [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Feldman Barrett) describes the brain as a prediction machine. It runs balancing loops that compare predicted with actual body signals and adjust, which makes emotion a feedback process. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant) is full of reinforcing learning loops: small wins → motivation → practice → skill.

## Connections

[[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] · [[study/thinking-in-systems-a-primer/concepts/flow.en|Flow]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops.en|#8 balancing loops]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 reinforcing loops]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- Define a feedback loop in terms of stocks and flows.
> A chain from a stock, through something that depends on its level (a decision, rule or physical law), back to a flow of that same stock.

> [!question]- A loop has three links: +, −, −. Reinforcing or balancing?
> Reinforcing: two negatives make an even count.

> [!question]- Why can't a feedback loop correct the present moment?
> Its information is about the stock as it already is, so the corrective flow can only change the stock from now on. There is always a delay, however small.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' exact definition of a feedback loop. Mine is a close paraphrase of the idea (stock → decisions/rules/actions dependent on the stock → flow → stock).
> - Which chapter states that feedback can only affect future behavior.
