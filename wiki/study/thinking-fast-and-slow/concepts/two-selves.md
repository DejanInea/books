---
type: "concept"
title: "Doživljajoči in zapomnjeni jaz"
book: "thinking-fast-and-slow"
chapter: 35
lang: "sl"
confidence: "high"
tags: ["pojem", "dva-jaza", "vrh-in-konec", "zanemarjanje-trajanja", "spomin"]
updated: "2026-12-23"
---
# Doživljajoči in zapomnjeni jaz (*The experiencing and the remembering self*)

## Definicija

| | Doživljajoči jaz | Zapomnjeni jaz |
|---|---|---|
| Vprašanje | »Ali zdaj boli?« | »Kako je bilo?« |
| Kaj šteje | vsak trenutek, sešteto skozi čas | vrh, konec, pomembne spremembe |
| Trajanje | šteje v celoti | skoraj ne šteje |
| Kdo se odloča | ne | **da** |
| Merjenje | vzorčenje izkušenj, DRM | vprašanja o oceni, spomini |

([[study/thinking-fast-and-slow/chapters/35-two-selves|35.]] in [[study/thinking-fast-and-slow/chapters/36-life-story|36. pogl.]])

## Model: bolečina, ki jo doživiš, in bolečina, ki si jo zapomniš

Simulacija je ponazoritev (po Redelmeierju in Kahnemanu, 1996): bolečina narašča do vrha pri 60 % glavnega posega, nato se spusti do bolečine ob koncu; neobvezen **rep** dodaja minute pojemajoče bolečine.

- **Skupna doživeta bolečina** = ploščina pod krivuljo (bolečina × minute).
- **Zapomnjena bolečina** = (najhujša bolečina + bolečina ob koncu) / 2; trajanje ni vključeno.

**Bolnik A (privzeto: 8 minut, konča se blizu vrha):** skupna bolečina **43,2**, zapomnjena **7,5**.

<!-- auto:bot:peakend:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Dva jaza: kaj doživiš in kaj si zapomniš"
  x-axis "minute" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 8
  line [0, 2.5, 5, 7.5, 7.63, 7.16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [0, 2.5, 5, 7.5, 7.81, 7.58, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51]
```

*Črte: modra = Bolečina v tem trenutku (doživljajoči jaz) · oranžna = Zapomnjena bolečina (vrh in konec)*
<!-- /auto:bot:peakend:baseline -->

**Bolnik B (istih 8 minut + 10 minut pojemajoče bolečine):** skupna bolečina **83,2** (skoraj dvakrat več), zapomnjena pa **4,5**. Zapomnjeni jaz bi izbral daljšo, hujšo izkušnjo.

<!-- auto:bot:peakend:tail -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Dva jaza: kaj doživiš in kaj si zapomniš"
  x-axis "minute" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 8
  line [0, 2.5, 5, 7.5, 7.63, 7.16, 6.4, 5.5, 4.6, 3.7, 2.8, 1.9, 1, 0, 0, 0, 0, 0, 0, 0, 0]
  line [0, 2.5, 5, 7.5, 7.81, 7.58, 7.2, 6.75, 6.3, 5.85, 5.4, 4.95, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51]
```

*Črte: modra = Bolečina v tem trenutku (doživljajoči jaz) · oranžna = Zapomnjena bolečina (vrh in konec)*
<!-- /auto:bot:peakend:tail -->

**Druge nastavitve:** podvojena dolžina (16 minut) podvoji skupno bolečino na **86,4**, zapomnjena ostane **7,5** (zanemarjanje trajanja). Nižja bolečina ob koncu (2) zmanjša skupno le na **35,2**, zapomnjeno pa na **5**.

> [!sim] peakend

## Kje se kaže

| Primer | Doživljajoči jaz | Zapomnjeni jaz |
|---|---|---|
| kolonoskopija (A proti B) | B je trpel več | B se spominja manj bolečine |
| hladna roka (60 s proti 90 s) | daljši je hujši | daljši izbran za ponovitev |
| simfonija s škripanjem na koncu | 40 minut užitka | »uničena izkušnja« |
| Jenino življenje (30 ali 35 let) | 5 dodatnih prijetnih let | slabša ocena življenja |
| počitnice | dnevi doživetij | fotografije in zgodbe |

## Praktične posledice

1. **Konci štejejo:** pri nastopih, srečanjih, storitvah in počitnicah poskrbi za dober konec.
2. **Pri odločitvah o izkušnjah** vprašaj, katerega jaza vprašaš: »kako se bom spominjal?« ali »kako bom preživljal čas?«
3. **Bolečina, ki se konča blažje**, je v spominu manjša; to lahko pomaga pri medicinskih posegih (etično vprašanje).

## Analiza

**Meje pravila.** Pravilo vrha in konca dobro napoveduje oceno kratkih, enotnih epizod (bolečina, filmi), slabše pa dolgih in raznolikih (cele počitnice, službe). *(ozadje)*

**Ne gre za izbiro enega jaza.** Kahneman ne trdi, da je doživljajoči jaz »pravi«; ljudje cenijo spomine in zgodbe. Vprašanje je, kako ju uravnotežiti v osebnih odločitvah in javnih politikah. *(Claudova ocena)*

## Vprašanja za samopreverjanje

> [!question]- Kakšna je v modelu skupna in zapomnjena bolečina bolnika B v primerjavi z A?
> Skupna je skoraj dvakrat večja (83,2 proti 43,2), zapomnjena pa manjša (4,5 proti 7,5).

> [!question]- Kateri jaz sprejema odločitve?
> Zapomnjeni jaz; zato izbiramo po spominih, ne po izkušnjah.

> [!question]- Kaj se v modelu zgodi z zapomnjeno bolečino, če podvojimo trajanje?
> Ostane enaka (7,5), ker trajanje ne vstopi v spomin.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/concepts/experienced-well-being|doživeto blagostanje]], [[study/thinking-fast-and-slow/biases/focusing-illusion|iluzija osredotočenja]].
- **Vodiči:** [[study/think-faster-talk-smarter/index|Hitreje misli, pametneje govori]] (konec nastopa).

## Zanesljivost

**Visoka** za pojav; model je ponazoritev.
