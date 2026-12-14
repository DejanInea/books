---
type: "concept"
title: "Dinamično ravnovesje"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["zaloge-in-tokovi", "osnove"]
updated: "2026-12-14"
---
# Dinamično ravnovesje

> [!abstract] Definicija
> Zaloga je v **dinamičnem ravnovesju** (*dynamic equilibrium*), ko so njeni dotoki enaki odtokom. Njena raven ostaja konstantna, **čeprav skoznjo snov nenehno teče**.

## Preprosto povedano

Odpri pipo in odtok na natanko enako hitrost in gladina vode v kadi se ne premakne. Pa vendar se voda nenehno zamenjuje. To je dinamično ravnovesje: stalna *raven* z neprekinjenim *pretokom*.

Večina tega, kar je na svetu videti stabilno, je takšna. Jezero s stalno gladino ima reke, ki pritekajo in odtekajo. Mesto s 300.000 prebivalci ima vsak dan rojstva, smrti in selitve. Tvoja telesna teža je lahko leta stabilna, medtem ko poješ in porabiš tisoče kalorij na dan. Stabilnost ni mirovanje. Je **ravnovesje tokov** in ga lahko porušiš s spremembo *kateregakoli* toka.

Meadowsina vsakdanja poanta: stabilnost ne pomeni, da se nič ne dogaja. Če gledaš le raven, spregledaš, da sistem trdo dela, da ostane, kjer je, in kako hitro bi se raven spremenila, če bi en tok omahnil.

## Zakaj je pomembno

- **Stalno ni varno.** Stabilna zaloga z velikim pretokom je krhka na poseben način: majhna sprememba kateregakoli toka zalogo spravi v gibanje. Podjetje s stabilnim številom zaposlenih, a 30 % letno fluktuacijo, je zelo drugačno od podjetja s 3 %.
- **Čas zadrževanja pove, kako hitro se stvari lahko spremenijo.** V dinamičnem ravnovesju je povprečni čas, ki ga enota preživi v zalogi, zaloga ÷ pretok. Jezero, ki se zamenja v 10 dneh, se na onesnaženje odzove hitro; tisto, ki se zamenja v 100 letih, onesnaženje zadrži za generacije.
- **Dve vrsti stabilnosti.** Zaloga je lahko stalna, ker se tokova *slučajno* ujemata (nestabilno), ali ker ju uravnoteževalna zanka *ohranja* usklajena (stabilno, glej [[study/thinking-in-systems-a-primer/concepts/balancing-loop|uravnoteževalna zanka]]).

## Diagram

```mermaid
flowchart LR
  c1(("☁")) -- "dotok = 5 L/min" --> W["Voda v kadi<br/>25 L, stalno"]
  W -- "odtok = 5 L/min" --> c2(("☁"))
```

*Raven je stalna, pretok 5 L/min, zato vsak liter v kadi v povprečju preživi 25 ÷ 5 = 5 minut.*

## Vedenje skozi čas

Raven pada, dokler teče le odtok. Od 5. minute je dotok enak odtoku in črta postane ravna. Ta ravna črta je dinamično ravnovesje.

<!-- auto:bot:bathtub:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Kad: ena zaloga, dva tokova"
  x-axis "minute" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "Voda v kadi (L)" 0 --> 50
  line [50, 45, 40, 35, 30, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25]
