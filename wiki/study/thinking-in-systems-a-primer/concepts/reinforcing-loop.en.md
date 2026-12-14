---
type: "concept"
title: "Reinforcing loop"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["feedback", "growth"]
updated: "2026-12-14"
---
# Reinforcing loop (R)

> [!abstract] Definition
> A **reinforcing feedback loop** is self-multiplying. The more of the stock there is, the larger the flow that adds to it (or drains it), so change **amplifies itself** and produces exponential growth or exponential collapse.

## In plain language

Money in a savings account earns interest. The interest is added to the balance, so next year's interest is larger, and the year after that larger again. Rabbits make more rabbits, and a rumour spreads faster the more people repeat it. These are reinforcing loops: the stock's own size drives its growth.

The same structure runs **in reverse**. A business that loses customers loses revenue, cuts service, and loses more customers. Erosion removes topsoil, fewer plants grow, and erosion speeds up. Meadows' phrase for these is roughly that reinforcing loops produce *virtuous or vicious circles*. The structure is identical; only the direction differs.

The key mathematical fact is that reinforcing loops produce **constant percentage growth**, which means **doubling** in a fixed time. The **rule of 70**: doubling time ≈ 70 ÷ growth rate in %. At 7 % a year, a stock doubles in about 10 years. At 1 %, in about 70.

## Why it matters

- **Exponential growth fools intuition.** It looks slow for a long time and then explodes. Each doubling adds as much as all previous growth combined. The famous lily-pond riddle: if a pond's lilies double daily and cover the pond on day 30, on day 29 the pond is still half clear. *(background)*
- **No reinforcing loop runs forever.** In a finite world, something eventually limits growth, and a balancing loop takes over. The question is which, and how hard the landing will be ([[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|shifting dominance]], [[study/thinking-in-systems-a-primer/concepts/layers-of-limits.en|layers of limits]]).
- **They're the engines of both success and disaster.** Learning, trust, compound savings and network effects are reinforcing. So are addiction, arms races and bank runs. Several of the traps in Ch. 5 are reinforcing loops: [[study/thinking-in-systems-a-primer/traps/escalation.en|escalation]], [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|success to the successful]].

## Diagram

Population: births form a reinforcing loop (R), deaths a balancing one (B).

```mermaid
flowchart LR
  P["Population"] -->|"+"| BR["Births per year"]
  BR -->|"+ · R"| P
  P -->|"+"| DR["Deaths per year"]
  DR -->|"− · B"| P
  FR["Fertility"] -->|"+"| BR
  MR["Mortality"] -->|"+"| DR
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

## Behavior over time

**Exponential growth.** With births at 2.1 % and deaths at 0.9 %, net growth is 1.2 % a year and the population doubles in about 58 years (70 ÷ 1.2).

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

**The same loop in reverse.** When deaths exceed births, the reinforcing structure drives an exponential decline.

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

> [!sim] population
> Interactive: [Population](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). Change the birth and death rates and check the rule of 70 against the graph.

## Examples

| Area | Virtuous version | Vicious version |
|---|---|---|
| **Everyday** | Tidy room → easy to keep tidy → tidier | One dish in the sink → "it's already messy" → more dishes |
| **Personal / habits** | Exercise → energy → more exercise | Bad sleep → tiredness → caffeine → worse sleep |
| **Business / work** | Happy customers → referrals → more customers | Overloaded team → mistakes → rework → more overload |
| **Finance** | Compound interest on savings | Compound interest on debt |
| **Environment / society** | Reforestation → moister local climate → more trees | Melting permafrost → methane → warming → more melting |
| **Technology** | Network effect: users attract users | A platform losing users becomes less useful, so more leave |

## Common misunderstandings

- **"Positive feedback = good."** Reinforcing loops amplify, for better or worse. Meadows uses "reinforcing" precisely to avoid the moral overtone.
- **"Growth will continue at the current rate."** Exponential extrapolation ignores the balancing loops waiting at the limits.
- **"Linear thinking is close enough."** Over long periods it's wildly wrong. 3 % growth for 100 years isn't 300 % more, it's about 19× the original.
- **"To stop a vicious circle, push hard against it."** Often better: weaken the loop's gain or strengthen a balancing loop that limits it ([[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7]]).

## Going deeper

**The mathematics.** dS/dt = g·S gives S(t) = S(0)·e^(g·t). Doubling time T₂ = ln 2 ÷ g ≈ 0.693 ÷ g, which is where the rule of 70 comes from (0.693 × 100 ≈ 70). With yearly compounding the rule of 72 is more accurate, and bankers prefer it because 72 has more divisors. *(background)*

**Albert Bartlett's warning.** The physicist Albert Bartlett lectured for decades that "the greatest shortcoming of the human race is our inability to understand the exponential function." His examples: at 7 % growth, consumption in each decade exceeds the *total* of all previous consumption, which makes "known reserves" figures misleading. *(background)*

**Reinforcing loops and inequality.** Compounding returns on wealth, attention or reputation (the "Matthew effect": to those who have, more is given) generate skewed distributions. That's the structure behind [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|success to the successful]]. *(background)*

**In this library** *(Claude's connections)*: [[books/das-in-dobis-kako-z-dajanjem|Daš in dobiš]] (Grant) is largely about reinforcing loops of reciprocity: givers build networks that compound over time. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt) describes a vicious reinforcing loop of social comparison → anxiety → retreat into screens → more comparison. [[books/life-3-0-being-human-in|Life 3.0]] (Tegmark) discusses the ultimate reinforcing loop, an AI that improves its own ability to improve itself.

## Connections

[[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|Feedback loop]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/zoo/population-and-capital.en|Population and capital]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits.en|Layers of limits]] · [[study/thinking-in-systems-a-primer/traps/escalation.en|Escalation]] · [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|Success to the successful]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 reinforcing loops]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- What does the rule of 70 say?
> Doubling time ≈ 70 ÷ growth rate in percent. At 5 % a year, about 14 years.

> [!question]- Why is "positive feedback" a misleading name?
> It suggests "good", but reinforcing loops amplify in either direction, so they can drive collapse just as easily as growth.

> [!question]- Why can no reinforcing loop dominate forever?
> Growth eventually meets a limit (resources, space, demand) where a balancing loop strengthens and takes over.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' examples in Ch. 1: I believe the savings account with interest and a population, plus examples of vicious circles such as soil erosion. Check them.
> - Whether the rule of 70 appears in Ch. 1 or later.
