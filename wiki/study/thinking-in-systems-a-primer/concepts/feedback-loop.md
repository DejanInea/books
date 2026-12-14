---
type: "concept"
title: "Povratna zanka"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["povratna-zveza", "osnove"]
updated: "2026-12-14"
---
# Povratna zanka

> [!abstract] Definicija
> **Povratna zanka** (*feedback loop*) je sklenjena veriga vzročnih povezav od **zaloge**, prek odločitev, pravil, fizikalnih zakonov ali dejanj, ki so odvisna od ravni zaloge, **nazaj do toka**, ki spreminja isto zalogo.

## Preprosto povedano

Pogledaš stanje na računu (zaloga), vidiš, da je nizko, in porabiš manj (odtok). Tvoja odločitev o porabi je bila odvisna od zaloge in je zalogo spremenila. To je povratna zanka. Termostat prebere temperaturo sobe (zaloga) in vklopi ogrevanje (dotok). Prebivalstvo (zaloga) ustvarja rojstva (dotok) sorazmerno s svojo velikostjo. Govorica se širi hitreje, več ljudi ko jo že pozna.

Povratna zveza je način, kako sistemi **vodijo sami sebe**. Termostatu nihče ne rabi povedati, kdaj naj preklopi, in rasti prebivalstva nihče ne rabi načrtovati. To naredi struktura. Zato sistemi tudi vztrajajo in se upirajo spremembam: nenehno se popravljajo k lastnim ciljem ali nenehno ojačujejo lastne trende.

Obstajata le **dve vrsti**:
- **[[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna (B)]]**: nasprotuje spremembi, zasleduje cilj, stabilizira.
- **[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna (R)]]**: ojačuje spremembo v katerokoli smer, v katero že gre.

Resnični sistemi so mreže številnih zank, zanimivo vedenje pa izvira iz tega, katera zanka kdaj **prevladuje** ([[study/thinking-in-systems-a-primer/zoo/shifting-dominance|premikanje prevlade zank]]).

> [!note] Oznaki R in B
> Oznaki ohranjamo iz izvirnika: **R** = *reinforcing* (krepilna), **B** = *balancing* (uravnoteževalna).

## Zakaj je pomembno

Ko enkrat vidiš zanke, nehaš spraševati »kaj je to povzročilo?« v ravni črti in začneš spraševati »kaj to ohranja?« Povratna zveza vzroke in posledice spremeni v kroge: A povzroči B, B pa prek zaloge povzroči A. Zato je krivda v sistemih tako pogosto napačno pripisana in zato so posegi, ki zanko prezrejo, vpijeni ali ojačani.

## Diagram

Osnovni zanki, narisani kot diagrama vzročnih zank. Polarnost zanke dobiš z množenjem predznakov: sodo število povezav »−« da R, liho število da B.

```mermaid
flowchart LR
  subgraph R["Krepilna (R)"]
    direction TB
    S1["Stanje prihrankov"] -->|"+"| I1["Prislužene obresti"]
    I1 -->|"+ · R"| S1
  end
  subgraph B["Uravnoteževalna (B)"]
    direction TB
    T["Temperatura kave"] -->|"+"| G["Razlika do sobne temperature"]
    G -->|"+"| C["Hitrost ohlajanja"]
    C -->|"− · B"| T
  end
```

## Vedenje skozi čas

Vrsti zank ustvarita dve temeljni obliki: **eksponentno rast** (prevladuje R) in **zasledovanje cilja** (prevladuje B). Kombinacije ustvarijo S-krivulje, nihanje ter preseganje meja in zlom ([[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph|grafi vedenja skozi čas]]).

Prevladuje R: rast, ki hrani samo sebe.

<!-- auto:bot:population:growth -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Prebivalstvo: krepilna in uravnoteževalna zanka"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Prebivalstvo (milijarde)" 0 --> 30
  line [7, 7.43, 7.89, 8.38, 8.9, 9.45, 10, 10.7, 11.3, 12, 12.8, 13.5, 14.4, 15.3, 16.2, 17.2, 18.3, 19.4, 20.6, 21.9, 23.2]
