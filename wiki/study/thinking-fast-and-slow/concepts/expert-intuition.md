---
type: "concept"
title: "Kdaj lahko zaupamo intuiciji strokovnjakov"
book: "thinking-fast-and-slow"
chapter: 22
lang: "sl"
confidence: "high"
tags: ["pojem", "intuicija", "strokovnost", "povratna-informacija", "veljavnost"]
updated: "2026-12-23"
---
# Kdaj lahko zaupamo intuiciji strokovnjakov (*When expert intuition can be trusted*)

## Definicija

Intuicija je **prepoznavanje**: položaj da namig, ki odpre dostop do naučenih vzorcev v spominu (Simon). Kahneman in Klein (2009) sta se strinjala, da je intuitivna presoja veljavna, kadar sta izpolnjena dva pogoja ([[study/thinking-fast-and-slow/chapters/22-expert-intuition|22. pogl.]]):

1. **Pravilno okolje** (visoka veljavnost): obstajajo stabilni namigi, ki napovedujejo izid.
2. **Priložnost za učenje**: dolga praksa s **hitro in jasno povratno informacijo**.

## Model: znanje in samozavest

Simulacija je ponazoritev (ne Kahnemanov model): **znanje** (natančnost nad naključjem, 0–100) raste proti stropu 100 × veljavnost s hitrostjo, odvisno od povratne informacije; **samozavest** raste z izkušnjami proti 90, povratna informacija pa jo vleče proti dejanskemu znanju.

- znanje: d*S*/d*t* = 0,4 · *f* · (100 · *v* − *S*)
- samozavest: d*C*/d*t* = 0,15 · (90 − *C*) + 0,5 · *f* · (*S* − *C*)
- pretirana samozavest = max(0, *C* − *S*)

**Privzeto (gasilec ali šahist: veljavnost 0,9, povratna informacija 0,8):** po 5 letih je znanje **72**, samozavest **63**; po 20 letih sta obe pri **90**. Samozavest sledi znanju.

<!-- auto:bot:intuition:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Intuicija strokovnjakov: znanje in samozavest"
  x-axis "leta prakse" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "" 0 --> 90
  line [0, 24.8, 42.8, 55.8, 65.2, 72.1, 77, 80.6, 83.2, 85.1, 86.4, 87.4, 88.1, 88.6, 89, 89.3, 89.5, 89.6, 89.7, 89.8, 89.9]
  line [5, 17.6, 31.3, 44, 54.6, 63.2, 69.9, 75.1, 79, 81.9, 84.1, 85.7, 86.8, 87.7, 88.3, 88.8, 89.1, 89.4, 89.5, 89.7, 89.8]
```

*Črte: modra = Znanje (natančnost nad naključjem) · oranžna = Subjektivna samozavest*
<!-- /auto:bot:intuition:baseline -->

**Borzni analitik (veljavnost 0,1, povratna informacija 0,2):** znanje nikoli ne preseže **8**, samozavest pa zraste na **57**; po 20 letih je razlika **49** točk in še raste. To je iluzija veljavnosti v enem grafu.

<!-- auto:bot:intuition:stockpicker -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Intuicija strokovnjakov: znanje in samozavest"
  x-axis "leta prakse" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "" 0 --> 60
  line [0, 0.77, 1.48, 2.14, 2.74, 3.3, 3.82, 4.29, 4.73, 5.14, 5.51, 5.86, 6.18, 6.47, 6.74, 7, 7.23, 7.44, 7.64, 7.82, 7.99]
  line [5, 15.9, 24.5, 31.2, 36.5, 40.7, 43.9, 46.5, 48.6, 50.2, 51.6, 52.6, 53.5, 54.1, 54.7, 55.2, 55.5, 55.8, 56.1, 56.3, 56.5]
```

*Črte: modra = Znanje (natančnost nad naključjem) · oranžna = Subjektivna samozavest*
<!-- /auto:bot:intuition:stockpicker -->

**Predvidljiv svet, slaba povratna informacija (0,9 in 0,15):** znanje se uči počasi (**23** po 5 letih, **63** po 20), samozavest pa vmes prehiteva za do **23** točk (največ okoli 7. leta). **Nepredvidljiv svet, dobra povratna informacija (0,3 in 0,8):** znanje hitro doseže strop **30**, samozavest se ustali pri **46**.

> [!sim] intuition

## Kontrolni seznam: ali zaupati tej intuiciji?

| Vprašanje | Da → zaupaj bolj | Ne → zaupaj manj |
|---|---|---|
| Ali so izidi v tem okolju predvidljivi? | šah, gašenje požarov, anestezija | borza, politika, dolgoročne napovedi |
| Ali je strokovnjak dobil veliko hitre, jasne povratne informacije? | tisoči primerov z jasnim izidom | redek, zakasnjen ali dvoumen izid |
| Ali gre za del naloge, kjer se je učil? | prepoznavanje znanih položajev | nove vrste problemov |
| Ali je samozavest utemeljena z zgodovino natančnosti? | izmerjena natančnost | le občutek |

## Analiza

**Samozavest ni signal.** Ključno sporočilo: subjektivna samozavest je posledica koherentnosti in lahkotnosti, ne veljavnosti. Model to pokaže: samozavest raste z izkušnjami v vsakem okolju, znanje pa le v pravilnem. *(Claudova ocena)*

**Namerna vadba.** Pogoj hitre in jasne povratne informacije je jedro namerne vadbe (Ericsson), ki jo obravnava Adam Grant v *Skritem potencialu*. → [[study/hidden-potential-the-science-of-achieving/index|Skriti potencial]] *(Claudova povezava)*

**Prijazna in neprijazna okolja.** Hogarthova delitev (*kind / wicked*) je postala osnova za knjigo Davida Epsteina *Range* (2019), ki trdi, da specializacija koristi v prijaznih, širina pa v neprijaznih okoljih. *(ozadje)*

## Vprašanja za samopreverjanje

> [!question]- Zakaj samozavest v modelu raste tudi v okolju z nizko veljavnostjo?
> Ker samozavest raste z izkušnjami ne glede na okolje; le povratna informacija jo vleče proti dejanskemu znanju, ta pa je v takem okolju šibka.

> [!question]- Kaj se v modelu zgodi pri borznem analitiku po 20 letih?
> Znanje ostane okoli 8, samozavest zraste na 57; razlika okoli 49 točk še raste.

> [!question]- Katera dva pogoja sta po Kahnemanu in Kleinu potrebna za veljavno intuicijo?
> Pravilno, predvidljivo okolje in dolga praksa s hitro in jasno povratno informacijo.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/biases/illusion-of-validity|iluzija veljavnosti]], [[study/thinking-fast-and-slow/studies/meehl-formulas|Meehlove formule]], [[study/thinking-fast-and-slow/concepts/two-systems|sistema 1 in 2]].
- **Vodiči:** [[study/hidden-potential-the-science-of-achieving/index|Skriti potencial]], [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] (Misliti v sistemih).

## Zanesljivost

**Visoka** za okvir; model je ponazoritev, ne meritev.
