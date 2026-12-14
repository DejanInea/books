---
type: "zoo"
title: "Prebivalstvo in kapital: tekmujoči zanki R in B"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "sl"
confidence: "high"
tags: ["krepilna-zanka", "uravnotezevalna-zanka", "zivalski-vrt", "rast"]
updated: "2026-12-14"
---
# Prebivalstvo in kapital: tekmujoči zanki R in B

> [!abstract] Definicija
> Ena zaloga z **eno krepilno zanko** (rojstva ali naložbe) in **eno uravnoteževalno zanko** (smrti ali amortizacija). Če je krepilna zanka močnejša, zaloga raste eksponentno; če je močnejša uravnoteževalna, eksponentno upada; če sta enaki, se drži v dinamičnem ravnovesju. **Kaj se zgodi, je odvisno od relativne moči obeh zank, ta pa se lahko s časom spreminja.**

## Preprosto povedano

Prebivalstvo raste z rojstvi in se krči s smrtmi. Oba tokova sta sorazmerna s samim prebivalstvom: več ljudi, več rojstev, pa tudi več smrti. Izid je zato odvisen le od tega, katera *stopnja* je večja. Rodnost nad smrtnostjo da eksponentno rast; pod njo eksponentno upadanje; enaka pa prebivalstvo, ki stoji, medtem ko se ljudje rojevajo in umirajo.

Meadowsina ključna poteza je pokazati, da ima **kapital industrijskega gospodarstva natanko isto strukturo**. Tovarne, stroji in ceste ustvarjajo proizvodnjo; del proizvodnje se znova vloži v več kapitala (krepilna zanka, kot rojstva). Kapital se v svoji življenjski dobi obrabi (uravnoteževalna zanka, kot smrti). Gospodarstvo zato raste, če vlaga hitreje, kot se njegov kapital amortizira, in se krči, če ne.

Njena lekcija: **sistemi s podobno strukturo povratnih zank ustvarjajo podobno dinamično vedenje**, tudi če so na videz povsem različni. Ko razumeš enega, razumeš tudi drugega.

Model prebivalstva uporabi tudi zato, da pokaže, kako zlahka *model* zamenjamo s *prihodnostjo*. Model odgovori na »če bi stopnji rojstev in smrti naredili to, kaj bi se zgodilo?«, ne na »kaj bo naredila rodnost?«. Tu pridejo na vrsto njena tri vprašanja za preizkus modela (glej [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo|2. pogl.]]).

## Zakaj je pomembno

- **Rast je ravnovesje stopenj, ne stalna lastnost.** Država, ki se krči, in država, ki cveti, imata lahko podobno rodnost; razlika je v vrzeli med obema stopnjama.
- **Življenjska doba je vzvod.** Daljša življenjska doba kapitala (nižja stopnja amortizacije) poveča rast enako učinkovito kot večje naložbe. Enako velja za daljše obdržanje strank, zaposlenih ali infrastrukture.
- **Strukturna analogija je orodje mišljenja.** Če imata sistema skupno strukturo, se spoznanje iz enega prenese v drugega: demografski vztrajnosti ustreza vztrajnost kapitala.

## Diagram

Sistema drug ob drugem: enaki strukturi zank.

```mermaid
flowchart LR
  subgraph POP["Prebivalstvo"]
    direction TB
    P["Prebivalstvo"] -->|"+"| B1["Rojstva"]
    B1 -->|"+ · R"| P
    P -->|"+"| D1["Smrti"]
    D1 -->|"− · B"| P
  end
  subgraph CAP["Industrijski kapital"]
    direction TB
    K["Kapital"] -->|"+"| Y["Proizvodnja"]
    Y -->|"+"| I["Naložbe"]
    I -->|"+ · R"| K
    K -->|"+"| DP["Amortizacija"]
    DP -->|"− · B"| K
  end
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
  linkStyle 6 stroke:#c0632d,stroke-width:2px
  linkStyle 8 stroke:#2f6f8f,stroke-width:2px
```

## Vedenje skozi čas

**R močnejša (rojstva 2,1 %, smrti 0,9 %):** eksponentna rast, podvojitev v približno 58 letih.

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

**Enaki stopnji:** dinamično ravnovesje.

<!-- auto:bot:population:equilibrium -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Prebivalstvo: krepilna in uravnoteževalna zanka"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Prebivalstvo (milijarde)" 0 --> 7
  line [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7]
