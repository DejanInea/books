---
type: "concept"
title: "Confounding and reverse causation"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "en"
confidence: "high"
tags: ["concept", "causation", "confounders", "selection", "berkson"]
updated: "2026-12-15"
---
# Confounding and reverse causation

## Three ways a correlation arises without causation

| Structure | Diagram | Example |
|---|---|---|
| **Confounder** | X ← Z → Y | heat → ice cream, heat → drownings |
| **Reverse causation** | X ← Y | "people who exercise are healthy" (or do sick people exercise less?) |
| **Selection / collider** | X → C ← Y, looking only at selected C | among NBA players, height doesn't correlate with points |

Plus there is always **chance**: with enough comparisons, some correlation turns up by itself. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]]

## Confounders

A third variable Z affects both X and Y, so X and Y move together although X doesn't affect Y. In the tool's linear model, the naive slope of Y on X equals **β + γ·δ**: the true effect plus the path through Z.

> [!sim] confounder

- **Ice cream and drowning**: correlation 0.59, true effect 0; controlling for temperature, the slope falls to zero.
- **Hidden benefit**: doctors treat the sickest patients. The treatment helps (β = 0.4), but severity worsens the outcome; in the raw data the slope is **0.00** and the treatment looks useless. Controlling for severity reveals 0.39. A confounder can not only create an effect but also **hide** or reverse it (Simpson's paradox). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation.en|correlation]]
- Classic medical cases *(background)*: hormone replacement therapy appeared to protect against heart disease in observational studies, but not in a randomised trial (Women's Health Initiative 2002); the women who took it were, on average, healthier and wealthier.

## Reverse causation

Y causes X, not the other way round. Examples: more police in districts with more crime (crime attracts police); people in hospital die more often (sick people go to hospital); moderate drinkers are healthier than teetotallers (the teetotallers include people who quit drinking because of illness, the "sick quitters"). *(background)* **Temporal order** helps: the cause must come before the effect, which longitudinal studies can check.

## Selection and Berkson's paradox

If we look only at cases selected on a combination of two traits, a spurious **negative** correlation appears between them. Among hospitalised patients two diseases look negatively related, because one alone is enough for admission (Berkson 1946). Among celebrities, looks seem negatively related to talent, because either one is enough for fame. Controlling for a **collider** (selecting on it) creates a link; Pearl therefore warns that "control for everything you can" is not a good rule. *(background)*

## How to deal with confounders

- **Randomisation**: the best, because it also handles confounders we don't know about. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments.en|experiments]]
- **Statistical control** (multiple regression, stratification, matching): works only for measured confounders, and measurement error in a confounder can leave "residual confounding".
- **A causal diagram**: state what you think affects what, and derive from it what to control for (the back-door criterion).

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation.en|causation]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments.en|randomised and natural experiments]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates.en|forbidden base rates]] (group differences often produced by confounders).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|feedback loop]]: in a loop, X → Y and Y → X hold at once; reverse causation is often just the other half of the loop. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation.en|Ch. 9]]

## Recall questions

> [!question]- What is a confounding variable?
> A third variable that affects both X and Y and so creates a link between them.

> [!question]- Can a confounder also hide an effect?
> Yes; if Z raises X and lowers Y (e.g. severity of illness and treatment), the naive association can be zero or even reversed.

> [!question]- What is Berkson's paradox?
> A spurious (usually negative) association that appears when we look only at cases selected on a combination of two traits.

> [!question]- Why do moderate drinkers look healthier than teetotallers in some studies?
> Because the teetotallers include people who stopped drinking because of illness (reverse causation / selection).

> [!question]- Why is randomisation better than statistical control?
> Because it also handles unknown and unmeasured confounders.

## Confidence

**High** for the concepts; check which examples Pinker uses.

> [!warning] ⚠️ Check against the book
> - Which examples of confounding and reverse causation Pinker cites.
