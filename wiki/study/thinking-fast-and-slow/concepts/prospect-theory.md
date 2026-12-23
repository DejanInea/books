---
type: "concept"
title: "Teorija obetov"
book: "thinking-fast-and-slow"
chapter: 26
lang: "sl"
confidence: "high"
tags: ["pojem", "teorija-obetov", "funkcija-vrednosti", "uteži-odločanja", "odpor-do-izgube"]
updated: "2026-12-23"
---
# Teorija obetov (*Prospect theory*)

## Definicija

**Teorija obetov** (Kahneman in Tversky, 1979; kumulativna različica 1992) opisuje, kako ljudje dejansko izbirajo med tveganimi možnostmi ([[study/thinking-fast-and-slow/chapters/26-prospect-theory|26. pogl.]]). Ima dva dela: **funkcijo vrednosti** (kako vrednotimo izide) in **uteži odločanja** (kako tehtamo verjetnosti).

## Funkcija vrednosti

Za spremembo *x* glede na referenčno točko:

- dobički: *v*(*x*) = *x*^α
- izgube: *v*(*x*) = −λ · (−*x*)^α

| Parameter | Pomen | Ocena (1992) |
|---|---|---|
| α | padajoča občutljivost (krivulja se upogne) | 0,88 |
| λ | odpor do izgube (strmina pri izgubah) | 2,25 |

**Tri lastnosti:** (1) **referenčna točka** v izhodišču, (2) **konkavna** pri dobičkih in **konveksna** pri izgubah (padajoča občutljivost), (3) **strmejša** pri izgubah (odpor do izgube).

## Uteži odločanja

*w*(*p*) = *p*^γ / (*p*^γ + (1 − *p*)^γ)^(1/γ), z γ ≈ 0,61 za dobičke. Majhne verjetnosti so pretežene (*w*(0,01) ≈ 0,055), srednje in velike podtežene (*w*(0,5) ≈ 0,42). → [[study/thinking-fast-and-slow/concepts/fourfold-pattern|štiridelni vzorec]]

## Primerjava s teorijo pričakovane koristi

| | Pričakovana korist (Bernoulli, von Neumann–Morgenstern) | Teorija obetov |
|---|---|---|
| Kaj vrednotimo | končna stanja bogastva | spremembe glede na referenčno točko |
| Odnos do tveganja | povsod izogibanje (konkavna korist) | odvisno od dobička/izgube in verjetnosti |
| Verjetnosti | linearne | uteži odločanja |
| Vloga | normativna | opisna |

## Preizkusi sam

Privzeto (λ = 2,25): met kovanca, pri katerem izgubiš 100, zahteva dobitek okoli **251**. Pri γ = 1 izgine štiridelni vzorec; pri α = λ = 1 postaneš Ekon.

> [!sim] prospect

## Analiza

**Slepe pege.** Kahneman sam navaja, da teorija ne zajame razočaranja in obžalovanja ter da referenčna točka ni vedno jasna (status quo, pričakovanje, cilj). *(Claudova ocena)*

> [!contradiction] Kako splošen je odpor do izgube?
> Gal in Rucker (2018) trdita, da je odpor do izgube pri majhnih zneskih in brez lastništva šibek ali ga ni; metaanalize (npr. Brown in sodelavci, 2024) ocenjujejo λ okoli 1,8–2 z veliko razpršenostjo med raziskavami. Splošno načelo ostaja, njegova moč je odvisna od okoliščin. *(ozadje)*

## Vprašanja za samopreverjanje

> [!question]- Kateri dve funkciji sestavljata teorijo obetov?
> Funkcija vrednosti (vrednotenje izidov glede na referenčno točko) in funkcija uteži odločanja (tehtanje verjetnosti).

> [!question]- Kaj pomenita parametra α in λ?
> α meri padajočo občutljivost (ukrivljenost), λ odpor do izgube (koliko bolj strma je funkcija pri izgubah).

> [!question]- Koliko mora znašati dobitek, da pri λ = 2,25 in α = 0,88 sprejmeš met kovanca z izgubo 100?
> Okoli 251 (100 · λ^(1/α)).

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/chapters/25-bernoulli|Bernoullijeve napake]], [[study/thinking-fast-and-slow/concepts/loss-aversion|odpor do izgube]], [[study/thinking-fast-and-slow/concepts/endowment-effect|učinek lastništva]], [[study/thinking-fast-and-slow/biases/framing|okvirjanje]].
- **Vodiči:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory|Teorija obetov]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility|Pričakovana korist]] (Pinker).

## Zanesljivost

**Visoka** za obliko teorije; moč odpora do izgube je predmet razprave.
