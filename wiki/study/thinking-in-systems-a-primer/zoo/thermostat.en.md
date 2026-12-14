---
type: "zoo"
title: "Thermostat: two competing balancing loops"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "en"
confidence: "high"
tags: ["balancing-loop", "goal-seeking", "systems-zoo"]
updated: "2026-12-14"
---
# Thermostat: two competing balancing loops

> [!abstract] Definition
> One stock (room temperature) governed by **two balancing loops with different goals**: the furnace loop pulls the room toward the thermostat setting, and the heat-loss loop pulls it toward the outside temperature. The stock settles where the two flows are equal, **between the two goals**.

## In plain language

The first animal in Meadows' zoo is the simplest one that still teaches something. A furnace switches on when the room is colder than the setting and adds heat in proportion to the gap. Meanwhile heat leaks out through walls and windows, in proportion to the difference between inside and outside. Both loops are trying to close a gap, but they want different things.

The surprising result for most people is that the room **never quite reaches the setting**. While the furnace works, heat keeps leaking out, so the room settles a little short. On a cold night the leak is stronger and the room settles even further below the setting. If the furnace has a maximum output and the night is cold enough, the furnace runs flat out and still loses.

Meadows draws two general lessons from this small system. First, **information from a feedback loop can only affect the future**: the thermostat reacts to a temperature that has already happened. Second, **a balancing loop that keeps a stock at a goal must account for the other processes filling or draining that stock**. Otherwise it will settle off target.

## Why it matters

- **"Why don't we ever hit the target?"** Many goal-seeking systems settle short because a competing drain was ignored: a sales team losing customers while selling, a budget losing to fees, a body losing water while you drink.
- **Raising effort isn't the only fix.** You can strengthen the furnace loop (more gain), weaken the leak (insulation), or set the goal higher to compensate. Insulation, the cheapest, is often forgotten.
- **Capacity limits change the behavior.** Below its limit the furnace always wins eventually; at its limit, the leak loop decides where the room ends up.

## Diagram

```mermaid
flowchart LR
  SP["Thermostat setting"] -->|"+"| G1["Gap to setting"]
  T["Room temperature"] -->|"−"| G1
  G1 -->|"+"| H["Heat from furnace"]
  H -->|"+ · B1"| T
  T -->|"+"| G2["Gap to outside"]
  O["Outside temperature"] -->|"−"| G2
  G2 -->|"+"| L["Heat loss"]
  L -->|"− · B2"| T
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

*B1 (furnace) and B2 (heat loss) both close gaps, toward different goals.*

## Behavior over time

**Baseline:** setting 18 °C, outside 10 °C. The room warms quickly, then more slowly, and settles about 1.1 °C below the setting.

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

**A cold night (−5 °C outside):** B2 is stronger and the room settles about 3.3 °C below the setting.

<!-- auto:bot:thermostat:cold -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Thermostat: two competing balancing loops"
  x-axis "hours" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 12.7, 13.8, 14.3, 14.6, 14.6, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Lines: blue = Room temperature (°C) · orange = Thermostat setting (°C)*
<!-- /auto:bot:thermostat:cold -->

**Better insulation:** B2 is weaker and the room gets within about 0.4 °C of the setting.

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
> Interactive: [Thermostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat). Try outside −15 °C with heat loss 0.3: the furnace reaches its maximum and the message below the chart shows B1 at its limit.

## Examples

| Area | Stock | Loop toward the goal | Competing drain | Typical shortfall |
|---|---|---|---|---|
| **Everyday** | Water in a leaky watering can | refilling | the leak | never quite full |
| **Personal / health** | Hydration | drinking when thirsty | sweat, breathing | chronic mild dehydration on hot days |
| **Business / work** | Customer base | sales and marketing | churn | growth targets missed by about the churn |
| **Business / work** | Skilled staff | hiring and training | resignations | always "a few people short" |
| **Environment** | Groundwater | recharge policy | pumping | water table below target |
| **Technology** | Free disk space | cleanup jobs | log growth | cleanup can't keep up |

## Common misunderstandings

- **"If the system has a goal, it will reach it."** Not if another loop pulls elsewhere. The settling point is a compromise between loops.
- **"A thermostat setting is a temperature."** It's a goal for one loop. The temperature you get depends on all the loops.
- **"React harder and you'll get there."** A stronger furnace loop reduces the gap but never removes it (with proportional control), and with delays it may cause overshoot.

## Going deeper

**The steady-state formula.** With furnace heat k·(S − T) and loss l·(T − O), the room settles at T* = (k·S + l·O) / (k + l): a weighted average of the setting S and the outside O, weighted by the loops' strengths. With k = 0.6 and l = 0.1 (the baseline), T* = (0.6·18 + 0.1·10)/0.7 ≈ 16.9 °C. *(background)*

**The engineer's fix: integral action.** Control engineers call the remaining gap *steady-state error* and remove it with an integral term that keeps increasing the output as long as any error persists (the "I" in a PID controller). Real thermostats switch on and off rather than act proportionally, which removes the steady gap but creates small oscillations around the setting. *(background)*

**Goals that compensate.** Meadows' lesson generalises: a goal for a stock with a drain must aim above the target by roughly the size of the drain. Organisations do this intuitively when they "over-hire" to stay at full strength given known attrition. *(Claude's synthesis)*

**In this library** *(Claude's connection)*: [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane) describes how every living cell holds its membrane voltage and proton gradient far from equilibrium: pumps work constantly against ions that leak back across the membrane. It's the thermostat at the scale of a bacterium, a furnace loop against a leak loop, and when the pumps lose (no energy), the cell drifts to equilibrium, which is death.

## Connections

[[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/purpose.en|Purpose]] (the setting as goal) · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|Inventory with delays]] · [[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops.en|#8 balancing loops]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo.en|Ch. 2]]

## Recall questions

> [!question]- Why does the room settle below the setting?
> Heat leaks out while the furnace is heating. The room settles where heat in equals heat out, which happens before the setting is reached.

> [!question]- Name three ways to bring the room closer to the setting.
> Set the thermostat higher (compensate the goal), insulate (weaken the leak loop), or use a stronger or integral-acting furnace control (strengthen the corrective loop).

> [!question]- What does "feedback can only affect the future" mean here?
> The thermostat reacts to the temperature it measures now, which is the result of past flows. Its response changes only what happens next.

## Confidence

**High.** The thermostat with heat loss and its lessons are central to the zoo chapter.

> [!warning] ⚠️ Check against the book
> - Meadows' numbers for the thermostat example (her graphs may use Fahrenheit and different leak rates; mine are illustrative).
> - The exact wording of the two lessons: feedback affects only future behavior, and the goal must compensate for draining or inflowing processes.
