---
type: "concept"
title: "Dajalci na obeh koncih lestvice uspeha"
book: "das-in-dobis-kako-z-dajanjem"
chapter: 1
lang: "sl"
confidence: "medium"
tags: ["pojem", "uspeh", "sloves", "simulacija"]
updated: "2026-12-23"
---
# Dajalci na obeh koncih lestvice uspeha (*givers at the bottom and the top*)

## Definicija

Grantova osrednja uganka: **dajalci so nadpovprečno zastopani med najmanj in med najbolj uspešnimi**, jemalci in izravnalci pa so v sredini ([[study/das-in-dobis-kako-z-dajanjem/chapters/01-good-returns|1. pogl.]], [[study/das-in-dobis-kako-z-dajanjem/studies/givers-at-both-ends|raziskave]]). Razliko med obema skupinama dajalcev knjiga razloži z dvema stvarema:

1. **Kako dajejo:** dajalci na dnu so **nesebični** (dajejo vsem, ne skrbijo zase, ne vidijo učinka), dajalci na vrhu so **preudarni** (dajejo veliko, a varujejo svoje cilje) ([[study/das-in-dobis-kako-z-dajanjem/concepts/otherish-giving|preudarno dajanje]]).
2. **Komu dajejo:** dajalci na vrhu znajo **prepoznati jemalce** in se jim prilagoditi ([[study/das-in-dobis-kako-z-dajanjem/concepts/sincerity-screening|preverjanje iskrenosti]], [[study/das-in-dobis-kako-z-dajanjem/concepts/generous-tit-for-tat|velikodušno milo za drago]]).

Tretji dejavnik je **čas**: uspeh dajalcev se nabira počasi, uspeh jemalcev pa se z razširjanjem slovesa topi.

## Simulacija: kdo pristane na vrhu?

> [!sim] reciprocity

Model je **ponazoritven** (Claudova formalizacija, ne Grantova). Mesečni rezultat je indeks, pri katerem je izravnalec vedno 100.
- **Jemalec:** 60 + 90 · zaupanje. Zaupanje drugih pada proti 0,2 s hitrostjo 0,25 · preglednost na mesec (sloves se širi).
- **Dajalca** plačata 35 za čas, ki ga dasta, in dodatnih 80 · h za pomoč jemalcem, kjer je h delež jemalcev med ljudmi, ki jim pomagata: nesebični pomaga vsem jemalcem, preudarni le (1 − prepoznavanje) njih. Prejmeta 90 · dobra volja · (1 − 2h).
- **Dobra volja** raste proti 1 s hitrostjo 0,1 · (0,3 + preglednost).

**Privzeto (preglednost 0,3, četrtina jemalcev, prepoznavanje 0,7):** jemalec začne na vrhu (150), a v **16. mesecu** zdrsne pod izravnalca in po treh letih pristane pri **83**. Preudarni dajalec začne blizu dna (**59**), v **13. mesecu** prehiti izravnalca, v **14.** jemalca in konča pri **127**. Nesebični dajalec ostane na dnu (**85** po treh letih): dajalci na obeh koncih.

<!-- auto:bot:reciprocity:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a, #8a6d1f"}}}}%%
xychart-beta
  title "Kdo pristane na vrhu: jemalci, izravnalci, nesebični in preudarni dajalci"
  x-axis "meseci" [0, 1.8, 3.6, 5.4, 7.2, 9, 10.8, 12.6, 14.4, 16.2, 18, 19.8, 21.6, 23.4, 25.2, 27, 28.8, 30.6, 32.4, 34.2, 36]
  y-axis "" 0 --> 200
  line [150, 141, 133, 126, 120, 115, 110, 106, 102, 99.3, 96.6, 94.3, 92.2, 90.4, 88.8, 87.5, 86.3, 85.2, 84.3, 83.5, 82.8]
  line [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100]
  line [45.1, 49.6, 53.8, 57.5, 60.8, 63.8, 66.5, 68.9, 71.1, 73, 74.7, 76.3, 77.7, 79, 80.1, 81.1, 82, 82.8, 83.6, 84.2, 84.8]
  line [59.2, 66.8, 73.9, 80.2, 85.9, 91, 95.5, 99.6, 103, 107, 110, 112, 115, 117, 119, 120, 122, 123, 125, 126, 127]
```

*Črte: modra = Jemalec · oranžna = Izravnalec · zelena = Nesebični dajalec · okrasta = Preudarni dajalec*
<!-- /auto:bot:reciprocity:baseline -->

**Pregledna mreža (preglednost 0,9):** vse se zgodi hitreje. Jemalec pade pod izravnalca v približno **petih** mesecih, preudarni dajalec prehiti vse v približno **šestih** in po treh letih doseže **134**.

<!-- auto:bot:reciprocity:transparent -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d, #3d7a4a, #8a6d1f"}}}}%%
xychart-beta
  title "Kdo pristane na vrhu: jemalci, izravnalci, nesebični in preudarni dajalci"
  x-axis "meseci" [0, 1.8, 3.6, 5.4, 7.2, 9, 10.8, 12.6, 14.4, 16.2, 18, 19.8, 21.6, 23.4, 25.2, 27, 28.8, 30.6, 32.4, 34.2, 36]
  y-axis "" 0 --> 200
  line [149, 126, 110, 99.2, 92.1, 87.4, 84.3, 82.2, 80.8, 79.8, 79.2, 78.8, 78.5, 78.4, 78.2, 78.2, 78.1, 78.1, 78, 78, 78]
  line [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100]
  line [45.3, 53.8, 60.8, 66.5, 71.1, 74.8, 77.7, 80.1, 82, 83.6, 84.8, 85.8, 86.7, 87.3, 87.8, 88.3, 88.6, 88.9, 89.1, 89.3, 89.4]
  line [59.5, 73.9, 85.9, 95.6, 103, 110, 115, 119, 122, 125, 127, 128, 130, 131, 132, 133, 133, 134, 134, 134, 134]
```

