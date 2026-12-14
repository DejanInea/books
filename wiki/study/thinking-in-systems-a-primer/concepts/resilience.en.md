---
type: "concept"
title: "Resilience"
book: "thinking-in-systems-a-primer"
chapter: 3
lang: "en"
confidence: "high"
tags: ["resilience", "feedback", "why-systems-work"]
updated: "2026-12-14"
---
# Resilience

> [!abstract] Definition
> **Resilience** is a system's ability to survive and persist in a changing environment: to absorb disturbances and bounce back. It comes from a **rich structure of many feedback loops** that can restore the system in different ways, at different time scales, with redundancy, and at its highest level from the ability to learn and rebuild that structure.

## In plain language

A resilient system is one that can take a hit and recover. A body that fights off an infection, a forest that regrows after a fire, a family that pulls together after a job loss, a company that survives a recession. What they share isn't rigidity. It's having **several ways of coming back**.

Meadows describes layers:
- **Restoring loops.** Balancing loops that pull the system back toward its normal state after a push (a fever, an immune response, savings drawn down after a loss).
- **Loops that restore the restoring loops** (meta-resilience). The body not only fights infection but also rebuilds and adapts its immune system.
- **Learning and evolving.** At the highest level, a system can create entirely new loops: a society that invents a new institution after a crisis.

