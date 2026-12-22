---
type: "concept"
title: "Backtracking: worse before better"
book: "hidden-potential-the-science-of-achieving"
chapter: 5
lang: "en"
confidence: "medium"
tags: ["concept", "plateau", "learning-curve", "simulation"]
updated: "2026-12-22"
---
# Backtracking: worse before better

## Definition

**Backtracking** is a deliberate decision to accept **temporarily worse results** in exchange for a method with a higher ceiling. Grant presents it as a way out of a rut: whoever stays with the old method stays at its ceiling ([[study/hidden-potential-the-science-of-achieving/chapters/05-unstuck.en|ch. 5]]).

The learning curve isn't a smooth line upward but a sequence of **plateaus, dips and leaps** (Gray and Lindstedt, 2017 *(background)*).

## Simulation: stay or switch

> [!sim] dip

Both curves start at 40. The **old method** has a ceiling of 60 and approaches it quickly. The **new method** has a higher ceiling (default 90), but when you switch, skill drops by the set percentage (default 30 %) and grows more slowly. The numbers are illustrative.

**Default (switch in week 10, 30 % drop, ceiling 90):** at the switch, skill drops from 55.5 to 39.3. For six weeks you're worse than someone who stayed; in week 15 it's still 57.9 to 55.8 in favour of the old method. The switching curve overtakes around **week 16**, and by year end it's at **88** versus **60**.

<!-- auto:bot:dip:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "A better method: worse before better"
  x-axis "weeks" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 90
  line [40, 46.5, 50.9, 53.8, 55.8, 57.2, 58.1, 58.7, 59.1, 59.4, 59.6, 59.7, 59.8, 59.9, 59.9, 59.9, 60, 60, 60, 60, 60]
  line [40, 46.5, 50.9, 53.8, 40.5, 49.8, 57.4, 63.5, 68.5, 72.5, 75.8, 78.5, 80.7, 82.4, 83.8, 85, 85.9, 86.7, 87.3, 87.8, 88.2]
```

*Lines: blue = Stay with the old method · orange = Switch to a better method*
<!-- /auto:bot:dip:baseline -->

**When the new method isn't better (ceiling 60):** you pay the dip and gain nothing; at year end you're at 59.3, slightly **below** the person who stayed. Backtracking only makes sense if the new route really has a higher ceiling. That's why you need guides ("drop pins") who know where the route leads.

<!-- auto:bot:dip:noBetter -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "A better method: worse before better"
  x-axis "weeks" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 60
  line [40, 46.5, 50.9, 53.8, 55.8, 57.2, 58.1, 58.7, 59.1, 59.4, 59.6, 59.7, 59.8, 59.9, 59.9, 59.9, 60, 60, 60, 60, 60]
  line [40, 46.5, 50.9, 53.8, 39.6, 43.4, 46.5, 49.1, 51.1, 52.8, 54.1, 55.2, 56.1, 56.9, 57.5, 57.9, 58.3, 58.6, 58.9, 59.1, 59.3]
```

*Lines: blue = Stay with the old method · orange = Switch to a better method*
<!-- /auto:bot:dip:noBetter -->

**Try this:**
- Switch in week 0: the drop is only 11.5 points (less skill to lose), and you overtake after 6 weeks. Switching early is cheaper.
- Set the drop to 60 %: you overtake only around week 20. A bigger dip demands more patience, not necessarily a different decision.

## Why backtracking is hard

| Obstacle | Explanation | How to overcome it *(Claude's arrangement)* |
|---|---|---|
| **The loss is certain, the gain uncertain** | Loss aversion (Kahneman and Tversky) | Decide in advance how many weeks you'll test the new method |
| **The environment measures your latest result** | A coach, boss or grade punishes the dip | Agree on a "protected period" without evaluation |
| **Self-image** | "I was good, now I'm bad" | Remember [[study/hidden-potential-the-science-of-achieving/concepts/discomfort.en|discomfort]] as a sign of learning |
| **You don't know if the new route is better** | It may have the same ceiling | Ask guides who have walked the route |

## Examples *(some from background)*

- **Tiger Woods** rebuilt his swing in 1997, after winning the Masters; he played worse for a year or more, then came his most successful period. *(background)*
- **Dick Fosbury** and the back-first high jump (the "Fosbury flop"): a new technique first seen as odd. *(background)*
- **Touch typing:** a fast two-finger typist is slower for weeks during the switch. *(Claude's example)*

## Self-check questions

> [!question]- When doesn't backtracking pay off?
> When the new method has no higher ceiling: you pay the dip and gain nothing.

> [!question]- Why is switching early cheaper (in the model)?
> Because there's less skill to lose, so the dip is smaller and you overtake sooner.

> [!question]- What did Gray and Lindstedt describe as the shape of the learning curve?
> A sequence of plateaus, dips and leaps, not smooth growth.

## Connections

- [[study/hidden-potential-the-science-of-achieving/chapters/05-unstuck.en|Ch. 5]] · [[study/hidden-potential-the-science-of-achieving/practices/drop-pins.en|Drop pins]] · [[study/hidden-potential-the-science-of-achieving/concepts/distance-traveled.en|Distance travelled]] (a similar model: rate versus starting point)
- [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance.en|Drift to low performance]] (TiS) · [[study/think-faster-talk-smarter/concepts/missed-takes.en|Missed takes]] (TFTS). *(Claude's connection)*

## Confidence

**Medium.** The idea and the Gray and Lindstedt study come from summaries of the book; the Woods and Fosbury examples and the simulation are Claude's.
