---
type: "chapter"
title: "Appendix"
book: "thinking-in-systems-a-primer"
chapter: 8
lang: "en"
confidence: "medium"
tags: ["chapter", "back-matter", "appendix", "equations"]
updated: "2026-12-15"
---
# Appendix

## Summary

The appendix is the book compressed into reference lists. It has no new ideas; it collects the vocabulary and the rules of thumb from the seven chapters so you can find them again without rereading. It has six parts *(⚠️ check the order and exact titles against the book)*:

| Appendix section | What it holds | Where it lives in this guide |
|---|---|---|
| Systems definitions: a glossary | short definitions of the core terms | [[study/thinking-in-systems-a-primer/glossary.en\|Glossary]] (with an English–Slovenian term table) |
| Summary of systems principles | one-line principles, chapter by chapter | the section below, and the [[study/thinking-in-systems-a-primer/cheat-sheet.en\|cheat sheet]] |
| Springing the system traps | each trap with its way out | [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en\|Ch. 5]] and the trap pages |
| Places to intervene in a system | the twelve leverage points in order | [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en\|Ch. 6]] and the leverage points explorer |
| Guidelines for living in a world of systems | the fifteen wisdoms | [[study/thinking-in-systems-a-primer/chapters/07-living-in-a-world-of-systems.en\|Ch. 7]] |
| Model equations | the equations behind the Ch. 2 zoo models | the section below, and the simulations on this site |

## Summary of systems principles (in our words)

These are the principles you should be able to state from memory after reading the book. They are grouped by chapter and each links to the page that explains it. *(⚠️ the book's own list is longer and worded differently; this is a condensed paraphrase)*

**Ch. 1 The basics**
- A system is more than the sum of its parts; its **purpose** is read from its behavior, not from stated goals. → [[study/thinking-in-systems-a-primer/concepts/purpose.en|purpose]]
- Interconnections and purpose matter more than elements; you can swap all the players and keep the game. → [[study/thinking-in-systems-a-primer/concepts/interconnections.en|interconnections]]
- A stock changes only through its flows; inflow above outflow means the stock rises, whatever the level of either. → [[study/thinking-in-systems-a-primer/concepts/stock.en|stock]], [[study/thinking-in-systems-a-primer/concepts/flow.en|flow]]
- Stocks change slowly, so they act as buffers and let flows get out of step. → [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|stocks as buffers]]
- Balancing loops seek goals; reinforcing loops amplify, producing exponential growth or collapse. → [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|balancing]], [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing]]
- Information in a feedback loop can only affect future behavior; a flow can't respond to the very change it caused, instantly. → [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|feedback loop]]

**Ch. 2 The zoo**
- A stock governed by two competing balancing loops settles where they balance, not at either goal. → [[study/thinking-in-systems-a-primer/zoo/thermostat.en|thermostat]]
- Which loop dominates can shift over time, changing the behavior. → [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|shifting dominance]]
- Delays in balancing loops cause oscillation; acting faster often makes it worse. → [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|inventory]]
- Growth on a non-renewable resource ends in peak and decline; on a renewable one it can settle, oscillate or collapse. → [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en|non-renewable]], [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en|renewable]]

**Ch. 3 Why systems work so well**
- Resilience, self-organization and hierarchy are what let systems survive; all three are easy to lose when we optimise for something else. → [[study/thinking-in-systems-a-primer/concepts/resilience.en|resilience]], [[study/thinking-in-systems-a-primer/concepts/self-organization.en|self-organization]], [[study/thinking-in-systems-a-primer/concepts/hierarchy.en|hierarchy]]

**Ch. 4 Why systems surprise us**
- Events are the surface; behavior over time and structure explain them. → [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure.en|events, behavior, structure]]
- Nonlinear relationships change which loops dominate. → [[study/thinking-in-systems-a-primer/concepts/nonlinearity.en|nonlinearity]]
- There are no real boundaries; draw them for the question you ask. → [[study/thinking-in-systems-a-primer/concepts/boundaries.en|boundaries]]
- At any time, the most limiting factor sets growth, and growth moves the limit. → [[study/thinking-in-systems-a-primer/concepts/layers-of-limits.en|layers of limits]]
- Delays are everywhere and determine how fast a system can respond. → [[study/thinking-in-systems-a-primer/concepts/delays.en|delays]]
- People act rationally on the information they have, which is often why the whole acts badly. → [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|bounded rationality]]