*Črte: modra = Jemalec · oranžna = Izravnalec · zelena = Nesebični dajalec · okrasta = Preudarni dajalec*
<!-- /auto:bot:reciprocity:transparent -->

**Poskusi:**
- Preglednost nastavi na 0: sloves ne potuje, jemalec ostane pri 150, preudarni dajalec pa potrebuje **26 mesecev**, da doseže izravnalca. Jemalci uspevajo v anonimnih, enkratnih izmenjavah.
- Prepoznavanje nastavi na 0: preudarni dajalec postane nesebičen in nikoli ne doseže izravnalca. Pri polovici jemalcev (0,5) nesebični obtiči pri **25**; brez jemalcev pa celo nesebično dajanje prehiti izravnalca v **8. mesecu**.

## Kaj model pove (in česa ne)

| Model pokaže | Model ne pokaže |
|---|---|
| Uspeh dajalca je **zaloga** (dobra volja), ki potrebuje čas | Da bi bili dajalci vedno na vrhu: odvisno je od okolja |
| **Preglednost** je vzvod: pospeši padec jemalcev in vzpon dajalcev | Izgorelosti (to je [[study/das-in-dobis-kako-z-dajanjem/concepts/otherish-giving|druga simulacija]]) |
| Razlika med dajalcema je v **prepoznavanju jemalcev**, ne v količini dajanja | Da bi se jemalci lahko prilagodili (npr. menjali okolje) |

*(Claudova ocena)*

## Analiza

**Zamik kot past.** Zgodnji podatki nagradijo napačno strategijo: v prvem letu je jemalec najuspešnejši, dajalec pa med najslabšimi. Kdor sodi po četrtletnih rezultatih, bo jemanje imel za pametno. To je isti vzorec kot pri [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|zasledovanju napačnega cilja]] pri Meadows: merilo, ki ne vidi zaloge (zaupanja), vodi v napačne odločitve. *(Claudova povezava)*

**Uspeh za uspešne.** Dobra volja dajalca deluje kot krepilna zanka: več pomoči → več zaupanja → več priložnosti, da pomaga in prejme pomoč. Pri jemalcu deluje ista zanka v obratni smeri. V jeziku sistemov gre za [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|uspeh za uspešne]], le da »uspešni« tu niso tisti z največ viri, ampak z največ zaupanja. *(Claudova povezava)*

**Meja trditve.** Grant ne trdi, da je dajanje vedno najboljša strategija, ampak da je na vrhu **več dajalcev, kot bi pričakovali**. Ali so tam zaradi dajanja ali pa dajejo, ker si zaradi uspeha to lahko privoščijo, korelacijski podatki ne povedo. Grant za smer vzročnosti navaja nekaj vzdolžnih podatkov (npr. študenti medicine), a ne poskusov. *(Claudova ocena)*

## Vprašanja za samopreverjanje

> [!question]- Kaj razlikuje dajalce na vrhu od dajalcev na dnu?
> Dajalci na vrhu so preudarni (dajejo veliko, a varujejo svoje cilje in vidijo učinek) in znajo prepoznati jemalce; dajalci na dnu so nesebični in dajejo vsem.

> [!question]- Zakaj je v simulaciji preglednost mreže pomembna?
> Ker pospeši širjenje slovesa: jemalci hitreje izgubijo zaupanje, dajalci hitreje nabirajo dobro voljo. Brez preglednosti jemalci ostanejo na vrhu.

> [!question]- Zakaj zgodnji rezultati nagradijo jemanje?
> Ker je uspeh dajalca zaloga dobre volje, ki se nabira počasi, jemalčeva korist pa je takojšnja; padec jemalca pride z zamikom, ko se sloves razširi.

## Povezave

- **V tej knjigi:** [[study/das-in-dobis-kako-z-dajanjem/concepts/reciprocity-styles|trije slogi]], [[study/das-in-dobis-kako-z-dajanjem/studies/givers-at-both-ends|raziskave]], [[study/das-in-dobis-kako-z-dajanjem/concepts/otherish-giving|preudarno dajanje]].
- **Vodiči:** [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|Uspeh za uspešne]], [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|Zasledovanje napačnega cilja]] (Meadows).

## Zanesljivost

**Srednja.** Uganka in razlaga (preudarnost, prepoznavanje, čas) sta iz knjige po več povzetkih; model in številke so Claudova ponazoritev.
