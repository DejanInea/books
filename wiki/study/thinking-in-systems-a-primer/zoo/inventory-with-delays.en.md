---
type: "zoo"
title: "Inventory with delays"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "en"
confidence: "high"
tags: ["delays", "oscillation", "balancing-loop", "systems-zoo"]
updated: "2026-12-14"
---
# Inventory with delays

> [!abstract] Definition
> A balancing loop that keeps a stock (a car dealer's inventory) at a goal, but with **delays** in perceiving the need, in responding to it and in receiving the result. The delays make a perfectly sensible policy **overshoot and oscillate**, and the counterintuitive cure is often to react **more slowly**, not faster.

## In plain language

A car dealer wants to keep enough cars on the lot for about ten days of sales. Every day she sells some and orders some. If sales rise, she orders more to rebuild the stock. A simple, sensible balancing loop.

Now add three realistic delays:
1. **Perception delay.** She doesn't react to one good day. She averages sales over several days before believing they've really changed.
2. **Response delay.** She doesn't close the whole gap in one order. She makes up the shortfall over a few days.
3. **Delivery delay.** Cars ordered today arrive days later from the factory.

Then let demand rise by 10 % and stay there. Inventory falls (more is sold than arrives). She notices, late, and orders more, to cover the higher sales *and* rebuild the stock. The orders take days to arrive, so she keeps ordering. When the pipeline finally delivers, it delivers too much. Inventory overshoots, she cuts orders, the cuts arrive late, and the lot runs short again. **One permanent 10 % step produces swings far larger than 10 %.**

Meadows then tries the obvious fixes. Shortening the perception delay barely helps. **Reacting faster makes it worse.** Reacting *more slowly* damps the oscillation. Her lesson: delays are strong determinants of behavior, and changing their length can change behavior a lot, in either direction.

## Why it matters

- **Oscillation is a structure, not a mystery.** Boom–bust in hog prices, housing, commodity cycles and hiring cycles often comes from this loop: a goal, a gap, a corrective response and a delay.
- **Aggressive correction amplifies.** When you can't see the pipeline (what's already ordered, hired, planted, prescribed), reacting hard to the gap overshoots.
- **The lever is information and patience.** Account for what is already in the pipeline, or react more gently. Both work better than reacting faster.

## Diagram

