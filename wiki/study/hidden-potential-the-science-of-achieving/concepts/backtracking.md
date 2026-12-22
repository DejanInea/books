---
type: "concept"
title: "Korak nazaj: najprej slabše, nato bolje"
book: "hidden-potential-the-science-of-achieving"
chapter: 5
lang: "sl"
confidence: "medium"
tags: ["pojem", "zastoj", "učna-krivulja", "simulacija"]
updated: "2026-12-22"
---
# Korak nazaj: najprej slabše, nato bolje (*backtracking*)

## Definicija

**Korak nazaj** je namerna odločitev, da sprejmeš **začasno slabše rezultate** v zameno za metodo z višjim stropom. Grant ga predstavi kot izhod iz zastoja: kdor ostane pri stari metodi, ostane pri njenem stropu ([[study/hidden-potential-the-science-of-achieving/chapters/05-unstuck|5. pogl.]]).

Učna krivulja ni gladka črta navzgor, ampak zaporedje **planot, padcev in skokov** (*plateaus, dips, and leaps*; Gray in Lindstedt, 2017 *(ozadje)*).

## Simulacija: ostani ali preklopi

> [!sim] dip

Dve krivulji začneta pri 40. **Stara metoda** ima strop 60 in se mu hitro približa. **Nova metoda** ima višji strop (privzeto 90), a ob preklopu znanje pade za nastavljeni odstotek (privzeto 30 %) in raste počasneje. Številke so ponazoritvene.

**Privzeto (preklop v 10. tednu, padec 30 %, strop 90):** ob preklopu znanje pade s 55,5 na 39,3. Šest tednov si slabši kot tisti, ki je ostal; v 15. tednu je razlika še 57,9 proti 55,8 v korist stare metode. Preklopljena krivulja prehiti okoli **16. tedna**, ob koncu leta pa je pri **88** proti **60**.

<!-- auto:bot:dip:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Boljša metoda: najprej slabše, nato bolje"
  x-axis "tedni" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 90
  line [40, 46.5, 50.9, 53.8, 55.8, 57.2, 58.1, 58.7, 59.1, 59.4, 59.6, 59.7, 59.8, 59.9, 59.9, 59.9, 60, 60, 60, 60, 60]
  line [40, 46.5, 50.9, 53.8, 40.5, 49.8, 57.4, 63.5, 68.5, 72.5, 75.8, 78.5, 80.7, 82.4, 83.8, 85, 85.9, 86.7, 87.3, 87.8, 88.2]
```

*Črte: modra = Ostani pri stari metodi · oranžna = Preklopi na boljšo metodo*
<!-- /auto:bot:dip:baseline -->

**Ko nova metoda ni boljša (strop 60):** padec plačaš, ne dobiš pa ničesar; ob koncu leta si pri 59,3, torej malo **pod** tistim, ki je ostal. Korak nazaj je smiseln le, če ima nova pot res višji strop. Zato potrebuješ vodnike (»označi točke«), ki vedo, kam pot pelje.

<!-- auto:bot:dip:noBetter -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Boljša metoda: najprej slabše, nato bolje"
  x-axis "tedni" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 60
  line [40, 46.5, 50.9, 53.8, 55.8, 57.2, 58.1, 58.7, 59.1, 59.4, 59.6, 59.7, 59.8, 59.9, 59.9, 59.9, 60, 60, 60, 60, 60]
  line [40, 46.5, 50.9, 53.8, 39.6, 43.4, 46.5, 49.1, 51.1, 52.8, 54.1, 55.2, 56.1, 56.9, 57.5, 57.9, 58.3, 58.6, 58.9, 59.1, 59.3]
```

*Črte: modra = Ostani pri stari metodi · oranžna = Preklopi na boljšo metodo*
<!-- /auto:bot:dip:noBetter -->

**Poskusi:**
- Preklopi v tednu 0: padec je le 11,5 točke (manj znanja za izgubiti), prehitiš že po 6 tednih. Zgodnji preklop je cenejši.
- Nastavi padec na 60 %: prehitiš šele okoli 20. tedna. Večji padec zahteva več potrpljenja, ne pa nujno drugačne odločitve.

## Zakaj je korak nazaj težak

| Ovira | Razlaga | Kako jo premagaš *(Claudova ureditev)* |
|---|---|---|
| **Izguba je gotova, korist negotova** | Odpor do izgube (Kahneman in Tversky) | Vnaprej določi, koliko tednov boš novo metodo preizkušal |
| **Okolje meri zadnji rezultat** | Trener, šef ali ocena kaznuje padec | Dogovori se za »varovalni čas« brez ocenjevanja |
| **Samopodoba** | »Bil sem dober, zdaj sem slab« | Spomni se [[study/hidden-potential-the-science-of-achieving/concepts/discomfort|nelagodja]] kot znaka učenja |
| **Ne veš, ali je nova pot boljša** | Morda ima enak strop | Vprašaj vodnike, ki so pot že prehodili |

## Primeri *(nekateri iz ozadja)*

- **Tiger Woods** je leta 1997, po zmagi na Mastersu, spremenil zamah; leto in več je igral slabše, nato je prišlo njegovo najuspešnejše obdobje. *(ozadje)*
- **Dick Fosbury** in skok s hrbtom (»Fosbury flop«): nova tehnika, ki je sprva veljala za čudaško. *(ozadje)*
- **Tipkanje z desetimi prsti:** kdor hitro tipka z dvema prstoma, je ob prehodu tedne počasnejši. *(Claudov primer)*

## Vprašanja za samopreverjanje

> [!question]- Kdaj se korak nazaj ne splača?
> Ko nova metoda nima višjega stropa: padec plačaš, ne dobiš pa ničesar.

> [!question]- Zakaj je zgodnji preklop cenejši (v modelu)?
> Ker je manj znanja za izgubiti, zato je padec manjši in prehitiš prej.

> [!question]- Kaj sta Gray in Lindstedt opisala kot obliko učne krivulje?
> Zaporedje planot, padcev in skokov, ne gladko rast.

## Povezave

- [[study/hidden-potential-the-science-of-achieving/chapters/05-unstuck|5. pogl.]] · [[study/hidden-potential-the-science-of-achieving/practices/drop-pins|Označi točke]] · [[study/hidden-potential-the-science-of-achieving/concepts/distance-traveled|Prepotovana razdalja]] (podoben model: hitrost proti začetni točki)
- [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance|Drsenje v slabše delovanje]] (TiS) · [[study/think-faster-talk-smarter/concepts/missed-takes|Zgrešeni posnetki]] (TFTS). *(Claudova povezava)*

## Zanesljivost

**Srednja.** Ideja in raziskava Gray in Lindstedt sta iz povzetkov knjige; primeri Woods, Fosbury in simulacija so Claudovi.
