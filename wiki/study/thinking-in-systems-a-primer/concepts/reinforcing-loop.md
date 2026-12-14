---
type: "concept"
title: "Krepilna zanka"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["povratna-zveza", "rast"]
updated: "2026-12-14"
---
# Krepilna zanka (R)

> [!abstract] Definicija
> **Krepilna povratna zanka** (*reinforcing feedback loop*) se sama množi. Več ko je zaloge, večji je tok, ki ji dodaja (ali jo prazni), zato se sprememba **sama ojačuje** in ustvarja eksponentno rast ali eksponentni zlom.

## Preprosto povedano

Denar na varčevalnem računu prinaša obresti. Obresti se prištejejo stanju, zato so obresti naslednje leto večje in leto zatem spet večje. Zajci delajo več zajcev, govorica pa se širi hitreje, več ljudi ko jo ponavlja. To so krepilne zanke: lastna velikost zaloge poganja njeno rast.

Ista struktura teče tudi **v obratni smeri**. Podjetje, ki izgublja stranke, izgublja prihodke, krči storitve in izgubi še več strank. Erozija odnaša prst, raste manj rastlin in erozija se pospeši. Meadows o tem približno pravi, da krepilne zanke ustvarjajo *kroge kreposti ali začarane kroge*. Struktura je enaka; razlikuje se le smer.

Ključno matematično dejstvo je, da krepilne zanke ustvarjajo **rast s stalnim odstotkom**, kar pomeni **podvojitev** v stalnem času. **Pravilo 70**: čas podvojitve ≈ 70 ÷ stopnja rasti v %. Pri 7 % na leto se zaloga podvoji v približno 10 letih. Pri 1 % v približno 70.

## Zakaj je pomembno

- **Eksponentna rast pretenta intuicijo.** Dolgo je videti počasna, nato eksplodira. Vsaka podvojitev doda toliko kot vsa prejšnja rast skupaj. Slavna uganka o lokvanjih: če se lokvanji v ribniku vsak dan podvojijo in ribnik prekrijejo 30. dan, je ribnik 29. dan še vedno na pol prost. *(ozadje)*
- **Nobena krepilna zanka ne teče večno.** V končnem svetu nekaj sčasoma omeji rast in prevzame uravnoteževalna zanka. Vprašanje je, katera in kako trd bo pristanek ([[study/thinking-in-systems-a-primer/zoo/shifting-dominance|premikanje prevlade zank]], [[study/thinking-in-systems-a-primer/concepts/layers-of-limits|plasti omejitev]]).
- **So motorji uspeha in katastrofe.** Učenje, zaupanje, obrestovanje prihrankov in omrežni učinki so krepilni. Prav tako odvisnost, oboroževalne tekme in navali na banke. Več pasti iz 5. poglavja so krepilne zanke: [[study/thinking-in-systems-a-primer/traps/escalation|stopnjevanje]], [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|uspeh uspešnim]].

## Diagram

Prebivalstvo: rojstva tvorijo krepilno zanko (R), smrti uravnoteževalno (B).

```mermaid
flowchart LR
  P["Prebivalstvo"] -->|"+"| BR["Rojstva na leto"]
  BR -->|"+ · R"| P
  P -->|"+"| DR["Smrti na leto"]
  DR -->|"− · B"| P
  FR["Rodnost"] -->|"+"| BR
  MR["Umrljivost"] -->|"+"| DR
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

## Vedenje skozi čas

**Eksponentna rast.** Pri rojstvih 2,1 % in smrtih 0,9 % je neto rast 1,2 % na leto in prebivalstvo se podvoji v približno 58 letih (70 ÷ 1,2).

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

**Ista zanka v obratni smeri.** Ko smrti presežejo rojstva, krepilna struktura poganja eksponentno upadanje.

<!-- auto:bot:population:decline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Prebivalstvo: krepilna in uravnoteževalna zanka"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Prebivalstvo (milijarde)" 0 --> 7
  line [7, 6.9, 6.79, 6.69, 6.59, 6.49, 6.4, 6.3, 6.21, 6.12, 6.02, 5.94, 5.85, 5.76, 5.67, 5.59, 5.51, 5.42, 5.34, 5.26, 5.19]
```

*Črte: modra = Prebivalstvo (milijarde)*
<!-- /auto:bot:population:decline -->

> [!sim] population
> Interaktivno: [Prebivalstvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). Spremeni stopnji rojstev in smrti ter pravilo 70 preveri na grafu.

## Primeri