```mermaid
flowchart LR
  S["Sales"] -->|"+ ‖ perception"| PS["Perceived sales"]
  PS -->|"+"| DI["Desired inventory"]
  DI -->|"+"| GAP["Inventory gap"]
  INV["Inventory on the lot"] -->|"−"| GAP
  GAP -->|"+ ‖ response"| O["Orders"]
  PS -->|"+"| O
  O -->|"+ ‖ delivery"| DL["Deliveries"]
  DL -->|"+ · B"| INV
  S -->|"−"| INV
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

*One balancing loop (B) with three delays ‖ on its way around.*

## Behavior over time

**Baseline:** perception 5 days, response 3 days, delivery 5 days. At day 25 demand rises 10 % for good. Inventory drops, overshoots the new target and swings for weeks before settling.

<!-- auto:bot:inventory:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Inventory with delays: a car dealership"
  x-axis "days" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 193, 206, 227, 228, 216, 214, 221, 225, 220, 217, 219, 222, 221, 219, 219]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Lines: blue = Cars on the lot · orange = Desired inventory (10 days of sales)*
<!-- /auto:bot:inventory:baseline -->

**React faster (response 1.5 days):** the swings grow instead of dying out. In this run orders swing between 0 and almost 3× normal sales.

<!-- auto:bot:inventory:faster -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Inventory with delays: a car dealership"
  x-axis "days" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 195, 223, 234, 201, 213, 249, 209, 190, 254, 241, 174, 225, 279, 213, 172]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Lines: blue = Cars on the lot · orange = Desired inventory (10 days of sales)*
<!-- /auto:bot:inventory:faster -->

**React more slowly (response 7 days):** the oscillation almost disappears.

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
> Interactive: [Inventory](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory). Before moving each slider, predict: better or worse? Then compare the dashed flows (right axis): orders swing much more than sales.

## Examples

| Area | Stock | Delays | Typical oscillation |
|---|---|---|---|
| **Everyday** | Shower temperature | water takes seconds to reach you | too hot, too cold, too hot |
| **Personal / health** | Blood sugar with insulin | absorption, effect | hypo- and hyperglycaemia swings |
| **Business / work** | Staff headcount | noticing workload, hiring takes months | hiring sprees, then freezes and layoffs |
| **Economy** | Housing stock | permits and construction take years | construction booms and busts |
| **Agriculture** | Hog or cattle supply | breeding to market takes months | the classic "hog cycle" in prices |
| **Technology** | Server capacity with autoscaling | metrics lag, instances boot slowly | flapping: scale up, scale down, repeat |

## Common misunderstandings

- **"Faster reaction is always better."** Only if you can also see the pipeline. Otherwise faster reaction means overreaction.
- **"The fluctuations come from fluctuating demand."** Here demand changed once. The swings are produced inside the system.
- **"Remove the delays."** Some can be shortened (delivery), many can't. The practical lever is usually to *account* for delays, not to eliminate them.

## Going deeper

**Second-order systems.** A balancing loop with a delay behaves like a damped spring: depending on the ratio between the response speed and the delay, it approaches the goal smoothly (overdamped), with a few swings (underdamped), or with growing swings (unstable). Control engineers call the threshold the stability margin; system dynamicists show it with the same three cases. *(background)*

**The Beer Game and the bullwhip effect.** Forrester's group at MIT built a board game of a four-stage supply chain (retailer, wholesaler, distributor, factory). Players almost always produce wild oscillations, with orders swinging more the further upstream they are. John Sterman's analysis (1989) showed the main cause: players ignore the "supply line" of orders already placed. Logistics calls this the *bullwhip effect*. *(background)*

**The supply-line fix.** The standard improvement is to order based on inventory *plus* what's already on order (the supply line), and to adjust both gently. In the model, that's adding an information link from the pipeline to the order decision: a [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 information flows]] intervention. *(background)*

**In this library** *(Claude's connection)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke) describes the brain's pleasure–pain balance with a delayed counter-response: the "gremlins" on the pain side arrive late and overshoot, so chasing pleasure produces swings into craving. It's a biological inventory oscillation.

## Connections

[[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|Stocks as buffers]] · [[study/thinking-in-systems-a-primer/zoo/thermostat.en|Thermostat]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|Bounded rationality]] · [[study/thinking-in-systems-a-primer/leverage/lp-09-delays.en|#9 delays]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 information flows]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo.en|Ch. 2]]

## Recall questions

> [!question]- Name the three delays in the car dealer model.
> The perception delay (averaging sales before believing a change), the response delay (closing the gap gradually) and the delivery delay (from order to arrival).

> [!question]- Why does reacting faster make the oscillation worse?
> The dealer orders more strongly while earlier orders are still on their way. When they all arrive, the inventory overshoots further, and the cut-back overshoots the other way.

> [!question]- What single piece of information would most improve the dealer's policy?
> Knowing how many cars are already ordered but not delivered (the supply line), so she stops ordering for gaps that are already being filled.

## Confidence

**High** for the structure and the main result (faster response worsens, slower response damps). **Medium** for Meadows' exact numbers.

> [!warning] ⚠️ Check against the book
> - Meadows' delay values (I believe perception 5 days, response 3 days, delivery 5 days, and a 10 % permanent rise in sales; my model uses those, but check).
> - What she reports for each change: I recall that shortening the perception delay makes things slightly worse rather than better, shortening the response delay makes it worse, and lengthening it (to about 6 days) damps the oscillation. Check the details.
> - Whether she mentions the hog cycle or the Beer Game (I think not; both are background).
