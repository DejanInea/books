---
type: "leverage-point"
title: "9. Delays"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "feedbacks", "delays"]
updated: "2026-12-14"
---
# 9. Delays: the lengths of time relative to the rates of system changes

> [!abstract] What it is
> The length of the **delays** in a feedback loop, measured **relative to how fast the system changes**. A delay that's too long compared with the rate of change causes overshoot and oscillation; a delay that's too short causes overreaction to noise. Changing delays can change behavior dramatically, but many delays can't be changed.

## In plain language

A feedback loop can only correct what it can see, when it sees it, as fast as it can act. If the information arrives late, or the action takes a long time to work, the loop keeps correcting after the problem has passed: [[study/thinking-in-systems-a-primer/concepts/delays.en|oscillation]]. If you could shorten the delay, the oscillation would shrink. That's why delays are powerful.

But many delays are physical: a power plant takes ten years to build, a forest decades to grow, a child two decades to become a worker, CO₂ centuries to leave the atmosphere. Those can't be negotiated. Meadows' practical point: when you can't shorten a delay, **slow down the rate of change** so the system has time to respond, which is often easier than speeding up the response.

## Why it sits here on the list

- Delays are among the most decisive structural features of feedback loops, which puts them above parameters and physical structure.
- But they're often fixed by physics or biology, which keeps them below the loops themselves.
- And "faster" isn't always better: shortening a perception delay too much makes a system jumpy.

## Examples

| Area | Delay | Changing it |
|---|---|---|
| **Personal** | Weighing yourself once a month | weekly feedback lets you correct gently |
| **Work** | Quarterly customer surveys | continuous feedback; shorter release cycles |
| **Society** | Statistics months old when policy is set | faster data for central banks; better nowcasting |
| **Environment** | Decades between emissions and warming | can't shorten: so slow the emissions down early |
| **Technology** | Monitoring that alerts after 15 minutes | real-time alerts, but avoid alerting on noise |

## In the models

The car dealer: reacting faster to a delay that can't be shortened makes oscillation **worse**; reacting more slowly calms it.

<!-- auto:bot:inventory:slower -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Inventory with delays: a car dealership"
  x-axis "days" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 192, 194, 207, 218, 222, 222, 221, 220, 219, 220, 220, 220, 220, 220, 220]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Lines: blue = Cars on the lot · orange = Desired inventory (10 days of sales)*
<!-- /auto:bot:inventory:slower -->

> [!sim] inventory
> Interactive: [Inventory with delays](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory). Shorten the delivery delay (if only you could!) and compare with shortening the response delay.

## Pitfalls

- **Speeding up the response instead of the delay.** As the inventory model shows, faster reaction to a delayed signal amplifies oscillation.
- **Ignoring delays altogether.** The most common modelling error, according to Sterman's experiments: people act as if effects were immediate. *(background)*

## Going deeper

**Which delay to change.** In the dealership model, three delays (perception, response, delivery) behave differently. Halving each one in turn: a shorter perception delay changes almost nothing (the stock still swings between about 194 and 234 cars, against 193–230 at baseline), a shorter delivery delay narrows the swings (195–220), and a shorter response delay widens them a lot (168–281). Before intervening, know which delay you're changing. *(background, from the model)*

**Growth rate as the real lever.** Many of the world's problems (climate, resource depletion) involve long physical delays that can't be changed. Meadows' consequence: the rate of growth itself becomes the lever, because a slower system gives its slow feedbacks time to work. *(⚠️ check her framing)*

**In this library** *(Claude's connections)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): the delay between pleasure and the following "pain" makes self-correction hard; her advice to wait (around four weeks of abstinence) gives the delayed loop time to reset.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|Inventory with delays]] · [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures.en|#10 Structures]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops.en|#8 Balancing loops]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- Why does Meadows measure delays "relative to the rates of system change"?
> A delay is only a problem if the system changes significantly during it; the same delay is harmless in a slow system and destabilising in a fast one.

> [!question]- What can you do when a delay can't be shortened?
> Slow down the rate of change of the system, so the delayed feedback has time to act.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Her example of a delay that can't be changed (I believe power plant construction or the electricity industry). Check.
