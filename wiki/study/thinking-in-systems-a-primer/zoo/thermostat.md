---
type: "zoo"
title: "Termostat: dve tekmujoči uravnoteževalni zanki"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "sl"
confidence: "high"
tags: ["uravnotezevalna-zanka", "zasledovanje-cilja", "zivalski-vrt"]
updated: "2026-12-14"
---
# Termostat: dve tekmujoči uravnoteževalni zanki

> [!abstract] Definicija
> Ena zaloga (temperatura sobe), ki jo vodita **dve uravnoteževalni zanki z različnima ciljema**: zanka peči vleče sobo proti nastavitvi termostata, zanka toplotnih izgub pa proti zunanji temperaturi. Zaloga se ustali tam, kjer sta tokova enaka, **med obema ciljema**.

## Preprosto povedano

Prva žival v Meadowsinem živalskem vrtu je najpreprostejša, ki nas še kaj nauči. Peč se vklopi, ko je soba hladnejša od nastavitve, in dodaja toploto sorazmerno z razliko. Medtem toplota uhaja skozi stene in okna, sorazmerno z razliko med notranjostjo in zunanjostjo. Obe zanki skušata zapreti vrzel, a želita različno.

Za večino ljudi je presenetljiv rezultat, da soba **nastavitve nikoli povsem ne doseže**. Medtem ko peč dela, toplota uhaja, zato se soba ustali malo pod njo. V mrzli noči je uhajanje močnejše in soba se ustali še niže. Če ima peč največjo moč in je noč dovolj mrzla, peč dela s polno močjo in vseeno izgublja.

Meadows iz tega majhnega sistema izpelje dve splošni lekciji. Prvič, **informacija iz povratne zanke lahko vpliva le na prihodnost**: termostat se odzove na temperaturo, ki se je že zgodila. Drugič, **uravnoteževalna zanka, ki zalogo drži pri cilju, mora upoštevati druge procese, ki to zalogo polnijo ali praznijo**. Sicer se ustali mimo cilja.

## Zakaj je pomembno

- **»Zakaj nikoli ne dosežemo cilja?«** Mnogi sistemi, ki zasledujejo cilj, se ustalijo pod njim, ker je bil spregledan tekmujoč odtok: prodajna ekipa, ki med prodajanjem izgublja stranke, proračun, ki ga jedo provizije, telo, ki izgublja vodo, medtem ko piješ.
- **Več truda ni edina rešitev.** Lahko okrepiš zanko peči (večje ojačanje), oslabiš uhajanje (izolacija) ali cilj postaviš višje, da nadomestiš izgube. Izolacijo, najcenejšo, pogosto pozabimo.
- **Omejitve zmogljivosti spremenijo vedenje.** Pod svojo mejo peč sčasoma vedno zmaga; na meji pa o tem, kje soba konča, odloča zanka izgub.

## Diagram