```

*Črte: modra = Prebivalstvo (milijarde)*
<!-- /auto:bot:population:equilibrium -->

**B močnejša (rojstva pod smrtmi):** ista krepilna struktura poganja eksponentno upadanje.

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

**Rodnost pada z rastjo prebivalstva:** prevlada se premakne od R k B in rast se upogne v S-krivuljo.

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

> [!sim] population
> Interaktivno: [Prebivalstvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). Vsak drsnik beri tudi kot kapital: rojstva = stopnja naložb, smrti = 1 ÷ življenjska doba kapitala.

## Primeri

| Področje | Zaloga | Krepilni dotok | Uravnoteževalni odtok |
|---|---|---|---|
| **Vsakdan** | Rastline na vrtu | samosejanje | odmiranje, pletje |
| **Osebno** | Tvoja poklicna mreža | stiki ti predstavijo nove stike | stiki zbledijo brez skrbi |
| **Posel / delo** | Nameščena baza izdelka | uporabniki pridobivajo uporabnike | uporabniki izdelek opustijo |
| **Gospodarstvo** | Industrijski kapital | ponovno vložena proizvodnja | amortizacija |
| **Okolje / družba** | Stanovanjski fond mesta | najemnine financirajo novogradnje | rušenje, propadanje |
| **Tehnologija** | Moduli v kodi | nove funkcije gradijo na starih | opuščanje in odstranjevanje |

## Pogosti nesporazumi

- **»Rast prebivalstva je stvar rodnosti.«** Stvar je *razlike* med stopnjama rojstev in smrti. Že sam padec umrljivosti lahko povzroči demografsko eksplozijo.
- **»Naložbe so edini vzvod rasti.«** Življenjska doba kapitala je enako pomembna: prepolovitev amortizacije je enako dobra kot velik dvig naložb.
- **»Model napoveduje prihodnost.«** Pokaže, kaj bi sledilo iz predpostavljenih stopenj. Ali se bodo stopnje res tako vedle, je ločeno vprašanje, in običajno težje.

## Poglobljeno

**Aritmetika rasti kapitala.** S stopnjo varčevanja s, razmerjem kapital–proizvodnja v (koliko kapitala ustvari eno enoto proizvodnje na leto) in življenjsko dobo kapitala L kapital raste s stopnjo g = s/v − 1/L. Pri s = 20 %, v = 3 in L = 20 let: g = 6,7 % − 5 % ≈ 1,7 % na leto. To je Harrod–Domarjev model rasti, standardna učbeniška različica Meadowsine slike. *(ozadje)*

**Demografska vztrajnost.** Tudi ko rodnost pade na raven obnavljanja, mlado prebivalstvo še desetletja raste, ker je zaloga ljudi, *ki bodo kmalu imeli otroke*, velika. To je učinek zalog in tokov: starostna struktura je skrita zaloga, ki pretekle rasti prenaša naprej. *(ozadje)*

**Demografski prehod.** Zgodovinsko je najprej padla umrljivost (higiena, medicina), rodnost pa ji je sledila desetletja pozneje, zato je prebivalstvo vmes eksplodiralo. S-krivulja v simulaciji je stilizirana različica. Danes je v mnogih državah rodnost pod ravnjo obnavljanja, kar odpira obratno vprašanje eksponentnega upadanja. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber in Wengrow) izpodbija zgodbo, da je rastoče prebivalstvo neizogibno ustvarilo države in hierarhijo. V Meadowsinih izrazih podvomi, ali so »gonilni dejavniki« običajnih zgodovin res kaj poganjali. [[books/lifespan-why-we-ageand-why-we|Lifespan]] (Sinclair) si zamišlja svet, v katerem umrljivost strmo pade; model prebivalstva pove, kaj to naredi, če se rojstva ne prilagodijo.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium|Dinamično ravnovesje]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource|Neobnovljiv vir]] (kapital naleti na mejo) · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 krepilne zanke]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo|2. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj se prebivalstvo in industrijski kapital vedeta podobno?
> Oba sta zaloga s krepilnim dotokom, sorazmernim z zalogo (rojstva, naložbe), in uravnoteževalnim odtokom, sorazmernim z zalogo (smrti, amortizacija). Ista struktura, ista vedenja.

> [!question]- Naštej dva načina, kako pospešiti rast kapitala.
> Vložiti večji delež proizvodnje ali podaljšati življenjsko dobo kapitala (nižja amortizacija).

> [!question]- Česa ti model prebivalstva s stalnimi stopnjami ne pove?
> Ali bosta stopnji rojstev in smrti res ostali stalni. Model kaže posledice predpostavk, ne tega, kaj poganja predpostavke.

## Zanesljivost

**Visoka** za strukturo in analogijo; **srednja** za Meadowsine konkretne scenarije.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini scenariji prebivalstva: mislim, da pokaže več tekov z različnimi predpostavkami o prihodnji rodnosti in umrljivosti in jih primerja.
> - Njen primer kapitala: preveri, ali uporabi izrecno življenjsko dobo kapitala (npr. 20 let) in kako ubesedi lekcijo »podobne strukture, podobno vedenje«.
