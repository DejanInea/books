---
type: "concept"
title: "Behavior-over-time graph"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["tools", "patterns"]
updated: "2026-12-14"
---
# Behavior-over-time graph

> [!abstract] Definition
> A **behavior-over-time (BOT) graph** plots a stock (or flow) against time. It shows the system's **pattern** (growth, decline, goal-seeking, oscillation, S-curve, overshoot and collapse) rather than a single event.

## In plain language

News reports *events*: "inventory fell 10 % this month." A BOT graph shows the *behavior*: inventory has been oscillating with a 6-month period for three years. The graph moves your attention from "what just happened?" to "what does this system keep doing?", which is the question that leads to structure.

Meadows uses BOT graphs everywhere: the tub draining and holding, the coffee approaching room temperature, populations growing, inventories oscillating, oil extraction rising and falling. Each graph is a *signature*. Once you know the main shapes, you can look at a curve and guess what loops are at work, and look at a structure and guess what curve it will produce.

What matters in a BOT graph is the **shape**, not exact numbers: whether it rises, falls, levels off, overshoots, oscillates, and roughly when. The time axis should be long enough to show the shape. Many misjudgements come from looking at a window too short to see the turn.

## Why it matters

- **It's the bridge between events and structure.** Events → patterns (BOT) → structure (loops) is the ladder Meadows climbs in [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure.en|events, behavior, structure]].
- **Shapes diagnose loops.** Pure exponential → one reinforcing loop dominates. Asymptotic approach → a balancing loop. Oscillation → a balancing loop with a delay. S-curve → shifting dominance from R to B. Overshoot and collapse → a delayed balancing loop and an erodible limit.
- **It's cheap.** You can sketch one on a napkin, ask people to sketch what they expect, and compare.

## The main shapes

| Shape | Typical structure | Example in this guide |
|---|---|---|
| **Linear rise/fall** | constant net flow, no feedback | [[study/thinking-in-systems-a-primer/concepts/flow.en\|bathtub filling]] |
| **Exponential growth / decline** | reinforcing loop dominant | [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en\|population]] |
| **Goal-seeking** | balancing loop dominant | [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en\|thermostat]] |
| **S-curve (logistic)** | R dominant, then B as a limit nears | [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en\|shifting dominance]] |
| **Oscillation** | balancing loop with a delay | [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en\|inventory with delays]] |
| **Overshoot and collapse** | growth meets an erodible limit late | [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en\|tragedy of the commons]], [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en\|fishery]] |

## Diagram

From graph to structure: a diagnostic path.

```mermaid
flowchart TB
  Q["Sketch the stock over a long time"] --> A{"Shape?"}
  A -->|"keeps accelerating"| R["Reinforcing loop dominant"]
  A -->|"approaches a level"| B["Balancing loop dominant"]
  A -->|"rises, then levels off"| S["R then B: shifting dominance"]
  A -->|"swings around a level"| O["Balancing loop + delay"]
  A -->|"rises, overshoots, crashes"| C["Delayed B + erodible limit"]
```

## Behavior over time

Four of the shapes, all computed from the models used in this guide:

**Exponential growth** (population, R dominant):

<!-- auto:bot:population:growth -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Population: a reinforcing and a balancing loop"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Population (billions)" 0 --> 30
  line [7, 7.43, 7.89, 8.38, 8.9, 9.45, 10, 10.7, 11.3, 12, 12.8, 13.5, 14.4, 15.3, 16.2, 17.2, 18.3, 19.4, 20.6, 21.9, 23.2]
