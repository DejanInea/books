---
type: "trap"
title: "Prelaganje bremena na posrednika"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "zasvojenost", "odvisnost", "hitri-popravek"]
updated: "2026-12-14"
---
# Prelaganje bremena na posrednika (zasvojenost)

> [!abstract] Definicija
> Ko rešitev sistemskega problema **olajša simptom**, ne odpravi pa vzroka, in pri tem **oslabi lastno zmožnost sistema**, da bi problem rešil sam, sistem postane odvisen od posega. Potrebuje ga vedno več, prekinitev pa vrne problem hujši kot prej. Angleško *shifting the burden to the intervenor*; Meadows ga imenuje tudi *zasvojenost* (*addiction*) in *odvisnost* (*dependence*).

## Preprosto povedano

Sistem ima problem, ki bi ga načeloma lahko rešil sam, počasi in s trudom: telo, ki bi lahko okrevalo, kmetija, katere prst bi lahko postala rodovitna, ekipa, ki bi se lahko naučila veščine. Nato pride posrednik s hitrejšim popravkom: protibolečinsko tableto, umetnim gnojilom, svetovalcem, ki opravi delo. Simptom hitro izgine. Vsem odleže.

A pritisk, ki bi sistem gnal k izgradnji lastne zmožnosti, je izginil, zato zmožnost ni zgrajena, pogosto pa še nazaduje, ker se ne uporablja. Ne da bi kdo tako odločil, se je breme **preložilo** s sistema na posrednika. Ko se simptom vrne (ker temeljni problem nikoli ni bil rešen), je očiten odziv *še več* popravka. Zanka, ki se je začela kot pomoč, postane odvisnost.

Meadows poudarja, da past ni poseg kot tak: pomoč je pogosto nujna. Past je **poseg, ki lastno zmožnost sistema nadomesti, namesto da bi jo okrepil**.

## Zakaj je pomembno

- Opisuje zasvojenost v dobesednem pomenu (droge, alkohol), pa tudi v širšem: odvisnost od subvencij, pesticidov in gnojil, nadur, svetovalcev, protibolečinskih zdravil, kateregakoli hitrega popravka.
- Odtegnitev boli, zato se past sama varuje: strošek izstopa je takoj viden, strošek ostajanja razpršen.
- Je eden najpogostejših vzorcev v zdravstvu, razvojni pomoči, vodenju in vzgoji.

## Izhod (Meadows)

1. **Izogni se mu že na začetku:** preden posežeš, se vprašaj, zakaj lastni mehanizmi sistema problema ne rešujejo in ali bo poseg te mehanizme okrepil ali nadomestil.
2. **Poseg zasnuj tako, da obnovi ali okrepi lastno zmožnost sistema**, nato pa se umakni (trener namesto bergle).
3. **Če si že v pasti:** najprej zgradi lastno zmožnost sistema, nato se postopoma odvajaj od posega. Odtegnitev brez te priprave pomeni, da se simptom vrne v polni moči.

## Diagram

```mermaid
flowchart LR
  S["Simptom problema"] -->|"+"| I["Poseg<br/>(hitri popravek)"]
  I -->|"− · B1 (simptomatska)"| S
  S -->|"+ ‖"| F["Pritisk za gradnjo<br/>lastne zmožnosti"]
  F -->|"+"| C["Lastna zmožnost sistema<br/>(temeljna rešitev)"]
  C -->|"− · B2 (temeljna)"| S
  I -->|"− · R (stranski učinek)"| C
  linkStyle 1 stroke:#2f6f8f,stroke-width:2px
  linkStyle 4 stroke:#2f6f8f,stroke-width:2px
  linkStyle 5 stroke:#c0632d,stroke-width:2px
```

*Branje:* **B1** (simptom → poseg → simptom) je hitra. **B2** (simptom → pritisk ‖ → zmožnost → simptom) je počasna. Stranski učinek zapre **R**: simptom → poseg → zmožnost (−) → simptom (−), dva »−«, krepilna. Bolj ko se zanašaš na popravek, šibkejša je zmožnost sistema in več popravka potrebuješ.

## Vedenje skozi čas

**Hitri popravek s stranskim učinkom:** simptom v približno treh letih skoraj izgine. Medtem lastna zmožnost zakrni do nič, poseg pa raste in prevzame vse: odvisnost.

