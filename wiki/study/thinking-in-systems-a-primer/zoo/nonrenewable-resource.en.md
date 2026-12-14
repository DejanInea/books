---
type: "zoo"
title: "Non-renewable resource (capital + oil)"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "en"
confidence: "high"
tags: ["two-stock", "depletion", "overshoot", "systems-zoo"]
updated: "2026-12-14"
---
# Non-renewable resource (capital + oil)

> [!abstract] Definition
> Two stocks: **capital** (an oil company's rigs) that grows through reinvested profit, and a **non-renewable resource** (oil in the ground) that it draws down. A reinforcing loop drives exponential growth of capital and extraction; a balancing loop through the depleting resource, which gets harder and costlier to extract, eventually overpowers it. The result is **growth, peak and decline**, long before the resource is physically gone.

## In plain language

An oil company has some rigs. Each rig pumps oil, the oil earns money, and part of the profit buys more rigs. More rigs pump more oil and earn more profit: a reinforcing loop, and extraction grows exponentially.

But the oil field is finite. The easy, high-pressure oil comes out first; what remains is deeper, thinner, more expensive. So each rig yields less as the field is drawn down. At some point a rig no longer earns enough to pay for itself and its replacement. Investment falls below depreciation, the capital stock shrinks, and extraction declines, **while a substantial amount of oil is still in the ground**. It just doesn't pay to get it out.

Meadows' sobering lesson comes when the resource is made bigger. Double it, even quadruple it, and the peak comes only a few years later, and higher, with a steeper fall. Exponential growth uses up a doubled resource in just one more doubling period. Her phrase is close to: **the higher and faster you grow, the farther and faster you fall.**

## Why it matters

- **"Running out" is the wrong picture.** Extraction peaks and declines because of rising cost per unit, not because the last drop is gone. The economic limit comes well before the physical one.
- **Bigger reserves buy surprisingly little time** if the extraction capital keeps growing exponentially.
- **The choice is in the growth rate.** A company or society that grows its extraction slowly has a lower peak and a much longer life from the same resource. Meadows: a non-renewable resource is **stock-limited**, so the question is how fast to use it.

## Diagram

```mermaid
flowchart LR
  K["Capital (rigs)"] -->|"+"| E["Extraction"]
  E -->|"+"| PR["Profit"]
  PR -->|"+"| I["Investment"]
  I -->|"+ · R"| K
  K -->|"+"| D["Depreciation"]
  D -->|"− · B1"| K
  E -->|"−"| R["Oil in the ground"]
  R -->|"+"| Y["Yield per rig"]
  Y -->|"+ · B2"| E
  linkStyle 3 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
  linkStyle 8 stroke:#2f6f8f,stroke-width:2px
```

*R: profit → investment → capital → extraction. B1: capital wears out. B2: extraction depletes the oil, so each rig yields less.*

## Behavior over time

**Baseline:** extraction grows about 10 % a year, peaks around year 28 with about 45 % of the oil still underground, and declines. Capital peaks a few years later (year 34, about a quarter of the oil left) and then shrinks.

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

**Twice the oil:** the peak comes about 7 years later, roughly twice as high, and the fall is steeper.

<!-- auto:bot:nonrenewable:double -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Non-renewable resource: oil company capital + oil"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 200
  line [5, 8.13, 13.1, 20.9, 32.1, 46.8, 62.1, 70, 60.6, 38.2, 19.1, 9.55, 5.09, 2.91, 1.77, 1.13, 0.75, 0.52, 0.37, 0.27, 0.2]
  line [5, 8.21, 13.4, 21.6, 34.1, 52.1, 75.3, 98.8, 112, 106, 86, 67, 52.2, 40.6, 31.6, 24.6, 19.2, 14.9, 11.6, 9.04, 7.04]
```

*Lines: blue = Extraction (units/yr) · orange = Capital (rigs)*
<!-- /auto:bot:nonrenewable:double -->

**Four times the oil:** another 7 years. In this model, each doubling of the resource postpones the peak by one doubling time of the capital (70 ÷ 10 % ≈ 7 years).

<!-- auto:bot:nonrenewable:quadruple -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Non-renewable resource: oil company capital + oil"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [5, 8.16, 13.3, 21.5, 34.3, 53.3, 79.4, 110, 133, 130, 94.6, 51.9, 25.7, 13.4, 7.52, 4.48, 2.82, 1.86, 1.27, 0.89, 0.64]
  line [5, 8.22, 13.5, 22, 35.4, 56.3, 87, 128, 176, 213, 218, 187, 146, 114, 88.7, 69, 53.8, 41.9, 32.6, 25.4, 19.8]
```

*Lines: blue = Extraction (units/yr) · orange = Capital (rigs)*
<!-- /auto:bot:nonrenewable:quadruple -->

> [!sim] nonrenewable
> Interactive: [Oil](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/nonrenewable). Try 1000, 2000, 4000, 8000 and note the year of each peak. Then lower the reinvestment rate: a lower peak and a much longer tail.

*Model note: oil price and extraction costs are held constant. Meadows also explores what happens when price rises with scarcity (extraction continues longer, then falls harder); this model leaves that out.*

## Examples

| Area | Non-renewable stock | Extraction capital | What usually happens |
|---|---|---|---|
| **Everyday** | A gift card balance | your spending habits | spending speeds up as it feels "free", then it's gone |
| **Personal** | An inheritance or windfall | a lifestyle that grows with it | spending rises with the balance, then a sharp, late cut |
| **Business / work** | A one-off market (a fad, a licence window) | sales team, ad budget | fast growth, peak, collapse once the easy customers are gone |
| **Environment** | Fossil groundwater (e.g. the Ogallala aquifer) | pumps and irrigation | rising extraction, falling water table, wells abandoned *(background)* |
| **Society** | Conventional oil in a basin | rigs, refineries | Hubbert-style peak |
| **Technology** | Goodwill of early users (a "trust budget") | monetisation features | growth until users feel exploited, then decline |

## Common misunderstandings

- **"We have 50 years of reserves."** Reserve-to-production ratios assume constant extraction. With exponential growth in use, the same reserves last far shorter.
- **"Discoveries will solve it."** A larger stock moves the peak only by one doubling time per doubling of the stock.
- **"The peak means it's gone."** At the peak a large part remains; it's the cost of getting it that rises.
- **"Higher prices fix scarcity."** They make poorer deposits profitable and extend extraction, but they also fund more growth, so the eventual decline can be steeper.

## Going deeper

**Hubbert's peak.** In 1956 the geologist M. King Hubbert fitted a bell-shaped curve to US oil production and predicted a peak around 1970. US conventional oil production did peak in 1970. Decades later, horizontal drilling and fracking opened shale oil, and US production surpassed its old peak in 2018. That's Meadows' warning about "driving factors" in action: technology and price, held constant in the simple model, changed. It didn't make the resource infinite; it added a new stock with its own, steeper depletion curve. *(background)*

**Exponential reserves.** With growth rate g and a stock that would last T₀ years at today's rate, the stock lasts T = ln(1 + g·T₀)/g years under exponential growth. At g = 5 % and T₀ = 100 years: T = ln(6)/0.05 ≈ 36 years. Bartlett called this the "exponential expiration time". *(background)*

**Energy return on investment (EROI).** Physically, the "yield per rig" is the energy returned per unit of energy invested. As it falls (old giant fields had EROI around 50–100:1, some modern sources are below 10:1), more of the economy's output goes into getting energy, which is the mechanism behind B2. *(background ⚠️ EROI figures vary widely by study)*

**In this library** *(Claude's connections)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) includes societies that depleted effectively non-renewable stocks (old-growth forests on Easter Island, topsoil) while growing. [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane) makes the deep point that complex life itself depends on energy surplus per unit of investment, the biological counterpart of EROI.

## Connections

[[study/thinking-in-systems-a-primer/zoo/renewable-resource.en|Renewable resource]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/zoo/population-and-capital.en|Population and capital]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits.en|Layers of limits]] · [[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo.en|Ch. 2]]

## Recall questions

> [!question]- Why does extraction decline while oil remains in the ground?
> Each rig yields less as the field is depleted. When profit per rig no longer covers depreciation, the capital stock shrinks, so extraction falls before the resource is physically gone.

> [!question]- Doubling the resource postpones the peak by how much?
> By about one doubling time of the extraction capital: in this model, about 7 years at 10 % growth.

> [!question]- What does "stock-limited" mean for a non-renewable resource?
> Its total use is fixed by the stock; any extraction rate is possible until it runs out. The real choice is the rate, and so how long it lasts.

## Confidence

**High** for the structure and the main lessons. **Medium** for which scenarios Meadows shows.

> [!warning] ⚠️ Check against the book
> - Meadows' runs: I believe she shows the base case, then the resource doubled and quadrupled, and also a run with a rising oil price. Check how many years she reports between the peaks.
> - The exact wording of "the higher and faster you grow, the farther and faster you fall".
> - Whether she frames the oil model with explicit numbers (rig lifetime, reinvestment share). Mine are illustrative.
