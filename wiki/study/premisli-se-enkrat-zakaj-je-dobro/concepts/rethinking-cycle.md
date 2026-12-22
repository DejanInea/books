---
type: "concept"
title: "Krog ponovnega premisleka in krog pretirane samozavesti"
book: "premisli-se-enkrat-zakaj-je-dobro"
chapter: 1
lang: "sl"
confidence: "medium"
tags: ["pojem", "krogi", "povratna-zanka", "simulacija"]
updated: "2026-12-22"
---
# Krog ponovnega premisleka in krog pretirane samozavesti (*rethinking cycle*, *overconfidence cycle*)

## Definicija

Grant opiše dva samoohranjajoča se kroga ([[study/premisli-se-enkrat-zakaj-je-dobro/chapters/01-four-modes|1. pogl.]]):

- **Krog pretirane samozavesti:** **ponos** → **prepričanje** → **potrditvena pristranost** (iščemo, kar potrjuje) in **pristranost želja** (verjamemo, kar želimo) → **potrditev** → spet ponos.
- **Krog ponovnega premisleka:** **ponižnost** → **dvom** → **radovednost** → **odkritje** → spet ponižnost (vsako odkritje pokaže, koliko še ne vemo).

V jeziku sistemov sta oba **krepilni zanki** (R) (*reinforcing loops*): vsak obrat okrepi naslednjega ([[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|krepilna zanka]]). *(Claudova povezava)*

## Simulacija: ali tvoj pogled sledi svetu?

> [!sim] cycles

Model je **ponazoritven** (Claudova formalizacija, ne Grantova). Dve zalogi:
- **Prepričanost C** (0–1) raste s **potrjevanjem** iz okolja in pada z **navado dvoma**: pritok 0,1 · potrjevanje · (1 − C), odtok 0,1 · dvom · C. Ravnovesje je pri potrjevanje / (potrjevanje + dvom).
- **Pogled** se premika proti **resničnosti** s hitrostjo 0,3 · (1 − C) na mesec: bolj ko si prepričan, počasneje posodabljaš.

Resničnost je 20 in v 24. mesecu skoči na 80 (pomisli na BlackBerry, ko pride iPhone).

**Privzeto (pridigar: dvom 0,1, potrjevanje 0,8):** v stabilnih dveh letih se prepričanost dvigne na **84 %**. Ko se svet spremeni, se pogled plazi: do polovice poti (50) pride šele v **41. mesecu**, po petih letih je še pri **64**.

<!-- auto:bot:cycles:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Krog pretirane samozavesti ali krog ponovnega premisleka: ali tvoj pogled sledi svetu?"
  x-axis "meseci" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 80
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 27.6, 33.8, 39.1, 43.6, 47.4, 50.8, 53.7, 56.4, 58.7, 60.8, 62.7, 64.3]
```

*Črte: modra = Resničnost · oranžna = Tvoj pogled*
<!-- /auto:bot:cycles:baseline -->

**Način znanstvenika (dvom 0,8, potrjevanje 0,3):** prepričanost ostane okoli **29 %**. Pogled doseže 50 **tri mesece** po spremembi in 70 približno **osem mesecev** po njej; po petih letih se ujema z resničnostjo.

<!-- auto:bot:cycles:scientist -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Krog pretirane samozavesti ali krog ponovnega premisleka: ali tvoj pogled sledi svetu?"
  x-axis "meseci" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 80
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
  line [20, 20, 20, 20, 20, 20, 20, 20, 20, 48.5, 63.6, 71.4, 75.5, 77.7, 78.8, 79.4, 79.7, 79.8, 79.9, 80, 80]
```

*Črte: modra = Resničnost · oranžna = Tvoj pogled*
<!-- /auto:bot:cycles:scientist -->

**Poskusi:**
- Dvom pusti pri 0,1, potrjevanje nastavi na 0: pogled doseže 50 v 28. mesecu, skoraj tako hitro kot znanstvenik. **Izhod iz odmevne komore** je vzvod, enakovreden večjemu dvomu.
- Opazuj prvih 24 mesecev: oba načina sta videti enako pravilna. **Prav v stabilnem svetu se gradi prepričanost**, ki te pozneje zaslepi; to je BlackBerryjeva zgodba.

## Kaj model pove (in česa ne)

| Model pokaže | Model ne pokaže |
|---|---|
| Prepričanost je **zaloga**, ki se nabira v času in upočasni odziv | Da bi bil dvom vedno koristen: v stabilnem svetu ne prinese nič |
| Okolje (potrjevanje) je enako pomembno kot osebna drža (dvom) | Stroškov dvoma (počasnejše odločanje, neodločnost) |
| Napaka ni v tem, da se motiš, ampak da **zaostajaš** za spremembo | Da se resničnost spremeni skokovito; v praksi je signal pogosto šibek in šumen |

*(Claudova ocena)*

## Analiza

**Zakaj kroga, ne lastnosti.** Grantova poanta je, da samozavest in ponižnost nista stalni lastnosti, ampak **dinamiki**: vsak krog proizvaja pogoje za svoje nadaljevanje. Ponos vodi v izbiro virov, ki potrjujejo, potrditev pa hrani ponos. Zato je vstop v krog premisleka težak; potrebuješ zunanji sunek (izzivalno mrežo, neuspeh) ali namerno navado dvoma. *(Claudova ocena)*

**Bayesovo branje.** Prepričanost C v modelu ustreza **natančnosti predhodne domneve** (*prior precision*): zelo natančna domneva se ob novih dokazih komaj premakne. Racionalno je, da je prepričanost visoka, če je svet stabilen; iracionalno pa je, če je prepričanost višja od dejanske stabilnosti sveta. To je natančnejša formulacija Grantovega opozorila ([[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]]). *(Claudova povezava)*

**Meadowsova in zamiki.** Pogled, ki zaostaja za resničnostjo, je primer **zamika** v povratni zanki ([[study/thinking-in-systems-a-primer/concepts/delays|zamiki]]): odločitve se sprejemajo na podlagi zastarele slike sveta. *(Claudova povezava)*

## Vprašanja za samopreverjanje

> [!question]- Zakaj sta oba Grantova kroga krepilni zanki?
> Ker vsak obrat okrepi naslednjega: potrditev hrani ponos, ta vodi v še več iskanja potrditve; odkritje pokaže, koliko ne vemo, kar okrepi ponižnost in nov dvom.

> [!question]- Kaj je v simulaciji »cycles« prava napaka pridigarja?
> Ne to, da se moti v stabilnem svetu (takrat ima prav), ampak da prepričanost, zgrajena v stabilnem obdobju, upočasni posodabljanje, ko se svet spremeni.

> [!question]- Kateri dve vzvodi v modelu pospešita posodabljanje pogleda?
> Več navade dvoma in manj potrjevanja iz odmevne komore; oba znižata prepričanost.

## Povezave

- **V tej knjigi:** [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/four-modes|štirje načini]], [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/confident-humility|samozavestna ponižnost]], [[study/premisli-se-enkrat-zakaj-je-dobro/practices/challenge-network|izzivalna mreža]] (zunanji vir dvoma).
- **Vodiči:** [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|Uspeh za uspešne]] (Meadows), [[study/hidden-potential-the-science-of-achieving/concepts/backtracking|Korak nazaj]] (Hidden Potential: podoben model učne krivulje).

## Zanesljivost

**Srednja.** Postaje obeh krogov so iz knjige (več povzetkov); model in številke so Claudova ponazoritev.
