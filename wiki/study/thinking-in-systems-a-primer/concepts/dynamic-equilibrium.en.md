---
type: "concept"
title: "Dynamic equilibrium"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["stocks-and-flows", "basics"]
updated: "2026-12-14"
---
# Dynamic equilibrium

> [!abstract] Definition
> A stock is in **dynamic equilibrium** when its inflows equal its outflows. Its level stays constant **even though material keeps flowing through it**.

## In plain language

Open the faucet and the drain to exactly the same rate and the water level in the tub doesn't move. Yet the water is constantly being replaced. That's dynamic equilibrium: a steady *level* with continuous *throughput*.

Most of what looks stable in the world is like this. A lake with a constant level has rivers flowing in and out. A city of 300,000 people has births, deaths and migration every day. Your body weight can be stable for years while you eat and burn thousands of calories a day. The stability is not stillness. It is a **balance of flows**, and it can be broken by changing *either* flow.

Meadows' everyday point: stability doesn't mean nothing is happening. If you only watch the level, you miss the fact that the system is working hard to stay where it is, and how quickly the level would change if one flow faltered.

## Why it matters

- **Steady isn't safe.** A stable stock with high throughput is fragile in a specific way: a small change in either flow starts the stock moving. A company with stable headcount but 30 % annual turnover is very different from one with 3 %.
- **Residence time tells you how fast things can change.** In dynamic equilibrium, the average time a unit spends in the stock is stock ÷ throughput. A lake replaced in 10 days responds to pollution fast, while one replaced in 100 years holds pollution for generations.
- **Two kinds of stability.** A stock can be steady because flows *happen* to match (unstable), or because a balancing loop *keeps* them matched (stable, see [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|balancing loop]]).

## Diagram

```mermaid
flowchart LR
  c1(("☁")) -- "inflow = 5 L/min" --> W["Water in the tub<br/>25 L, constant"]
  W -- "outflow = 5 L/min" --> c2(("☁"))
```

*Level constant, throughput 5 L/min, so each litre spends on average 25 ÷ 5 = 5 minutes in the tub.*

## Behavior over time

The level falls while only the drain runs. From minute 5, inflow equals outflow and the line goes flat. That flat line is dynamic equilibrium.

<!-- auto:bot:bathtub:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Bathtub: one stock, two flows"
  x-axis "minutes" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "Water in tub (L)" 0 --> 50
  line [50, 45, 40, 35, 30, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25]
```

*Lines: blue = Water in tub (L)*
<!-- /auto:bot:bathtub:baseline -->

A population where births equal deaths shows the same flat line, with millions of births and deaths a year:

<!-- auto:bot:population:equilibrium -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Population: a reinforcing and a balancing loop"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Population (billions)" 0 --> 7
  line [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]
```

*Lines: blue = Population (billions)*
<!-- /auto:bot:population:equilibrium -->

> [!sim] bathtub
> Interactive: [Bathtub](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/bathtub). Set inflow = outflow at any level: the stock freezes wherever it is.

## Examples

| Area | Stock held steady | Throughput | What breaks it |
|---|---|---|---|
| **Everyday** | Your inbox at ~50 emails | dozens in and out a day | a week of holiday (outflow stops) |
| **Personal / health** | Body weight | ~2,000+ kcal/day each way | a small persistent surplus: +100 kcal/day adds up to several kg a year |
| **Business / work** | Team size of 12 | 4 leave and 4 join per year | a hiring freeze: the outflow continues |
| **Environment** | Lake level | river in, river and evaporation out | drought, irrigation upstream |
| **Technology** | Server queue at ~100 jobs | 1,000 jobs/min each way | a slow deploy halves the outflow, and the queue explodes |

## Common misunderstandings

- **"Equilibrium = nothing happening."** Throughput may be huge; only the *net* is zero.
- **"Equilibrium is the natural or right state."** It's just a state where flows match. It can be a bad equilibrium (chronic understaffing, stable poverty).
- **"If it's been stable for years, it will stay stable."** Only if a balancing loop maintains it. Coincidental equilibria break as soon as one flow drifts.

## Going deeper

**Little's law, formally.** In any stable queue or stock, average stock L = average throughput λ × average time in system W. It holds regardless of the details of arrivals or service, which is why it's so useful: measure two of the three and you know the third. *(background)*

**Homeostasis.** Physiology calls actively maintained dynamic equilibrium *homeostasis*: body temperature, blood sugar, blood pH. Each is held by one or more balancing loops, and each can be overwhelmed. Systems thinking gives the same picture for organisations and ecosystems. *(background)*

**Turnover as hidden information.** Two systems with the same stock and different throughput have very different memories. Bank deposits replaced every week can vanish in a bank run within days. Trust built over decades is a stock with tiny throughput: slow to build, slow to drain, unless the outflow suddenly spikes. *(Claude's synthesis)*

**In this library** *(Claude's connection)*: [[books/kako-razmisljati-manj-za-vse-ki|Kako razmišljati manj]] (Petitcollin) describes rumination as a mind in a high-throughput equilibrium: thoughts constantly flowing in and out, but the stock of worry never falling. Read in Meadows' terms, it's a stock with no effective outflow.

## Connections

[[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] · [[study/thinking-in-systems-a-primer/concepts/flow.en|Flow]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|Stocks as buffers]] · [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- Is a stock in dynamic equilibrium unchanging inside?
> No. Its contents are continuously replaced. Only the level is constant, because inflow = outflow.

> [!question]- A lake holds 1,000 million m³ and 10 million m³ flow through per year. How long does water stay, on average?
> About 100 years (1,000 ÷ 10), so pollution entering it will also linger a long time.

> [!question]- What is the difference between a coincidental and a maintained equilibrium?
> A coincidental one exists only because the flows happen to match. A maintained one has a balancing loop that adjusts a flow whenever the stock drifts.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - The term "dynamic equilibrium" is used in Ch. 1 with the bathtub. Check whether Meadows mentions residence time or turnover explicitly (I think she doesn't; that part is background).
