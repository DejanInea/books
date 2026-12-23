---
type: "study"
title: "Problem taksijev"
book: "thinking-fast-and-slow"
chapter: 16
lang: "sl"
confidence: "high"
tags: ["raziskava", "bayes", "osnovne-verjetnosti", "vzročnost"]
updated: "2026-12-23"
---
# Problem taksijev (*The cab problem*)

## Naloga

V mestu vozita dve taksi podjetji: **zeleno** (85 % taksijev) in **modro** (15 %). Ponoči je taksi povzročil nesrečo in pobegnil. Priča je taksi prepoznala kot **modrega**. Sodišče je pričo preizkusilo v enakih razmerah: obe barvi je pravilno prepoznala v **80 %** primerov. Kolikšna je verjetnost, da je bil taksi moder ([[study/thinking-fast-and-slow/chapters/16-causes-statistics|16. pogl.]])?

Najpogostejši odgovor: **80 %**. Pravilni odgovor: **41 %**.

## Izračun na 1000 nesrečah

| | Taksi je bil moder (150) | Taksi je bil zelen (850) |
|---|---|---|
| Priča reče »moder« | 0,8 × 150 = **120** | 0,2 × 850 = **170** |
| Priča reče »zelen« | 30 | 680 |

Od 290 primerov, ko priča reče »moder«, je bil taksi res moder v 120: 120 / 290 = **41 %**.

Z obeti: apriorni obeti 15 : 85; razmerje verodostojnosti 0,8 / 0,2 = 4; posteriorni obeti 60 : 85, kar je 41 %.

## Dve različici

| Različica | Kako je podana osnovna verjetnost | Odgovori |
|---|---|---|
| **Statistična** | 85 % taksijev je zelenih | večina prezre osnovno verjetnost (80 %) |
| **Vzročna** | zeleni taksiji povzročijo 85 % nesreč | odgovori so blizu pravilnemu |

Matematično sta različici enaki. V vzročni pa osnovna verjetnost pove nekaj o **voznikih** (zeleni so neprevidni), zato jo sistem 1 vključi v zgodbo o tej nesreči.

## Preizkusi sam

Nastavi osnovno verjetnost na **15 %**, občutljivost na **80 %** in delež lažno pozitivnih na **20 %**: orodje pokaže 41 %.

> [!sim] bayes

## Analiza

**Vzročne osnovne verjetnosti in stereotipi.** Lekcija ima dve plati: vzročne osnovne verjetnosti izboljšajo sklepanje, a so tudi mehanizem stereotipov. Kahneman opozarja, da družbena norma proti stereotipom včasih vodi k slabšim presojam; to je ista napetost, ki jo Pinker obravnava kot »prepovedane osnovne verjetnosti«. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates|prepovedane osnovne verjetnosti]] *(Claudova povezava)*

**Naravne frekvence.** Tabela s 1000 nesrečami je točno tisto, kar priporoča Gigerenzer: z naravnimi frekvencami problem reši veliko več ljudi. *(ozadje)*

## Vprašanja za samopreverjanje

> [!question]- Kolikšna je pravilna verjetnost, da je bil taksi moder, in zakaj ne 80 %?
> 41 %: modrih taksijev je malo, zato je med 290 primeri, ko priča reče »moder«, 170 napačnih prepoznav zelenih taksijev.

> [!question]- Zakaj ljudje v vzročni različici bolj upoštevajo osnovno verjetnost?
> Ker vzročna osnovna verjetnost pove nekaj o posameznem primeru (neprevidni vozniki) in se vključi v zgodbo.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/biases/representativeness|reprezentativnost]], [[study/thinking-fast-and-slow/chapters/16-causes-statistics|16. poglavje]].
- **Vodiči:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies|Naravne frekvence]] (Pinker).

## Zanesljivost

**Visoka.** Izračun je preverjen; razlike med različicama so dobro potrjene.
