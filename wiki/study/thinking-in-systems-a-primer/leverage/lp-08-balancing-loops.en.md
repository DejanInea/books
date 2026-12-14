---
type: "leverage-point"
title: "8. Balancing feedback loops"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "feedbacks", "balancing-loop"]
updated: "2026-12-14"
---
# 8. Balancing feedback loops: the strength of the feedbacks relative to the impacts they are trying to correct

> [!abstract] What it is
> The **strength of a system's self-correcting loops**: how quickly and how forcefully it can detect a deviation and push back, **compared with the size of the disturbances** it faces. Strengthening a balancing loop, or keeping alive one that's rarely used, can keep a system within safe limits.

## In plain language

Every system that stays healthy has balancing loops doing quiet work: the body's temperature regulation, a market price that rises when goods are scarce, an election that removes a bad government, a newspaper that exposes corruption, a fire brigade waiting in the station. Their strength has to match the size of the forces they're up against. A thermostat with a weak furnace can't keep a drafty house warm in winter.

Meadows' sharpest point: **emergency loops** look useless most of the time, so they're the first to be cut. The fire brigade "does nothing" most days; the flood plain "wastes" land; the free press "only causes trouble". Remove them, and the system works fine until the day it doesn't.

Another important case: as the human impact on a system grows (more pollution, more extraction, more concentrated power), the balancing loops that kept it in check must grow too, or they're overwhelmed.

## Why it sits here on the list

- It acts on the **loops themselves**, not on numbers, buffers or plumbing.
- Strong balancing loops keep systems within safe bounds whatever the parameters.
- But they can only hold the system to its current goal, which is why goals (#3) and rules (#5) rank higher.

## Examples

| Area | Balancing loop | Strengthening it |
|---|---|---|
| **Personal** | Noticing tiredness and resting | regular check-ins; a friend who tells you when you're overdoing it |
| **Work** | Retrospectives, quality control | making sure their findings actually change the work |
| **Society** | Free press, courts, elections, whistleblowers | protection laws; freedom of information |
| **Environment** | Pollution taxes that rise with damage | prices that include the real cost (full-cost accounting) |
| **Technology** | Circuit breakers, rate limits, rollback | automatic and tested, not manual and forgotten |

## In the models

The thermostat: better insulation makes the furnace's balancing loop strong **relative to** the leak it fights, so the room gets almost exactly to the setpoint and stays there.

<!-- auto:bot:thermostat:insulated -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Thermostat: two competing balancing loops"
  x-axis "hours" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 14.1, 16, 16.8, 17.3, 17.4, 17.5, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Lines: blue = Room temperature (°C) · orange = Thermostat setting (°C)*
<!-- /auto:bot:thermostat:insulated -->

> [!sim] thermostat
> Interactive: [Thermostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat). Lower the outside temperature: at some point the furnace loop is too weak for the disturbance.

## Pitfalls

- **Cutting "unused" emergency capacity** to save money.
- **Letting the disturbance outgrow the correction.** A market's price signal works until the externalities (unpriced costs) are bigger than the priced ones.

## Going deeper

**Requisite variety.** W. Ross Ashby's law (1956): a regulator must have at least as much variety as the disturbances it has to absorb. It's the cybernetic version of Meadows' "strength relative to the impacts". *(background)*

**Democracy as a balancing loop.** Meadows lists institutions such as a free press, freedom of information laws, whistleblower protection and campaign finance reform as balancing loops that check power. *(⚠️ check her exact list)*

**In this library** *(Claude's connections)*: [[books/1984|1984]] (Orwell) is a world where every balancing loop on power (press, courts, memory itself) has been removed. [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Barrett): the brain's allostasis as a predictive balancing loop that anticipates disturbances instead of just reacting.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/zoo/thermostat.en|Thermostat]] · [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 Reinforcing loops]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- Why does Meadows say "relative to the impacts they are trying to correct"?
> A balancing loop is only adequate if it's as strong as the disturbance; as impacts grow, the loop must grow too.

> [!question]- Why are emergency loops particularly at risk?
> They seem useless most of the time, so they're cut to save money, until the emergency.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Her examples (I believe: the body's emergency systems, nuclear plant emergency cooling, and democratic institutions). Check.
