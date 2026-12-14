---
type: "concept"
title: "Flow"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["stocks-and-flows", "basics"]
updated: "2026-12-14"
---
# Flow

> [!abstract] Definition
> A **flow** is a rate of change of a stock: material, money, people or information moving into (inflow) or out of (outflow) a stock **per unit of time**.

## In plain language

If a [[study/thinking-in-systems-a-primer/concepts/stock.en|stock]] is the water in the tub, flows are the faucet and the drain. Births and deaths are flows of a population. Income and spending are flows of a bank account. Hiring and resignations are flows of a workforce. Emissions and absorption are flows of atmospheric CO₂.

A flow is always measured *per time*: litres per minute, people per year, euros per month. That's the easiest way to tell a flow from a stock. If you could photograph it at an instant and count it, it's a stock. If you need a stopwatch, it's a flow.

Flows are where **decisions act**. You can't directly set a stock (you can't decide to have 10,000 € in the bank this second), but you can change flows (earn, spend, save). In every feedback loop, information about a stock comes back to adjust a flow.

## Why it matters

- **All action happens through flows.** Policy that targets a stock directly ("reduce unemployment to 5 %") has to work through flows (hiring rate, job losses, entry into the labour force), and flows take time to move a stock.
- **Flows can be decoupled.** Because a stock sits between them, inflow and outflow don't have to match at every moment. That gives systems both slack and inertia ([[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|stocks as buffers]]).
- **People see stocks more than flows, and inflows more than outflows.** So the cheapest lever, reducing an outflow, is the one most often overlooked.

## Diagram

A workforce: two flows into one stock, one out.

```mermaid
flowchart LR
  c1(("☁")) -- "hiring (people/month)" --> S["Employees<br/>(stock)"]
  c2(("☁")) -- "transfers in" --> S
  S -- "resignations + retirements (people/month)" --> c3(("☁"))
```

## Behavior over time

Flows determine the *slope* of the stock: the stock rises when total inflow is greater than total outflow, falls when it is smaller, and is flat when they are equal. In the bathtub: drain only → straight decline; faucet = drain → flat; faucet > drain → straight rise at the difference.

<!-- auto:bot:bathtub:fill -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Bathtub: one stock, two flows"
  x-axis "minutes" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "Water in tub (L)" 0 --> 60
  line [50, 45, 40, 35, 30, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55]
```

*Lines: blue = Water in tub (L)*
<!-- /auto:bot:bathtub:fill -->

*The stock's slope changes the moment the inflow changes (minute 5), but its level carries the whole history.*

> [!sim] bathtub
> Interactive: [Bathtub](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/bathtub). The dashed lines (right axis) are the flows, the solid line is the stock.

## Examples

| Area | Stock | Inflows | Outflows | The overlooked lever |
|---|---|---|---|---|
| **Everyday** | Clutter at home | things bought, gifts | things given away, thrown out | outflow: one-in-one-out rule |
| **Personal** | Energy for the day | sleep, food, breaks | work, worry, screens | outflow: fewer draining meetings |
| **Business / work** | Customers | acquisition | churn | outflow: churn is often cheaper to reduce than acquisition to raise |
| **Environment** | Groundwater | rain recharge | pumping | outflow: pumping limits |
| **Technology** | Bug backlog | new bugs found | bugs fixed | inflow: fewer bugs created (tests, design) |

## Common misunderstandings

- **"Flows and stocks are measured in the same units."** No: things vs. things per time. Mixing them is the most common systems error (deficit vs. debt, emissions vs. concentration).
- **"If the inflow is shrinking, the stock is shrinking."** Only if it falls below the outflow.
- **"A flow can be changed instantly."** Sometimes (a faucet). But many flows depend on other stocks (capital, skills, trust), so they too change slowly.

## Going deeper

**The calculus behind it.** The flow is the derivative of the stock: dS/dt = Σ inflows − Σ outflows. The stock is the integral of the flows. Meadows avoids the notation, but every picture in the book is a translation of this relationship. Recognising that **stocks integrate and flows differentiate** explains why stocks smooth out noise in flows and why reacting to a flow's day-to-day noise is usually overreaction. *(background)*

**Information flows are different.** A material flow depletes its source (water leaves the tank). An information flow doesn't: telling someone the tank level doesn't empty the tank. That's why Meadows draws information links as thin arrows, separate from the pipes. Many systems problems come from treating information as if it were scarce, or material as if it were infinite. *(background ⚠️ check the diagram conventions in the book)*

**In this library** *(Claude's connections)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke) describes the pleasure–pain balance in flow terms. Repeated dopamine surges are inflows that trigger compensating outflows (tolerance), and the stock of baseline mood drifts down. [[books/lifespan-why-we-ageand-why-we|Lifespan]] frames ageing as the outflow of repair falling behind the inflow of damage.

## Connections

[[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] · [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium.en|Dynamic equilibrium]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|Stocks as buffers]] · [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|Feedback loop]] · [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures.en|#10 stock-and-flow structures]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- How can you tell whether something is a stock or a flow?
> By its units. A stock is a quantity at an instant (litres, people). A flow is a quantity per unit of time (L/min, people/year).

> [!question]- Where do decisions act in a system: on stocks or on flows?
> On flows. Stocks change only as a result of flows.

> [!question]- A company spends heavily on new customers while 30 % leave every year. What is the overlooked lever?
> The outflow, churn. Reducing it raises the stock of customers as effectively as more acquisition, often more cheaply.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' observation that people pay more attention to stocks than flows, and to inflows than outflows: check where she states it and how.
