---
type: "zoo"
title: "Premikanje prevlade zank"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "sl"
confidence: "high"
tags: ["povratna-zveza", "prevlada", "zivalski-vrt"]
updated: "2026-12-14"
---
# Premikanje prevlade zank

> [!abstract] Definicija
> **Prevlada** (*dominance*) je stanje, v katerem ima ena povratna zanka večji vpliv na zalogo kot druge in zato določa njeno vedenje. **Premikanje prevlade** (*shifting dominance*) pomeni, da se relativna moč zank s časom spreminja, zato se spremeni tudi vedenje zaloge, ne da bi se pojavil kakršenkoli nov vzrok.

## Preprosto povedano

Skoraj vsako zalogo hkrati potiska in vleče več zank. Prebivalstvo ima rojstva (krepilna) in smrti (uravnoteževalna). Kapital naftnega podjetja ima naložbe (krepilna) ter amortizacijo in pojemajoči vir (uravnoteževalni). V vsakem trenutku ena od njih zmaguje, in to vidiš: rast, ko zmaguje krepilna, upadanje ali izravnavanje, ko zmaguje uravnoteževalna.

Moč posamezne zanke ni stalna. Odvisna je od samih zalog. Ko prebivalstvo raste, gneča lahko zniža rojstva. Ko nafte zmanjkuje, vsaka vrtina da manj. Zato lahko **ista struktura najprej ustvari rast, pozneje pa upad**. Zunaj se ni spremenilo nič. Spremenilo se je ravnovesje med zankami.

Meadows s to idejo pojasni, zakaj nas sistemi tako pogosto presenetijo. Vedenje, ki ga vidimo, ekstrapoliramo, a to vedenje pripada zanki, ki trenutno prevladuje, prevlada pa je vedno začasna.

## Zakaj je pomembno

