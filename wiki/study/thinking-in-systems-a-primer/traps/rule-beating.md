---
type: "trap"
title: "Izigravanje pravil"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "pravila", "spodbude"]
updated: "2026-12-14"
---
# Izigravanje pravil

> [!abstract] Definicija
> **Izigravanje pravil** (*rule beating*) je izmikanje, ki spoštuje **črko** pravila, izniči pa njegov **duh**. Postane past, ko sistem izkrivi v nenaravno vedenje, ki bi bilo brez pravila absurdno, in ko je odziv več in strožjih pravil, ki spodbudijo še več izmikanja.

## Preprosto povedano

Oddelek, ki do decembra ne porabi celotnega proračuna, naslednje leto dobi manj. Zato decembra kupuje stvari, ki jih ne potrebuje. Pravilo naj bi preprečilo zapravljanje; ustvari ga. Šola, ki jo merijo po deležu uspešno opravljenih testov, poučuje za test ali tiho odvrača šibke učence od pisanja. Pravilo, ki ščiti ogrožene vrste na zasebnih zemljiščih, nekatere lastnike spodbudi, da habitat izkrčijo, *preden* tam najdejo vrsto. Meadows navaja take primere. *(⚠️ preveri katere)*

Nihče ne krši pravila. Vsak naredi točno to, kar pravilo nagrajuje. Vedenje sistema se upogne okoli pravila, namen, ki mu je pravilo služilo, pa trpi.

Običajni odziv je zapreti luknjo z novim pravilom, kar ustvari novo luknjo, in pravilnik raste, namen pa se oddaljuje. Ta spirala je past.

## Zakaj je pomembno

- Je signal, ne le nadloga: izigravanje kaže, da je zasnova pravila v sporu s spodbudami ljudi, za katere velja.
- Trati energijo tako oblikovalcev kot izigravalcev pravil.
- Povezano je z [[study/thinking-in-systems-a-primer/traps/policy-resistance|odporom proti ukrepom]] (ljudje, za katere pravilo velja, imajo drugačne cilje) in z [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|zasledovanjem napačnega cilja]] (pravilo nagrajuje nadomestek, ne namena).

## Izhod (Meadows)

**Izigravanje pravil obravnavaj kot koristno povratno informacijo.** Pravila zasnuj ali preoblikuj tako, da je ustvarjalnost ljudi, za katere veljajo, usmerjena **k namenu** pravila, ne v izmikanje. Pojasni namen, vključi prizadete v oblikovanje pravil in poskrbi, da je sledenje duhu najlažja pot.

## Diagram

```mermaid
flowchart LR
  R["Pravila in njihova strogost"] -->|"+"| P["Pritisk na tiste, za katere veljajo"]
  P -->|"+"| E["Izmikanje<br/>(izpolni črko, ne duha)"]
  E -->|"−"| G["Dejansko dosežen namen"]
  G -->|"−"| T["Zahteve po strožjih pravilih"]
  T -->|"+ · R (spirala pravil)"| R
  linkStyle 4 stroke:#c0632d,stroke-width:2px
```

*Branje:* dve povezavi »−«, zato je zanka krepilna. Več pravil → več izmikanja → manj namena → zahteve po še več pravilih.

## Primeri

| Področje | Pravilo | Kako ga izigrajo | Izkrivljenje |
|---|---|---|---|
| **Vsakdan** | »Brez sladice, če ne poješ zelenjave« | najmanjši sprejemljiv grižljaj | prepir o črki, nič zdravega prehranjevanja |
| **Osebno / zdravje** | Dnevni cilj korakov | tresenje telefona, hoja po stanovanju opolnoči | številka, ne kondicija |
| **Posel / delo** | Proračun »porabi ali izgubi« | decembrsko zapravljanje | potrata |
| **Okolje** | Zaščita vrst, najdenih na zasebnem zemljišču | zgodnje krčenje habitata | manj habitata |
| **Družba** | Omejitve hitrosti, nadzorovane s fiksnimi kamerami | zaviranje le pri kamerah | prehitra vožnja drugje |
| **Tehnologija** | »Pokritost kode mora biti 80 %« | testi, ki kodo poženejo, a ničesar ne preverijo | visoka pokritost, brez kakovosti |

## Pogosti nesporazumi

- **»Problem so izigravalci.«** Na pravilo se odzivajo racionalno; problem je pravilo.
- **»Bolje napisano pravilo bo zaprlo luknjo.«** Vsako pravilo ima črko, ki jo je mogoče izpolniti brez duha. Pravila delujejo najbolje, ko prizadeti delijo njihov namen.
- **»Manj pravil je vedno bolje.«** Nekatera pravila so nujna (glej [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons|skupno dobro]]); bistvo je, da jih zasnuješ tako, da izmikanje ni najlažja pot.

## Poglobljeno

**Campbellov zakon.** Družboslovec Donald Campbell (1976): bolj ko se kateri koli kvantitativni družbeni kazalnik uporablja za odločanje, bolj je izpostavljen pritiskom kvarjenja in bolj izkrivlja procese, ki naj bi jih spremljal. Bližnji sorodnik Goodhartovega zakona. *(ozadje)*

**Učinek kobre.** Pogosto pripovedovana zgodba o kolonialnem Delhiju: nagrada za mrtve kobre je ljudi spodbudila, da so kobre gojili; ko so nagrado ukinili, so vzgojene kobre spustili. Zgodovinski dokazi so šibki, a je to standardna ponazoritev pravila, ki doseže nasprotje svojega namena. *(ozadje)*

**Urejanje na podlagi načel proti urejanju na podlagi pravil.** Finančni regulatorji se že desetletja prepirajo, ali bolje delujejo podrobna pravila (lahko preverljiva, lahko izigrana) ali široka načela (teže izigrana, teže izvršljiva): izigravanje pravil je osrednji argument za načela. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/zivalska-farma|Živalska farma]] (Orwell): zapovedi se prepisujejo po eno besedo naenkrat (»… z rjuhami«, »… brez razloga«), dokler črka ne služi prašičem in duha ni več. [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott): pravila, ki jih žene berljivost, in kako jih ljudje zaobidejo (»delo po pravilih« kot oblika protesta pokaže, kako zelo so sistemi odvisni od tega, da ljudje črke *ne* upoštevajo). [[books/the-laws-of-human-nature|The Laws of Human Nature]] (Greene): skriti motivi za navzven poslušnim vedenjem.

## Povezave

[[study/thinking-in-systems-a-primer/traps/policy-resistance|Odpor proti ukrepom]] · [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|Zasledovanje napačnega cilja]] · [[study/thinking-in-systems-a-primer/concepts/purpose|Namen]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules|#5 pravila]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj je izigravanje pravil?
> Vedenje, ki spoštuje črko pravila, izniči pa njegov namen.

> [!question]- Zakaj zaostritev pravila običajno ne deluje?
> Vsako novo pravilo ima svojo črko, ki jo je mogoče izpolniti brez duha; zanka izmikanja in zaostrovanja je krepilna.

> [!question]- Kakšen je Meadowsin izhod?
> Izigravanje obravnavaj kot povratno informacijo in pravila preoblikuj tako, da ustvarjalnost ljudi služi namenu pravila.

## Zanesljivost

**Visoka** za pojem in izhod. **Srednja** za primere, ki jih uporabi Meadows.

> [!warning] ⚠️ Preveri v knjigi
> - Katere primere navede Meadows (mislim: porabo proračuna ob koncu leta ter ameriški zakon o ogroženih vrstah in lastnike zemljišč). Preveri.
