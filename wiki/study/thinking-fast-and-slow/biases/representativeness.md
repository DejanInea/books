---
type: "bias"
title: "Reprezentativnost in zanemarjanje osnovnih verjetnosti"
book: "thinking-fast-and-slow"
chapter: 14
lang: "sl"
confidence: "high"
tags: ["napaka-mišljenja", "reprezentativnost", "osnovne-verjetnosti", "stereotipi", "bayes"]
updated: "2026-12-23"
---
# Reprezentativnost in zanemarjanje osnovnih verjetnosti (*Representativeness, base-rate neglect*)

## Definicija

**Hevristika reprezentativnosti:** verjetnost, da primer spada v kategorijo, presojamo po tem, kako zelo je **podoben** tipičnemu predstavniku (stereotipu) te kategorije ([[study/thinking-fast-and-slow/chapters/14-tom-w|14. pogl.]]). Pri tem zanemarimo **osnovno verjetnost** (*base rate*), tj. kako velika je kategorija, in **kakovost dokazov**.

## Tom W. v treh nalogah

| Naloga | Vprašanje | Na kaj se oprejo odgovori |
|---|---|---|
| Osnovne verjetnosti | Kolikšen delež študentov je v kateri smeri? | na znanje o velikosti smeri |
| Podobnost | Kako podoben je Tom tipičnemu študentu smeri? | na stereotip |
| Napoved | Kako verjetno Tom študira to smer? | **skoraj enako kot podobnost** |

Ujemanje tretje in druge naloge pokaže **zamenjavo**: vprašanje o verjetnosti zamenja lažje vprašanje o podobnosti (→ [[study/thinking-fast-and-slow/concepts/substitution|zamenjava vprašanja]]).

## Kdaj reprezentativnost deluje in kdaj ne

Stereotipi so pogosto **delno točni**: ljudje, ki se vedejo prijazno, so res pogosteje prijazni; visoki vitki športniki res pogosteje igrajo košarko. Težave nastanejo, ko:
1. je osnovna verjetnost zelo nizka ali visoka (malo študentov računalništva, veliko ljudi brez diplome v podzemni),
2. so dokazi nezanesljivi (opis Toma iz projekcijskih testov).

## Bayesova disciplina

1. **Začni pri osnovni verjetnosti.** Kakšen je delež kategorije v populaciji?
2. **Dvomi o dokazih.** Kako diagnostičen je opis? Če je šibek, se od osnovne verjetnosti premakni le malo.

Bayesovo pravilo: posteriorne obeti = apriorni obeti × razmerje verodostojnosti (*likelihood ratio*). → [[study/thinking-fast-and-slow/studies/cab-problem|problem taksijev]]

**Pomoč pri pravilnem sklepanju.** Ko so udeležence pozvali, naj »razmišljajo kot statistik«, ali ko so se namrščili (napor sistema 2), so osnovne verjetnosti bolj upoštevali (⚠️ preveri podrobnosti poskusa z mrščenjem v knjigi).

## Analiza

**Gigerenzerjeva kritika.** Gerd Gigerenzer trdi, da zanemarjanje osnovnih verjetnosti večinoma izgine, ko podatke podamo kot **naravne frekvence** (»od 1000 ljudi …«) namesto verjetnosti. To ne izpodbija Kahnemanovih rezultatov, a pokaže, da je napaka deloma posledica oblike podatkov. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies|naravne frekvence]] *(ozadje)*

**Prepovedane osnovne verjetnosti.** Pinker opozarja na moralno plat: osnovne verjetnosti o skupinah ljudi lahko statistično izboljšajo napovedi, a jih iz etičnih razlogov ne uporabimo. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates|prepovedane osnovne verjetnosti]] *(Claudova povezava)*

## Vprašanja za samopreverjanje

> [!question]- Kaj pokaže ujemanje med razvrstitvami po podobnosti in po verjetnosti pri Tomu W.?
> Da ljudje vprašanje o verjetnosti zamenjajo z vprašanjem o podobnosti in prezrejo osnovne verjetnosti.

> [!question]- Katera dva koraka sestavljata Kahnemanovo Bayesovo disciplino?
> Sidrati presojo v osnovni verjetnosti in dvomiti o diagnostični vrednosti dokazov.

> [!question]- Kdaj je reprezentativnost najbolj zavajajoča?
> Ko je osnovna verjetnost zelo nizka ali visoka in ko so dokazi nezanesljivi.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/biases/linda|problem Linde]], [[study/thinking-fast-and-slow/studies/cab-problem|problem taksijev]], [[study/thinking-fast-and-slow/biases/wysiati|WYSIATI]].
- **Vodiči:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect|Zanemarjanje osnovnih verjetnosti]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]] (Pinker).

## Zanesljivost

**Visoka.** Zanemarjanje osnovnih verjetnosti je dobro potrjeno; obseg je odvisen od oblike podatkov.
