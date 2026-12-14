---
type: "chapter"
title: "Ch. 2 A Brief Visit to the Systems Zoo"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "en"
confidence: "medium"
tags: ["chapter", "part-one"]
updated: "2026-12-14"
---
# Chapter 2: A Brief Visit to the Systems Zoo

## Summary

Chapter 1 gave the vocabulary. Chapter 2 is a guided tour of the **simplest systems that already behave interestingly**. Meadows calls it a zoo: a collection of specimens, each kept in a cage of simplifying assumptions so that you can watch its behavior clearly. Real systems are wilder, but they are built from these animals.

The tour moves from one stock to two:

1. **One stock, two competing balancing loops:** the [[study/thinking-in-systems-a-primer/zoo/thermostat.en|thermostat]]. The furnace pulls the room toward the setting while heat leaks out toward the outside temperature. The room settles in between.
2. **One stock, a reinforcing and a balancing loop:** [[study/thinking-in-systems-a-primer/zoo/population-and-capital.en|population and industrial capital]]. Births and investment reinforce; deaths and depreciation balance. Which one wins depends on the relative strength, and that can change over time ([[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|shifting dominance]]).
3. **A system with delays:** a car dealer's [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|inventory]]. Three ordinary delays (perceiving sales, reacting, delivery) turn a sensible ordering policy into oscillation, and the counterintuitive fix is to react *more slowly*.
4. **Two stocks, a renewable stock limited by a non-renewable one:** an oil company's capital extracting a [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en|non-renewable resource]]. Growth, peak and decline; doubling the resource barely moves the peak.
5. **Two stocks, a renewable stock limited by a renewable one:** a fishing fleet harvesting a [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en|renewable resource]]. Three possible outcomes (equilibrium, oscillation, overshoot and collapse), and which one happens depends on how well the fleet can still catch fish when they're scarce.

Along the way Meadows draws general lessons, which she sets off as short, memorable statements, and she adds a section on **how to judge a model**: not by whether its predictions come true, but by whether its structure is plausible.

## Key ideas

- **Feedback can only affect the future.** Information arrives after the fact, so every balancing loop works with a lag, however small.
- **A balancing loop's goal must compensate for the leaks.** If the stock is also being drained or filled by another process, the loop settles short of its goal unless the goal (or the response) accounts for that.
- **Similar structures produce similar behavior.** Population and capital, or a thermostat and a bank account with fees, behave alike because their loops are alike.
- **Complex behavior often comes from shifting loop dominance**, not from new causes.
- **A delay in a balancing loop makes oscillation likely.** And changing the *length* of a delay can change behavior dramatically, sometimes in the opposite direction from what you'd expect.
- **Exponential growth in a physical system needs at least one reinforcing loop driving it and at least one balancing loop limiting it.** No physical system grows forever.
- **Non-renewable resources are stock-limited; renewable resources are flow-limited.** You can extract a stock at any rate until it's gone; a renewable resource can only be harvested sustainably at the rate it regenerates.
- **The higher and faster you grow, the farther and faster you fall** when the limit is a non-renewable stock.

## Pages

| Page | System | Simulation |
|---|---|---|
| [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en\|Shifting dominance]] | the idea behind all zoo animals | [population](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population) |
| [[study/thinking-in-systems-a-primer/zoo/thermostat.en\|Thermostat]] | one stock, two balancing loops | [thermostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat) |
| [[study/thinking-in-systems-a-primer/zoo/population-and-capital.en\|Population and capital]] | one stock, R + B | [population](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population) |
| [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en\|Inventory with delays]] | balancing loop + three delays | [inventory](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory) |
| [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en\|Non-renewable resource]] | capital + oil | [oil](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/nonrenewable) |
| [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en\|Renewable resource]] | fleet + fish | [fishery](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery) |

## How to judge a model (Meadows' questions)

Meadows warns that the zoo models are not predictions. She suggests asking three questions of any model, paraphrased here:

1. **Are the driving factors likely to unfold this way?** (What will the price, the demand, the birth rate actually do?)
2. **If they did, would the system react this way?** (Is the structure right?)
3. **What is driving the driving factors?** (Where does the outside input really come from, and is it part of a larger loop?)

The second question is the one systems thinking can answer best. The first and third are where models usually go wrong, because the "outside" factors are rarely really outside. *(⚠️ check the wording)*

## What to look for when rereading

- **The general lessons in boxes.** Collect them; together they are a compact summary of system dynamics. Compare them with the summary in the Appendix.
- **The inventory chapter's counterintuitive result.** Read it with the [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|simulation]] open, and predict each change before you see Meadows' graph.
- **The oil and fish models as mini-World3.** They are the two-stock skeletons of *The Limits to Growth*. Notice how much of her later worldview (overshoot, the danger of efficiency, flow limits) is already here.
- **The scale of the assumptions.** Each model leaves out prices that respond to scarcity, technological change, politics. Ask what each omission would change.

## Self-check questions

> [!question]- Why does a thermostat-heated room settle below the setting, and how can you fix it?
> Heat keeps leaking out while the furnace works. The room settles where furnace heat equals the leak, which is below the setting. Set the thermostat higher, insulate, or use a controller that keeps adding heat as long as any gap remains.

> [!question]- A car dealer reacts faster to an inventory shortfall. What happens to the oscillation?
> It gets worse. Faster reaction means ordering harder while earlier orders are still in the pipeline, so the overshoot grows. Slowing the reaction damps the swings.

> [!question]- What is the difference between a stock-limited and a flow-limited resource?
> A non-renewable resource is limited by its stock: it can be extracted at any rate until it runs out. A renewable resource is limited by its regeneration flow: harvesting above that rate depletes the stock.

> [!question]- If oil reserves double, how much later does extraction peak, roughly?
> Only by about one doubling time of the extraction capital (a few years to a decade), because exponential growth uses up a doubled stock in one more doubling period.

> [!question]- Name the three possible outcomes of the fishery model and the factor that decides between them.
> Equilibrium, oscillation, or overshoot and collapse. The decisive factor is how strongly the fleet's catch (and so its profit) falls as fish become scarce: the more efficient the fleet is at low densities, the weaker the balancing signal.

## Going deeper

- **The zoo is a curriculum.** These animals correspond to the standard building blocks of system dynamics courses (first-order goal-seeking, first-order growth, second-order oscillation, two-stock depletion and harvest models). Sterman's *Business Dynamics* devotes chapters to each, with the equations. *(background)*
- **Peak oil.** The non-renewable model is a version of M. King Hubbert's peak, which he used in 1956 to forecast the peak of US oil production around 1970. It was right for conventional US oil, but shale extraction later created a second, larger peak: a "driving factor" (technology and price) that the simple model holds fixed. *(background)*
- **Fisheries.** The renewable model mirrors fisheries economics (Gordon–Schaefer): open-access fleets expand until profits vanish, often below the stock size that gives the maximum sustainable yield. *(background)*

## Confidence

**Medium.** The five zoo systems, the dealer with its three delays and the main lessons are certain. The exact wording of the lesson boxes, the numbers in Meadows' examples and the order of the sections are reconstructed.

> [!warning] ⚠️ Check against the book
> - The exact wording of each lesson box (my list paraphrases them, and I may have missed one or two).
> - The three "questions for testing the value of a model": the wording and where they appear.
> - Whether the population/capital section explicitly uses the phrase "similar structures produce similar behavior".
> - The numbers in the car dealer example (I believe 10 days of inventory and delays of about 3–5 days).
