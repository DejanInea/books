---
type: "trap"
title: "Shifting the burden to the intervenor"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "addiction", "dependence", "quick-fix"]
updated: "2026-12-14"
---
# Shifting the burden to the intervenor (addiction)

> [!abstract] Definition
> When a solution to a systemic problem **relieves the symptom** but doesn't address the underlying cause, and in the process **weakens the system's own ability** to solve the problem, the system becomes dependent on the intervention. More and more of it is needed, and stopping it brings the problem back worse than before. Meadows' other names: *addiction*, *dependence*.

## In plain language

The system has a problem it could, in principle, solve itself, slowly and with effort: a body that could recover, a farm whose soil could become fertile, a team that could learn a skill. Then an intervenor arrives with a faster fix: a painkiller, fertiliser, a consultant who does the work. The symptom disappears quickly. Everyone is relieved.

But the pressure that would have driven the system to build its own capability is gone, so the capability isn't built, and often it declines further because it isn't used. Without anyone deciding it, the burden has **shifted** from the system to the intervenor. When the symptom comes back (because the underlying problem was never solved), the obvious response is *more* of the fix. The loop that started as help becomes dependence.

Meadows stresses that the trap isn't the intervention as such: help is often necessary. It's **intervention that replaces the system's own capability instead of strengthening it**.

## Why it matters

- It describes addiction in the literal sense (drugs, alcohol), but also in the wider sense: dependence on subsidies, on pesticides and fertilisers, on overtime, on consultants, on painkillers, on any quick fix.
- Withdrawal is painful, so the trap is self-protecting: the cost of leaving is immediately visible, the cost of staying is spread out.
- It's one of the most common patterns in health care, development aid, management and parenting.

## The way out (Meadows)

1. **Avoid it in the first place:** before intervening, ask why the system's own mechanisms aren't solving the problem, and whether the intervention will strengthen or replace them.
2. **Design the intervention to restore or strengthen the system's own capability**, and then withdraw it (a coach rather than a crutch).
3. **If you're already in the trap:** build up the system's own capability first, then wean off the intervention gradually. Withdrawal done without that preparation means the symptom returns in full.

## Diagram

```mermaid
flowchart LR
  S["Problem symptom"] -->|"+"| I["Intervention<br/>(quick fix)"]
  I -->|"− · B1 (symptomatic)"| S
  S -->|"+ ‖"| F["Pressure to build<br/>own capability"]
  F -->|"+"| C["System's own capability<br/>(fundamental solution)"]
  C -->|"− · B2 (fundamental)"| S
  I -->|"− · R (side effect)"| C
  linkStyle 1 stroke:#2f6f8f,stroke-width:2px
  linkStyle 4 stroke:#2f6f8f,stroke-width:2px
  linkStyle 5 stroke:#c0632d,stroke-width:2px
```

*Reading it:* **B1** (symptom → intervention → symptom) is fast. **B2** (symptom → pressure ‖ → capability → symptom) is slow. The side effect closes **R**: symptom → intervention → capability (−) → symptom (−), two "−", reinforcing. The more you rely on the fix, the weaker the system's capability and the more fix you need.

## Behavior over time

**The quick fix with a side effect:** the symptom all but vanishes within about three years. Meanwhile own capability withers to zero and the intervention grows to take over everything: dependence.

