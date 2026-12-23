---
type: "concept"
title: "Givers at both ends of the success ladder"
book: "das-in-dobis-kako-z-dajanjem"
chapter: 1
lang: "en"
confidence: "medium"
tags: ["concept", "success", "reputation", "simulation"]
updated: "2026-12-23"
---
# Givers at both ends of the success ladder

## Definition

Grant's central puzzle: **givers are overrepresented among both the least and the most successful**, while takers and matchers sit in the middle ([[study/das-in-dobis-kako-z-dajanjem/chapters/01-good-returns.en|ch. 1]], [[study/das-in-dobis-kako-z-dajanjem/studies/givers-at-both-ends.en|the studies]]). The book explains the difference between the two groups of givers with two things:

1. **How they give:** givers at the bottom are **selfless** (they give to everyone, don't look after themselves, don't see their impact); givers at the top are **otherish** (they give a lot but protect their own goals) ([[study/das-in-dobis-kako-z-dajanjem/concepts/otherish-giving.en|otherish giving]]).
2. **Whom they give to:** givers at the top know how to **spot takers** and adjust to them ([[study/das-in-dobis-kako-z-dajanjem/concepts/sincerity-screening.en|sincerity screening]], [[study/das-in-dobis-kako-z-dajanjem/concepts/generous-tit-for-tat.en|generous tit for tat]]).

A third factor is **time**: givers' success accumulates slowly, while takers' success melts away as their reputation spreads.

## Simulation: who ends up on top?

> [!sim] reciprocity

The model is **illustrative** (Claude's formalization, not Grant's). The monthly result is an index on which the matcher is always 100.
- **Taker:** 60 + 90 · trust. Others' trust falls toward 0.2 at 0.25 · transparency per month (reputation spreads).
- **Givers** pay 35 for the time they give, plus 80 · h for helping takers, where h is the share of takers among the people they help: the selfless giver helps all of them, the otherish giver only (1 − screening) of them. They earn 90 · goodwill · (1 − 2h).
- **Goodwill** grows toward 1 at 0.1 · (0.3 + transparency).

**Default (transparency 0.3, a quarter takers, screening 0.7):** the taker starts on top (150) but slides below the matcher in **month 16** and ends at **83** after three years. The otherish giver starts near the bottom (**59**), passes the matcher in **month 13** and the taker in **month 14**, and ends at **127**. The selfless giver stays at the bottom (**85** after three years): givers at both ends.

<!-- auto:bot:reciprocity:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a, #8a6d1f"}}}}%%
xychart-beta
  title "Who ends up on top: takers, matchers, selfless and otherish givers"
  x-axis "months" [0, 1.8, 3.6, 5.4, 7.2, 9, 10.8, 12.6, 14.4, 16.2, 18, 19.8, 21.6, 23.4, 25.2, 27, 28.8, 30.6, 32.4, 34.2, 36]
  y-axis "" 0 --> 200
  line [150, 141, 133, 126, 120, 115, 110, 106, 102, 99.3, 96.6, 94.3, 92.2, 90.4, 88.8, 87.5, 86.3, 85.2, 84.3, 83.5, 82.8]
  line [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100]
  line [45.1, 49.6, 53.8, 57.5, 60.8, 63.8, 66.5, 68.9, 71.1, 73, 74.7, 76.3, 77.7, 79, 80.1, 81.1, 82, 82.8, 83.6, 84.2, 84.8]
  line [59.2, 66.8, 73.9, 80.2, 85.9, 91, 95.5, 99.6, 103, 107, 110, 112, 115, 117, 119, 120, 122, 123, 125, 126, 127]
