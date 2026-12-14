---
type: "zoo"
title: "Population and capital: competing R and B loops"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "en"
confidence: "high"
tags: ["reinforcing-loop", "balancing-loop", "systems-zoo", "growth"]
updated: "2026-12-14"
---
# Population and capital: competing R and B loops

> [!abstract] Definition
> One stock with **one reinforcing loop** (births, or investment) and **one balancing loop** (deaths, or depreciation). If the reinforcing loop is stronger, the stock grows exponentially; if the balancing loop is stronger, it declines exponentially; if they are equal, it holds in dynamic equilibrium. **What happens depends on the relative strength of the two loops, and that can change over time.**

## In plain language

A population grows through births and shrinks through deaths. Both flows are proportional to the population itself: more people, more births, and more deaths. So the outcome depends only on which *rate* is larger. Fertility above mortality gives exponential growth; below gives exponential decline; equal gives a population that holds steady while people are born and die.

Meadows' key move is to show that **an industrial economy's capital stock has exactly the same structure**. Factories, machines and roads produce output; part of the output is reinvested in more capital (the reinforcing loop, like births). Capital wears out over its lifetime (the balancing loop, like deaths). So an economy grows if it invests faster than its capital depreciates, and shrinks if it doesn't.

Her lesson: **systems with similar feedback structures produce similar dynamic behaviors**, even if they look completely different. Once you understand one, you understand the other.

She also uses the population model to show how easily we confuse *the model* with *the future*. The model answers "if birth and death rates did this, what would happen?", not "what will birth rates do?". That's where her three questions for testing a model come in (see [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo.en|Ch. 2]]).

## Why it matters

- **Growth is a balance of rates, not a fixed property.** A shrinking country and a booming one can have similar birth rates; the difference is the gap between the two rates.
- **Lifetime is a lever.** Making capital last longer (lowering the depreciation rate) raises growth as effectively as investing more. The same applies to keeping customers, staff or infrastructure longer.
- **Structural analogy is a thinking tool.** If two systems share a structure, an insight from one transfers to the other: demographic momentum has a counterpart in capital momentum.

## Diagram

The two systems side by side: identical loop structures.

```mermaid
flowchart LR
  subgraph POP["Population"]
    direction TB
    P["Population"] -->|"+"| B1["Births"]
    B1 -->|"+ · R"| P
    P -->|"+"| D1["Deaths"]
    D1 -->|"− · B"| P
  end
  subgraph CAP["Industrial capital"]
    direction TB
    K["Capital"] -->|"+"| Y["Output"]
    Y -->|"+"| I["Investment"]
    I -->|"+ · R"| K
    K -->|"+"| DP["Depreciation"]
    DP -->|"− · B"| K
  end
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
  linkStyle 6 stroke:#c0632d,stroke-width:2px
  linkStyle 8 stroke:#2f6f8f,stroke-width:2px
```

## Behavior over time

**R stronger (births 2.1 %, deaths 0.9 %):** exponential growth, doubling in about 58 years.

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

**Equal rates:** dynamic equilibrium.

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

**B stronger (births below deaths):** the same reinforcing structure drives exponential decline.

<!-- auto:bot:population:decline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Population: a reinforcing and a balancing loop"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Population (billions)" 0 --> 7
  line [7, 6.9, 6.79, 6.69, 6.59, 6.49, 6.4, 6.3, 6.21, 6.12, 6.02, 5.94, 5.85, 5.76, 5.67, 5.59, 5.51, 5.42, 5.34, 5.26, 5.19]
```

*Lines: blue = Population (billions)*
<!-- /auto:bot:population:decline -->

**Fertility falls as the population grows:** dominance shifts from R to B and growth bends into an S-curve.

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

> [!sim] population
> Interactive: [Population](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). Read every slider as capital too: births = investment rate, deaths = 1 ÷ capital lifetime.

## Examples

| Area | Stock | Reinforcing inflow | Balancing outflow |
|---|---|---|---|
| **Everyday** | Plants in a garden | self-seeding | dying back, weeding |
| **Personal** | Your professional network | contacts introduce contacts | contacts fade without care |
| **Business / work** | Installed base of a product | users recruit users | users retire the product |
| **Economy** | Industrial capital | reinvested output | depreciation |
| **Environment / society** | A city's housing stock | rents fund new building | demolition, decay |
| **Technology** | A codebase's modules | new features build on old ones | deprecation and removal |

## Common misunderstandings

- **"Population growth is about birth rates."** It's about the *difference* between birth and death rates. Falling mortality alone can cause a population boom.
- **"Investment is the only growth lever."** Capital lifetime matters as much: halving depreciation is as good as a large rise in investment.
- **"The model predicts the future."** It shows what would follow from assumed rates. Whether the rates will behave that way is a separate question, and usually the harder one.

## Going deeper

**The growth arithmetic of capital.** With savings rate s, a capital–output ratio v (how much capital produces one unit of output a year) and capital lifetime L, capital grows at g = s/v − 1/L. With s = 20 %, v = 3 and L = 20 years: g = 6.7 % − 5 % ≈ 1.7 % a year. This is the Harrod–Domar growth model, the standard textbook version of Meadows' picture. *(background)*

**Demographic momentum.** Even after fertility falls to replacement level, a young population keeps growing for decades, because the stock of people *about to have children* is large. It's a stock-and-flow effect: the age structure is a hidden stock that carries past growth forward. *(background)*

**Demographic transition.** Historically, death rates fell first (sanitation, medicine) and birth rates followed decades later, so populations boomed in between. The S-curve in the simulation is a stylised version. Today many countries are below replacement fertility, which raises the reverse question of exponential decline. *(background)*

**In this library** *(Claude's connections)*: [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber & Wengrow) challenges the story that growing populations inevitably produced states and hierarchy. In Meadows' terms, it questions whether the "driving factors" of standard histories really drove anything. [[books/lifespan-why-we-ageand-why-we|Lifespan]] (Sinclair) imagines a world where the death rate falls sharply; the population model says what that does unless births adjust.

## Connections

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium.en|Dynamic equilibrium]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en|Non-renewable resource]] (capital meets a limit) · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 reinforcing loops]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo.en|Ch. 2]]

## Recall questions

> [!question]- Why do population and industrial capital behave alike?
> Both are a stock with a reinforcing inflow proportional to the stock (births, investment) and a balancing outflow proportional to the stock (deaths, depreciation). Same structure, same behaviors.

> [!question]- Name two ways to make capital grow faster.
> Invest a larger share of output, or make capital last longer (lower depreciation).

> [!question]- What does a population model with constant rates not tell you?
> Whether the birth and death rates will actually stay constant. The model shows consequences of assumptions, not what drives the assumptions.

## Confidence

**High** for the structure and the analogy; **medium** for Meadows' specific scenarios.

> [!warning] ⚠️ Check against the book
> - Meadows' population scenarios: I believe she shows several runs with different assumptions about future fertility and mortality, and contrasts them.
> - Her capital example: check whether she uses an explicit capital lifetime (e.g. 20 years) and how she phrases the "similar structures, similar behavior" lesson.
