---
type: "concept"
title: "Delays"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "en"
confidence: "high"
tags: ["delays", "oscillation", "feedback", "why-systems-surprise"]
updated: "2026-12-14"
---
# Delays

> [!abstract] Definition
> A **delay** is the time between a cause and its effect in a system: between when a stock changes and when someone perceives it, between a decision and its action, between an action and its result. Delays are everywhere in systems, and they are strong determinants of behavior. **Delays in balancing loops cause oscillation**, and changing the length of a delay can dramatically change how a system behaves.

## In plain language

Every feedback loop runs on information about a stock, and that information is always somewhat old. A thermostat reacts within minutes, a manager to last month's report, a government to last year's statistics, and a climate to emissions from decades ago. The decision then takes time to turn into action (orders have to be delivered, factories built, people trained), and the action takes time to show results.

When a balancing loop has to act through delays, it keeps correcting for a gap that has already started closing. The person in the shower turns up the hot water, feels nothing, turns it up more, and gets scalded, then over-corrects with cold. The car dealer in Meadows' example orders more cars when sales rise, but the cars arrive late, so they order even more, then find themselves drowning in stock and cut orders hard, so the shortage comes back. **The system oscillates not because anyone is foolish, but because they're acting on old information in a loop with a delay.**

Meadows' counter-intuitive finding, from the inventory model: **reacting faster makes oscillation worse.** Reacting more slowly, or shortening the delay that can actually be shortened, damps it.

## Why it matters

- **Most oscillations are structural.** Business cycles, hog cycles, commodity prices, hiring and layoff waves, boom and bust in housing: much of this comes from delays in balancing loops, not from external shocks.
- **Delays decide what's possible.** If a system's delays are long, you can't steer it by short-term reaction; you have to plan ahead.
- **Delay length is a leverage point** ([[study/thinking-in-systems-a-primer/leverage/lp-09-delays.en|#9]]), but often one that's hard to change. Physical delays (building a power plant, growing a forest) can't be negotiated away.

## Diagram

The dealership's balancing loop with two delays: a perception delay (averaging sales) and a delivery delay.

```mermaid
flowchart LR
  INV["Inventory on the lot"] -->|"−"| GAP["Gap = target − inventory<br/>(perceived ‖)"]
  GAP -->|"+"| ORD["Orders to the factory"]
  ORD -->|"+ ‖ delivery delay"| DEL["Deliveries"]
  DEL -->|"+ · B (with delays)"| INV
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

*Reading it:* more inventory means a smaller gap, so fewer orders and, **later**, fewer deliveries. One "−" link makes this a balancing loop, but every ‖ makes the correction late, so it overshoots.

## Behavior over time

**Baseline:** a 10 % jump in demand at day 25 makes inventory oscillate for a long time before it settles.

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

**Faster reaction (response 1.5 days instead of 3):** the dealer closes the gap more aggressively, and the oscillation gets **bigger**, not smaller.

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

**Slower reaction (response 7 days):** the swings are much smaller. Patience damps oscillation.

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
> Interactive: [Inventory with delays](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory). Try shortening each of the three delays separately: perception, response and delivery. They don't have the same effect.

## Examples

| Area | Delay | Typical result |
|---|---|---|
| **Everyday** | The shower: water takes seconds to reach you | scalding and freezing |
| **Personal / health** | Eating: the feeling of fullness lags 15–20 minutes *(background)* | overeating |
| **Business / work** | Hiring: months from need to productive employee | hiring when the boom is over, firing when it returns |
| **Environment** | CO₂ and ocean heat: decades between emissions and warming | acting too late, warming "already in the pipeline" |
| **Society** | Education: 15–20 years from policy to workforce | shortages and gluts of engineers, doctors, teachers |
| **Technology** | Monitoring that averages over 5 minutes plus an autoscaler | servers added after the spike, removed during the next one |

## Common misunderstandings

- **"Faster reaction is always better."** Not in a loop with a delay you can't shorten: aggressive reaction amplifies oscillation. Shorten the delay itself, or react more gently.
- **"Oscillation means someone made a mistake."** Usually it's the structure. Replace the people and the cycle continues.
- **"Delays are just annoying waiting."** They're structural parameters: they set the period and amplitude of the system's swings.
- **"Remove all delays."** Some delays are stabilising (stocks as buffers are, in a sense, delays). And a too-short perception delay makes you react to noise.

## Going deeper

**The math of oscillation.** A first-order balancing loop with no delay approaches its goal smoothly (exponential decay). Add a delay and the loop becomes a higher-order system: if the correction is strong compared with the delay, the solutions become oscillatory. In control theory this is phase lag: when the response lags by half a cycle, a negative feedback acts like a positive one. Our inventory model uses a 3rd-order delivery delay, which is what makes the long-tailed ringing realistic. *(background)*

**The Beer Game.** MIT's supply-chain game (Sterman) reliably produces the "bullwhip effect": with only a few weeks of delay between four stages, small changes in customer demand become huge swings at the factory, and players blame each other, never the structure. *(background)*

**Two kinds of delay.** Information delays (perception, reporting) and material delays (delivery, construction) behave differently in the model. Information delays can often be shortened cheaply; material delays usually can't. Meadows notes that delays are often a better place to intervene by *slowing down growth* than by trying to speed up the response. *(⚠️ check the exact framing)*

**In this library** *(Claude's connections)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): the pleasure–pain balance is a delayed balancing loop; the delayed "pain" side explains why craving outlasts the pleasure. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond): "creeping normality", where slow change escapes perception, is a perception delay at the scale of societies. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): the years-long lag between smartphone adoption and the measured effects on adolescent mental health made the response slow.

## Connections

[[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|Inventory with delays]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|Stocks as buffers]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|Bounded rationality]] · [[study/thinking-in-systems-a-primer/leverage/lp-09-delays.en|#9 delays]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us.en|Ch. 4]]

## Recall questions

> [!question]- What is the typical behavior of a balancing loop with a significant delay?
> Oscillation: overshoot and undershoot around the goal.

> [!question]- In the car dealership model, what happens when the dealer reacts faster?
> The oscillation gets bigger. Slower reaction damps it.

> [!question]- Name three kinds of delay in a typical feedback loop.
> Perception (information about the stock), response (decision → action), delivery (action → effect on the stock).

> [!question]- Why is delay length a weak leverage point in practice?
> It's often physical and can't be changed, even though changing it would have a large effect.

## Confidence

**High.** The central claims (delays in balancing loops cause oscillation; faster response worsens it in the dealership model) are central to the book.

> [!warning] ⚠️ Check against the book
> - Meadows' exact parameter values for the dealership (perception 5 days, response 3, delivery 5): this is my reconstruction, and the model here is calibrated to give similar behavior.
> - Whether she frames the advice as "slow down the growth" in this section or in the leverage-points chapter.
