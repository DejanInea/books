---
type: "concept"
title: "Randomized and natural experiments"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "en"
confidence: "high"
tags: ["concept", "causation", "experiments", "randomisation", "econometrics"]
updated: "2026-12-15"
---
# Randomized and natural experiments

## The randomised controlled trial

In a **randomised controlled trial** (RCT), **chance** (a coin flip, a lottery) decides who gets the intervention. The groups therefore don't differ on average in anything else, known or unknown. A difference in outcome can only come from the intervention (or from chance, which statistics assesses).

In the language of causal diagrams, randomisation **cuts every arrow leading into X**: no confounder can influence who gets treated any more. In the tool you see this as the dashed γ arrow; the naive slope becomes the true effect.

> [!sim] confounder

The ingredients of a good experiment:
- **A control group** (also against regression to the mean and the natural course of a disease). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean.en|regression to the mean]]
- **Placebo and blinding** (double-blind: neither patient nor researcher knows), so that expectations don't affect the outcome or its assessment.
- **A pre-specified analysis** (pre-registration), so we don't fish for significant results. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]]

History *(background)*: in 1747 James Lind compared remedies for scurvy in 12 sailors (citrus worked), but without randomisation; Ronald Fisher put randomisation on a firm footing in agricultural experiments in the 1920s; the first modern randomised clinical trial was the streptomycin trial for tuberculosis (Medical Research Council, 1948).

## Limits of experiments

- **Ethics**: we can't randomly expose people to smoking, poverty or abuse.
- **External validity**: a result in a selected sample (students, patients without other conditions) doesn't necessarily hold elsewhere.
- **Cost and time**: long-term outcomes (mortality over 30 years) are rarely within reach.
- **Small effects and low power**: many trials are too small.

## Natural experiments

When randomisation isn't possible, we look for situations where **chance has already done the work** *(background)*:
- **John Snow (1854)**: in London two water companies supplied the same streets, one with water from a polluted stretch of the Thames. Cholera deaths among its customers were several times higher, although the people were otherwise similar.
- **Regression discontinuity**: compare people just above and just below a cut-off (a scholarship for those scoring 80 or more); near the cut-off, assignment is almost random.
- **Difference in differences**: compare the change in a group where something happened with the change in a similar group where it didn't. Card and Krueger (1994) compared employment in fast-food restaurants in New Jersey (a minimum-wage rise) and neighbouring Pennsylvania.
- **Instrumental variables**: a variable that affects X, and affects Y only through X (e.g. a school-admission lottery).
- **Twins and adoptees**: separate the effects of genes and environment.

Card, Angrist and Imbens won the 2021 Nobel Prize in economics for these methods. *(background)*

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding.en|confounding]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation.en|causation]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy.en|regression fallacy]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/wisdoms/listen-to-the-system.en|listen to the system]]: before intervening, watch what happens without you; that is the role of a control group. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation.en|Ch. 9]]

## Recall questions

> [!question]- Why does randomisation remove confounders, even unknown ones?
> Because chance decides who is treated, so treatment can't be linked to any other trait.

> [!question]- What does a control group capture besides the comparison with treatment?
> Regression to the mean, the natural course of the disease, and the placebo effect.

> [!question]- What is a natural experiment? Give an example.
> A situation where chance or an outside circumstance sorts people as an experiment would; e.g. Snow's water companies and cholera.

> [!question]- How does regression discontinuity work?
> It compares those just above and just below a cut-off, where assignment is almost random.

> [!question]- Name two limits of randomised trials.
> Ethics (some things can't be assigned) and external validity (the result may not hold elsewhere); also cost and time.

## Confidence

**High** for the methods; check which examples Pinker cites.

> [!warning] ⚠️ Check against the book
> - Whether Pinker describes natural experiments, and which (Snow, regression discontinuity, twins).
