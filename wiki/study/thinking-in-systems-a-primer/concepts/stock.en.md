---
type: "concept"
title: "Stock"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["stocks-and-flows", "basics"]
updated: "2026-12-14"
---
# Stock

> [!abstract] Definition
> A **stock** is an accumulation: the amount of something in a system at a given moment, something you could see, count or measure if you froze time.

## In plain language

Water in a bathtub, money in a bank account, books on your shelf, trust between two colleagues, carbon in the atmosphere. These are all stocks. A stock isn't an event. It's a *level*. It's what is there right now, built up from everything that flowed in and out before.

A stock can change in only one way: through its [[study/thinking-in-systems-a-primer/concepts/flow.en|flows]]. Inflows fill it and outflows drain it. That's why Meadows describes a stock as a kind of memory: its current level is the record of all the past differences between inflow and outflow.

Stocks usually change **slowly**, even when the flows change quickly. A full bathtub doesn't empty the instant you pull the plug, and a forest doesn't regrow in a season. That slowness is a problem, because you can't fix a stock overnight. It's also a gift, because stocks act as [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|buffers]] that let inflows and outflows run at different rates for a while.

## Why it matters

- **Stocks set the pace of change.** Since they move slowly, systems have momentum. Expecting instant results from a policy that has to change a stock (skills, soil quality, public debt, reputation) leads to frustration and to over-correction.
- **There are two levers, not one.** You can raise a stock by increasing the inflow *or* by decreasing the outflow. People tend to focus on inflows: earn more, discover more oil, hire more. Plugging the outflow is often cheaper: spend less, use energy more efficiently, keep the staff you have.
- **Most decisions in a system are made by looking at stocks.** People and organisations act to keep stocks where they want them. That is how [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|feedback loops]] form.

## Diagram

Stock-and-flow diagram: the box is the stock, the arrows are flows, and the clouds ☁ are sources and sinks outside the system boundary.

```mermaid
flowchart LR
  src(("☁")) -- "inflow (faucet)" --> W["Water in the tub<br/>(stock)"]
  W -- "outflow (drain)" --> snk(("☁"))
```

## Behavior over time

A tub with 50 L of water, draining at 5 L/min. After 5 minutes the faucet is turned on at 5 L/min. From then on inflow equals outflow, so the level stops falling and stays at 25 L. That's [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium.en|dynamic equilibrium]]: the water keeps moving, but the stock doesn't change.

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

Same tub, but with the faucet opened to 7 L/min. Inflow now exceeds outflow, so the stock rises in a straight line, at a rate equal to the difference (2 L/min).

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

> [!sim] bathtub
> Interactive simulation: [Bathtub](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/bathtub). Move the inflow and outflow sliders and watch when the level rises, falls or holds.

## Examples

| Area | Stock | Inflow | Outflow |
|---|---|---|---|
| **Everyday** | Your phone's battery charge | charging | apps, screen, radio |
| **Personal / habits** | Savings account | income you put aside | spending, withdrawals |
| **Personal / health** | Body fat | energy eaten beyond needs | energy burned beyond intake |
| **Business / work** | Open support tickets (backlog) | new tickets | resolved tickets |
| **Business / work** | Employees | hiring | resignations, retirements |
| **Environment / society** | CO₂ in the atmosphere | emissions | uptake by oceans and plants |
| **Technology** | Technical debt in a codebase | shortcuts taken | refactoring |

The CO₂ case shows the usual trap. Even if yearly emissions (the inflow) *stop growing*, the stock keeps *rising* as long as inflow is greater than outflow. To stabilise the stock, the inflow has to fall all the way to the level of the outflow.

## Common misunderstandings

- **Confusing the stock with the flow.** A budget *deficit* is a flow, while the *debt* is the stock. Emissions are a flow, while the concentration is the stock. "The deficit is shrinking" doesn't mean "the debt is shrinking".
- **"If the inflow is falling, the stock is falling."** Not necessarily. The stock falls only when outflow is greater than inflow.
- **Expecting instant response.** Stocks absorb change gradually. Watching a stock that hasn't moved yet and pushing harder is a classic road to overshoot.
- **Only counting physical things.** Confidence, knowledge, goodwill and frustration behave as stocks too.