<!-- auto:bot:burden:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Prelaganje bremena: hitri popravek proti lastni zmožnosti sistema"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [50, 4.4, 1.64, 1.56, 1.66, 1.78, 1.91, 2.05, 2.2, 2.35, 2.52, 2.7, 0.22, 0.02, 0, 0, 0, 0, 0, 0, 0]
  line [50, 50, 46.6, 42.7, 38.6, 34.2, 29.5, 24.4, 18.9, 13.1, 6.83, 0.12, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [0, 45.6, 51.8, 55.7, 59.7, 64, 68.6, 73.6, 78.9, 84.6, 90.6, 97.2, 99.8, 100, 100, 100, 100, 100, 100, 100, 100]
```

*Črte: modra = Simptom (nepokrito povpraševanje) · oranžna = Lastna zmožnost sistema · zelena = Poseg*
<!-- /auto:bot:burden:baseline -->

**Ustavitev popravka v 25. letu (odtegnitev):** simptom se vrne na več kot 90, skoraj dvakrat hujši kot na začetku (50), zmožnost pa se obnavlja le počasi.

<!-- auto:bot:burden:withdrawal -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Prelaganje bremena: hitri popravek proti lastni zmožnosti sistema"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [50, 4.4, 1.64, 1.56, 1.66, 1.78, 1.91, 2.05, 2.2, 2.35, 2.52, 85, 75.4, 66.6, 58.7, 51.8, 45.7, 40.3, 35.6, 31.4, 27.7]
  line [50, 50, 46.6, 42.7, 38.6, 34.2, 29.5, 24.4, 18.9, 13.1, 6.83, 14.5, 24.6, 33.4, 41.3, 48.2, 54.3, 59.7, 64.4, 68.6, 72.3]
  line [0, 45.6, 51.8, 55.7, 59.7, 64, 68.6, 73.6, 78.9, 84.6, 90.6, 0.47, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

*Črte: modra = Simptom (nepokrito povpraševanje) · oranžna = Lastna zmožnost sistema · zelena = Poseg*
<!-- /auto:bot:burden:withdrawal -->

**Brez popravka:** simptom ostaja leta, a čutni pritisk gradi lastno zmožnost sistema.

<!-- auto:bot:burden:nofix -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Prelaganje bremena: hitri popravek proti lastni zmožnosti sistema"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [50, 44.1, 38.9, 34.3, 30.3, 26.7, 23.6, 20.8, 18.4, 16.2, 14.3, 12.6, 11.1, 9.83, 8.67, 7.65, 6.75, 5.96, 5.26, 4.64, 4.09]
  line [50, 55.9, 61.1, 65.7, 69.7, 73.3, 76.4, 79.2, 81.6, 83.8, 85.7, 87.4, 88.9, 90.2, 91.3, 92.4, 93.3, 94, 94.7, 95.4, 95.9]
  line [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

*Črte: modra = Simptom (nepokrito povpraševanje) · oranžna = Lastna zmožnost sistema · zelena = Poseg*
<!-- /auto:bot:burden:nofix -->

**Popravek, ki gradi zmožnost (trener, ne bergla):** simptom takoj izgine, **in** poseg postane nepotreben.

<!-- auto:bot:burden:build -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a"}}}}%%
xychart-beta
  title "Prelaganje bremena: hitri popravek proti lastni zmožnosti sistema"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 90
  line [50, 2.37, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [50, 54.4, 57.8, 60.9, 63.8, 66.5, 69, 71.3, 73.5, 75.4, 77.3, 79, 80.5, 82, 83.3, 84.6, 85.7, 86.8, 87.8, 88.7, 89.5]
  line [0, 43.2, 43.3, 40.3, 37.3, 34.5, 32, 29.6, 27.4, 25.3, 23.5, 21.7, 20.1, 18.6, 17.2, 15.9, 14.7, 13.6, 12.6, 11.7, 10.8]
```

*Črte: modra = Simptom (nepokrito povpraševanje) · oranžna = Lastna zmožnost sistema · zelena = Poseg*
<!-- /auto:bot:burden:build -->

> [!sim] burden
> Interaktivno: [Prelaganje bremena](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/burden). Poskusi šibkejši stranski učinek (0,01): odvisnost pride počasneje, a vseeno pride.

*Opomba k modelu: povpraševanje 100 morata pokriti lastna zmožnost sistema in poseg; simptom je nepokriti del. Zmožnost raste le sorazmerno s čutenim simptomom. Vse številke so ponazoritvene.*

## Primeri

| Področje | Simptom | Hitri popravek | Kaj oslabi |
|---|---|---|---|
| **Vsakdan** | Stvari ne najdeš | partner jih vedno najde | lastna navada pospravljanja |
| **Osebno / zdravje** | Bolečina, nespečnost, stres | protibolečinska zdravila, uspavala, alkohol | lastna regulacija telesa in uma |
| **Posel / delo** | Ekipi manjka znanja | svetovalci ali »junak«, ki naredi vse | učenje ekipe |
| **Okolje** | Nizki pridelki | umetno gnojilo | organska snov v prsti in njena lastna rodovitnost |
| **Družba** | Revščina v regiji | trajni transferji brez razvoja | lokalno gospodarstvo in ustanove |
| **Tehnologija** | Počasna, krhka koda | dodajanje strežnikov, ročni ponovni zagoni | spodbuda za popravilo arhitekture |

## Pogosti nesporazumi

- **»Nikoli ne posegaj.«** Meadows tega ne pravi. Poseg je pogosto potreben; vprašanje je, ali zmožnost sistema gradi ali nadomešča.
- **»Samo ustavi popravek.«** Brez predhodne obnove zmožnosti prekinitev vrne celoten problem (odtegnitev), pogosto hujši kot prej.
- **»Posrednik je zlobnež.«** Posredniki imajo običajno dobre namene; past nastane iz strukture, pogosto s privolitvijo sistema samega, ker popravek prinese olajšanje.

## Poglobljeno

**Sengejev arhetip.** Peter Senge je v knjigi *The Fifth Discipline* (1990) »prelaganje bremena« naredil za enega kanonskih sistemskih arhetipov, s prav to strukturo treh zank; različica »zasvojenost« je tista, v kateri stranski učinek dejavno razkraja temeljno rešitev. *(ozadje)*

**Biološka toleranca.** V farmakologiji ponavljajoči se odmerki vodijo v zmanjšanje delovanja lastnih sistemov telesa (receptorjev, lastne proizvodnje). Nenadna prekinitev telo pusti pod normalnim izhodiščem: natančna fiziološka različica pasti. *(ozadje)*

**Naučena nemoč in prekomerno delovanje.** V družinah in organizacijah lahko ena oseba, ki »vedno vse uredi«, pri drugih povzroči premajhno delovanje, kar nato potrdi potrebo po njej. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): najjasnejši primer, kjer se ravnovesje užitka in bolečine premakne z vsakim odmerkom, njen recept (abstinenca za ponastavitev ravnovesja) pa je Meadowsin izhod v klinični obliki. [[books/odresitev-revolucionarno-znanstveno-dokazano-zdravljenje-kronicne|Odrešitev]] (Gordon in Ziv): kronična bolečina, zdravljena s protibolečinskimi zdravili in izogibanjem (simptomatska zanka), proti predelavi bolečine, ki možgane znova nauči lastne ocene nevarnosti (temeljna zanka). [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): telefon kot hitri popravek za dolgčas in socialno tesnobo, ki izpodrine igro in samostojnost, ki bi gradili resnično odpornost.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/traps/policy-resistance|Odpor proti ukrepom]] · [[study/thinking-in-systems-a-primer/leverage/lp-04-self-organization|#4 samoorganizacija]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl.]]

## Vprašanja za priklic

> [!question]- Katere tri zanke sestavljajo past?
> Hitra simptomatska uravnoteževalna zanka (popravek), počasna temeljna uravnoteževalna zanka (lastna zmožnost) in krepilna zanka, ki jo ustvari stranski učinek popravka na zmožnost.

> [!question]- Zakaj se simptom po odtegnitvi vrne hujši?
> Lastna zmožnost sistema je upadla, medtem ko je delo opravljal popravek, zato je za soočenje s problemom manj sredstev.

> [!question]- Kaj loči dober poseg od pasti?
> Dober poseg okrepi lastno zmožnost sistema in se nato umakne; past jo nadomesti.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri tukaj: mislim, da obravnava oskrbo starejših (družine, ki oskrbo preložijo na ustanove), kmetijske kemikalije in zasvojenost z drogami. Preveri.
