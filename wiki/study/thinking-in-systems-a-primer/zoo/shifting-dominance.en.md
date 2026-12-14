---
type: "zoo"
title: "Shifting dominance"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "en"
confidence: "high"
tags: ["feedback", "dominance", "systems-zoo"]
updated: "2026-12-14"
---
# Shifting dominance

> [!abstract] Definition
> **Dominance** is the state in which one feedback loop has more influence on a stock than the others and so determines its behavior. **Shifting dominance** is when the relative strength of the loops changes over time, so the stock's behavior changes too, without any new cause appearing.

## In plain language

Almost every stock is pushed and pulled by several loops at once. A population has births (reinforcing) and deaths (balancing). An oil company's capital has investment (reinforcing) and depreciation plus a dwindling resource (balancing). At any moment one of them is winning, and that's what you see: growth when the reinforcing loop wins, decline or levelling off when a balancing one does.

The strength of each loop isn't fixed. It depends on the stocks themselves. As a population grows, crowding may lower births. As oil gets scarce, each rig yields less. So **the same structure can produce growth first and decline later**. Nothing outside changed. The balance between the loops did.

Meadows uses this idea to explain why systems so often surprise us. We extrapolate the behavior we see, but that behavior belongs to the loop that currently dominates, and dominance is always provisional.

## Why it matters

- **Trends are temporary.** A trend reflects the current dominant loop. Ask which loops are waiting to take over, and what would make them stronger.
- **The turning point is hard to see from inside.** Just before dominance shifts, the dominant loop often looks strongest: growth is at its fastest just before an S-curve bends.
- **Interventions work by shifting dominance.** Most effective policies don't add new loops; they strengthen a weak loop or weaken a strong one (see [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops.en|#8]] and [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7]]).

## Diagram

Population with a reinforcing birth loop and a balancing death loop. The fertility link weakens as the population grows (a stand-in for the demographic transition), so dominance shifts from R to B.

```mermaid
flowchart LR
  P["Population"] -->|"+"| BR["Births"]
  BR -->|"+ · R"| P
  P -->|"+"| DR["Deaths"]
  DR -->|"− · B"| P
  P -. "− (as population grows)" .-> FR["Fertility"]
  FR -->|"+"| BR
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

## Behavior over time

**An S-curve.** Births dominate at first, so growth accelerates. As fertility falls, births approach deaths, growth slows, and the curve bends over and levels off. The point of fastest growth (the inflection point) is where dominance starts to shift.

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

**Growth, peak and decline.** In the oil model, reinforcing investment dominates first; then the falling yield of a depleting resource takes over. Same structure, two opposite behaviors.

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
> Interactive: [Population](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). Set the transition strength to 2 and watch the dominance message below the chart change as the S-curve bends.

## Examples

| Area | Early dominant loop | Later dominant loop | What shifts the balance |
|---|---|---|---|
| **Everyday** | Excitement about a new hobby → more practice | Time cost and boredom → less practice | the novelty wears off |
| **Personal / health** | Training → fitness → more training | Injury and fatigue limit training | load exceeds recovery |
| **Business / work** | Word of mouth → users → more word of mouth | Market saturation: few people left to reach | the pool of non-users shrinks |
| **Environment** | Algae bloom: algae → more algae | Nutrients run out, oxygen drops | the limiting nutrient |
| **Society** | An epidemic: infections → more infections | Immunity, behavior change | the share of susceptible people falls |
| **Technology** | A startup's codebase grows fast | Complexity slows every change | accumulated technical debt |

## Common misunderstandings

- **"A change in behavior means something outside changed."** Often nothing outside changed; a loop simply overtook another as the stocks moved.
- **"The dominant loop is the important one."** The loops that aren't dominant yet decide the future. Look for the sleeping loops.
- **"Dominance shifts suddenly."** It usually shifts gradually; what looks sudden is often a nonlinearity or a delay making the effect visible all at once.

## Going deeper

**The mathematics of the S-curve.** The logistic equation dP/dt = r·P·(1 − P/K) has a reinforcing term (r·P) and a balancing term (−r·P²/K). At P = K/2 the two terms' marginal effects are equal: growth is fastest there, and from then on the balancing term grows faster than the reinforcing one. That's the precise meaning of "dominance shifts at the inflection point". *(background)*

**Formal loop-dominance analysis.** System dynamicists have developed methods (eigenvalue elasticity analysis, loops-that-matter, pathway participation) to compute which loop dominates at each moment in a model. The results generally confirm Meadows' intuitions but also show that dominance can be shared among several loops at once. *(background)*

**Epidemics as a textbook case.** The SIR model is the cleanest real-world example: infections grow exponentially while most people are susceptible, then the shrinking pool of susceptibles (a balancing loop) takes over. "Flattening the curve" was a public lesson in shifting dominance: lower the reinforcing loop's gain so the balancing loops can keep up. *(background)*

**In this library** *(Claude's connections)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) is full of societies where reinforcing growth loops dominated for centuries before erosion and depletion loops took over. [[books/the-infinite-game|The Infinite Game]] (Sinek) can be read as an argument that companies should watch the loops that aren't dominant yet, rather than optimise for the current one.

## Connections

[[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|Feedback loop]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/zoo/population-and-capital.en|Population and capital]] · [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en|Non-renewable resource]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity.en|Nonlinearity]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits.en|Layers of limits]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo.en|Ch. 2]]

## Recall questions

> [!question]- What makes dominance shift if nothing outside the system changes?
> The loops' strengths depend on the stocks. As the stocks change, one loop can become stronger than another.

> [!question]- Where on an S-curve does dominance start to shift from R to B?
> At the inflection point, where growth is fastest. After it, the balancing loop gains relative strength and growth slows.

> [!question]- Why is extrapolating a trend risky in systems terms?
> A trend shows only the loop that dominates now. Other loops may take over as the stocks move, reversing the behavior.

## Confidence

**High.** Shifting dominance is one of the book's central and explicit ideas.

> [!warning] ⚠️ Check against the book
> - Meadows states a lesson close to "complex behaviors of systems often arise as the relative strengths of feedback loops shift, causing first one loop and then another to dominate behavior". Check the exact wording before quoting.
> - Where she first introduces the idea: I believe with the population model in the zoo.