Resilience is **not the same as stability**. A steady system can be fragile (everything is fine until it isn't), and a fluctuating one can be extremely resilient (a wild ecosystem that swings with the seasons but never collapses). Meadows' image is a plateau: inside it, the system can wander and the loops bring it back; at the edges, it falls off into a different state. **You usually can't see the edge until you've gone over it.**

## Why it matters

- **Resilience is often sacrificed for productivity or stability**, because its value is invisible on normal days. Monoculture farming, lean supply chains and single-supplier strategies all raise output and lower resilience.
- **Loss of resilience is silent.** The system keeps performing until a disturbance it would once have absorbed tips it over.
- **Managing for resilience means protecting the restoring mechanisms**, not just the output: biodiversity, reserves, slack, diverse skills, local capacity to respond.

## Diagram

Layers of resilience: many restoring loops, plus loops that maintain them and a capacity to learn.

```mermaid
flowchart TB
  D["Disturbance"] -->|"+"| G["Gap from normal state"]
  G -->|"+"| L1["Restoring loop 1<br/>(e.g. reserves drawn down)"]
  G -->|"+"| L2["Restoring loop 2<br/>(e.g. substitute supplier)"]
  G -->|"+"| L3["Restoring loop 3<br/>(e.g. mutual help)"]
  L1 -->|"− · B1"| G
  L2 -->|"− · B2"| G
  L3 -->|"− · B3"| G
  M["Meta-level: rebuild reserves,<br/>learn, create new loops"] -.->|"+ strengthens"| L1
  M -.->|"+"| L2
  M -.->|"+"| L3
  linkStyle 4 stroke:#2f6f8f,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
  linkStyle 6 stroke:#2f6f8f,stroke-width:2px
```

## Behavior over time

The fishery model from Ch. 2 shows resilience being traded away. With modest technology, the catch per ship falls quickly as fish decline, a restoring loop that keeps the fish population at a healthy level:

<!-- auto:bot:fishery:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Renewable resource: fishing fleet + fish"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 92.8, 88.9, 83.9, 77.2, 69, 60.2, 52.5, 48, 47.1, 48.5, 50.2, 50.9, 50.7, 50.2, 49.8, 49.8, 49.9, 50, 50.1, 50]
  line [10, 14.8, 21.2, 29.6, 39.7, 50.2, 58.9, 63.4, 63.3, 61.1, 59.3, 58.9, 59.3, 60, 60.3, 60.3, 60.1, 60, 59.9, 60, 60]
```

*Lines: blue = Fish (% of capacity) · orange = Ships*
<!-- /auto:bot:fishery:baseline -->

Make the fleet more *efficient* at catching scarce fish and the same structure loses its restoring signal. For a while the catch is higher, and then the system goes over the edge:

<!-- auto:bot:fishery:collapse -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Renewable resource: fishing fleet + fish"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 87.3, 69.1, 27.5, 0.04, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [10, 22.4, 47, 79.3, 39.9, 11.4, 3.23, 0.92, 0.26, 0.07, 0.02, 0.01, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

*Lines: blue = Fish (% of capacity) · orange = Ships*
<!-- /auto:bot:fishery:collapse -->

> [!sim] fishery
> Interactive: [Fishery](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery). Raise technology step by step. Notice that the system looks fine (high catch) right up to the point where it collapses.

## Examples

| Area | Resilient design | Efficiency that erodes it |
|---|---|---|
| **Everyday** | a fridge and pantry with some reserves | buying exactly what you need for each meal |
| **Personal / health** | sleep, varied fitness, social ties | chronic overwork "because I can handle it" |
| **Business / work** | several suppliers, cross-trained staff | single source, everyone a specialist, no slack |
| **Environment** | diverse polyculture, hedgerows | high-yield monoculture with heavy inputs |
| **Society** | local decision-making, mutual aid | full centralisation |
| **Technology** | redundancy, graceful degradation, backups | a single region, no fallback, tightly coupled services |

## Common misunderstandings

- **"Resilient = stable."** Stability is about how much a system varies; resilience is about whether it recovers.
- **"Resilient = unchanging."** The most resilient systems often change a lot: they adapt, learn and reorganise.
- **"We can measure resilience by how well things are going."** Good performance says little about resilience; the edge is invisible until crossed.
- **"Redundancy is waste."** Redundant loops are the resilience. Cutting them looks free on a normal day.

## Going deeper

**Engineering vs. ecological resilience.** Holling (1973) separated two meanings: how fast a system returns to its equilibrium (engineering resilience) and how large a disturbance it can absorb before shifting to a different regime (ecological resilience). A lake can recover quickly from small nutrient pulses yet flip permanently from clear to murky after one large pulse. Meadows' plateau image is the ecological meaning. *(background)*

**Requisite variety.** Ashby's law of requisite variety says a regulator needs at least as many possible responses as there are kinds of disturbance it must handle. That's a formal reason why a variety of restoring loops matters: a system with one way to respond is resilient only against one kind of shock. *(background)*

**Early warning signals.** Systems near a tipping point often show "critical slowing down": they recover more slowly from small perturbations, and their fluctuations become larger and more autocorrelated. Ecologists (Scheffer and others) use these as warnings that the edge of the plateau is near. It partly answers Meadows' worry that resilience is invisible. *(background)*

**In this library** *(Claude's connections)*: [[books/lifespan-why-we-ageand-why-we|Lifespan]] (Sinclair) describes ageing as a gradual loss of the body's ability to repair and restore itself, a loss of resilience that shows up as fragility long before any single disease. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant) is in part about building personal meta-resilience: learning how to learn and recover from setbacks. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) contrasts societies that kept diverse fallback options with those that bet everything on one system.

## Connections

[[study/thinking-in-systems-a-primer/concepts/self-organization.en|Self-organization]] · [[study/thinking-in-systems-a-primer/concepts/hierarchy.en|Hierarchy]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|Stocks as buffers]] · [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en|Renewable resource]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity.en|Nonlinearity]] · [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers.en|#11 buffers]] · [[study/thinking-in-systems-a-primer/chapters/03-why-systems-work-so-well.en|Ch. 3]]

## Recall questions

> [!question]- What makes a system resilient, structurally?
> Many feedback loops that can restore it in different ways and on different time scales, with redundancy, plus higher-level loops that rebuild those loops and let the system learn.

> [!question]- Why is resilience so often sacrificed?
> Its benefits are invisible in normal times, while the efficiency gained by removing it shows up immediately in output and costs.

> [!question]- Give an example of a system that fluctuates a lot but is very resilient.
> A natural ecosystem with seasonal population swings, or a human body whose heart rate and temperature vary all the time but always return to their normal range.

## Confidence

**High** for the concept and the main points; **medium** for Meadows' own examples.

> [!warning] ⚠️ Check against the book
> - The image of resilience as a plateau (or a landscape) with edges: check that Meadows uses it.
> - Her examples of resilience lost to productivity: I believe she mentions industrial agriculture or forestry, "just-in-time" delivery, and possibly the human body under stress.
> - Whether "meta-resilience" is her exact term.