```

*Črte: modra = Voda v kadi (L)*
<!-- /auto:bot:bathtub:baseline -->

Prebivalstvo, v katerem so rojstva enaka smrtim, kaže enako ravno črto, z milijoni rojstev in smrti na leto:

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

> [!sim] bathtub
> Interaktivno: [Kad](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/bathtub). Nastavi dotok = odtok pri katerikoli ravni: zaloga zamrzne, kjerkoli je.

## Primeri

| Področje | Zaloga, ki miruje | Pretok | Kaj jo poruši |
|---|---|---|---|
| **Vsakdan** | Nabiralnik pri ~50 e-sporočilih | desetine noter in ven na dan | teden dopusta (odtok se ustavi) |
| **Osebno / zdravje** | Telesna teža | ~2.000+ kcal/dan v vsako smer | majhen vztrajen presežek: +100 kcal/dan nanese več kg na leto |
| **Posel / delo** | Ekipa z 12 člani | 4 odidejo in 4 pridejo na leto | zamrznitev zaposlovanja: odtok se nadaljuje |
| **Okolje** | Gladina jezera | reka noter, reka in izhlapevanje ven | suša, namakanje gorvodno |
| **Tehnologija** | Vrsta na strežniku pri ~100 opravilih | 1.000 opravil/min v vsako smer | počasna namestitev prepolovi odtok in vrsta eksplodira |

## Pogosti nesporazumi

- **»Ravnovesje = nič se ne dogaja.«** Pretok je lahko ogromen; le *neto* je nič.
- **»Ravnovesje je naravno ali pravilno stanje.«** Je le stanje, v katerem se tokova ujemata. Lahko je slabo ravnovesje (kronična kadrovska podhranjenost, stabilna revščina).
- **»Če je bilo leta stabilno, bo ostalo stabilno.«** Le če ga vzdržuje uravnoteževalna zanka. Naključna ravnovesja se porušijo, takoj ko en tok zdrsne.

## Poglobljeno

**Littlov zakon, formalno.** V vsaki stabilni vrsti ali zalogi velja: povprečna zaloga L = povprečni pretok λ × povprečni čas v sistemu W. Velja ne glede na podrobnosti prihodov ali strežbe, zato je tako uporaben: izmeri dve od treh količin in poznaš tretjo. *(ozadje)*

**Homeostaza.** Fiziologija aktivno vzdrževano dinamično ravnovesje imenuje *homeostaza*: telesna temperatura, krvni sladkor, pH krvi. Vsako vzdržuje ena ali več uravnoteževalnih zank in vsako je mogoče preobremeniti. Sistemsko razmišljanje da isto sliko za organizacije in ekosisteme. *(ozadje)*

**Fluktuacija kot skrita informacija.** Dva sistema z isto zalogo in različnim pretokom imata zelo različen spomin. Bančne vloge, ki se zamenjajo vsak teden, lahko ob navalu na banko izginejo v nekaj dneh. Zaupanje, grajeno desetletja, je zaloga z drobnim pretokom: počasi se gradi, počasi odteka, razen če odtok nenadoma poskoči. *(Claudova sinteza)*

**V tej knjižnici** *(Claudova povezava)*: [[books/kako-razmisljati-manj-za-vse-ki|Kako razmišljati manj]] (Petitcollin) opisuje premlevanje kot um v ravnovesju z velikim pretokom: misli nenehno pritekajo in odtekajo, zaloga skrbi pa nikoli ne pade. V Meadowsinih izrazih je to zaloga brez učinkovitega odtoka.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] · [[study/thinking-in-systems-a-primer/concepts/flow|Tok]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|Zaloge kot blažilniki]] · [[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Ali je zaloga v dinamičnem ravnovesju znotraj nespremenljiva?
> Ne. Njena vsebina se nenehno zamenjuje. Konstantna je le raven, ker je dotok = odtok.

> [!question]- Jezero drži 1.000 milijonov m³, skozenj pa jih na leto preteče 10 milijonov m³. Koliko časa v povprečju ostane voda?
> Približno 100 let (1.000 ÷ 10), zato bo tudi onesnaženje, ki pride vanj, dolgo ostalo.

> [!question]- Kakšna je razlika med naključnim in vzdrževanim ravnovesjem?
> Naključno obstaja le zato, ker se tokova slučajno ujemata. Vzdrževano ima uravnoteževalno zanko, ki prilagodi tok, kadar zaloga zdrsne.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Izraz »dynamic equilibrium« je v 1. poglavju uporabljen s kadjo. Preveri, ali Meadows izrecno omeni čas zadrževanja ali fluktuacijo (mislim, da ne; ta del je ozadje).
