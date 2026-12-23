---
type: "concept"
title: "Informacijska teorija staranja"
book: "lifespan-why-we-ageand-why-we"
chapter: 1
lang: "sl"
confidence: "medium"
tags: ["pojem", "informacijska-teorija", "epigenetika", "simulacija"]
updated: "2026-12-23"
---
# Informacijska teorija staranja (*information theory of aging*)

## Opredelitev

Sinclairjeva **informacijska teorija staranja** pravi, da se staramo, ker celice izgubljajo **analogno informacijo** epigenoma (kateri geni naj bodo vključeni), medtem ko **digitalna informacija** (zaporedje DNK) ostaja večinoma nedotaknjena ([[study/lifespan-why-we-ageand-why-we/chapters/01-viva-primordium|1. pogl.]], [[study/lifespan-why-we-ageand-why-we/chapters/02-demented-pianist|2. pogl.]]). Glavni vir šuma so popravila prelomov DNK: dejavniki kromatina (sirtuini) zapustijo svoja mesta, da pomagajo pri popravilu, in se ne vrnejo vedno. Sinclair to imenuje premeščanje kromatinskih modifikatorjev (*RCM, relocalization of chromatin modifiers*; Oberdoerffer in sod., *Cell* 2008 *(ozadje)*).

**Prispodoba.** Genom je glasba, zapisana na DVD-ju; epigenom je bralnik. S staranjem se DVD opraska in bralnik preskakuje; glasba je še vedno tam, le prebrati je ne moremo. Če je to res, bi morala obstajati **varnostna kopija** in **polirka**, ki odstrani praske ([[study/lifespan-why-we-ageand-why-we/concepts/partial-reprogramming|reprogramiranje]]).

## Simulacija: izguba in obnova epigenetskega signala

> [!sim] epigenome

Model je **ponazoritven** (Claudov, ne Sinclairjev): epigenetska informacija se zmanjšuje sorazmerno s pogostostjo prelomov DNK, izguba se s starostjo pospešuje (padec NAD⁺), reprogramiranje pa signal vleče nazaj proti mladostnemu vzorcu. »Epigenetska starost« pove, pri kateri starosti ima nezdravljen človek enako količino informacije.

**Privzeto:** signal pade na **70 %** pri 50 letih in se do 80. leta **razpolovi**.

<!-- auto:bot:epigenome:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Informacijska teorija staranja: izguba epigenetskega signala"
  x-axis "starost (leta)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 97.7, 95.2, 92.6, 89.7, 86.8, 83.6, 80.4, 77.1, 73.7, 70.3, 66.9, 63.5, 60, 56.6, 53.3, 50, 46.8, 43.7, 40.6, 37.7]
  line [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
```

*Črte: modra = Epigenetska informacija (% mladosti) · oranžna = Epigenetska starost (leta)*
<!-- /auto:bot:epigenome:baseline -->

**Miši ICE (prelomi × 1,5):** isti geni, več prelomov. Pri 50 letih je epigenetska starost že **66,5**, pri 80 pa **104**: staranje se pospeši brez mutacij ([[study/lifespan-why-we-ageand-why-we/studies/ice-mice|miši ICE]]).

<!-- auto:bot:epigenome:ice -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Informacijska teorija staranja: izguba epigenetskega signala"
  x-axis "starost (leta)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 200
  line [100, 96.6, 93, 89.1, 85, 80.8, 76.5, 72.1, 67.7, 63.3, 59, 54.7, 50.5, 46.5, 42.6, 38.9, 35.4, 32, 28.9, 25.9, 23.2]
  line [0, 7.3, 14.3, 21.1, 27.8, 34.4, 40.9, 47.4, 53.8, 60.2, 66.5, 72.9, 79.2, 85.4, 91.7, 98, 104, 110, 117, 123, 129]
```

*Črte: modra = Epigenetska informacija (% mladosti) · oranžna = Epigenetska starost (leta)*
<!-- /auto:bot:epigenome:ice -->

**Reprogramiranje od 50. leta (moč 0,05):** epigenetska starost pade s 50 na **41,6** do 60. leta in se ustali pri okoli **37–38** let.

<!-- auto:bot:epigenome:reprogram -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Informacijska teorija staranja: izguba epigenetskega signala"
  x-axis "starost (leta)" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 97.7, 95.2, 92.6, 89.7, 86.8, 83.6, 80.4, 77.1, 73.7, 70.3, 73.7, 76, 77.5, 78.5, 79, 79.2, 79.1, 78.9, 78.6, 78.2]
  line [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 45.1, 41.6, 39.4, 37.9, 37.2, 36.9, 36.9, 37.3, 37.8, 38.4]
