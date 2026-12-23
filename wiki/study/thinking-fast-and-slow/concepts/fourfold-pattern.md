---
type: "concept"
title: "Štiridelni vzorec"
book: "thinking-fast-and-slow"
chapter: 29
lang: "sl"
confidence: "high"
tags: ["pojem", "štiridelni-vzorec", "uteži-odločanja", "loterije", "zavarovanje", "tožbe"]
updated: "2026-12-23"
---
# Štiridelni vzorec (*The fourfold pattern*)

## Definicija

**Štiridelni vzorec** je napoved teorije obetov o odnosu do tveganja v štirih kombinacijah: **dobiček ali izguba** × **velika ali majhna verjetnost** ([[study/thinking-fast-and-slow/chapters/29-fourfold|29. pogl.]]). Nastane iz dveh sil: oblike funkcije vrednosti (padajoča občutljivost) in uteži odločanja (učinek možnosti in gotovosti).

## Vzorec z izračunom (orodje `prospect`, znesek 10.000)

| | Verjetnost | Pričakovana vrednost | Gotov znesek, vreden enako | Odnos do tveganja | Primer |
|---|---|---|---|---|---|
| dobiček | 95 % | 9500 | **7685** | izogibanje | tožnik sprejme poravnavo |
| dobiček | 5 % | 500 | **998** | iskanje | loterija |
| izguba | 95 % | −9500 | **−7685** | iskanje | toženec zavrne poravnavo, obupana stava |
| izguba | 5 % | −500 | **−998** | izogibanje | zavarovanje |

Izračun: λ = 2,25, α = 0,88, γ = 0,61. Pri **γ = 1** (brez popačenja verjetnosti) se vzorec podre: pri dobičkih povsod izogibanje (9434 in 332), pri izgubah povsod iskanje tveganja.

## Zakaj je drago

Vsaka celica posebej je razumljiva, skupaj pa vodijo do sistematičnih izgub: plačujemo preveč za zavarovanja in loterije, sprejemamo slabe poravnave in vztrajamo v izgubljenih bitkah. Kdor se mnogokrat odloča (zavarovalnice, država, podjetja), bi moral ravnati kot Ekon (→ [[study/thinking-fast-and-slow/practices/risk-policies|politike tveganja]]).

## Primer tožb

| | Utemeljena tožba (95 %) | Neutemeljena tožba (5 %) |
|---|---|---|
| tožnik | izogiba se tveganju → sprejme manj | išče tveganje (»loterija«) |
| toženec | išče tveganje → vztraja | izogiba se tveganju (»zavarovanje«) → plača |
| izid | poravnava ugodnejša za toženca | poravnava ugodnejša za tožnika |

> [!sim] prospect

## Analiza

**Zavarovanje kot nakup miru.** Kahneman priznava, da ljudje z zavarovanjem kupujejo mir in odpravo skrbi, ne le pričakovano vrednost; vprašanje je, ali je cena razumna. *(Claudova ocena)*

## Vprašanja za samopreverjanje

> [!question]- V kateri celici štiridelnega vzorca so loterije in zakaj?
> Majhna verjetnost dobička: zaradi pretehtanja majhnih verjetnosti ljudje iščejo tveganje.

> [!question]- Kaj se zgodi s štiridelnim vzorcem, ko verjetnosti niso popačene (γ = 1)?
> Vzorec izgine: pri dobičkih je povsod izogibanje tveganju, pri izgubah povsod iskanje.

> [!question]- Kakšen je gotov znesek, vreden enako kot 95 % možnosti za 10.000, po privzetih parametrih?
> Okoli 7685, kar je precej manj od pričakovane vrednosti 9500.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/concepts/prospect-theory|teorija obetov]], [[study/thinking-fast-and-slow/biases/rare-events|redki dogodki]].
- **Vodiči:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory|Teorija obetov]] (Pinker).

## Zanesljivost

**Visoka.** Vzorec je dobro potrjen v laboratoriju in na terenu.
