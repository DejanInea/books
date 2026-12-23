---
type: "concept"
title: "Gompertzov zakon"
book: "lifespan-why-we-ageand-why-we"
chapter: 3
lang: "sl"
confidence: "high"
tags: ["pojem", "Gompertz", "umrljivost", "simulacija"]
updated: "2026-12-23"
---
# Gompertzov zakon (*the Gompertz law*)

## Opredelitev

Britanski aktuar **Benjamin Gompertz** je leta 1825 opazil, da umrljivost odraslih s starostjo raste **eksponentno**: pri ljudeh se verjetnost smrti v enem letu podvoji približno vsakih **osem let** (od približno 30. leta naprej) *(ozadje)*. William Makeham je leta 1860 dodal stalni člen za smrti, ki niso odvisne od starosti (nesreče, okužbe). Zakon Gompertz–Makeham:

**h(a) = A + B · e^(g·a)**, kjer je g = ln 2 / D, D pa čas podvojitve.

Zakon je matematično jedro Sinclairjevega argumenta »udari krta« iz [[study/lifespan-why-we-ageand-why-we/chapters/03-overlooked-epidemic|3. poglavja]].

## Simulacija: ozdravitev bolezni ali upočasnitev staranja?

> [!sim] gompertz

Model je **ponazoritven** (Claudov): A = 0,0005 na leto, B = 0,00004, D = 8 let. »Ozdravitev« zmanjša s starostjo povezani del umrljivosti za izbran delež v vseh starostih; »upočasnitev« upočasni biološko staranje (zmanjša hitrost, s katero raste e^(g·a)).

**Privzeto:** pričakovana življenjska doba okoli **80,4** leta, mediana starosti ob smrti **83,8**, 90 let doživi **31 %**.

<!-- auto:bot:gompertz:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zakaj ozdravitev ene bolezni doda malo: Gompertzov zakon"
  x-axis "starost (leta)" [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]
  y-axis "" 0 --> 100
  line [100, 99.7, 99.3, 98.9, 98.5, 97.9, 97.2, 96.3, 94.8, 92.7, 89.3, 84.1, 76.2, 64.7, 49.2, 31.1, 14.4, 3.94, 0.44, 0.01, 0]
  line [0, 5.99, 12, 17.9, 23.8, 29.7, 35.6, 41.4, 47.1, 52.8, 58.2, 63.4, 68.3, 72.5, 76, 78.4, 79.7, 80.2, 80.3, 80.4, 80.4]
```

*Črte: modra = Še živih (%) · oranžna = Pričakovana doživeta leta doslej*
<!-- /auto:bot:gompertz:baseline -->

**Ozdravitev četrtine smrti, povezanih s starostjo (približno rak):** le **83,5** leta (+3,1). Polovica (rak in srčne bolezni): **88,0**.

<!-- auto:bot:gompertz:cure -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zakaj ozdravitev ene bolezni doda malo: Gompertzov zakon"
  x-axis "starost (leta)" [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]
  y-axis "" 0 --> 100
  line [100, 99.7, 99.3, 99, 98.6, 98.1, 97.5, 96.7, 95.5, 93.8, 91.2, 87.1, 80.8, 71.4, 58.1, 41.2, 23.1, 8.74, 1.7, 0.11, 0]
  line [0, 5.99, 12, 17.9, 23.8, 29.7, 35.6, 41.4, 47.2, 52.9, 58.4, 63.8, 68.9, 73.4, 77.4, 80.4, 82.3, 83.2, 83.5, 83.5, 83.5]
```

*Črte: modra = Še živih (%) · oranžna = Pričakovana doživeta leta doslej*
<!-- /auto:bot:gompertz:cure -->

**Upočasnitev staranja za 20 % od rojstva:** **96,5** leta, 90 let doživi **71 %**.

<!-- auto:bot:gompertz:slow -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zakaj ozdravitev ene bolezni doda malo: Gompertzov zakon"
  x-axis "starost (leta)" [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120]
  y-axis "" 0 --> 100
  line [100, 99.7, 99.3, 99, 98.6, 98.1, 97.6, 96.9, 96.1, 95.1, 93.6, 91.5, 88.7, 84.6, 79, 71.2, 61, 48.3, 33.9, 19.9, 8.86]
  line [0, 5.99, 12, 17.9, 23.8, 29.7, 35.6, 41.4, 47.2, 53, 58.6, 64.2, 69.6, 74.8, 79.7, 84.3, 88.2, 91.5, 94, 95.6, 96.5]
```

*Črte: modra = Še živih (%) · oranžna = Pričakovana doživeta leta doslej*
<!-- /auto:bot:gompertz:slow -->

| Scenarij | Pričakovana doba | 90 let doživi |
|---|---|---|
| izhodišče | 80,4 | 31 % |
| ozdravitev 25 % | 83,5 | 41 % |
| ozdravitev 50 % | 88,0 | 54 % |
| upočasnitev 20 % od rojstva | 96,5 | 71 % |
| upočasnitev 20 % od 40. leta | 87,5 | 53 % |
| upočasnitev 20 % od 60. leta | 83,5 | 42 % |

## Analiza

**Zakaj ozdravitev doda malo.** Zmanjšanje B za delež f premakne krivuljo umrljivosti za ln(1/(1−f)) / g let. Pri f = 0,25 in D = 8 je to 3,3 leta: eksponentna rast hitro »dohiti« zmanjšanje. To je enaka logika kot pri [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/compounding|obrestovanju]] (Housel), le obrnjena: majhna razlika v **hitrosti** rasti premaga veliko razliko v izhodišču. *(Claudova povezava)*

**Zakaj začetek šteje.** Upočasnitev od 60. leta doda toliko kot ozdravitev raka, ker je večina biološkega staranja takrat že za nami. Ukrepi proti staranju bi bili najučinkovitejši pri mladih, kjer pa je najteže dokazati učinek (premalo smrti v poskusih). *(Claudova ocena)*

**Meje zakona.** Po približno 100 letih se rast umrljivosti upočasni (**plato umrljivosti**), čeprav je obstoj platoja sporen zaradi napak v podatkih o starosti *(ozadje)*. Čas podvojitve je med populacijami presenetljivo podoben; razlike med državami so predvsem v B. *(ozadje)*

## Vprašanja za samopreverjanje

> [!question]- Kaj pravi Gompertzov zakon?
> Da umrljivost odraslih raste eksponentno: verjetnost smrti v letu se podvoji približno vsakih osem let.

> [!question]- Koliko let doda ozdravitev bolezni, ki povzroča četrtino smrti, povezanih s starostjo, in zakaj tako malo?
> Približno 3 leta (simulacija 3,1); ker zmanjšanje umrljivosti za četrtino eksponentna rast dohiti v ln(4/3)/ln 2 · 8 ≈ 3,3 leta.

> [!question]- Zakaj upočasnitev staranja za 20 % od 60. leta doda manj kot od rojstva?
> Ker je ob 60 večina biološkega staranja že za nami; učinek dobi manj let, na katera deluje.

## Povezave

- **V tej knjigi:** [[study/lifespan-why-we-ageand-why-we/concepts/aging-as-disease|staranje kot bolezen]], [[study/lifespan-why-we-ageand-why-we/concepts/healthspan|zdrava leta]].
- **Vodiči:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/compounding|Obrestovanje]] (Housel), [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] (Meadows).

## Zanesljivost

**Visoka** za zakon in Olshanskega (ozadje); simulacija je ponazoritev s preverjenimi številkami.
