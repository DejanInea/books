---
type: "trap"
title: "Zasledovanje napačnega cilja"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "cilji", "kazalniki", "goodhart"]
updated: "2026-12-14"
---
# Zasledovanje napačnega cilja

> [!abstract] Definicija
> Vedenje sistema je še posebej občutljivo na **cilje** njegovih povratnih zank. Če je cilj določen netočno ali nepopolno, če meri **trud namesto rezultata** ali **nadomestek namesto prave stvari**, bo sistem ubogljivo delal za rezultat, ki ga v resnici ni želel nihče. Angleško *seeking the wrong goal*.

## Preprosto povedano

Uravnoteževalna zanka je zvest služabnik: zapira vrzel med tem, kje sistem je, in tem, kje bi po njegovem cilju moral biti. Ne vpraša, ali je cilj moder. Ko torej postavimo cilj, ki ga je lahko meriti, a ni čisto to, kar želimo, sistem optimizira merilo, pravi namen pa izpusti.

Meadowsin glavni primer je **BDP**: meri tok denarja skozi gospodarstvo, ne blaginje. Prometne nesreče, zdravniške račune in čiščenje onesnaženja šteje kot rast, ne šteje pa neplačane skrbi, zdravja, prostega časa ali izčrpavanja naravnega kapitala. Država, ki krmari po BDP, bo dobila več BDP, kar ni isto kot boljše življenje. Podobno: šola, merjena s testnimi rezultati, dobi testne rezultate; zdravstvo, nagrajeno po posegu, dobi posege; obramba, merjena s porabo, dobi porabo.

Razlika od [[study/thinking-in-systems-a-primer/traps/rule-beating|izigravanja pravil]]: tu se nihče ničemur ne izmika. Sistem naredi točno to, kar mu je bilo naročeno. Napaka je v tem, kaj mu je bilo naročeno.

## Zakaj je pomembno

- Kazalniki, ki postanejo cilji, oblikujejo vse, kar sledi: proračune, kariere, pozornost.
- Past je od znotraj nevidna: kazalnik se nenehno izboljšuje, zato je videti vse v redu.
- Cilji so visoko na Meadowsinem seznamu točk vzvoda ([[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3]]); njihova sprememba spremeni celoten sistem.

## Izhod (Meadows)

**Določi kazalnike in cilje, ki odražajo resnično blaginjo sistema.** Še posebej pazi, da ne zamenjaš **truda z rezultatom**, sicer bo sistem proizvajal trud, ne rezultata. Meri to, kar dejansko želiš, četudi je teže merljivo, in imej pravi namen pred očmi.

## Diagram

```mermaid
flowchart LR
  T["Ciljna vrednost kazalnika"] -->|"+"| GAP["Vrzel = cilj − kazalnik"]
  GAP -->|"+"| A["Trud, usmerjen v kazalnik"]
  A -->|"+"| I["Kazalnik<br/>(BDP, testni rezultati, posegi)"]
  I -->|"− · B"| GAP
  A -.->|"šibko ali celo −"| W["Kar v resnici želimo<br/>(blaginja, učenje, zdravje)"]
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

*Branje:* uravnoteževalna zanka deluje odlično, a okoli kazalnika. Povezava od truda do pravega namena je šibka, negotova ali celo negativna, in nič v zanki je ne preverja.

## Primeri

| Področje | Uporabljeni cilj | Kar smo v resnici želeli |
|---|---|---|
| **Vsakdan** | Število letos prebranih knjig | razumevanje, užitek |
| **Osebno / zdravje** | Teža na tehtnici | zdravje in kondicija |
| **Posel / delo** | Vrstice kode, zabeležene ure, zaprti zahtevki | delujoča programska oprema, vrednost za stranke |
| **Okolje** | Posajena drevesa | živ gozd |
| **Družba** | Rast BDP | blaginja |
| **Tehnologija** | Angažiranost (čas v aplikaciji) | uporabniki, ki jim je bolje |

## Pogosti nesporazumi

- **»Torej nehajmo meriti.«** Ne: merimo bolje. Brez merjenja zanka sploh nima informacij.
- **»Uporabimo več kazalnikov.«** Pomaga, če gre za rezultate; nadzorna plošča meril truda je še vedno trud.
- **»Ljudje, ki optimizirajo merilo, so cinični.«** Običajno delajo, kar sistem zahteva in nagrajuje.

## Poglobljeno

**Goodhartov zakon.** Charles Goodhart (1975), o denarnih ciljih; priljubljena formulacija (Marilyn Strathern): *ko merilo postane cilj, preneha biti dobro merilo.* *(ozadje)*

**Onkraj BDP.** Simon Kuznets, ki je zasnoval nacionalne račune, je leta 1934 opozoril, da iz merila nacionalnega dohodka težko sklepamo o blaginji naroda. Alternative so indeks človekovega razvoja, kazalnik resničnega napredka (*Genuine Progress Indicator*), butanska bruto nacionalna sreča in OECD-jev indeks boljšega življenja. »Krof« Kate Raworth namesto enega samega cilja rasti postavi socialna dna in ekološke stropove. *(ozadje)*

**Trud proti rezultatu v vodenju.** Razlikovanje, ki ga potegne Meadows, je blizu klasičnemu razlikovanju med izložki in izidi (*outputs vs. outcomes*) v javnem upravljanju in »merilom nečimrnosti« (*vanity metrics*) v zagonskih podjetjih. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/the-infinite-game|The Infinite Game]] (Sinek): podjetja, ki igrajo končno igro za četrtletna merila namesto neskončne igre za »pravičen cilj«, napačen cilj na vrhu sistema. [[books/zacni-z-zakaj-kako-nas-veliki|Začni z zakaj]] (Sinek): »zakaj« kot pravi cilj, iz katerega sledita »kaj« in »kako«. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): platforme, optimizirane za angažiranost, dosežejo angažiranost, na račun blaginje uporabnikov.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/purpose|Namen]] · [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance|Drsenje k slabšim dosežkom]] · [[study/thinking-in-systems-a-primer/traps/rule-beating|Izigravanje pravil]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3 cilji]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kako se zasledovanje napačnega cilja razlikuje od izigravanja pravil?
> Pri izigravanju se ljudje izmikajo namenu pravila; pri zasledovanju napačnega cilja sistem zvesto doseže slabo določen cilj.

> [!question]- Kateri je Meadowsin glavni primer?
> BDP kot cilj za blaginjo naroda.

> [!question]- Pred katero zamenjavo Meadows posebej svari?
> Pred zamenjavo truda z rezultatom.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Ali Meadows tu uporabi še druge primere poleg BDP (mislim, da omeni testne rezultate v šolah in nacionalno varnost, merjeno z vojaško porabo). Preveri.
