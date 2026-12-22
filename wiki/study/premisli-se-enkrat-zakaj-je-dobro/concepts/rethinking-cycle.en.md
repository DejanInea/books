---
type: "concept"
title: "The rethinking cycle and the overconfidence cycle"
book: "premisli-se-enkrat-zakaj-je-dobro"
chapter: 1
lang: "en"
confidence: "medium"
tags: ["concept", "cycles", "feedback-loop", "simulation"]
updated: "2026-12-22"
---
# The rethinking cycle and the overconfidence cycle

## Definition

Grant describes two self-sustaining cycles ([[study/premisli-se-enkrat-zakaj-je-dobro/chapters/01-four-modes.en|ch. 1]]):

- **Overconfidence cycle:** **pride** → **conviction** → **confirmation bias** (seeing what we expect) and **desirability bias** (seeing what we want) → **validation** → pride again.
- **Rethinking cycle:** **humility** → **doubt** → **curiosity** → **discovery** → humility again (every discovery shows how much we still don't know).

In systems language both are **reinforcing loops** (R): each turn strengthens the next ([[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing loop]]). *(Claude's connection)*

## Simulation: does your view keep up with the world?

> [!sim] cycles

The model is **illustrative** (Claude's formalization, not Grant's). It has two stocks:
- **Conviction C** (0–1) rises with **validation** from your surroundings and falls with the **habit of doubt**. Inflow is 0.1 · validation · (1 − C) and outflow 0.1 · doubt · C. It settles at validation / (validation + doubt).
- **Your view** moves toward **reality** at a rate of 0.3 · (1 − C) per month: the more convinced you are, the more slowly you update.

Reality sits at 20 and jumps to 80 at month 24 (think BlackBerry when the iPhone arrived).

**Default (preacher: doubt 0.1, validation 0.8):** over two stable years conviction climbs to **84 %**. When the world changes, the view crawls. It gets halfway (50) only at **month 41** and is still at **64** after five years.

<!-- auto:bot:cycles:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Overconfidence cycle or rethinking cycle: does your view keep up with the world?"
  x-axis "months" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 80
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 27.6, 33.8, 39.1, 43.6, 47.4, 50.8, 53.7, 56.4, 58.7, 60.8, 62.7, 64.3]
```

*Lines: blue = Reality · orange = Your view*
<!-- /auto:bot:cycles:baseline -->

**Scientist mode (doubt 0.8, validation 0.3):** conviction stays near **29 %**. The view reaches 50 **three months** after the change and 70 about **eight months** after it; after five years it matches reality.

<!-- auto:bot:cycles:scientist -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Overconfidence cycle or rethinking cycle: does your view keep up with the world?"
  x-axis "months" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 80
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 48.5, 63.6, 71.4, 75.5, 77.7, 78.8, 79.4, 79.7, 79.8, 79.9, 80, 80]
```

*Lines: blue = Reality · orange = Your view*
<!-- /auto:bot:cycles:scientist -->

**Try this:**
- Keep doubt at 0.1 and set validation to 0: the view reaches 50 at month 28, almost as fast as the scientist. **Leaving the echo chamber** is a lever as strong as doubting more.
- Watch the first 24 months: both modes look equally right. **It's being right in a stable world that builds the conviction** that later blinds you, which is BlackBerry's story.

## What the model says (and doesn't)

| The model shows | The model doesn't show |
|---|---|
| Conviction is a **stock** that builds up over time and slows the response | That doubt always helps: in a stable world it gains nothing |
| Surroundings (validation) matter as much as personal stance (doubt) | The costs of doubt (slower decisions, indecision) |
| The error isn't being wrong but **lagging** behind change | That reality changes in a jump; in practice the signal is often weak and noisy |

*(Claude's assessment)*

## Analysis

**Why cycles, not traits.** Grant's point is that confidence and humility aren't fixed traits but **dynamics**: each cycle produces the conditions for its own continuation. Pride steers you to confirming sources, and confirmation feeds pride. That's why entering the rethinking cycle is hard. You need an outside jolt (a challenge network, a failure) or a deliberate habit of doubt. *(Claude's assessment)*

**A Bayesian reading.** Conviction C in the model corresponds to **prior precision**: a very precise prior barely moves in the face of new evidence. High conviction is rational when the world is stable. It becomes irrational when conviction exceeds the world's actual stability. That's a sharper way to put Grant's warning ([[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]]). *(Claude's connection)*

**Meadows and delays.** A view that lags reality is a case of **delay** in a feedback loop ([[study/thinking-in-systems-a-primer/concepts/delays.en|delays]]): decisions are made on an out-of-date picture of the world. *(Claude's connection)*

## Self-test questions

> [!question]- Why are both of Grant's cycles reinforcing loops?
> Because each turn strengthens the next: validation feeds pride, which leads to more seeking of validation; discovery shows how much we don't know, strengthening humility and fresh doubt.

> [!question]- In the "cycles" simulation, what is the preacher's real mistake?
> Not being wrong in a stable world (then they're right), but that conviction built in the stable period slows updating once the world changes.

> [!question]- Which two levers in the model speed up updating your view?
> More habit of doubt and less validation from the echo chamber; both lower conviction.

## Links

- **In this book:** [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/four-modes.en|four modes]], [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/confident-humility.en|confident humility]], [[study/premisli-se-enkrat-zakaj-je-dobro/practices/challenge-network.en|challenge network]] (an outside source of doubt).
- **Guides:** [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|Success to the successful]] (Meadows), [[study/hidden-potential-the-science-of-achieving/concepts/backtracking.en|Backtracking]] (Hidden Potential: a similar learning-curve model).

## Reliability

**Medium.** The stations of both cycles come from the book (several summaries); the model and its numbers are Claude's illustration.
