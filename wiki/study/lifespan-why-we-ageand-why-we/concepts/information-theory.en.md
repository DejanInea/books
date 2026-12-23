---
type: "concept"
title: "The information theory of aging"
book: "lifespan-why-we-ageand-why-we"
chapter: 1
lang: "en"
confidence: "medium"
tags: ["concept", "information-theory", "epigenetics", "simulation"]
updated: "2026-12-23"
---
# The information theory of aging

## Definition

Sinclair's **information theory of aging** says we age because cells lose the **analog information** of the epigenome (which genes should be on), while the **digital information** (the DNA sequence) stays largely intact ([[study/lifespan-why-we-ageand-why-we/chapters/01-viva-primordium.en|ch. 1]], [[study/lifespan-why-we-ageand-why-we/chapters/02-demented-pianist.en|ch. 2]]). The main source of noise is the repair of DNA breaks: chromatin factors (sirtuins) leave their posts to help with repair and don't always return. Sinclair calls this the relocalization of chromatin modifiers (RCM; Oberdoerffer et al., *Cell* 2008 *(background)*).

**The metaphor.** The genome is music recorded on a DVD; the epigenome is the player. With age the DVD gets scratched and the player skips; the music is still there, we just can't read it. If that's true, there should be a **backup copy** and a **polisher** that removes the scratches ([[study/lifespan-why-we-ageand-why-we/concepts/partial-reprogramming.en|reprogramming]]).

## Simulation: losing and restoring the epigenetic signal

> [!sim] epigenome

The model is **illustrative** (Claude's, not Sinclair's): epigenetic information declines in proportion to the rate of DNA breaks, the loss speeds up with age (falling NAD⁺), and reprogramming pulls the signal back toward the youthful pattern. "Epigenetic age" is the age at which an untreated person has the same amount of information.

**Default:** the signal falls to **70 %** at 50 and **halves** by 80.

<!-- auto:bot:epigenome:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "The information theory of aging: losing the epigenetic signal"
  x-axis "age (years)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 97.7, 95.2, 92.6, 89.7, 86.8, 83.6, 80.4, 77.1, 73.7, 70.3, 66.9, 63.5, 60, 56.6, 53.3, 50, 46.8, 43.7, 40.6, 37.7]
  line [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
```

*Lines: blue = Epigenetic information (% of youth) · orange = Epigenetic age (years)*
<!-- /auto:bot:epigenome:baseline -->

**ICE mice (breaks × 1.5):** same genes, more breaks. At 50 the epigenetic age is already **66.5**, at 80 it's **104**: aging speeds up without mutations ([[study/lifespan-why-we-ageand-why-we/studies/ice-mice.en|ICE mice]]).

<!-- auto:bot:epigenome:ice -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "The information theory of aging: losing the epigenetic signal"
  x-axis "age (years)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 200
  line [100, 96.6, 93, 89.1, 85, 80.8, 76.5, 72.1, 67.7, 63.3, 59, 54.7, 50.5, 46.5, 42.6, 38.9, 35.4, 32, 28.9, 25.9, 23.2]
  line [0, 7.3, 14.3, 21.1, 27.8, 34.4, 40.9, 47.4, 53.8, 60.2, 66.5, 72.9, 79.2, 85.4, 91.7, 98, 104, 110, 117, 123, 129]
```

*Lines: blue = Epigenetic information (% of youth) · orange = Epigenetic age (years)*
<!-- /auto:bot:epigenome:ice -->

**Reprogramming from 50 (strength 0.05):** the epigenetic age drops from 50 to **41.6** by 60 and settles at about **37–38**.

<!-- auto:bot:epigenome:reprogram -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "The information theory of aging: losing the epigenetic signal"
  x-axis "age (years)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 97.7, 95.2, 92.6, 89.7, 86.8, 83.6, 80.4, 77.1, 73.7, 70.3, 73.7, 76, 77.5, 78.5, 79, 79.2, 79.1, 78.9, 78.6, 78.2]
  line [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 45.1, 41.6, 39.4, 37.9, 37.2, 36.9, 36.9, 37.3, 37.8, 38.4]
```

*Lines: blue = Epigenetic information (% of youth) · orange = Epigenetic age (years)*
<!-- /auto:bot:epigenome:reprogram -->

**Try also:** better restoration after repair (30 %) without reprogramming gives an epigenetic age of **62.8** at 80: slowing helps, but only a reset turns the clock back.

## Analysis

**Shannon.** In 1948 Claude Shannon showed that a message can be transmitted reliably over a noisy channel if there's **redundancy** and an **observer** who corrects errors *(background)*. Sinclair carries this over to biology: cells have redundancy (a backup of the epigenome) and only lack the observer. It's a clever analogy, not proof; we don't know where the "backup copy" would physically be stored (perhaps in methylation patterns read by TET enzymes) *(background)*. *(Claude's assessment)*

**Life as information.** In *Life as No One Knows It* Sara Walker defines life as information that is preserved and accumulated over time; aging would, in that frame, be a local loss of information within an organism ([[books/life-as-no-one-knows-it|Life as No One Knows It]]). *(Claude's connection)*

**Testability.** The theory makes clear predictions: (1) more DNA breaks without mutations should speed up aging (ICE mice, 2023: confirmed in mice); (2) resetting the epigenome should reverse signs of aging (partly confirmed in mice); (3) epigenetic clocks should measure biological age (confirmed as a correlation). What isn't proven: that this is the **main** mechanism of aging in humans. *(Claude's assessment)*

> [!contradiction] Mutations or the epigenome?
> The classic **somatic mutation theory** says we age because mutations accumulate in DNA. Sinclair replies that animals cloned from old cells (Dolly the sheep) and reprogrammed cells show the digital information remains usable. Critics reply that cloning rarely succeeds and that mutations in some tissues (e.g. clonal hematopoiesis) clearly contribute to disease. *(background)*

## Self-test questions

> [!question]- What is the main source of epigenetic noise according to the information theory of aging?
> The repair of DNA breaks: chromatin factors (sirtuins) leave their posts and don't always return (relocalization of chromatin modifiers, RCM).

> [!question]- What does the ICE-mice scenario in the simulation show?
> That more DNA breaks with the same genes speed up epigenetic aging: at 50 the epigenetic age is already 66.5.

> [!question]- Why does slowing the loss not turn the clock back in the simulation, while reprogramming does?
> Because slowing only reduces the rate of loss and information still falls; reprogramming pulls the signal back toward the youthful pattern (the backup copy).

> [!question]- What does Shannon's theory add to Sinclair's hypothesis?
> The idea that a noisy message can be restored if there's redundancy (a backup copy) and an observer who corrects errors.

## Links

- **In this book:** [[study/lifespan-why-we-ageand-why-we/concepts/epigenetic-landscape.en|epigenetic landscape]], [[study/lifespan-why-we-ageand-why-we/studies/ice-mice.en|ICE mice]], [[study/lifespan-why-we-ageand-why-we/concepts/partial-reprogramming.en|partial reprogramming]].
- **Library and guides:** [[books/life-as-no-one-knows-it|Life as No One Knows It]] (Walker), [[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] (Meadows).

## Reliability

**Medium.** The theory and metaphor are from the book; RCM and Shannon are background; the simulation is Claude's illustration, not fitted to data.
