---
type: "trap"
title: "Drift to low performance"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "goals", "eroding-goals"]
updated: "2026-12-14"
---
# Drift to low performance

> [!abstract] Definition
> When the **goal** of a balancing loop is allowed to follow the system's **perceived** performance, and perception is biased toward the bad news, then poor performance lowers the goal, the lower goal reduces corrective action, and performance falls further. A **reinforcing loop of eroding goals** drives the system slowly downhill, so slowly that nobody notices. Also known as *eroding goals* or *boiled frog*.

## In plain language

A team sets out to answer every customer within a day. Some weeks it takes two days. "Two days is realistic," someone says, and the target becomes two days. With the bar lower, there's less pressure, and some weeks it's three. People remember the bad weeks more vividly than the good ones, so the standard settles on what *usually goes wrong*. A few years later the team is proud to answer within a week and no one remembers the original goal.

Two things make this a trap: the goal is **not absolute** but adjusts to recent performance, and the perception of performance is **pessimistic** (the bad cases weigh more). Each adjustment is small and seems reasonable. The decline is slow, so there's no alarm, no crisis, just a gradual normalisation of worse.

## Why it matters

- It's one of the most common and least visible traps in organisations, public services, health and personal habits.
- It's the reverse of a crisis: nothing breaks, so nothing triggers a fix.
- The same structure works **upward** if the goal follows the best performance. That's the opportunity in Meadows' chapter title.

## The way out (Meadows)

1. **Keep standards absolute**, regardless of performance.
2. **Let standards be raised by the best actual performance** instead of lowered by the worst. Then the same reinforcing loop becomes a **drift to high performance**: the better you do, the higher you aim, the harder you work.

## Diagram

```mermaid
flowchart LR
  P["Actual performance"] -->|"+"| PP["Perceived performance<br/>(biased toward the bad)"]
  PP -->|"+ ‖"| G["Goal (standard)"]
  G -->|"+"| GAP["Gap = goal − performance"]
  GAP -->|"+"| A["Corrective action"]
  A -->|"+ · R (eroding goal)"| P
  P -->|"− · B (correction)"| GAP
  linkStyle 4 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
```

*Reading it:* the B loop (performance → gap → action → performance) has one "−": it tries to hold performance at the goal. The R loop (performance → perception → goal → gap → action → performance) has no "−": a fall in performance lowers the goal, which reduces action, which lets performance fall further.

## Behavior over time

**The default:** a pessimistic perception (5 points below reality) and a goal that follows it. Both slide down together, about one point a year: from 80 to 50 in 30 years.

<!-- auto:bot:drift:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Drift to low performance: an eroding goal"
  x-axis "years" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 80
  line [80, 78.5, 77, 75.5, 74, 72.5, 71, 69.5, 68, 66.5, 65, 63.5, 62, 60.5, 59, 57.5, 56, 54.5, 53, 51.5, 50]
  line [80, 78.5, 77, 75.5, 74, 72.5, 71, 69.5, 68, 66.5, 65, 63.5, 62, 60.5, 59, 57.5, 56, 54.5, 53, 51.5, 50]
```

*Lines: blue = Actual performance · orange = Goal (standard)*
<!-- /auto:bot:drift:baseline -->

**An absolute standard:** the goal stays at 80. Performance settles just under it and stays there.

<!-- auto:bot:drift:absolute -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Drift to low performance: an eroding goal"
  x-axis "years" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 80
  line [80, 78.9, 78.4, 78.2, 78.1, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78]
  line [80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
```

*Lines: blue = Actual performance · orange = Goal (standard)*
<!-- /auto:bot:drift:absolute -->

**Judge yourself by your best results:** perception now sits above actual performance. The same structure drifts **upward**.

<!-- auto:bot:drift:best -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Drift to low performance: an eroding goal"
  x-axis "years" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 100
  line [80, 79.3, 79.5, 80, 80.6, 81.2, 81.8, 82.5, 83.1, 83.7, 84.4, 85, 85.7, 86.3, 87, 87.6, 88.2, 88.9, 89.5, 90.2, 90.8]
  line [80, 81.2, 82, 82.7, 83.4, 84, 84.7, 85.3, 86, 86.6, 87.2, 87.9, 88.5, 89.2, 89.8, 90.5, 91.1, 91.7, 92.4, 93, 93.7]
```

*Lines: blue = Actual performance · orange = Goal (standard)*
<!-- /auto:bot:drift:best -->

> [!sim] drift
> Interactive: [Drift to low performance](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/drift). Try pessimism 0 with the erosion still on: the drift slows but doesn't stop.

*Model note: the numbers (scores out of 100, the 5-point pessimism, 1 point per year natural decline) are illustrative, not from the book.*

## Examples

| Area | Original goal | What it drifts to |
|---|---|---|
| **Everyday** | A tidy home | "it's fine, it's lived in" |
| **Personal / health** | 8 hours of sleep, regular exercise | "6 is enough", "I'll start next month" |
| **Business / work** | Same-day response; zero known bugs at release | a week; "known issues" list of 300 |
| **Environment** | A clean river | "it's always been murky" (shifting baselines) |
| **Society** | Trains on time, hospital waits under a month | "this is just how it is" |
| **Technology** | Fast page load, tests always green | flaky tests ignored, slow pages accepted |

## Common misunderstandings

- **"Adjusting goals to reality is just being realistic."** Sometimes, but when the goal only ever moves **down**, and follows a pessimistic picture, it's a trap.
- **"We'd notice if things were getting worse."** Not when it happens slowly: the comparison is always with the recent past, which was also worse than before.
- **"Fix it with a crisis campaign."** A campaign raises performance briefly; without fixing the goal, the drift resumes.

## Going deeper

**Shifting baselines.** The fisheries scientist Daniel Pauly (1995) described how each generation of scientists takes the fish stock *at the start of their career* as the baseline, so the decline across generations is invisible. It's drift to low performance in how we perceive nature. *(background)*

**Normalisation of deviance.** Diane Vaughan's study of the Challenger disaster showed how NASA repeatedly accepted small O-ring erosion as "within experience", so the acceptable standard drifted until it failed catastrophically. *(background)*

**The asymmetry of perception.** Meadows' key detail is that the perception is biased toward the negative. Psychology supports it: bad events weigh more than good ones of equal size ("bad is stronger than good", Baumeister et al., 2001). That bias is what turns a goal that follows performance into a goal that falls. *(background)*

**In this library** *(Claude's connections)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond): "creeping normality" and "landscape amnesia", the same trap at the scale of whole societies. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant) and [[books/limitless-mind-learn-lead-and-live|Limitless Mind]] (Boaler): how expectations set by others (or ourselves) become a ceiling; raising the standard is the way out. [[books/the-infinite-game|The Infinite Game]] (Sinek): a "just cause" as an absolute standard that doesn't erode with quarterly results.

## Connections

[[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|Seeking the wrong goal]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3 goals]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5]]

## Recall questions

> [!question]- What two features turn a balancing loop into a drift to low performance?
> The goal follows perceived performance, and the perception is biased toward the negative.

> [!question]- Why does nobody notice the drift?
> It's slow, and each comparison is with the recent past, which has also drifted.

> [!question]- How can the same structure become an opportunity?
> Let the standard follow the best performance instead of the worst: the drift goes upward.

## Confidence

**High** for the structure and the ways out.

> [!warning] ⚠️ Check against the book
> - Meadows' examples here (I believe business market share and the state of a hospital or school). Check.