```

*Črte: modra = Epigenetska informacija (% mladosti) · oranžna = Epigenetska starost (leta)*
<!-- /auto:bot:epigenome:reprogram -->

**Poskusi še:** boljša obnova po popravilu (30 %) brez reprogramiranja da pri 80 letih epigenetsko starost **62,8**: upočasnitev pomaga, nazaj pa uro zavrti le ponastavitev.

## Analiza

**Shannon.** Claude Shannon je leta 1948 pokazal, da lahko sporočilo zanesljivo prenesemo po šumnem kanalu, če imamo **redundanco** in **opazovalca**, ki popravlja napake *(ozadje)*. Sinclair to prenese na biologijo: celice imajo redundanco (varnostno kopijo epigenoma), manjka jim le opazovalec. To je duhovita analogija, a ne dokaz; ne vemo, kje bi bila »varnostna kopija« fizično shranjena (morda v vzorcih metilacije, ki jih preberejo encimi TET) *(ozadje)*. *(Claudova ocena)*

**Življenje kot informacija.** Sara Walker v *Life as No One Knows It* opredeli življenje kot informacijo, ki se ohranja in kopiči skozi čas; staranje bi bilo v tem okviru lokalna izguba informacije v organizmu ([[books/life-as-no-one-knows-it|Life as No One Knows It]]). *(Claudova povezava)*

**Preverljivost.** Teorija daje jasne napovedi: (1) več prelomov DNK brez mutacij bi moralo pospešiti staranje (miši ICE, 2023: potrjeno pri miših); (2) ponastavitev epigenoma bi morala obrniti znake staranja (delno potrjeno pri miših); (3) epigenetske ure bi morale meriti biološko starost (potrjeno kot korelacija). Kar ni dokazano: da je to **glavni** mehanizem staranja pri ljudeh. *(Claudova ocena)*

> [!contradiction] Mutacije ali epigenom?
> Klasična **teorija somatskih mutacij** pravi, da se staramo zaradi kopičenja mutacij v DNK. Sinclair odgovarja, da klonirane živali iz starih celic (ovca Dolly) in reprogramirane celice dokazujejo, da digitalna informacija ostaja uporabna. Kritiki odgovarjajo, da kloniranje uspe redko in da mutacije v nekaterih tkivih (npr. klonska hematopoeza) jasno prispevajo k bolezni. *(ozadje)*

## Vprašanja za samopreverjanje

> [!question]- Kaj je glavni vir epigenetskega šuma po informacijski teoriji staranja?
> Popravila prelomov DNK: kromatinski dejavniki (sirtuini) zapustijo svoja mesta in se ne vrnejo vedno (premeščanje kromatinskih modifikatorjev, RCM).

> [!question]- Kaj pokaže scenarij z mišmi ICE v simulaciji?
> Da več prelomov DNK pri enakih genih pospeši epigenetsko staranje: pri 50 letih je epigenetska starost že 66,5.

> [!question]- Zakaj upočasnitev izgube v simulaciji ne zavrti ure nazaj, reprogramiranje pa jo?
> Ker upočasnitev le zmanjša hitrost izgube, informacija pa še vedno pada; reprogramiranje signal vleče nazaj proti mladostnemu vzorcu (varnostni kopiji).

> [!question]- Kaj Shannonova teorija doda Sinclairjevi hipotezi?
> Idejo, da je šumno sporočilo mogoče obnoviti, če obstaja redundanca (varnostna kopija) in opazovalec, ki popravlja napake.

## Povezave

- **V tej knjigi:** [[study/lifespan-why-we-ageand-why-we/concepts/epigenetic-landscape|epigenetska pokrajina]], [[study/lifespan-why-we-ageand-why-we/studies/ice-mice|miši ICE]], [[study/lifespan-why-we-ageand-why-we/concepts/partial-reprogramming|delno reprogramiranje]].
- **Knjižnica in vodiči:** [[books/life-as-no-one-knows-it|Life as No One Knows It]] (Walker), [[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] (Meadows).

## Zanesljivost

**Srednja.** Teorija in prispodoba sta iz knjige; RCM in Shannon sta ozadje; simulacija je Claudova ponazoritev, ne prilagojena podatkom.
