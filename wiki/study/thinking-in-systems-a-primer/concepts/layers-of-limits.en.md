---
type: "concept"
title: "Layers of limits"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "en"
confidence: "high"
tags: ["limits", "growth", "why-systems-surprise"]
updated: "2026-12-14"
---
# Layers of limits

> [!abstract] Definition
> Any growing system with many inputs is surrounded by **layers of limits**. At any moment, growth is constrained by the **single most limiting factor** (Liebig's law of the minimum), and when growth succeeds in relieving that limit, **the next limit takes over**. There will always be limits to growth: they can be self-imposed, or the system will impose them.

## In plain language

The agricultural chemist Justus von Liebig noticed that adding more of an abundant nutrient does nothing for a crop if another nutrient is missing. If wheat lacks phosphorus, all the nitrogen in the world won't help. Growth is set by the scarcest essential input. The popular picture is a barrel made of staves of different heights: it holds water only up to the shortest stave.

Meadows widens this from crops to every growing system. A startup is limited first by money, then by people, then by market size, then by management capacity. A city grows until water runs short; it builds a pipeline, grows again until traffic chokes it; it builds roads, grows until housing costs drive people away. **Each success shifts the limit.** That's why growth so often stalls in unexpected places, and why fixing one bottleneck only reveals the next.

The deeper lesson is about choice. A growing physical system will eventually meet a limit it can't remove. The question is whether you choose your limit (and stay within it with a margin) or wait for the system to impose one, usually the one you were least prepared for, often with overshoot.

## Why it matters

- **Bottlenecks move.** Effort spent on the factor that isn't limiting is wasted. Find today's limit, and anticipate tomorrow's.
- **Growth reveals limits faster than we expect.** Under exponential growth, each new limit arrives sooner than the last one.
- **"No limits" is never true.** Choosing limits deliberately (a maximum team size, a budget cap, a sustainable harvest) is usually less painful than discovering them.

## Diagram

One growth loop, several balancing loops waiting. Only the strongest limit is active at any time.

```mermaid
flowchart LR
  G["Size of the activity"] -->|"+"| GR["Growth"]
  GR -->|"+ · R"| G
  G -->|"+"| L1["Pressure on limit 1<br/>(capital)"]
  G -->|"+"| L2["Pressure on limit 2<br/>(people)"]
  G -->|"+"| L3["Pressure on limit 3<br/>(market, resource)"]
  L1 -->|"− · B1"| GR
  L2 -->|"− · B2"| GR
  L3 -->|"− · B3"| GR
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
  linkStyle 6 stroke:#2f6f8f,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

## Behavior over time

**A limit that's respected:** growth bends into an S-curve as a balancing loop takes over smoothly.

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

**A limit that erodes:** when the limit is a stock that the growth itself depletes (oil, soil, fish), the result is growth, peak and decline.

<!-- auto:bot:nonrenewable:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Non-renewable resource: oil company capital + oil"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 60
  line [5, 8.07, 12.8, 19.5, 27.8, 35.1, 35.9, 26.8, 14.5, 6.92, 3.47, 1.88, 1.09, 0.67, 0.43, 0.29, 0.2, 0.14, 0.1, 0.08, 0.06]
  line [5, 8.19, 13.2, 20.9, 31.5, 44.4, 55.6, 58.6, 51.2, 40, 31.1, 24.2, 18.9, 14.7, 11.4, 8.91, 6.93, 5.4, 4.2, 3.27, 2.55]
```

*Lines: blue = Extraction (units/yr) · orange = Capital (rigs)*
<!-- /auto:bot:nonrenewable:baseline -->

> [!sim] population
> Interactive: [Population](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). The "transition" slider is a stand-in for any limit that strengthens as the population grows.

## Examples

| Area | First limit | Next limit after it's relieved |
|---|---|---|
| **Everyday** | Not enough shelf space for books | not enough time to read them |
| **Personal / health** | Fitness limited by stamina | then by recovery and sleep, then by joints |
| **Business / work** | A startup limited by funding | then by hiring, then by market size, then by coordination |
| **Environment** | Crop limited by nitrogen | then by phosphorus, then by water |
| **Society** | A city limited by water supply | then by transport, then by housing |
| **Technology** | An app limited by CPU | then by database, then by network, then by the team's ability to change it |

## Common misunderstandings

- **"More inputs = more growth."** Only more of the *limiting* input helps.
- **"Remove the bottleneck and growth is unlimited."** Another limit is always next.
- **"Limits are failures."** A chosen limit is a design decision that protects the system.

## Going deeper

**Theory of constraints.** Eliyahu Goldratt's *The Goal* (1984) turned Liebig's law into a management method: identify the constraint, exploit it, subordinate everything else to it, elevate it, and when it moves, start again. It's layers of limits for factories. *(background)*

**The Limits to Growth.** Meadows' World3 model is a layers-of-limits model at global scale: as one limit (food, say) is relieved by technology, growth continues until another (pollution, resources) binds. In the model's runs, relieving several limits mostly postponed overshoot rather than avoiding it, unless growth itself was slowed. *(background)*

**Self-imposed limits.** Meadows' formulation (close to): *there always will be limits to growth; they can be self-imposed, and if they aren't, they will be system-imposed.* It links this chapter to the values of Ch. 7. *(⚠️ check the wording)*

**In this library** *(Claude's connections)*: [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane) argues that bacteria have been limited for billions of years by energy per gene, a limit that complex cells escaped only once, through mitochondria, which then exposed new limits. [[books/power-sex-suicide-mitochondria-and-the|Power, Sex, Suicide]] (Lane) explores the same theme. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) is full of societies that relieved one limit (food via irrigation) and met the next (salinisation, deforestation).

## Connections

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en|Non-renewable resource]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity.en|Nonlinearity]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 reinforcing loops]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us.en|Ch. 4]]

## Recall questions

> [!question]- What does Liebig's law of the minimum say?
> Growth is limited by the scarcest essential input; adding more of an abundant one has no effect.

> [!question]- Why does fixing a bottleneck often disappoint?
> Growth then hits the next limit, often sooner than expected, especially under exponential growth.

> [!question]- What is the alternative to having limits imposed by the system?
> Choosing limits deliberately, with a margin, before the system imposes them through overshoot.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' examples in "Layers of Limits": I believe she starts with Liebig and crops, and then a growing company or city. Check.
> - The exact wording of the "self-imposed or system-imposed limits" statement.
