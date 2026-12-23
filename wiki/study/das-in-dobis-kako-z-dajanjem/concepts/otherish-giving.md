---
type: "concept"
title: "Preudarno in nesebično dajanje"
book: "das-in-dobis-kako-z-dajanjem"
chapter: 6
lang: "sl"
confidence: "medium"
tags: ["pojem", "izgorelost", "preudarno-dajanje", "simulacija"]
updated: "2026-12-23"
---
# Preudarno in nesebično dajanje (*otherish* in *selfless giving*)

## Definicija

Grant uvede dve neodvisni razsežnosti: **skrb za druge** in **skrb zase** ([[study/das-in-dobis-kako-z-dajanjem/chapters/06-motivation|6. pogl.]]). Tako dobimo štiri drže:

| | Nizka skrb zase | Visoka skrb zase |
|---|---|---|
| **Visoka skrb za druge** | **Nesebični dajalec** (*selfless*): izgori, izkoriščajo ga | **Preudarni dajalec** (*otherish*): ostane na vrhu |
| **Nizka skrb za druge** | Apatija | **Jemalec**: sebični interes |

Preudarni dajalec ni »manj« dajalec: Grant zapiše, da preudarni dajalci **dajo več** kot nesebični, ker zdržijo dlje (*vir: povzetek na ethicalsystems.org*). Izraz *otherish* je Grantova besedna igra (nasprotje *selfish*, a ne *selfless*). V psihologiji je nesebičnosti blizu pojem **nenadzorovane skupnosti** (*unmitigated communion*: skrb za druge na lastno škodo), ki je povezan s slabšim zdravjem *(ozadje: Fritz in Helgeson)*.

## Simulacija: energija in pomoč, ki jo res daš

> [!sim] burnout

Model je **ponazoritven** (Claudova formalizacija, ne Grantova). **Energija** E (0–100) je zaloga:
- **pritok počitka:** 0,1 · (0,3 + 0,7 · skrb zase) · (100 − E);
- **pomočnikova evforija:** 0,6 · učinek · min(ure, 6), ko vidiš, kaj tvoja pomoč spremeni;
- **odtok:** 0,8 · ure · (1 − 0,5 · učinek) · E/100.

**Pomoč, ki jo res daš** = ure × E/100: utrujen dajalec ima ure, ne pa učinkovitosti.

**Privzeto (10 ur na teden, malo vidnega učinka, pretežno nesebično):** energija pade pod 50 do **11. tedna** in se ustali okoli **40**; od 10 ur jih šteje le okoli **4**.

<!-- auto:bot:burnout:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Nesebično ali preudarno dajanje: energija in pomoč, ki jo res daš"
  x-axis "tedni" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "Energija" 0 --> 80
  line [80, 69.1, 61.2, 55.4, 51.2, 48.1, 45.8, 44.1, 42.9, 42.1, 41.4, 40.9, 40.6, 40.3, 40.2, 40, 39.9, 39.9, 39.8, 39.8, 39.7]
```

*Črte: modra = Energija*
<!-- /auto:bot:burnout:baseline -->

**Preudarno (skrb zase 0,6, viden učinek 0,8), enakih 10 ur:** energija zraste na **84**, pomoč na **8,4** ure. Dajanje daje energijo.

<!-- auto:bot:burnout:otherish -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Nesebično ali preudarno dajanje: energija in pomoč, ki jo res daš"
  x-axis "tedni" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "Energija" 0 --> 90
  line [80, 81.1, 81.9, 82.4, 82.9, 83.2, 83.4, 83.6, 83.7, 83.8, 83.8, 83.9, 83.9, 83.9, 84, 84, 84, 84, 84, 84, 84]
```

*Črte: modra = Energija*
<!-- /auto:bot:burnout:otherish -->

**Poskusi:**
- Le učinek na 0,8 (skrb zase ostane 0,2): energija ostane pri **79**, pomoč **7,9** ure. **Viden učinek je močnejši vzvod kot manj ur.**
- Podvoji ure na 20 pri privzetih nastavitvah: energija pade na **24**, pomoč (**4,9** ure) je komaj večja kot pri 10. Skrajšaj na 4 ure: energija **63**, pomoč **2,5**.
- Le skrb zase na 0,8 (učinek 0,1): energija **55**, pomoč **5,5**: pomaga, a manj kot viden učinek.

## Kaj model pove (in česa ne)

| Model pokaže | Model ne pokaže |
|---|---|
| Ure niso pomoč: utrujen dajalec da manj, kot se zdi | Razlike med vrstami dajanja (mentorstvo, delo, družina) |
| **Viden učinek** je pritok, ne le olajšanje | Da bi bila skrb zase dovolj brez učinka |
| Več ur nad pragom skoraj ne poveča pomoči | Dolgoročne izgorelosti (model se ustali, ne zlomi) |

*(Claudova ocena)*

## Analiza

**Zakaj preudarni dajo več.** Ker zdržijo: nesebični dajalec da veliko na začetku in nato izgori ali se umakne; preudarni dajalec da manj na uro, a več let. Simulacija to pokaže kot razliko med **urami** in **dejansko pomočjo**. *(Claudova ocena)*

**Povezava s Hidden Potential in Thinking in Systems.** Isti vzorec kot pri [[study/hidden-potential-the-science-of-achieving/concepts/harmonious-passion|obsesivni in harmonični vadbi]]: zaloga utrujenosti z zamikom poje učinkovitost. V jeziku sistemov gre za [[study/thinking-in-systems-a-primer/concepts/stock|zalogo]], katere odtok je odvisen od njene ravni. *(Claudova povezava)*

## Vprašanja za samopreverjanje

> [!question]- Katere štiri drže nastanejo iz skrbi za druge in skrbi zase?
> Nesebični dajalec (visoka za druge, nizka zase), preudarni dajalec (visoka za oboje), jemalec (nizka za druge, visoka zase) in apatija (nizka za oboje).

> [!question]- Zakaj preudarni dajalci dajo več kot nesebični?
> Ker zdržijo: ne izgorijo, zato je njihova skupna pomoč skozi čas večja.

> [!question]- Kaj simulacija pokaže o učinku vidnega učinka v primerjavi z manj urami?
> Viden učinek (energija ostane pri 79 ob 10 urah) varuje bolj kot krajše ure; podvojitev ur skoraj ne poveča dejanske pomoči.

## Povezave

- **V tej knjigi:** [[study/das-in-dobis-kako-z-dajanjem/studies/impact-contact|stik z upravičenci]], [[study/das-in-dobis-kako-z-dajanjem/practices/hundred-hour-rule|pravilo 100 ur]], [[study/das-in-dobis-kako-z-dajanjem/concepts/success-ladder|lestvica uspeha]].
- **Vodiči:** [[study/hidden-potential-the-science-of-achieving/concepts/harmonious-passion|Harmonična in obsesivna strast]] (Hidden Potential).

## Zanesljivost

**Srednja.** Razlikovanje in citata sta iz povzetka; model in številke so Claudova ponazoritev.