**Ch. 5–7** are lists already: the eight traps, the twelve leverage points and the fifteen wisdoms. See the chapter pages linked in the table above.

## Model equations

The book's appendix gives the equations for the Ch. 2 models so readers can rebuild them in simulation software *(⚠️ check the notation used in the book)*. The simulations on this site are **our own** versions, written to show the same behaviors; they are not a transcription of the book's equations. Here is what each one computes per time step (`dt`), as defined in `app/public/study/models.js`.

| Model | Stocks | Flows (per time unit) |
|---|---|---|
| [[study/thinking-in-systems-a-primer/concepts/stock.en\|Bathtub]] | water *W* | inflow (constant after a switch-on time), outflow (constant, but cannot drain more than there is) |
| [[study/thinking-in-systems-a-primer/zoo/thermostat.en\|Thermostat]] | room temperature *T* | heat = min(5, gain · (setpoint − *T*)), never negative; loss = leak · (*T* − outside) |
| [[study/thinking-in-systems-a-primer/zoo/population-and-capital.en\|Population]] | population *P* | births = *b* · *P*, where the birth rate *b* falls as *P* grows (demographic transition); deaths = *d* · *P* |
| [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en\|Inventory]] | inventory, perceived sales, three pipeline stages | orders = perceived sales + (desired − inventory) / response time; deliveries leave the third pipeline stage after the delivery delay |
| [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en\|Oil and capital]] | oil, capital | extraction = capital · yield, with yield falling as oil runs out; investment = reinvest share · profit; depreciation = capital / 20 |
| [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en\|Fish and ships]] | fish, ships | regrowth = logistic, with a collapse threshold at low stock; catch = ships · catch per ship; ships grow with profit and retire over 20 years |

Writing them out shows the common pattern: **every model is "stock(t + dt) = stock(t) + (inflows − outflows) · dt"**, and every interesting behavior comes from how the flows depend on the stocks. That is the whole method of system dynamics in one line. *(background)*

> [!tip] Try it
> Pick one model above, read its flows, and predict what happens if you double one parameter. Then open the simulation and check. When the prediction fails, find the loop you missed.

## What to look for when rereading

- **What's missing from the summary lists.** Notice which ideas from the chapters didn't make it into the one-liners; they're often the subtle ones (e.g. how a stock can rise while inflow falls).
- **The way out next to each trap.** The appendix puts the trap and the escape side by side, which is the most usable form of Ch. 5.
- **The equations.** Even without running them, they show how few relationships are needed for complex behavior.

## Self-check questions

> [!question]- What single equation sits under every model in the book?
> Stock at the next moment = stock now + (inflows − outflows) × time step. Everything else is a rule for how flows depend on stocks.

> [!question]- Without looking, list the eight traps and one way out for each.
> Policy resistance (let go, find goals that align); tragedy of the commons (educate, privatise or regulate access); drift to low performance (keep standards absolute, let the best result raise them); escalation (unilateral disarmament or negotiation); success to the successful (diversify, level the playing field); shifting the burden (help build the system's own capacity, then withdraw); rule beating (redesign rules to serve the purpose); seeking the wrong goal (indicators that reflect real welfare).

> [!question]- Name the four groups of leverage points from weakest to strongest.
> Parameters (12–10), feedbacks (9–7), design (6–4), intent (3–1), in the grouping used by Abson et al. (2017), not Meadows herself.

> [!question]- Why are the simulations here not the same as the book's equations?
> They are our own versions, built to reproduce the same behaviors (oscillation, overshoot, collapse) with parameters you can change; the book's equations were written for desktop simulation software.

## Going deeper

- **Rebuild a model yourself.** A spreadsheet is enough: one column per stock, one row per time step. Doing it once is the fastest way to stop thinking of stocks and flows as metaphors. *(background)*
- **Software.** STELLA/iThink, Vensim and Insight Maker are the standard tools for stock-and-flow modelling; Insight Maker runs in a browser and is free. *(background)*
- **Sterman's *Business Dynamics*** is the rigorous textbook if you want the equations behind every archetype. *(background)*

## Confidence

**Medium.** The structure of the appendix is reported from memory and the principles list is our own condensation; the equations section describes this site's models, which are checked.

> [!warning] ⚠️ Check against the book
> - The six section titles of the appendix and their order.
> - Whether the book's model equations use STELLA-style notation, and which models they cover.
