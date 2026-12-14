---
type: "leverage-point"
title: "10. Stock-and-flow structures"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "parameters", "structure"]
updated: "2026-12-14"
---
# 10. Stock-and-flow structures: physical systems and their nodes of intersection

> [!abstract] What it is
> The **plumbing** of a system: which stocks exist, how they are connected, where flows can go, where they converge. Roads and rail networks, pipes, the age structure of a population, the organisation chart. This structure can have an enormous effect on behavior, but changing it usually means rebuilding something physical, which is slow and expensive.

## In plain language

If all roads in a country lead through one city, that city will always be congested, whatever the traffic rules. If a population has a large cohort of young people, schools, then jobs, then housing, then pensions will feel the pressure, decade after decade, whatever anyone decides today. If one database sits under every service, it will be the bottleneck no matter how you tune it.

The structure sets what's possible. That's why it's above numbers and buffers. But it's low on the list because **rebuilding is slow**: you can't reroute a road network or change an age structure in a year. The leverage is in **designing the structure well in the first place**, and in understanding its limits and bottlenecks so you don't demand what it can't deliver.

## Why it sits here on the list

- Structure determines which behaviors are even possible: a strong effect.
- But it's usually physical, built up over decades, with long lifetimes.
- After the structure is built, the leverage shifts to working with it: understanding its bottlenecks, not fighting them.

## Examples

| Area | Structure | Its effect |
|---|---|---|
| **Personal** | A kitchen with fruit on the counter and sweets in a high cupboard | shapes what you eat more than willpower |
| **Work** | Who reports to whom; where teams sit | determines which conversations happen at all |
| **Society** | A road network centred on the capital; a population's age pyramid | long-term congestion; waves of demand moving through decades |
| **Environment** | Sewers that combine storm water and sewage | overflow into rivers in every big storm |
| **Technology** | A monolith vs. separate services; one shared database | where failures spread, what can change independently |

## Pitfalls

- **Expecting quick fixes from structure.** Restructuring an organisation or a city takes years and has its own transition costs.
- **Ignoring structure and tuning parameters instead.** Endless tuning of a structurally bottlenecked system.

## Going deeper

**Path dependence.** Infrastructure locks in behavior for decades: city layouts designed for cars, rail gauges, electrical standards. Once built, the structure shapes the choices of generations. *(background)*

**Conway's law.** "Organisations design systems that mirror their own communication structure" (Melvin Conway, 1968): the stock-and-flow structure of a company reappears in its software. *(background)*

**Meadows' example.** I believe she mentions Hungary's road system, designed so that much traffic had to pass through central Budapest, as a structure that determined air pollution and congestion. *(⚠️ check)*

**In this library** *(Claude's connections)*: [[books/livewired-the-inside-story-of-the|Livewired]] (Eagleman): the brain is an exception, a structure that rewires itself continuously, which links this point to self-organization (#4). [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber and Wengrow): early cities whose physical layout (or its absence of palaces) reflects and shapes their social structure.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] · [[study/thinking-in-systems-a-primer/concepts/flow.en|Flow]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits.en|Layers of limits]] · [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers.en|#11 Buffers]] · [[study/thinking-in-systems-a-primer/leverage/lp-09-delays.en|#9 Delays]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- Why does physical structure have a strong effect but rank fairly low?
> It determines what's possible, but it's slow and expensive to change once built.

> [!question]- Where is the real leverage in stock-and-flow structure?
> In good initial design, and in understanding the limits and bottlenecks of existing structure.

## Confidence

**High** for the concept; **medium** for her examples.

> [!warning] ⚠️ Check against the book
> - The Hungarian road example and any other examples she uses (for example, population age structure). Check.