<!-- auto:bot:burden:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Shifting the burden: a quick fix vs. the system's own capability"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [50, 4.4, 1.64, 1.56, 1.66, 1.78, 1.91, 2.05, 2.2, 2.35, 2.52, 2.7, 0.22, 0.02, 0, 0, 0, 0, 0, 0, 0]
  line [50, 50, 46.6, 42.7, 38.6, 34.2, 29.5, 24.4, 18.9, 13.1, 6.83, 0.12, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [0, 45.6, 51.8, 55.7, 59.7, 64, 68.6, 73.6, 78.9, 84.6, 90.6, 97.2, 99.8, 100, 100, 100, 100, 100, 100, 100, 100]
```

*Lines: blue = Symptom (unmet demand) · orange = System's own capability · green = Intervention*
<!-- /auto:bot:burden:baseline -->

**Stopping the fix in year 25 (withdrawal):** the symptom returns at over 90, nearly twice as bad as at the start (50), and capability rebuilds only slowly.

<!-- auto:bot:burden:withdrawal -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Shifting the burden: a quick fix vs. the system's own capability"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [50, 4.4, 1.64, 1.56, 1.66, 1.78, 1.91, 2.05, 2.2, 2.35, 2.52, 85, 75.4, 66.6, 58.7, 51.8, 45.7, 40.3, 35.6, 31.4, 27.7]
  line [50, 50, 46.6, 42.7, 38.6, 34.2, 29.5, 24.4, 18.9, 13.1, 6.83, 14.5, 24.6, 33.4, 41.3, 48.2, 54.3, 59.7, 64.4, 68.6, 72.3]
  line [0, 45.6, 51.8, 55.7, 59.7, 64, 68.6, 73.6, 78.9, 84.6, 90.6, 0.47, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

*Lines: blue = Symptom (unmet demand) · orange = System's own capability · green = Intervention*
<!-- /auto:bot:burden:withdrawal -->

**No fix:** the symptom lingers for years, but the felt pressure builds the system's own capability.

<!-- auto:bot:burden:nofix -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Shifting the burden: a quick fix vs. the system's own capability"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [50, 44.1, 38.9, 34.3, 30.3, 26.7, 23.6, 20.8, 18.4, 16.2, 14.3, 12.6, 11.1, 9.83, 8.67, 7.65, 6.75, 5.96, 5.26, 4.64, 4.09]
  line [50, 55.9, 61.1, 65.7, 69.7, 73.3, 76.4, 79.2, 81.6, 83.8, 85.7, 87.4, 88.9, 90.2, 91.3, 92.4, 93.3, 94, 94.7, 95.4, 95.9]
  line [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

*Lines: blue = Symptom (unmet demand) · orange = System's own capability · green = Intervention*
<!-- /auto:bot:burden:nofix -->

**A fix that builds capability (a coach, not a crutch):** the symptom vanishes immediately **and** the intervention makes itself unnecessary.

<!-- auto:bot:burden:build -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Shifting the burden: a quick fix vs. the system's own capability"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 90
  line [50, 2.37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [50, 54.4, 57.8, 60.9, 63.8, 66.5, 69, 71.3, 73.5, 75.4, 77.3, 79, 80.5, 82, 83.3, 84.6, 85.7, 86.8, 87.8, 88.7, 89.5]
  line [0, 43.2, 43.3, 40.3, 37.3, 34.5, 32, 29.6, 27.4, 25.3, 23.5, 21.7, 20.1, 18.6, 17.2, 15.9, 14.7, 13.6, 12.6, 11.7, 10.8]
```

*Lines: blue = Symptom (unmet demand) · orange = System's own capability · green = Intervention*
<!-- /auto:bot:burden:build -->

> [!sim] burden
> Interactive: [Shifting the burden](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/burden). Try a weaker side effect (0.01): dependence comes more slowly, but it still comes.

*Model note: demand of 100 must be met by the system's own capability plus the intervention; the symptom is the unmet part. Capability grows only in proportion to the felt symptom. All numbers are illustrative.*

## Examples

| Area | Symptom | Quick fix | What weakens |
|---|---|---|---|
| **Everyday** | Can't find things | partner always finds them | one's own habit of putting things away |
| **Personal / health** | Pain, sleeplessness, stress | painkillers, sleeping pills, alcohol | the body's and mind's own regulation |
| **Business / work** | A team short of skills | consultants or the "hero" who does it all | the team's learning |
| **Environment** | Low crop yields | artificial fertiliser | soil organic matter and its own fertility |
| **Society** | Poverty in a region | permanent transfers without development | local economy and institutions |
| **Technology** | Slow, fragile code | adding servers, manual restarts | the incentive to fix the architecture |

## Common misunderstandings

- **"Never intervene."** Meadows doesn't say that. Intervention is often needed; the question is whether it builds or replaces the system's capability.
- **"Just stop the fix."** Without first rebuilding capability, stopping brings the full problem back (withdrawal), often worse than before.
- **"The intervenor is the villain."** Intervenors are usually well-meaning; the trap emerges from the structure, often with the system's own consent, because the fix feels good.

## Going deeper

**Senge's archetype.** Peter Senge's *The Fifth Discipline* (1990) made "shifting the burden" one of the canonical system archetypes, with exactly this three-loop structure; the "addiction" variant is the one where the side effect actively erodes the fundamental solution. *(background)*

**Biological tolerance.** In pharmacology, repeated doses lead to downregulation of the body's own systems (receptors, endogenous production). Stopping abruptly then leaves the body below its normal baseline: a precise physiological version of the trap. *(background)*

**Learned helplessness and over-functioning.** In families and organisations, one person who "always handles it" can produce under-functioning in others, which then confirms the need for the over-functioner. *(background)*

**In this library** *(Claude's connections)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): the clearest case, with the pleasure–pain balance shifting with every dose, and her prescription (abstinence to reset the balance) is Meadows' way out in clinical form. [[books/odresitev-revolucionarno-znanstveno-dokazano-zdravljenje-kronicne|Odrešitev]] (Gordon and Ziv): chronic pain treated with painkillers and avoidance (symptomatic loop) versus pain reprocessing that retrains the brain's own threat assessment (fundamental loop). [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): the phone as the quick fix for boredom and social anxiety, displacing the play and independence that would build real resilience.

## Connections

[[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] · [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] · [[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|Policy resistance]] · [[study/thinking-in-systems-a-primer/leverage/lp-04-self-organization.en|#4 self-organization]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5]]

## Recall questions

> [!question]- What three loops make up the trap?
> A fast symptomatic balancing loop (the fix), a slow fundamental balancing loop (own capability), and a reinforcing loop created by the fix's side effect on the capability.

> [!question]- Why does the symptom come back worse after withdrawal?
> The system's own capability has declined while the fix was doing the work, so there's less to meet the problem with.

> [!question]- What distinguishes a good intervention from the trap?
> A good intervention strengthens the system's own capability and then withdraws; the trap replaces it.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' examples here: I believe she discusses elderly care (families shifting care to institutions), agricultural chemicals and drug addiction. Check.
