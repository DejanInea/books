---
type: "zoo"
title: "Renewable resource (capital + fish)"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "en"
confidence: "high"
tags: ["two-stock", "renewable", "overshoot-and-collapse", "systems-zoo"]
updated: "2026-12-14"
---
# Renewable resource (capital + fish)

> [!abstract] Definition
> Two stocks: **capital** (a fishing fleet) growing through reinvested profit, and a **renewable resource** (fish) that regenerates at a rate depending on its own size. The fleet's reinforcing growth loop meets the balancing loop of a shrinking catch per ship. Depending on how strong and how fast that balancing signal is, the system reaches **equilibrium**, **oscillates**, or **overshoots and collapses**.

## In plain language

A fleet fishes a population of fish that reproduces. When fish are plentiful, each boat catches a lot, profits are high, and the owners buy more boats. As the fleet grows, the fish population falls, each boat catches less, profits fall, and investment slows. That's the balancing loop that should hold the system in check.

What makes this zoo animal different from oil is that the resource **regenerates**, and its regeneration rate depends on its size. A small fish population regrows slowly (few parents); a crowded one regrows slowly too (limited food). Regrowth is fastest in between. So a renewable resource is **flow-limited**: it can supply forever, but only at the rate it regenerates.

Meadows shows three possible outcomes from the same structure. The deciding factor is how well the fleet can still catch fish when they're scarce:
1. **Equilibrium.** Catch per boat falls quickly as fish decline, so the fleet stops growing while the fish population is still healthy.
2. **Oscillation.** The signal is weaker or later, so the fleet overshoots, the fish fall, the fleet shrinks, the fish recover, and the cycle repeats.
3. **Overshoot and collapse.** Technology (sonar, bigger nets, better boats) keeps the catch per boat high even when fish are scarce. The balancing signal arrives too late. The fish are fished below the level where they can recover, and then the fleet collapses too.

The bitter twist: **the more efficient the fleet, the more likely the collapse.** Efficiency weakens exactly the feedback that would have protected the resource.

## Why it matters

- **Renewable doesn't mean inexhaustible.** Harvest above the regeneration rate long enough, or push the stock below its recovery threshold, and a renewable resource behaves like a non-renewable one.
- **Efficiency can be dangerous.** Improving the ability to harvest at low density removes the warning signal. The same holds for any technology that masks scarcity.
- **The signal must come from the resource.** Sustainable management means letting the resource's condition limit the harvest early: quotas tied to stock assessments, not to the fleet's needs.

## Diagram

```mermaid
flowchart LR
  S["Ships"] -->|"+"| C["Catch"]
  C -->|"+"| PR["Profit"]
  PR -->|"+"| I["Investment"]
  I -->|"+ · R1"| S
  C -->|"−"| F["Fish"]
  F -->|"+"| CS["Catch per ship"]
  CS -->|"+"| PR
  CS -->|"+ · B1"| C
  F -->|"+ (fastest at mid size)"| RG["Regeneration"]
  RG -->|"+ · R2/B2"| F
  linkStyle 3 stroke:#c0632d,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

*R1: profit → ships → catch. B1: catch → fewer fish → lower catch per ship. The regeneration loop is reinforcing when fish are scarce and balancing when they are crowded.*

## Behavior over time

**Equilibrium (default technology):** the fleet grows until the catch per ship just covers costs plus replacement. Fish settle at about half their capacity and ships at about 60, catching about 150 t a year. That happens to be the maximum sustainable yield in this model.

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

**Oscillation (better technology, 1.5):** ships stay profitable at lower fish densities, so the fleet overshoots. Fish and fleet swing for decades.

<!-- auto:bot:fishery:oscillation -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Renewable resource: fishing fleet + fish"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 90.4, 81.7, 67.1, 44.4, 21.7, 15.9, 28.9, 52.6, 56.3, 41.2, 23.6, 18.9, 30.5, 49.1, 51.1, 37.4, 23.1, 21.3, 33.6, 48.5]
  line [10, 18.1, 31.5, 50.9, 69.8, 67.6, 45.3, 33.5, 37.8, 52.2, 66.7, 64.4, 46.9, 37.4, 41.8, 54.8, 65.9, 60.9, 45.8, 39.4, 45.1]
```

*Lines: blue = Fish (% of capacity) · orange = Ships*
<!-- /auto:bot:fishery:oscillation -->

