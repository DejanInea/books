---
type: "concept"
title: "Epigenetic clocks"
book: "lifespan-why-we-ageand-why-we"
chapter: 2
lang: "en"
confidence: "high"
tags: ["concept", "epigenetic-clocks", "methylation", "biomarkers"]
updated: "2026-12-23"
---
# Epigenetic clocks

## Definition

An **epigenetic clock** is a statistical model that estimates a sample's age from the proportion of DNA methylation at selected CpG sites. The model is trained on samples from people of known age (usually with penalised regression, *elastic net*) and then applied to new samples *(background)*. Sinclair presents them in [[study/lifespan-why-we-ageand-why-we/chapters/02-demented-pianist.en|chapter 2]] as evidence that the epigenome changes predictably with age and as a yardstick for interventions.

| Clock | Year | Trained on | What it predicts *(background)* |
|---|---|---|---|
| Hannum | 2013 | blood, 71 sites | calendar age |
| Horvath | 2013 | 51 tissues, 353 sites | calendar age in almost all tissues (median error about 3.6 years) |
| PhenoAge (Levine) | 2018 | clinical biomarkers | "phenotypic" age, risk of death |
| GrimAge (Lu, Horvath) | 2019 | plasma proteins, smoking | time to death |
| DunedinPACE | 2022 | changes over 20 years in the same people | the **pace** of aging |

**Epigenetic age acceleration** is the gap between the clock's estimate and calendar age; people with greater acceleration have, on average, a higher risk of cardiovascular disease, dementia and death *(background)*.

## Analysis

**What the clocks measure.** The first clocks were trained to predict calendar age, so that's what they measure best; second-generation clocks (PhenoAge, GrimAge, DunedinPACE) are trained on health outcomes and predict disease better. None is a direct measure of the **cause** of aging ([[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation.en|correlation]]). *(Claude's assessment)*

**The measure as a target.** If we judge interventions by how much they "rejuvenate" the clock, we risk **Goodhart's law**: when a measure becomes a target, it stops being a good measure. An intervention can change methylation at the clock's sites without improving health. *(Claude's assessment)* Meadows calls this "seeking the wrong goal" *(Claude's connection)*.

**Consumer tests.** Biological-age tests are now sold to consumers; the repeatability of measurements on the same sample is poor for some clocks (differences of several years), so a single result is worth little *(background)*. *(Claude's assessment)*

## Self-test questions

> [!question]- What does an epigenetic clock measure, and how is it built?
> A sample's age from the proportion of DNA methylation at selected CpG sites; the model is trained on samples from people of known age using penalised regression.

> [!question]- What's special about Horvath's 2013 clock?
> It works in almost all tissues (trained on 51 tissues, 353 sites) with a median error of about 3.6 years.

> [!question]- Why is it risky to judge interventions only by how much they rejuvenate an epigenetic clock?
> Goodhart's law: when a measure becomes a target, it can be changed without improving health.

## Links

- **In this book:** [[study/lifespan-why-we-ageand-why-we/concepts/epigenetic-landscape.en|epigenetic landscape]], [[study/lifespan-why-we-ageand-why-we/studies/ice-mice.en|ICE mice]], [[study/lifespan-why-we-ageand-why-we/concepts/precision-medicine.en|precision medicine]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation.en|Correlation]] (Pinker).

## Reliability

**High** for the description of the clocks (background); the judgements on usefulness are Claude's.
