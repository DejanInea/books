---
type: "concept"
title: "Uravnoteževalna zanka"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["povratna-zveza", "zasledovanje-cilja"]
updated: "2026-12-14"
---
# Uravnoteževalna zanka (B)

> [!abstract] Definicija
> **Uravnoteževalna povratna zanka** (*balancing feedback loop*) zasleduje cilj. Zalogo primerja s ciljem in prilagodi tok, da **zapre vrzel**, kar zalogo stabilizira in se upira spremembam v obe smeri.

## Preprosto povedano

Vroča skodelica kave se ohlaja proti sobni temperaturi, ledena kava pa se proti njej segreva. Večja ko je razlika med kavo in sobo, hitreje teče toplota, zato se kava sobni temperaturi sprva približuje hitro, nato vse počasneje. »Cilj« je tu le fizika, a struktura je enaka kot pri termostatu, lačnem človeku, ki išče hrano, ali vodji, ki naroči blago, ko se police izpraznijo.

Vsaka uravnoteževalna zanka ima iste dele: **zalogo**, **cilj** (izrečen ali implicitni), način **zaznavanja vrzeli** in **odziv**, ki spremeni tok sorazmerno s to vrzeljo. Kjerkoli najdeš sistem, ki »hoče« ostati nekje, na primer telesno temperaturo, proračun, tržno ceno ali navado, tam je uravnoteževalna zanka.

Uravnoteževalne zanke so vir **stabilnosti in odpora proti spremembam**. To je dobro, ko si želiš stabilnosti, in frustrirajoče, ko si želiš spremembe: odrini sistem od njegovega cilja in njegove uravnoteževalne zanke potisnejo nazaj.

## Zakaj je pomembno

- **Pojasni odpor.** Ukrep, ki zalogo potiska stran od tega, kar želijo akterji sistema, sproži uravnoteževalne zanke, ki ga izničijo. To je jedro [[study/thinking-in-systems-a-primer/traps/policy-resistance|odpora proti ukrepom]].
- **Cilji so vzvod.** Če spremeniš cilj uravnoteževalne zanke, ista struktura sledi novemu cilju. Zato so [[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3 cilji]] tako visoko.
- **Vrzeli se zapirajo asimptotično.** Sorazmerno popravljanje pomeni, da zadnji košček vrzeli traja najdlje. Pričakovanje linearnega približevanja vodi v nestrpnost in pretirano popravljanje.
- **Tekmujoče uravnoteževalne zanke se ustalijo vmes.** Če druga zanka vleče zalogo proti drugemu cilju (toplota, ki uhaja ven), se zaloga ustali *pod* ciljem. Meadowsin primer termostata to pokaže.

## Diagram

Termostat kot diagram vzročnih zank (B1), s tekmujočo uravnoteževalno zanko (B2): toplota uhaja ven.