- **Trendi so začasni.** Trend odraža trenutno prevladujočo zanko. Vprašaj se, katere zanke čakajo, da prevzamejo, in kaj bi jih okrepilo.
- **Preobrat je od znotraj težko videti.** Tik preden se prevlada premakne, je prevladujoča zanka pogosto videti najmočnejša: rast je najhitrejša tik preden se S-krivulja upogne.
- **Posegi delujejo s premikanjem prevlade.** Večina učinkovitih ukrepov ne dodaja novih zank; okrepi šibko zanko ali oslabi močno (glej [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops|#8]] in [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7]]).

## Diagram

Prebivalstvo s krepilno zanko rojstev in uravnoteževalno zanko smrti. Povezava rodnosti z rastjo prebivalstva slabi (nadomestek za demografski prehod), zato se prevlada premakne od R k B.

```mermaid
flowchart LR
  P["Prebivalstvo"] -->|"+"| BR["Rojstva"]
  BR -->|"+ · R"| P
  P -->|"+"| DR["Smrti"]
  DR -->|"− · B"| P
  P -. "− (z rastjo prebivalstva)" .-> FR["Rodnost"]
  FR -->|"+"| BR
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

## Vedenje skozi čas

**S-krivulja.** Sprva prevladujejo rojstva, zato se rast pospešuje. Ko rodnost pada, se rojstva približajo smrtim, rast se upočasni, krivulja se upogne in izravna. Točka najhitrejše rasti (prevojna točka) je tam, kjer se prevlada začne premikati.

<!-- auto:bot:population:transition -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Prebivalstvo: krepilna in uravnoteževalna zanka"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Prebivalstvo (milijarde)" 0 --> 20
  line [7, 7.41, 7.8, 8.17, 8.51, 8.82, 9.11, 9.37, 9.6, 9.81, 9.99, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.8, 10.9, 10.9]
```

*Črte: modra = Prebivalstvo (milijarde)*
<!-- /auto:bot:population:transition -->

**Rast, vrh in upad.** V modelu nafte najprej prevladujejo krepilne naložbe; nato prevzame padajoči izkoristek izčrpavajočega se vira. Ista struktura, dve nasprotni vedenji.

<!-- auto:bot:nonrenewable:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Neobnovljiv vir: kapital naftnega podjetja + nafta"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 60
  line [5, 8.07, 12.8, 19.5, 27.8, 35.1, 35.9, 26.8, 14.5, 6.92, 3.47, 1.88, 1.09, 0.67, 0.43, 0.29, 0.2, 0.14, 0.1, 0.08, 0.06]
  line [5, 8.19, 13.2, 20.9, 31.5, 44.4, 55.6, 58.6, 51.2, 40, 31.1, 24.2, 18.9, 14.7, 11.4, 8.91, 6.93, 5.4, 4.2, 3.27, 2.55]
```

*Črte: modra = Črpanje (enot/leto) · oranžna = Kapital (vrtine)*
<!-- /auto:bot:nonrenewable:baseline -->

> [!sim] population
> Interaktivno: [Prebivalstvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). Nastavi moč prehoda na 2 in opazuj, kako se sporočilo o prevladi pod grafom spreminja, ko se S-krivulja upogne.

## Primeri

| Področje | Zgodnja prevladujoča zanka | Poznejša prevladujoča zanka | Kaj premakne ravnovesje |
|---|---|---|---|
| **Vsakdan** | Navdušenje nad novim konjičkom → več vaje | Časovni strošek in dolgčas → manj vaje | novost obledi |
| **Osebno / zdravje** | Trening → kondicija → več treninga | Poškodbe in utrujenost omejijo trening | obremenitev preseže okrevanje |
| **Posel / delo** | Priporočila → uporabniki → več priporočil | Nasičenost trga: le malo ljudi je še mogoče doseči | bazen neuporabnikov se krči |
| **Okolje** | Cvetenje alg: alge → več alg | Hranil zmanjka, kisik pade | omejujoče hranilo |
| **Družba** | Epidemija: okužbe → več okužb | Imunost, sprememba vedenja | delež dovzetnih pade |
| **Tehnologija** | Koda zagonskega podjetja hitro raste | Zapletenost upočasni vsako spremembo | nakopičeni tehnični dolg |

## Pogosti nesporazumi

- **»Sprememba vedenja pomeni, da se je nekaj spremenilo zunaj.«** Pogosto se zunaj ni spremenilo nič; ena zanka je preprosto prehitela drugo, ko so se zaloge premaknile.
- **»Pomembna je prevladujoča zanka.«** O prihodnosti odločajo zanke, ki še ne prevladujejo. Išči speče zanke.
- **»Prevlada se premakne nenadoma.«** Običajno se premika postopoma; kar je videti nenadno, je pogosto nelinearnost ali zamik, ki učinek pokaže naenkrat.

## Poglobljeno

**Matematika S-krivulje.** Logistična enačba dP/dt = r·P·(1 − P/K) ima krepilni člen (r·P) in uravnoteževalni člen (−r·P²/K). Pri P = K/2 sta mejna učinka obeh členov enaka: rast je tam najhitrejša, od tam naprej pa uravnoteževalni člen raste hitreje od krepilnega. To je natančen pomen trditve »prevlada se premakne v prevojni točki«. *(ozadje)*

**Formalna analiza prevlade zank.** Sistemski dinamiki so razvili metode (analiza elastičnosti lastnih vrednosti, *loops that matter*, *pathway participation*), s katerimi izračunajo, katera zanka v modelu prevladuje v vsakem trenutku. Rezultati Meadowsine intuicije večinoma potrjujejo, pokažejo pa tudi, da si prevlado lahko hkrati deli več zank. *(ozadje)*

**Epidemije kot učbeniški primer.** Model SIR je najčistejši primer iz resničnega sveta: okužbe rastejo eksponentno, dokler je večina ljudi dovzetnih, nato prevzame krčenje bazena dovzetnih (uravnoteževalna zanka). »Sploščenje krivulje« je bila javna lekcija o premikanju prevlade: znižati ojačanje krepilne zanke, da lahko uravnoteževalne sledijo. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) je poln družb, v katerih so krepilne zanke rasti stoletja prevladovale, preden so prevzele zanke erozije in izčrpavanja. [[books/the-infinite-game|The Infinite Game]] (Sinek) lahko beremo kot argument, da naj podjetja spremljajo zanke, ki še ne prevladujejo, namesto da optimizirajo za trenutno.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/feedback-loop|Povratna zanka]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/zoo/population-and-capital|Prebivalstvo in kapital]] · [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource|Neobnovljiv vir]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity|Nelinearnost]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits|Plasti omejitev]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo|2. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj premakne prevlado, če se zunaj sistema nič ne spremeni?
> Moč zank je odvisna od zalog. Ko se zaloge spreminjajo, lahko ena zanka postane močnejša od druge.

> [!question]- Kje na S-krivulji se prevlada začne premikati od R k B?
> V prevojni točki, kjer je rast najhitrejša. Za njo uravnoteževalna zanka pridobiva relativno moč in rast se upočasnjuje.

> [!question]- Zakaj je ekstrapoliranje trenda v sistemskem smislu tvegano?
> Trend kaže le zanko, ki prevladuje zdaj. Ko se zaloge premaknejo, lahko prevzamejo druge zanke in vedenje obrnejo.

## Zanesljivost

**Visoka.** Premikanje prevlade je ena osrednjih in izrecnih idej knjige.

> [!warning] ⚠️ Preveri v knjigi
> - Meadows izreče lekcijo, blizu »complex behaviors of systems often arise as the relative strengths of feedback loops shift, causing first one loop and then another to dominate behavior«. Pred citiranjem preveri točno besedilo.
> - Kje idejo prvič uvede: mislim, da pri modelu prebivalstva v živalskem vrtu.