## Going deeper

**The mathematics is one line.** A stock is the integral of its net flow: S(t) = S(0) + ∫ (inflow − outflow) dt, or, as a rate, dS/dt = inflow − outflow. Everything else in the book (loops, delays, oscillation) comes from making the flows depend on the stocks. A quick check against the stock/flow mix-up is the **units**: a stock is measured in *things* (litres, people, tonnes), a flow in *things per unit of time* (L/min, hires/year). If an argument adds a quantity in tonnes to one in tonnes/year, it has confused the two. *(background)*

**Residence time: how long things stay.** In a steady state, the average time a unit spends in a stock equals *stock ÷ throughput*. In operations research this is Little's law. It turns stocks into waiting times you can feel:
- 200 open tickets, 40 resolved per day → a new ticket waits about **5 days**.
- 50 employees, 10 leaving per year → average tenure about **5 years**.
- To cut the waiting time you either shrink the stock (limit work in progress) or raise the throughput. Adding more inflow capacity alone does nothing. *(background)*

**People are bad at this, even experts.** In well-known experiments by John Sterman and Linda Booth Sweeney, highly educated participants (MIT graduate students) were asked about a CO₂ "bathtub". Many concluded that stabilising emissions would stabilise concentrations, which is the inflow-equals-stock confusion described above. Meadows' insistence on the bathtub is a correction for a widespread intuition, not a children's example. *(background ⚠️ the study is real; check the details if you cite it)*

**Stocks are also where the system's "memory" and inertia live.** That is why the systems Meadows calls resilient usually have large, well-managed stocks (reserves, savings, biodiversity, skills). It is also why systems tuned for efficiency, with lean inventories and no slack, behave well until they suddenly don't (see [[study/thinking-in-systems-a-primer/concepts/resilience.en|resilience]] and [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers.en|#11 buffers]]).

**In other books in your library** *(Claude's connections)*:
- [[books/lifespan-why-we-ageand-why-we|Lifespan]] (Sinclair) treats ageing as damage that accumulates faster than repair can remove it: a stock whose outflow (repair) is falling behind.
- [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): tolerance and "pain debt" build up and fade like stocks. That is why recovery takes weeks, not days.
- [[books/kako-deluje-spomin|Kako deluje spomin]] (Ranganath): what you remember is a stock that is constantly rewritten. Recall is a flow that changes the stock.

## Connections

- Changed only by [[study/thinking-in-systems-a-primer/concepts/flow.en|flows]]. Holds steady in [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium.en|dynamic equilibrium]].
- Lets inflow and outflow get out of step: [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|stocks as buffers]], [[study/thinking-in-systems-a-primer/concepts/delays.en|delays]].
- Stock levels are what [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|feedback loops]] monitor: [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|balancing]] and [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing]].
- Two-stock systems: [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en|non-renewable resource]], [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en|renewable resource]].
- As leverage points: [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers.en|#11 buffers]], [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures.en|#10 stock-and-flow structures]].
- Chapter: [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1 The Basics]].

## Recall questions

> [!question]- What are the only two ways to raise a stock?
> Increase the inflow, or decrease the outflow. Both work the same way on the level. The outflow is often the cheaper lever.

> [!question]- Annual emissions have been flat for five years. Is atmospheric CO₂ stable?
> No. As long as emissions (inflow) are greater than natural uptake (outflow), the stock keeps rising, even with a flat inflow.

> [!question]- Why do stocks give a system momentum?
> A stock can only change as fast as the gap between its flows allows, so it can't jump. Whatever level it has reached carries forward and takes time to change.

## Confidence

**High.** This is the core vocabulary of Ch. 1 and is stated plainly in the book.

> [!warning] ⚠️ Check against the book
> - Ch. 1 uses a bathtub example ("Bathtubs 101"). Check the exact numbers (I believe a full tub, draining for 5 minutes, then the faucet turned on at the same rate). The book may use gallons; 50 L and 5 L/min here are illustrative.
> - The "stock as memory of the history of changing flows" idea is paraphrased. Check the exact wording if you want to quote it.
> - The point that reducing outflow can matter as much as raising inflow: check whether Meadows illustrates it with oil (efficiency vs. new discoveries) or with another example.
