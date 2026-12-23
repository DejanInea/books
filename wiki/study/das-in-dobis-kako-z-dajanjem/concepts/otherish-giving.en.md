---
type: "concept"
title: "Otherish and selfless giving"
book: "das-in-dobis-kako-z-dajanjem"
chapter: 6
lang: "en"
confidence: "medium"
tags: ["concept", "burnout", "otherish-giving", "simulation"]
updated: "2026-12-23"
---
# Otherish and selfless giving

## Definition

Grant introduces two independent dimensions: **concern for others** and **concern for self** ([[study/das-in-dobis-kako-z-dajanjem/chapters/06-motivation.en|ch. 6]]). That gives four stances:

| | Low concern for self | High concern for self |
|---|---|---|
| **High concern for others** | **Selfless giver**: burns out, gets exploited | **Otherish giver**: stays at the top |
| **Low concern for others** | Apathy | **Taker**: self-interest |

An otherish giver isn't "less" of a giver: Grant writes that otherish givers **give more** than selfless ones because they last longer (*source: summary on ethicalsystems.org*). The word *otherish* is Grant's wordplay (the opposite of *selfish*, but not *selfless*). In psychology, the concept closest to selflessness is **unmitigated communion** (caring for others at your own expense), which is linked to poorer health *(background: Fritz and Helgeson)*.

## Simulation: energy and the help you actually give

> [!sim] burnout

The model is **illustrative** (Claude's formalization, not Grant's). **Energy** E (0–100) is a stock:
- **inflow from rest:** 0.1 · (0.3 + 0.7 · self-care) · (100 − E);
- **helper's high:** 0.6 · impact · min(hours, 6), when you see what your help changes;
- **outflow:** 0.8 · hours · (1 − 0.5 · impact) · E/100.

**Help actually given** = hours × E/100: a tired giver has the hours but not the effectiveness.

**Default (10 hours a week, little visible impact, mostly selfless):** energy falls below 50 by **week 11** and settles near **40**; of your 10 hours only about **4** count.

<!-- auto:bot:burnout:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Selfless or otherish giving: energy and the help you actually give"
  x-axis "weeks" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "Energy" 0 --> 80
  line [80, 69.1, 61.2, 55.4, 51.2, 48.1, 45.8, 44.1, 42.9, 42.1, 41.4, 40.9, 40.6, 40.3, 40.2, 40, 39.9, 39.9, 39.8, 39.8, 39.7]
```

*Lines: blue = Energy*
<!-- /auto:bot:burnout:baseline -->

**Otherish (self-care 0.6, visible impact 0.8), the same 10 hours:** energy rises to **84** and help to **8.4** hours. Giving energizes.

<!-- auto:bot:burnout:otherish -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Selfless or otherish giving: energy and the help you actually give"
  x-axis "weeks" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "Energy" 0 --> 90
  line [80, 81.1, 81.9, 82.4, 82.9, 83.2, 83.4, 83.6, 83.7, 83.8, 83.8, 83.9, 83.9, 83.9, 84, 84, 84, 84, 84, 84, 84]
```

*Lines: blue = Energy*
<!-- /auto:bot:burnout:otherish -->

**Try this:**
- Impact alone at 0.8 (self-care stays at 0.2): energy stays at **79** and help at **7.9** hours. **Visible impact is a stronger lever than fewer hours.**
- Double the hours to 20 with the default settings: energy falls to **24**, and help (**4.9** hours) is barely more than with 10. Cut to 4 hours: energy **63**, help **2.5**.
- Self-care alone at 0.8 (impact 0.1): energy **55**, help **5.5**: it helps, but less than visible impact.

## What the model shows (and what it doesn't)

| The model shows | The model doesn't show |
|---|---|
| Hours aren't help: a tired giver gives less than it seems | Differences between kinds of giving (mentoring, work, family) |
| **Visible impact** is an inflow, not just relief | That self-care is enough without impact |
| More hours above a threshold barely increase help | Long-term burnout (the model settles rather than collapses) |

*(Claude's assessment)*

## Analysis

**Why otherish givers give more.** Because they last: the selfless giver gives a lot at first, then burns out or withdraws; the otherish giver gives less per hour but for years. The simulation shows this as the difference between **hours** and **actual help**. *(Claude's assessment)*

**Connection to Hidden Potential and Thinking in Systems.** The same pattern as in [[study/hidden-potential-the-science-of-achieving/concepts/harmonious-passion.en|obsessive and harmonious practice]]: a stock of fatigue eats into effectiveness with a delay. In systems terms it's a [[study/thinking-in-systems-a-primer/concepts/stock.en|stock]] whose outflow depends on its level. *(Claude's connection)*

## Self-test questions

> [!question]- Which four stances come from concern for others and concern for self?
> Selfless giver (high for others, low for self), otherish giver (high for both), taker (low for others, high for self) and apathy (low for both).

> [!question]- Why do otherish givers give more than selfless ones?
> Because they last: they don't burn out, so their total help over time is greater.

> [!question]- What does the simulation show about visible impact compared with fewer hours?
> Visible impact (energy stays at 79 with 10 hours) protects more than shorter hours; doubling the hours barely increases actual help.

## Links

- **In this book:** [[study/das-in-dobis-kako-z-dajanjem/studies/impact-contact.en|meeting beneficiaries]], [[study/das-in-dobis-kako-z-dajanjem/practices/hundred-hour-rule.en|100-hour rule]], [[study/das-in-dobis-kako-z-dajanjem/concepts/success-ladder.en|success ladder]].
- **Guides:** [[study/hidden-potential-the-science-of-achieving/concepts/harmonious-passion.en|Harmonious and obsessive passion]] (Hidden Potential).

## Reliability

**Medium.** The distinction and the quotes come from a summary; the model and the numbers are Claude's illustration.