| Področje | Krog kreposti | Začarani krog |
|---|---|---|
| **Vsakdan** | Pospravljena soba → lahko jo je ohranjati → še bolj pospravljena | En krožnik v koritu → »saj je že nered« → več krožnikov |
| **Osebno / navade** | Telovadba → energija → več telovadbe | Slab spanec → utrujenost → kofein → slabši spanec |
| **Posel / delo** | Zadovoljne stranke → priporočila → več strank | Preobremenjena ekipa → napake → popravljanje → še več obremenitve |
| **Finance** | Obrestne obresti na prihranke | Obrestne obresti na dolg |
| **Okolje / družba** | Pogozdovanje → vlažnejše lokalno podnebje → več dreves | Taljenje permafrosta → metan → segrevanje → več taljenja |
| **Tehnologija** | Omrežni učinek: uporabniki privabljajo uporabnike | Platforma, ki izgublja uporabnike, postane manj uporabna, zato jih odide še več |

## Pogosti nesporazumi

- **»Pozitivna povratna zveza = dobro.«** Krepilne zanke ojačujejo, na bolje ali na slabše. Meadows uporablja »krepilna« prav zato, da se izogne moralnemu prizvoku.
- **»Rast se bo nadaljevala s sedanjo hitrostjo.«** Eksponentno ekstrapoliranje prezre uravnoteževalne zanke, ki čakajo na mejah.
- **»Linearno razmišljanje je dovolj blizu.«** V daljših obdobjih je hudo napačno. 3 % rasti v 100 letih ni 300 % več, ampak približno 19-kratnik izhodišča.
- **»Začarani krog ustaviš, če močno pritiskaš proti njemu.«** Pogosto je bolje: oslabi ojačanje zanke ali okrepi uravnoteževalno zanko, ki jo omejuje ([[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7]]).

## Poglobljeno

**Matematika.** dS/dt = g·S da S(t) = S(0)·e^(g·t). Čas podvojitve T₂ = ln 2 ÷ g ≈ 0,693 ÷ g, od tod pravilo 70 (0,693 × 100 ≈ 70). Pri letnem obrestovanju je pravilo 72 natančnejše in bankirji ga imajo raje, ker ima 72 več deliteljev. *(ozadje)*

**Opozorilo Alberta Bartletta.** Fizik Albert Bartlett je desetletja predaval, da je »največja pomanjkljivost človeške rase naša nezmožnost razumeti eksponentno funkcijo«. Njegovi primeri: pri 7 % rasti poraba v vsakem desetletju preseže *vso* prejšnjo porabo skupaj, zaradi česar so številke o »znanih zalogah« zavajajoče. *(ozadje)*

**Krepilne zanke in neenakost.** Obrestovanje donosov na bogastvo, pozornost ali ugled (»Matejev učinek«: kdor ima, se mu bo dalo) ustvarja nagnjene porazdelitve. To je struktura za pastjo [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|uspeh uspešnim]]. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/das-in-dobis-kako-z-dajanjem|Daš in dobiš]] (Grant) govori večinoma o krepilnih zankah vzajemnosti: dajalci gradijo mreže, ki se s časom obrestujejo. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt) opiše začarano krepilno zanko družbene primerjave → tesnobe → umika k zaslonom → še več primerjave. [[books/life-3-0-being-human-in|Life 3.0]] (Tegmark) obravnava končno krepilno zanko, umetno inteligenco, ki izboljšuje lastno zmožnost izboljševanja.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/feedback-loop|Povratna zanka]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/zoo/population-and-capital|Prebivalstvo in kapital]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits|Plasti omejitev]] · [[study/thinking-in-systems-a-primer/traps/escalation|Stopnjevanje]] · [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|Uspeh uspešnim]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 krepilne zanke]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj pravi pravilo 70?
> Čas podvojitve ≈ 70 ÷ stopnja rasti v odstotkih. Pri 5 % na leto približno 14 let.

> [!question]- Zakaj je »pozitivna povratna zveza« zavajajoče ime?
> Namiguje na »dobro«, krepilne zanke pa ojačujejo v obe smeri, zato lahko enako zlahka poganjajo zlom kot rast.

> [!question]- Zakaj nobena krepilna zanka ne more prevladovati večno?
> Rast sčasoma naleti na mejo (viri, prostor, povpraševanje), kjer se uravnoteževalna zanka okrepi in prevzame.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri v 1. poglavju: mislim, da varčevalni račun z obrestmi in prebivalstvo, pa primeri začaranih krogov, kot je erozija prsti. Preveri jih.
> - Ali se pravilo 70 pojavi v 1. poglavju ali pozneje.