```

*Lines: blue = Taker · orange = Matcher · green = Selfless giver · ochre = Otherish giver*
<!-- /auto:bot:reciprocity:baseline -->

**Transparent network (transparency 0.9):** everything happens faster. The taker falls below the matcher in about **five** months, the otherish giver overtakes everyone in about **six** and reaches **134** after three years.

<!-- auto:bot:reciprocity:transparent -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a, #8a6d1f"}}}}%%
xychart-beta
  title "Who ends up on top: takers, matchers, selfless and otherish givers"
  x-axis "months" [0, 1.8, 3.6, 5.4, 7.2, 9, 10.8, 12.6, 14.4, 16.2, 18, 19.8, 21.6, 23.4, 25.2, 27, 28.8, 30.6, 32.4, 34.2, 36]
  y-axis "" 0 --> 200
  line [149, 126, 110, 99.2, 92.1, 87.4, 84.3, 82.2, 80.8, 79.8, 79.2, 78.8, 78.5, 78.4, 78.2, 78.2, 78.1, 78.1, 78, 78, 78]
  line [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100]
  line [45.3, 53.8, 60.8, 66.5, 71.1, 74.8, 77.7, 80.1, 82, 83.6, 84.8, 85.8, 86.7, 87.3, 87.8, 88.3, 88.6, 88.9, 89.1, 89.3, 89.4]
  line [59.5, 73.9, 85.9, 95.6, 103, 110, 115, 119, 122, 125, 127, 128, 130, 131, 132, 133, 133, 134, 134, 134, 134]
```

*Lines: blue = Taker · orange = Matcher · green = Selfless giver · ochre = Otherish giver*
<!-- /auto:bot:reciprocity:transparent -->

**Try this:**
- Set transparency to 0: reputations don't travel, the taker stays at 150, and the otherish giver needs **26 months** to reach the matcher. Takers thrive in anonymous, one-off exchanges.
- Set screening to 0: the otherish giver becomes selfless and never reaches the matcher. With half the people being takers (0.5), the selfless giver is stuck at **25**; with no takers, even selfless giving passes the matcher in **month 8**.

## What the model shows (and what it doesn't)

| The model shows | The model doesn't show |
|---|---|
| A giver's success is a **stock** (goodwill) that takes time | That givers are always on top: it depends on the setting |
| **Transparency** is a lever: it speeds up takers' fall and givers' rise | Burnout (that's the [[study/das-in-dobis-kako-z-dajanjem/concepts/otherish-giving.en|other simulation]]) |
| The difference between the two givers is **screening for takers**, not the amount of giving | That takers could adapt (e.g. move to another setting) |

*(Claude's assessment)*

## Analysis

**Delay as a trap.** Early data reward the wrong strategy: in the first year the taker is most successful and the giver among the worst. Anyone judging by quarterly results will think taking is smart. It's the same pattern as Meadows' [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|seeking the wrong goal]]: a measure that doesn't see the stock (trust) leads to wrong decisions. *(Claude's connection)*

**Success to the successful.** A giver's goodwill works as a reinforcing loop: more help → more trust → more chances to help and be helped. For the taker the same loop runs in reverse. In systems terms it's [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|success to the successful]], except that the "successful" here aren't those with the most resources but those with the most trust. *(Claude's connection)*

**The limit of the claim.** Grant doesn't claim giving is always the best strategy, but that there are **more givers at the top than you'd expect**. Correlational data can't say whether they're there because they give, or give because success lets them afford it. For the direction of causation Grant cites some longitudinal data (e.g. medical students), but no experiments. *(Claude's assessment)*

## Self-test questions

> [!question]- What separates givers at the top from givers at the bottom?
> Givers at the top are otherish (they give a lot but protect their goals and see their impact) and know how to spot takers; givers at the bottom are selfless and give to everyone.

> [!question]- Why does network transparency matter in the simulation?
> Because it speeds up the spread of reputation: takers lose trust faster and givers build goodwill faster. Without transparency, takers stay on top.

> [!question]- Why do early results reward taking?
> Because a giver's success is a stock of goodwill that builds slowly, while the taker's gain is immediate; the taker's fall comes with a delay, once their reputation spreads.

## Links

- **In this book:** [[study/das-in-dobis-kako-z-dajanjem/concepts/reciprocity-styles.en|three styles]], [[study/das-in-dobis-kako-z-dajanjem/studies/givers-at-both-ends.en|the studies]], [[study/das-in-dobis-kako-z-dajanjem/concepts/otherish-giving.en|otherish giving]].
- **Guides:** [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|Success to the successful]], [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|Seeking the wrong goal]] (Meadows).

## Reliability

**Medium.** The puzzle and its explanation (otherishness, screening, time) come from the book via several summaries; the model and the numbers are Claude's illustration.