```

*Lines: blue = Population (billions)*
<!-- /auto:bot:population:growth -->

**Goal-seeking** (thermostat, B dominant):

<!-- auto:bot:thermostat:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Thermostat: two competing balancing loops"
  x-axis "hours" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 13.9, 15.6, 16.3, 16.6, 16.8, 16.8, 16.8, 16.8, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Lines: blue = Room temperature (°C) · orange = Thermostat setting (°C)*
<!-- /auto:bot:thermostat:baseline -->

**S-curve** (population with births falling as it grows, R then B):

<!-- auto:bot:population:transition -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Population: a reinforcing and a balancing loop"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Population (billions)" 0 --> 20
  line [7, 7.41, 7.8, 8.17, 8.51, 8.82, 9.11, 9.37, 9.6, 9.81, 9.99, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.8, 10.9, 10.9]
```

*Lines: blue = Population (billions)*
<!-- /auto:bot:population:transition -->

**Overshoot and collapse** (shared pasture):

<!-- auto:bot:commons:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedy of the commons: a shared pasture"
  x-axis "years" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 200
  line [100, 95.4, 89.4, 77.6, 52.2, 2.75, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [10, 20.5, 41.4, 81, 147, 199, 112, 61.2, 33.5, 18.3, 10, 5.48, 3, 1.64, 0.9, 0.49, 0.27, 0.15, 0.08, 0.04, 0.02]
```

*Lines: blue = Grass (% of capacity) · orange = Cattle (head)*
<!-- /auto:bot:commons:baseline -->

*Oscillation will be shown on the inventory page (Ch. 2).*

## Examples

| Area | Stock to plot | Window that shows the pattern |
|---|---|---|
| **Everyday** | Hours of sleep per night | 3 months, not one bad week |
| **Personal** | Savings balance | years, to see compounding or erosion |
| **Business / work** | Open tickets | a year, to see weekly cycles and seasonal swings |
| **Environment / society** | Fish catch or forest cover | decades, to see overshoot |
| **Technology** | Latency of a service | months, to see slow degradation (drift) |

## Common misunderstandings

- **"It's just a chart."** The point isn't the chart, it's asking *what structure would produce this shape?*
- **"Precise data is required."** A rough sketch of the shape is often enough to reason about structure, and sketching *expectations* before data arrives is a powerful exercise.
- **"Short windows are fine."** Too short a window hides the turn of an S-curve or the peak before collapse. Early exponential growth looks almost linear.
- **"Same shape, same cause."** Shapes narrow down the possibilities; they don't prove a structure. Different structures can produce similar curves.

## Going deeper

**Reference modes.** In formal system dynamics, the BOT graph of the problem is called the *reference mode*. A model is judged first by whether it can reproduce the reference mode for the right reasons, before any numerical fitting. *(background)*

**Equifinality.** Different structures can produce the same curve. An S-curve can come from a limit on resources, on demand, or on space. So the BOT graph generates hypotheses about structure, and other evidence decides between them. *(background)*

**An exercise for rereading.** Before each zoo system in Ch. 2, cover Meadows' graph, sketch your own prediction from the structure, then compare. The gaps between your sketch and hers show where your intuition is linear. *(Claude's suggestion)*

**In this library** *(Claude's connection)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) is effectively a book of BOT graphs: population, forest cover and food production over centuries, showing overshoot and collapse (Easter Island, the Norse in Greenland) next to S-curves (Tokugawa Japan).

## Connections

[[study/thinking-in-systems-a-primer/concepts/events-behavior-structure.en|Events, behavior, structure]] · [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|Feedback loop]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/wisdoms/get-the-beat.en|Get the beat of the system]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- What structure typically produces oscillation?
> A balancing loop with a significant delay between the stock and the corrective response.

> [!question]- What does an S-curve tell you about loop dominance?
> A reinforcing loop dominates early (accelerating growth), then a balancing loop strengthens as a limit nears and takes over (growth slows and levels off).

> [!question]- Why must the time window be long enough?
> Short windows can hide the shape. Early exponential growth looks linear, and a peak before a collapse looks like healthy growth.

## Confidence

**High** for the tool and the shapes. Meadows' own term may be "behavior-over-time graph" or "time graph".

> [!warning] ⚠️ Check against the book
> - Whether Meadows lists the basic behavior patterns together in one place, or introduces them one by one through the zoo.