```mermaid
flowchart LR
  T["Temperatura sobe"] -->|"−"| G1["Razlika do nastavitve"]
  SP["Nastavitev termostata"] -->|"+"| G1
  G1 -->|"+"| H["Toplota iz peči"]
  H -->|"+ · B1"| T
  T -->|"+"| G2["Razlika do zunanje"]
  OUT["Zunanja temperatura"] -->|"−"| G2
  G2 -->|"+"| L["Toplotne izgube"]
  L -->|"− · B2"| T
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

## Vedenje skozi čas

**Zasledovanje cilja.** Soba se hitro segreva, ko je daleč od nastavitve, in vse počasneje, ko se ji približuje. Opazi, da se ustali približno 1 °C *pod* nastavitvijo (18 °C), ker zanka toplotnih izgub B2 vleče proti zunanji temperaturi.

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

Ko je zunaj hladneje, je B2 močnejša in soba se ustali še niže pod nastavitvijo:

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

> [!sim] thermostat
> Interaktivno: [Termostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat). Spremeni izolacijo in zunanjo temperaturo; opazuj, kje se soba ustali in katera zanka prevladuje.

## Primeri

| Področje | Zaloga | Cilj | Odziv, ki zapira vrzel |
|---|---|---|---|
| **Vsakdan** | Baterija telefona | »dovolj za ves dan« | polnjenje, ko pade pod ~30 % |
| **Osebno / zdravje** | Krvni sladkor | ~5 mmol/L | izločanje inzulina / lakota |
| **Posel / delo** | Zaloga blaga | ciljna raven zaloge | naročilo sorazmerno s primanjkljajem |
| **Posel / delo** | Obremenjenost ekipe | »vzdržen tempo« | reči ne, spremeniti prednosti, zaposliti |
| **Okolje** | Populacija plenilcev | kolikor plena prenese | stradanje in manj rojstev, ko je plena malo |
| **Tehnologija** | Obremenitev procesorja | 60 % | samodejno skaliranje doda ali odvzame instance |
| **Družba** | Inflacija | cilj centralne banke (~2 %) | obrestne mere gor ali dol |

## Pogosti nesporazumi

- **»Uravnoteževalne zanke so dobre.«** Držijo katerikoli cilj, tudi slabega: stabilno past revščine, organizacijo, ki se vedno vrne k starim navadam.
- **»Zaloga bo dosegla cilj.«** Ne, če tekmujoča zanka vleče drugam (termostat) ali če je odziv omejen (peč ima največjo moč).
- **»Močnejše popravljanje je boljše.«** Z zamiki agresiven odziv prenihava in niha ([[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|zaloga v trgovini z zamiki]]).
- **»Cilj je nekje zapisan.«** Mnogi cilji so implicitni: družbene norme, kar se »zdi normalno«, raven, na katero so ljudje navajeni.

## Poglobljeno

**Matematika: eksponentno upadanje proti cilju.** Pri sorazmernem popravljanju se vrzel na enoto časa zmanjša za enak *delež*: vrzel(t) = vrzel(0)·e^(−t/τ), kjer je τ (časovna konstanta) = 1 ÷ hitrost popravljanja. Po τ je vrzel na približno 37 %, po 3τ na približno 5 %. To da praktično pravilo: **uravnoteževalna zanka potrebuje približno 3–4 časovne konstante, da je »v bistvu tam«.** *(ozadje)*

**Zakaj termostat ne doseže cilja.** S sorazmernim ogrevanjem k·(nastavitev − T) in izgubami l·(T − zunaj) se soba ustali tam, kjer sta enaka: T* = (k·nastavitev + l·zunaj) ÷ (k + l). Vedno leži med nastavitvijo in zunanjo temperaturo, bliže tisti zanki, ki je močnejša. Inženirji vrzel odpravijo z *integralnim* krmiljenjem (dodajaj toploto, dokler vrzel obstaja), kar je »I« v regulatorjih PID. Meadowsina rešitev je človeška različica: termostat nastavi nekoliko višje, kot želiš. *(ozadje; ⚠️ preveri Meadowsin nasvet)*

**Razkrajanje cilja.** Če cilj uravnoteževalne zanke postane odvisen od dejanskih preteklih dosežkov zaloge, lahko zanka zdrsne: »cilja nikoli ne dosežemo, pa ga znižajmo«. To je past [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance|drsenje k slabšim dosežkom]].

**V tej knjižnici** *(Claudove povezave)*: [[books/odresitev-revolucionarno-znanstveno-dokazano-zdravljenje-kronicne|Odrešitev]] (Gordon in Ziv) obravnava kronično bolečino kot uravnoteževalno zanko, katere »cilj« (alarm za nevarnost) se je zataknil. Terapija ponastavi cilj, namesto da bi se borila z zalogo. [[books/emocije-razumevanje-custev-v-psihoterapiji|Emocije]] (Milivojević) opiše čustva kot signale vrzeli med situacijo in željami osebe, kar je korak zaznavanja v uravnoteževalni zanki.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/feedback-loop|Povratna zanka]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/zoo/thermostat|Termostat]] · [[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/traps/policy-resistance|Odpor proti ukrepom]] · [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance|Drsenje k slabšim dosežkom]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops|#8 uravnoteževalne zanke]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3 cilji]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Naštej štiri dele vsake uravnoteževalne zanke.
> Zaloga, cilj, zaznavanje vrzeli med njima in odziv, ki spremeni tok, da zapre vrzel.

> [!question]- Zakaj se soba, ki jo ogreva termostat, ustali nekoliko pod nastavitvijo?
> Druga uravnoteževalna zanka, toplotne izgube navzven, vleče proti zunanji temperaturi. Soba se ustali tam, kjer je toplota iz peči enaka izgubam, kar je pod nastavitvijo.

> [!question]- Zakaj se skodelica kave sprva ohlaja hitro, pozneje pa počasi?
> Hitrost ohlajanja je sorazmerna z razliko do sobne temperature. Ko se razlika zmanjšuje, se zmanjšuje tudi tok.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Primer s skodelico kave (ohlajanje in segrevanje proti sobni temperaturi) je v 1. poglavju. Termostat s toplotnimi izgubami je v 2. poglavju (sistemski živalski vrt).
> - Meadowsin praktični nasvet o nastavitvi termostata: preveri, kaj predlaga (mislim, da cilj nastaviti malo nad želeno raven ali upoštevati uhajanje).