**Overshoot and collapse (technology 2.5):** the catch peaks around year 14, when the fish are already down to 40 % of capacity, and the fish are gone by year 18. The fleet follows.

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
> Interactive: [Fishery](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery). Move only the technology slider from 1 to 2.5 and watch the system pass through all three behaviors.

*Model note: below 5 % of capacity the fish can no longer reproduce effectively (a depensation threshold). This is a modelling assumption that makes collapse irreversible, not a number from the book.*

## Examples

| Area | Renewable stock | Harvesting capital | Masking "efficiency" |
|---|---|---|---|
| **Everyday** | Your energy and sleep reserve | your schedule | caffeine keeps output high while the reserve drains |
| **Personal / work** | A team's goodwill and health | management pressure | overtime and heroics hide burnout until people quit |
| **Business** | A customer base's willingness to buy | marketing spend | targeting tools keep squeezing a saturated market |
| **Environment** | Fisheries (e.g. Newfoundland cod) | trawler fleets | sonar and factory trawlers kept catches up as stocks fell *(background)* |
| **Environment** | Forests, soil fertility | logging, farming | fertiliser masks declining soil health |
| **Technology** | Open-source maintainers' capacity | companies depending on them | automated issue bots hide the strain |

## Common misunderstandings

- **"If it's renewable, we can't run out."** You can, if the stock falls below its recovery threshold.
- **"The maximum sustainable yield is a safe target."** MSY sits at the edge: with uncertainty and delays, aiming for it often overshoots. Fisheries science now aims below it.
- **"Better technology helps the resource."** Better harvesting technology usually weakens the balancing feedback and makes collapse more likely, unless harvest is limited separately.
- **"The collapse was caused by a bad year."** A bad year may be the trigger; the structure made the system fragile long before.

## Going deeper

**The logistic harvest model.** With regeneration r·F·(1 − F/K), maximum regrowth is r·K/4 at F = K/2. Any harvest below that has two possible equilibria: a stable one above K/2 and an unstable one below it. Harvesting pushes the stock toward the unstable point; cross it, and the stock declines on its own. That's the mathematical reason renewable systems can tip. *(background)*

**Open access and the economists.** H. Scott Gordon (1954) showed that in an open-access fishery, boats enter until profit is zero, which typically means a stock well below the level that maximises sustainable catch, and far below the level that maximises profit. It's the same story as the [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|tragedy of the commons]], told with a fleet. *(background)*

**The Grand Banks cod.** Northern cod off Newfoundland supported fishing for centuries. Industrial trawlers from the 1960s raised catches; the stock fell; quotas based on optimistic assessments (partly misled by the high catch per trawler) stayed too high. In 1992 Canada declared a moratorium. Decades later the stock still hadn't fully recovered. It's close to Meadows' third scenario: efficient technology masking the decline until it was too late. *(background)*

**In this library** *(Claude's connections)*: [[books/governing-the-commons-the-evolution-of|Governing the Commons]] (Ostrom) includes long-lived inshore fisheries managed by local rules (e.g. Alanya in Turkey, where fishers rotate fishing spots by lot), which is exactly a strong, fast balancing loop installed by the users. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) treats deforestation on Easter Island as a renewable resource pushed past recovery.

## Connections

[[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource.en|Non-renewable resource]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|Tragedy of the commons]] · [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|Inventory with delays]] (oscillation) · [[study/thinking-in-systems-a-primer/concepts/nonlinearity.en|Nonlinearity]] · [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 information flows]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5 rules]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo.en|Ch. 2]]

## Recall questions

> [!question]- What does "flow-limited" mean for a renewable resource?
> It can be harvested sustainably only up to its regeneration rate. The flow, not the stock, sets the limit.

> [!question]- Why can a more efficient fleet cause a collapse?
> Efficiency keeps catch per ship high even when fish are scarce, so profit doesn't fall early enough to stop the fleet growing. The balancing signal arrives too late.

> [!question]- What decides between equilibrium, oscillation and collapse in this model?
> How strongly and how quickly the catch per ship (and so investment) responds to falling fish numbers, together with how fast the fleet can grow.

## Confidence

**High** for the structure and the three outcomes. **Medium** for the exact way Meadows varies the parameters.

> [!warning] ⚠️ Check against the book
> - How Meadows produces the three outcomes: I believe by changing the yield per unit of capital at low resource density (technology), but check whether she also changes the fleet's growth rate.
> - The exact wording of "renewable resources are flow-limited; non-renewable resources are stock-limited".
> - Whether she names a real fishery (I don't think she uses the Grand Banks example; that is background).
