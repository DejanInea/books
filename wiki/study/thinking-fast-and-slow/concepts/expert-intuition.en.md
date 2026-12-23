---
type: "concept"
title: "When expert intuition can be trusted"
book: "thinking-fast-and-slow"
chapter: 22
lang: "en"
confidence: "high"
tags: ["concept", "intuition", "expertise", "feedback", "validity"]
updated: "2026-12-23"
---
# When expert intuition can be trusted

## Definition

Intuition is **recognition**: the situation provides a cue that gives access to learned patterns in memory (Simon). Kahneman and Klein (2009) agreed that intuitive judgment is valid when two conditions are met ([[study/thinking-fast-and-slow/chapters/22-expert-intuition.en|ch. 22]]):

1. **A regular environment** (high validity): there are stable cues that predict the outcome.
2. **An opportunity to learn**: prolonged practice with **fast, clear feedback**.

## A model: skill and confidence

The simulation is an illustration (not Kahneman's model): **skill** (accuracy above chance, 0–100) grows toward a ceiling of 100 × validity at a rate that depends on feedback; **confidence** grows with experience toward 90, and feedback pulls it toward actual skill.

- skill: d*S*/d*t* = 0.4 · *f* · (100 · *v* − *S*)
- confidence: d*C*/d*t* = 0.15 · (90 − *C*) + 0.5 · *f* · (*S* − *C*)
- overconfidence = max(0, *C* − *S*)

**Default (firefighter or chess player: validity 0.9, feedback 0.8):** after 5 years skill is **72** and confidence **63**; after 20 years both are at **90**. Confidence tracks skill.

<!-- auto:bot:intuition:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Expert intuition: skill and confidence"
  x-axis "years of practice" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "" 0 --> 90
  line [0, 24.8, 42.8, 55.8, 65.2, 72.1, 77, 80.6, 83.2, 85.1, 86.4, 87.4, 88.1, 88.6, 89, 89.3, 89.5, 89.6, 89.7, 89.8, 89.9]
  line [5, 17.6, 31.3, 44, 54.6, 63.2, 69.9, 75.1, 79, 81.9, 84.1, 85.7, 86.8, 87.7, 88.3, 88.8, 89.1, 89.4, 89.5, 89.7, 89.8]
```

*Lines: blue = Skill (accuracy above chance) · orange = Subjective confidence*
<!-- /auto:bot:intuition:baseline -->

**Stock picker (validity 0.1, feedback 0.2):** skill never rises above **8**, but confidence climbs to **57**; after 20 years the gap is **49** points and still growing. This is the illusion of validity in one chart.

<!-- auto:bot:intuition:stockpicker -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Expert intuition: skill and confidence"
  x-axis "years of practice" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "" 0 --> 60
  line [0, 0.77, 1.48, 2.14, 2.74, 3.3, 3.82, 4.29, 4.73, 5.14, 5.51, 5.86, 6.18, 6.47, 6.74, 7, 7.23, 7.44, 7.64, 7.82, 7.99]
  line [5, 15.9, 24.5, 31.2, 36.5, 40.7, 43.9, 46.5, 48.6, 50.2, 51.6, 52.6, 53.5, 54.1, 54.7, 55.2, 55.5, 55.8, 56.1, 56.3, 56.5]
```

*Lines: blue = Skill (accuracy above chance) · orange = Subjective confidence*
<!-- /auto:bot:intuition:stockpicker -->

**Predictable world, poor feedback (0.9 and 0.15):** skill is learned slowly (**23** after 5 years, **63** after 20), while confidence runs up to **23** points ahead in between (peaking around year 7). **Unpredictable world, good feedback (0.3 and 0.8):** skill quickly reaches its ceiling of **30**, and confidence settles at **46**.

> [!sim] intuition

## Checklist: should I trust this intuition?

| Question | Yes → trust more | No → trust less |
|---|---|---|
| Are outcomes in this environment predictable? | chess, firefighting, anesthesia | stock market, politics, long-term forecasts |
| Has the expert had lots of fast, clear feedback? | thousands of cases with a clear outcome | rare, delayed or ambiguous outcomes |
| Is this part of the task where they learned? | recognizing familiar situations | new kinds of problems |
| Is the confidence backed by a track record of accuracy? | measured accuracy | just a feeling |

## Analysis

**Confidence is not a signal.** The key message: subjective confidence results from coherence and ease, not validity. The model shows this: confidence grows with experience in any environment, skill only in a regular one. *(Claude's assessment)*

**Deliberate practice.** The condition of fast, clear feedback is the core of deliberate practice (Ericsson), which Adam Grant discusses in *Hidden Potential*. → [[study/hidden-potential-the-science-of-achieving/index.en|Hidden Potential]] *(Claude's connection)*

**Kind and wicked environments.** Hogarth's distinction (*kind / wicked*) became the basis of David Epstein's *Range* (2019), which argues that specialization pays in kind environments and breadth in wicked ones. *(background)*

## Self-test questions

> [!question]- Why does confidence grow in the model even in a low-validity environment?
> Because confidence grows with experience regardless of the environment; only feedback pulls it toward actual skill, and feedback is weak in such an environment.

> [!question]- What happens to the stock picker in the model after 20 years?
> Skill stays around 8 while confidence rises to 57; the gap of about 49 points is still growing.

> [!question]- Which two conditions do Kahneman and Klein say valid intuition requires?
> A regular, predictable environment and prolonged practice with fast, clear feedback.

## Links

- **In this book:** [[study/thinking-fast-and-slow/biases/illusion-of-validity.en|the illusion of validity]], [[study/thinking-fast-and-slow/studies/meehl-formulas.en|Meehl's formulas]], [[study/thinking-fast-and-slow/concepts/two-systems.en|Systems 1 and 2]].
- **Guides:** [[study/hidden-potential-the-science-of-achieving/index.en|Hidden Potential]], [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|Balancing loop]] (Thinking in Systems).

## Reliability

**High** for the framework; the model is an illustration, not a measurement.
