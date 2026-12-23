---
type: "chapter"
title: "29. pogl. Štiridelni vzorec"
book: "thinking-fast-and-slow"
chapter: 29
lang: "sl"
confidence: "high"
tags: ["poglavje", "štiridelni-vzorec", "uteži-odločanja", "allais", "tveganje"]
updated: "2026-12-23"
---
# 29. poglavje: Štiridelni vzorec (*The Fourfold Pattern*)

## Povzetek

**Uteži odločanja.** Verjetnosti ne tehtamo linearno. Povečanje z 0 na 5 % (**učinek možnosti**, *possibility effect*) in z 95 na 100 % (**učinek gotovosti**, *certainty effect*) se zdi veliko večje od povečanja s 60 na 65 %. → [[study/thinking-fast-and-slow/concepts/fourfold-pattern|štiridelni vzorec]]

**Allaisov paradoks (1952).** Maurice Allais je na srečanju ekonomistov pokazal, da tudi vodilni teoretiki odločanja (med njimi Savage) izbirajo v nasprotju s teorijo pričakovane koristi, ker gotovost precenijo.

**Uteži iz raziskav.** Tversky in Kahneman (1992) sta ocenila uteži odločanja; spodnje vrednosti izhajajo iz njune funkcije (γ = 0,61):

| Verjetnost (%) | 1 | 2 | 5 | 10 | 20 | 50 | 80 | 90 | 95 | 98 | 99 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Utež odločanja | 5,5 | 8,1 | 13,2 | 18,6 | 26,1 | 42,1 | 60,7 | 71,2 | 79,3 | 87,1 | 91,2 |

Redki dogodki so precenjeni (1 % → 5,5), skoraj gotovi podcenjeni (99 % → 91,2) (⚠️ knjiga pri 80 % navaja 60,1).

**Štiridelni vzorec.**

| | Dobički | Izgube |
|---|---|---|
| **Velika verjetnost** (učinek gotovosti) | 95 % možnosti za 10.000 $: strah pred razočaranjem → **izogibanje tveganju**; sprejmeš slabo poravnavo | 95 % možnosti za izgubo 10.000 $: upanje, da se izogneš izgubi → **iskanje tveganja**; zavrneš ugodno poravnavo |
| **Majhna verjetnost** (učinek možnosti) | 5 % možnosti za 10.000 $: upanje na velik dobitek → **iskanje tveganja**; loterije | 5 % možnosti za izgubo 10.000 $: strah pred veliko izgubo → **izogibanje tveganju**; zavarovanja |

**Tožbe.** Tožnik z 95 % možnosti za zmago se nagiba k poravnavi (izogibanje tveganju), toženec, ki mu grozi skoraj gotova izguba, k nadaljevanju (iskanje tveganja). Pri **neutemeljenih tožbah** je tožnik z majhno možnostjo pripravljen tvegati (loterija), toženec pa se izogne majhni možnosti velike izgube in plača poravnavo; neutemeljeni tožniki dobijo več, kot bi smeli.

**Obupane stave.** Iskanje tveganja pri izgubah pojasni, zakaj podjetja, ki izgubljajo, in vojske, ki izgubljajo vojno, tvegajo še več, namesto da bi sprejela izgubo.

## Ključne ideje

- Uteži odločanja precenijo majhne in podcenijo velike verjetnosti.
- Štiri kombinacije (dobiček/izguba × velika/majhna verjetnost) dajo štiri odnose do tveganja.
- Iskanje tveganja pri izgubah vodi v obupane stave.
- Dolgoročno je to drago.

## Strani

- [[study/thinking-fast-and-slow/concepts/fourfold-pattern|Štiridelni vzorec]]

## Analiza

**Orodje.** Orodje `prospect` izračuna štiridelni vzorec za znesek 10.000: gotov znesek, vreden enako kot 95 % možnosti za 10.000, je **7685** (pričakovana vrednost 9500), za 5 % pa **998** (pričakovana vrednost 500). → [[study/thinking-fast-and-slow/concepts/prospect-theory|teorija obetov]] *(Claudova povezava)*

## Na kaj biti pozoren pri ponovnem branju

- Allaisov paradoks in odziv ekonomistov.
- Tabelo uteži odločanja.
- Primer neutemeljenih tožb.

## Vprašanja za samopreverjanje

> [!question]- Kaj sta učinek možnosti in učinek gotovosti?
> Učinek možnosti: premik z 0 na majhno verjetnost se zdi velik; učinek gotovosti: premik s skoraj gotovo na gotovo se zdi velik.

> [!question]- Zakaj ljudje kupujejo loterijo in zavarovanje hkrati?
> Pri majhni verjetnosti dobička iščejo tveganje (loterija), pri majhni verjetnosti izgube se ga izogibajo (zavarovanje).

> [!question]- Zakaj imajo neutemeljeni tožniki prednost pri poravnavah?
> Ker tožnik z majhno možnostjo išče tveganje, toženec pa se izogiba majhni možnosti velike izgube in raje plača.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/concepts/prospect-theory|teorija obetov]], [[study/thinking-fast-and-slow/biases/rare-events|redki dogodki]].
- **Vodiči:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory|Teorija obetov]] (Pinker).

## Zanesljivost

**Visoka.**