```

*Črte: modra = Prebivalstvo (milijarde)*
<!-- /auto:bot:population:growth -->

Prevladuje B: približevanje cilju, sprva hitro, nato vse počasneje.

<!-- auto:bot:thermostat:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Termostat: dve tekmujoči uravnoteževalni zanki"
  x-axis "ure" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 13.9, 15.6, 16.3, 16.6, 16.8, 16.8, 16.8, 16.8, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Črte: modra = Temperatura sobe (°C) · oranžna = Nastavitev termostata (°C)*
<!-- /auto:bot:thermostat:baseline -->

## Primeri

| Področje | Zanka | Vrsta |
|---|---|---|
| **Vsakdan** | Lačen → ješ → manj lačen | B |
| **Osebno / navade** | Vaja → veščina → veselje → več vaje | R |
| **Posel / delo** | Dober izdelek → priporočila → uporabniki → prihodki → boljši izdelek | R |
| **Posel / delo** | Nadure → utrujenost → napake → več nadur za popravke | R (začarani krog) |
| **Okolje** | Arktični led se tali → temnejši ocean vpije več toplote → več taljenja | R |
| **Okolje** | Plenilci jedo plen → manj plena → plenilci stradajo → plen si opomore | B (z zamiki → nihanje) |
| **Tehnologija** | Obremenitev strežnika → samodejno skaliranje doda stroje → obremenitev na stroj pade | B |

## Pogosti nesporazumi

- **»Pozitivna povratna zveza je dobra, negativna slaba.«** V sistemskem jeziku *pozitivna* = krepilna in *negativna* = uravnoteževalna. Nobena ni dobra ali slaba. Meadows se tem besedam prav zato izogiba.
- **»Povratna zveza je takojšnja.«** Skoraj vsaka zanka vsebuje [[study/thinking-in-systems-a-primer/concepts/delays|zamik]], zamiki pa spremenijo vse, kar je glavna lekcija 2. poglavja.
- **»Povratna zveza je stvar komunikacije med ljudmi.«** V sistemih povratna zveza vključuje fizikalne zakone (tok toplote), biološke procese (rojstva) in pravila, ne le pogovore.
- **»Zanka obstaja ali pa ne.«** Zanke imajo *moč* in njihova moč se spreminja. Vedenje izvira iz relativne moči.

## Poglobljeno

**Povratna zveza deluje le na prihodnost.** Meadows v poglavju o živalskem vrtu naredi subtilno poanto: informacija, ki jo zanka dostavi, lahko vpliva le na *prihodnje* tokove, nikoli na sedanjega. Zato med zalogo in odzivom vedno obstaja vsaj majhen zamik. Pri uravnoteževalni zanki mora odziv upoštevati, kaj bo priteklo ali odteklo, *medtem ko* deluje, sicer bo zgrešil cilj. *(⚠️ preveri, ali je to izrečeno v 2. pogl.)*

**Štetje predznakov.** Pravilo polarnosti (sodo število negativnih povezav = krepilna) je običajna praksa diagramov vzročnih zank, ki sta jo popularizirala Senge in Sterman. Je mehaničen preizkus za zapletene diagrame: sledi zanki, preštej minuse. *(ozadje)*

**Analiza prevlade zank.** V formalni sistemski dinamiki so raziskovalci (Richardson, Ford, Kampmann in drugi) razvili metode, s katerimi matematično določijo, katera zanka prevladuje v vsakem trenutku. Meadowsino »premikanje prevlade« je intuitivna različica. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Feldman Barrett) opiše možgane kot napovedovalni stroj. Poganjajo uravnoteževalne zanke, ki primerjajo napovedane in dejanske telesne signale ter prilagajajo, zaradi česar je čustvo povratni proces. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant) je polna krepilnih učnih zank: majhne zmage → motivacija → vaja → veščina.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] · [[study/thinking-in-systems-a-primer/concepts/flow|Tok]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops|#8 uravnoteževalne zanke]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 krepilne zanke]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Opredeli povratno zanko z izrazi zalog in tokov.
> Veriga od zaloge, prek nečesa, kar je odvisno od njene ravni (odločitve, pravila ali fizikalnega zakona), nazaj do toka iste zaloge.

> [!question]- Zanka ima tri povezave: +, −, −. Je krepilna ali uravnoteževalna?
> Krepilna: dva minusa dasta sodo število.

> [!question]- Zakaj povratna zanka ne more popraviti sedanjega trenutka?
> Njena informacija govori o zalogi, kakršna že je, zato lahko popravni tok spremeni zalogo le od zdaj naprej. Zamik vedno obstaja, pa naj bo še tako majhen.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsina točna definicija povratne zanke. Moja je tesna parafraza ideje (zaloga → odločitve/pravila/dejanja, odvisna od zaloge → tok → zaloga).
> - V katerem poglavju je izrečeno, da povratna zveza lahko vpliva le na prihodnje vedenje.
