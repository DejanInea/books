---
type: "cheat-sheet"
title: "Plonk listek"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: null
lang: "sl"
confidence: "high"
tags: ["plonk-listek", "povzetek"]
updated: "2026-12-15"
---
# Plonk listek: *Več razumnosti* na eni strani

> [!abstract] Vsa knjiga v enem stavku
> Ljudje imamo dobre intuicije za svet, v katerem smo se razvili, a za abstraktne, statistične in politično nabite odločitve potrebujemo normativna orodja (logiko, verjetnost, teorijo odločanja in iger, vzročno sklepanje) in ustanove, ki nagrajujejo resnico.

## 1. Sedem orodij v sedmih vrsticah

- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/formal-logic|Logika]]**: veljavnost je stvar oblike, ne verjetnosti zaključka. Če P → Q in ne Q, potem ne P.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability|Verjetnost]]**: P(A | B) ≠ P(B | A). Povezave A in B niso naključje, če jih iščeš po dejstvu.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayes]]**: posteriorne obeti = prior obeti × razmerje verjetij. Začni pri osnovni stopnji.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility|Odločanje]]**: tehtaj koristnost z verjetnostjo; preveri, ali te premika okvir ali referenčna točka.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection|Zaznavanje signala]]**: občutljivost (d′) in kriterij (c) sta ločena; kriterij postavi glede na osnovno stopnjo in ceno napak.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/game-theory|Teorija iger]]**: najboljša poteza je odvisna od drugih; ponavljanje, ugled in ustanove spremenijo dilemo v sodelovanje.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation|Vzročnost]]**: korelacija + izključen motilec + pravilna smer + (idealno) randomizacija.

## 2. Napaka → popravek

| Napaka | Prepoznaš jo po … | Popravek |
|---|---|---|
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect\|zanemarjanje osnovne stopnje]] | »test je 90-% zanesljiv, torej sem bolan« | naravne frekvence: od 1000 ljudi … |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic\|razpoložljivost]] | strah pred letenjem po strmoglavljenju | poišči številke, ne zgodbe |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy\|zmota konjunkcije]] | podrobnejša zgodba se zdi verjetnejša | P(A in B) ≤ P(A); štej |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy\|hazarderjeva zmota]] | »zdaj je pa na vrsti …« | neodvisni dogodki nimajo spomina |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter\|teksaški ostrostrelec]] | vzorec, najden po dejstvu | vnaprej napovej, nato preveri |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/belief-bias\|pristranskost prepričanj]] | »sklep je resničen, torej je argument dober« | zamenjaj vsebino s simboli |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/informal-fallacies\|neformalne zmote]] | napad na osebo, slamnati mož | odgovori na najmočnejšo različico |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/framing-effect\|uokvirjanje]] | »reši 200« proti »umre 400« | preoblikuj v drug okvir in primerjaj |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/sunk-cost-fallacy\|utopljeni stroški]] | »preveč sem že vložil« | odloči se le po prihodnjih stroških in koristih |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy\|regresijska zmota]] | izboljšanje po skrajnem rezultatu | kontrolna skupina iz istih skrajnosti |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/myside-bias\|pristranskost v prid svoji strani]] | dokaz strožje sodiš, ker ti ni všeč | preizkus zamenjave strani; argumentiraj nasprotno stališče |

## 3. Osem orodij na spletni strani

| Orodje | Kaj pokaže | Kje |
|---|---|---|
| `bayes` | kako osnovna stopnja odloči posteriorno verjetnost | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule\|Bayesovo pravilo]] |
| `montyhall` | zakaj zamenjava vrat podvoji možnost (in pri 10 vratih) | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability\|pogojna verjetnost]] |
| `wason` | da iščemo potrditev, ne ovržbe | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/wason-selection-task\|Wasonova naloga]] |
| `risk` | pričakovana vrednost, koristnost in teorija obetov na istih loterijah | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory\|teorija obetov]] |
| `signal` | kako osnovna stopnja in cena napak premakneta optimalni kriterij | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection\|zaznavanje signala]] |
| `dilemma` | turnir in evolucija strategij; kdaj zmaga milo za drago | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prisoners-dilemma\|zapornikova dilema]] |
| `regression` | regresija proti povprečju brez kakršnega koli vzroka | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean\|regresija proti povprečju]] |
| `confounder` | naivna, prilagojena in randomizirana ocena učinka | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding\|motilne spremenljivke]] |

## 4. Števila, ki si jih velja zapomniti

- **Mamografija** (pribl.): od 1000 žensk jih ima 10 raka; test zazna 9, lažno pozitivnih je ~89 → pozitiven izvid pomeni le ~9 %. *(ozadje)*
- **Teorija obetov**: izgube bolijo ~2,25-krat bolj (λ); majhne verjetnosti so precenjene.
- **20 testov pri p < 0,05** brez učinka: 1 − 0,95²⁰ ≈ **64 %** možnosti vsaj enega »značilnega« izida.
- **Regresija**: pri korelaciji r je pričakovani naslednji rezultat r-krat tako daleč od povprečja kot prvi.

## 5. Deset vprašanj za vsako trditev

1. Kakšna je **osnovna stopnja**?
2. Kolikšna je verjetnost tega dokaza, **če trditev ni resnična**?
3. Je bil vzorec **napovedan vnaprej** ali najden po dejstvu?
4. Ali gre za **skrajni** izid, ki bo regresiral?
5. Kateri **tretji dejavnik** bi lahko povzročil oboje?
6. Kakšna je **cena** obeh vrst napak (lažni alarm, zgrešitev)?
7. Ali me premika **okvir** (dobiček/izguba) ali že vloženo?
8. Kaj bi si mislil, če bi isti dokaz podpiral **drugo stran**?
9. Ali je to prepričanje iz **cone resničnosti** ali **mitologije**?
10. Katera **ustanova** (znanost, sodišče, preverjanje dejstev) je to že preverila?

## Zanesljivost

**Visoka** za orodja in pravila (standardna teorija); števila so ilustrativna.
