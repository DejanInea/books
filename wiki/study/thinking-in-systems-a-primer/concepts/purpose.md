---
type: "concept"
title: "Namen (funkcija)"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["osnove", "cilji"]
updated: "2026-12-14"
---
# Namen (funkcija)

> [!abstract] Definicija
> **Namen** (*purpose*, pri človeških sistemih) ali **funkcija** (*function*, pri nečloveških) sistema je tisto, kar sistem zanesljivo dosega. Najbolje ga je **sklepati iz vedenja, ne iz retorike ali izrečenih ciljev**.

## Preprosto povedano

Namen termostata je vzdrževati temperaturo. Funkcija prebavnega sistema je razgraditi hrano in hranila prenesti v telo. To je preprosto. Pri človeških sistemih postane zanimivo, ker se izrečeni in dejanski namen pogosto razlikujeta.

Vlada, ki pravi, da je njena prednostna naloga okolje, a zanj ne nameni skoraj ničesar, ima razkriti namen, ki ni varstvo okolja. Šola, ki pravi, da razvija radovednost, a ocenjuje le priklic na testih, ima razkriti namen proizvajati priklic na testih. Meadowsino pravilo: **nekaj časa opazuj, kaj sistem počne.** To ti pove namen.

Namenov pogosto **ni hotel nihče**. Nihče si ne želi prometnih zastojev, brezposelnosti ali oboroževalne tekme, a sistemi, ki jih ustvarjajo, delujejo, kot da bi bil to njihov namen. Nameni se tudi **gnezdijo**: vsak igralec hoče zmagati, ekipa hoče zmagati, liga hoče prodajati vstopnice, šport hoče preživeti. Podnameni se lahko spopadejo s celotnim namenom, kar Meadows pozneje imenuje *suboptimizacija* ([[study/thinking-in-systems-a-primer/concepts/hierarchy|hierarhija]]).

## Zakaj je pomembno

Namen je **najvplivnejši** od treh delov sistema. Spremeni ga in vse drugo se preuredi: isti elementi z na novo napeljanimi povezavami začnejo proizvajati nekaj drugega. Zato je [[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3 cilji]] blizu vrha točk vzvoda.

## Diagram

Izrečeni in razkriti namen. Vedenje sledi povratni zvezi, ki se dejansko meri in nagrajuje.

```mermaid
flowchart LR
  S["Izrečeni namen<br/>›zadovoljstvo strank‹"] -. "besede" .-> X(("?"))
  M["Kaj se meri in nagrajuje<br/>mesečna prodaja"] --> D["Odločitve<br/>(popusti, vsiljiva dodatna prodaja)"]
  D --> B["Opaženo vedenje<br/>prodaja gor, pritožbe gor"]
  B --> R["Razkriti namen<br/>= mesečna prodaja"]
```

## Vedenje skozi čas

Namen se pokaže kot **cilj**, ki ga zasleduje uravnoteževalna zanka. Pri [[study/thinking-in-systems-a-primer/zoo/thermostat|termostatu]] je namen nastavitev, temperatura sobe pa je potegnjena k njej. Spremeni cilj in ista struktura sledi novemu cilju.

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

*Soba (modra) je potegnjena k namenu, vgrajenemu v sistem, k nastavitvi termostata (oranžna).*

## Primeri

| Področje | Izrečeni namen | Razkriti namen (iz vedenja) |
|---|---|---|
| **Vsakdan** | »Rad bi bral več knjig« | Večeri gredo telefonu → razkriti namen je lahka zabava |
| **Posel / delo** | »Cenimo kakovost« | Izdaje gredo ven na datum ne glede na število hroščev → datum je namen |
| **Družba** | Zdravstveni sistem »za zdravje« | Plačuje po posegu → maksimira posege, ne zdravja |
| **Okolje** | Ribolovne kvote »za trajnost« | Kvote vsako leto nad znanstvenim priporočilom → kratkoročni ulov je namen |
| **Tehnologija** | Družbena aplikacija »za povezovanje ljudi« | Optimizirana za čas v aplikaciji → vpletenost je namen |

## Pogosti nesporazumi

- **»Namen = kar piše v izjavi o poslanstvu.«** Ne. Je tisto, kar kaže vedenje.
- **»Če je namen slab, ga je nekdo izbral.«** Pogosto nihče. Nastane iz povezav in spodbud.
- **»Sistem ima en namen.«** Sistemi se gnezdijo, podsistemi imajo lastne namene, ki lahko vlečejo proti celoti.
- **»Razkriti namen pomeni hinavščino.«** Včasih. Pogosteje si ljudje iskreno želijo izrečenega cilja, a struktura nagrajuje nekaj drugega.

## Poglobljeno

**POSIWID.** Kibernetik Stafford Beer je skoval reklo »**namen sistema je to, kar počne**« (*the purpose of a system is what it does*, POSIWID). To je močnejša različica Meadowsinega načela. Previdno uporabljena je diagnostično orodje; neprevidno lahko postane cinizem. Meadowsina različica, namen *sklepaj* iz vedenja, ga ohranja kot hipotezo za preverjanje. *(ozadje)*

**Goodhart in Campbell.** Ko merilo postane cilj, se namen sistema tiho premakne k merilu. Goodhartov zakon v ekonomiji in Campbellov zakon v socialni politiki opisujeta, kako to pokvari tako kazalnik kot vedenje. To je natanko [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|zasledovanje napačnega cilja]] iz 5. poglavja. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/zacni-z-zakaj-kako-nas-veliki|Začni z zakaj]] (Sinek) je knjiga o vodenju, ki govori o tem, kako izrečeni namen *postane* delujoči. V Meadowsinih izrazih poravna povezave z namenom. [[books/the-infinite-game|The Infinite Game]] trdi, da organizacije, ki izberejo končni cilj (zmago v četrtletju) namesto neskončnega (ostati v igri), spremenijo vse svoje vedenje. To je sprememba namena na vrhu hierarhije vzvodov.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/system|Sistem]] · [[study/thinking-in-systems-a-primer/concepts/elements|Elementi]] · [[study/thinking-in-systems-a-primer/concepts/interconnections|Povezave]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] (namen kot cilj) · [[study/thinking-in-systems-a-primer/concepts/hierarchy|Hierarhija]] (suboptimizacija) · [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|Zasledovanje napačnega cilja]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3 cilji]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Kako ugotoviš namen sistema?
> Opazuj njegovo vedenje skozi čas. Namen je tisto, kar zanesljivo proizvaja, ne tisto, kar trdi.

> [!question]- Zakaj je namen najmočnejši od treh delov?
> Organizira vse drugo. Spremeni cilj in isti elementi in povezave se preuredijo, da ga zasledujejo.

> [!question]- Kaj je suboptimizacija?
> Ko namen podsistema (cilj oddelka, osebna statistika igralca) prevlada na račun namena celotnega sistema.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Primer z vlado (»pravi, da ji je mar za okolje, a nameni malo denarja«) je po mojem blizu Meadowsinemu lastnemu primeru. Preveri podrobnosti.