```mermaid
flowchart LR
  SP["Nastavitev termostata"] -->|"+"| G1["Razlika do nastavitve"]
  T["Temperatura sobe"] -->|"−"| G1
  G1 -->|"+"| H["Toplota iz peči"]
  H -->|"+ · B1"| T
  T -->|"+"| G2["Razlika do zunanje"]
  O["Zunanja temperatura"] -->|"−"| G2
  G2 -->|"+"| L["Toplotne izgube"]
  L -->|"− · B2"| T
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

*B1 (peč) in B2 (toplotne izgube) obe zapirata vrzel, a proti različnima ciljema.*

## Vedenje skozi čas

**Osnovni primer:** nastavitev 18 °C, zunaj 10 °C. Soba se hitro segreje, nato vse počasneje, in se ustali približno 1,1 °C pod nastavitvijo.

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

**Mrzla noč (zunaj −5 °C):** B2 je močnejša in soba se ustali približno 3,3 °C pod nastavitvijo.

<!-- auto:bot:thermostat:cold -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Termostat: dve tekmujoči uravnoteževalni zanki"
  x-axis "ure" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 12.7, 13.8, 14.3, 14.6, 14.6, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7, 14.7]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Črte: modra = Temperatura sobe (°C) · oranžna = Nastavitev termostata (°C)*
<!-- /auto:bot:thermostat:cold -->

**Boljša izolacija:** B2 je šibkejša in soba pride do približno 0,4 °C od nastavitve.

<!-- auto:bot:thermostat:insulated -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Termostat: dve tekmujoči uravnoteževalni zanki"
  x-axis "ure" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 14.1, 16, 16.8, 17.3, 17.4, 17.5, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Črte: modra = Temperatura sobe (°C) · oranžna = Nastavitev termostata (°C)*
<!-- /auto:bot:thermostat:insulated -->

> [!sim] thermostat
> Interaktivno: [Termostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat). Poskusi zunaj −15 °C z izgubami 0,3: peč doseže največjo moč, sporočilo pod grafom pa pokaže B1 na meji.

## Primeri

| Področje | Zaloga | Zanka proti cilju | Tekmujoč odtok | Tipičen zaostanek |
|---|---|---|---|---|
| **Vsakdan** | Voda v puščajoči zalivalki | dolivanje | luknja | nikoli povsem polna |
| **Osebno / zdravje** | Hidracija | pitje, ko si žejen | znoj, dihanje | kronična blaga dehidracija v vročih dneh |
| **Posel / delo** | Baza strank | prodaja in trženje | odhajanje strank | cilji rasti zgrešeni približno za odhajanje |
| **Posel / delo** | Usposobljeni zaposleni | zaposlovanje in usposabljanje | odpovedi | vedno »nekaj ljudi premalo« |
| **Okolje** | Podtalnica | politika napajanja | črpanje | gladina pod ciljem |
| **Tehnologija** | Prosti prostor na disku | opravila čiščenja | rast dnevnikov | čiščenje ne dohaja |

## Pogosti nesporazumi

- **»Če ima sistem cilj, ga bo dosegel.«** Ne, če druga zanka vleče drugam. Točka ustalitve je kompromis med zankami.
- **»Nastavitev termostata je temperatura.«** Je cilj ene zanke. Temperatura, ki jo dobiš, je odvisna od vseh zank.
- **»Odzovi se močneje in prideš tja.«** Močnejša zanka peči zmanjša vrzel, a je nikoli ne odpravi (pri sorazmernem krmiljenju), z zamiki pa lahko povzroči prenihaj.

## Poglobljeno

**Formula ustaljenega stanja.** Z dovodom toplote k·(S − T) in izgubami l·(T − O) se soba ustali pri T* = (k·S + l·O) / (k + l): tehtanem povprečju nastavitve S in zunanje temperature O, utežene z močjo zank. Pri k = 0,6 in l = 0,1 (osnovni primer) je T* = (0,6·18 + 0,1·10)/0,7 ≈ 16,9 °C. *(ozadje)*

**Inženirjeva rešitev: integralno delovanje.** Inženirji vodenja preostalo vrzel imenujejo *pogrešek v ustaljenem stanju* (*steady-state error*) in ga odpravijo z integralnim členom, ki izhod povečuje, dokler kakršenkoli pogrešek obstaja (»I« v regulatorju PID). Resnični termostati se vklapljajo in izklapljajo, namesto da bi delovali sorazmerno, kar odpravi stalno vrzel, a ustvari majhna nihanja okoli nastavitve. *(ozadje)*

**Cilji, ki nadomeščajo izgube.** Meadowsina lekcija se posploši: cilj za zalogo z odtokom mora meriti nad tarčo približno za velikost odtoka. Organizacije to počnejo intuitivno, ko »prezaposlujejo«, da ob znani fluktuaciji ostanejo polno zasedene. *(Claudova sinteza)*

**V tej knjižnici** *(Claudova povezava)*: [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane) opiše, kako vsaka živa celica svojo membransko napetost in protonski gradient drži daleč od ravnovesja: črpalke nenehno delajo proti ionom, ki uhajajo nazaj skozi membrano. To je termostat v merilu bakterije, zanka peči proti zanki uhajanja, in ko črpalke izgubijo (ni energije), celica zdrsne v ravnovesje, kar je smrt.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/purpose|Namen]] (nastavitev kot cilj) · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|Zaloga v trgovini z zamiki]] · [[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops|#8 uravnoteževalne zanke]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo|2. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj se soba ustali pod nastavitvijo?
> Toplota uhaja, medtem ko peč greje. Soba se ustali tam, kjer je dovod toplote enak izgubam, kar se zgodi, preden je nastavitev dosežena.

> [!question]- Naštej tri načine, kako sobo približati nastavitvi.
> Termostat nastavi višje (cilj nadomesti izgube), izoliraj (oslabi zanko uhajanja) ali uporabi močnejše ali integralno krmiljenje peči (okrepi popravno zanko).

> [!question]- Kaj tu pomeni »povratna zveza lahko vpliva le na prihodnost«?
> Termostat se odzove na temperaturo, ki jo izmeri zdaj, ta pa je rezultat preteklih tokov. Njegov odziv spremeni le to, kar se zgodi potem.

## Zanesljivost

**Visoka.** Termostat s toplotnimi izgubami in njegove lekcije so osrednji del poglavja o živalskem vrtu.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsine številke za primer termostata (njeni grafi morda uporabljajo Fahrenheite in drugačne stopnje uhajanja; moje so ponazoritvene).
> - Točno besedilo obeh lekcij: povratna zveza vpliva le na prihodnje vedenje in cilj mora nadomestiti procese praznjenja ali polnjenja.
