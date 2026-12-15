---
type: "concept"
title: "Causation and counterfactuals"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "en"
confidence: "medium"
tags: ["concept", "causation", "counterfactuals", "pearl", "hume"]
updated: "2026-12-15"
---
# Causation and counterfactuals

## Definition

**The counterfactual definition**: X caused Y if Y would not have happened had X not happened (all else being equal). David Hume first described causation as constant conjunction (X is always followed by Y), then added a counterfactual version; in the 20th century David Lewis developed it. *(background)*

## The fundamental problem of causal inference

For each individual we see **only one world**: either they took the drug or they didn't. What would have happened in the other world is a **potential outcome** we don't observe (Rubin, Holland 1986). A causal effect can therefore never be measured for an individual; it can only be estimated **on average** for a group, and only if the groups with and without the cause are comparable in every other way. That is the job of the experiment. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments.en|experiments]] *(background)*

## The complexity of causes

- **Probabilistic causes**: smoking causes lung cancer, though many smokers don't get it and some non-smokers do. A cause raises the probability; it doesn't guarantee the outcome.
- **Necessary and sufficient conditions**: oxygen is necessary for a fire but not sufficient; a match without oxygen causes nothing. In everyday speech we call the unusual or changeable factor (the match) "the cause", not the background (the oxygen).
- **Causal chains**: X → M → Y; the intermediate step explains *how* X works.
- **Multiple causes that add up or interact**: when effects multiply (e.g. a genetic predisposition shows only in a particular environment), the question "what percentage is due to what" loses its meaning. A rectangle's area isn't "60 % length and 40 % width". *(⚠️ check whether this is Pinker's example)*
- **Overdetermination**: two marksmen hit the target at once; by the counterfactual test neither is to blame, since the target would have died without either one. The philosophical debate on this is long. *(background)*

## Pearl's ladder of causation *(background)*

Judea Pearl (*The Book of Why*, 2018) distinguishes three levels:
1. **Association**: what do I see? P(Y | X), which data give.
2. **Intervention**: what happens if I *do* X? P(Y | do(X)), which an experiment gives.
3. **Counterfactuals**: what would have happened if X had been different? What law and responsibility require.

You can get from the first level to the second only with a **causal model** (a diagram of what affects what). Pearl developed rules (the back-door criterion) that say which variables you must control for, and which you must not (colliders). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding.en|confounding]]

## Hill's criteria *(background)*

When an experiment is impossible (smoking and cancer), Austin Bradford Hill (1965) proposed signs that together support causation: strength of association, consistency across studies, specificity, temporal order (cause before effect), dose–response gradient, plausible mechanism, coherence with other knowledge, experimental evidence, and analogy. None is sufficient on its own.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation.en|correlation]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding.en|confounding and reverse causation]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments.en|experiments]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure.en|events, behavior, structure]]: Meadows warns that in systems the "cause" is often not an event but the structure of feedback loops. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation.en|Ch. 9]]

## Recall questions

> [!question]- What is the counterfactual definition of causation?
> X caused Y if Y would not have happened without X, all else being equal.

> [!question]- What is the fundamental problem of causal inference?
> For an individual we see only one potential outcome (with or without the cause), never both.

> [!question]- What are the three rungs of Pearl's ladder?
> Association (observing), intervention (what happens if I do X), counterfactuals (what would have been, if).

> [!question]- What does it mean that a cause is probabilistic?
> It raises the probability of the outcome rather than always producing it (smoking and cancer).

> [!question]- Name three of Hill's criteria.
> E.g. strength of association, temporal order, dose–response gradient (also: consistency, mechanism, coherence …).

## Confidence

**Medium.** The concepts are standard; check how deeply Pinker covers them (Pearl, potential outcomes).

> [!warning] ⚠️ Check against the book
> - Whether Pinker mentions Pearl, potential outcomes and Hill's criteria.
