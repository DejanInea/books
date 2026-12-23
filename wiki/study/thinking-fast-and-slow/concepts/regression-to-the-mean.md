---
type: "concept"
title: "Regresija k povprečju"
book: "thinking-fast-and-slow"
chapter: 17
lang: "sl"
confidence: "high"
tags: ["pojem", "regresija", "korelacija", "naključje", "statistika"]
updated: "2026-12-23"
---
# Regresija k povprečju (*Regression to the mean*)

## Definicija

Kadar dve meri nista popolnoma povezani (korelacija r < 1), so pri skrajnih vrednostih ene mere vrednosti druge **v povprečju bližje povprečju** ([[study/thinking-fast-and-slow/chapters/17-regression|17. pogl.]]). Regresija ni sila in nima vzroka; je posledica tega, da rezultat sestavljata trajen dejavnik (talent) in prehoden dejavnik (sreča).

## Matematika

Za standardizirane mere (z-vrednosti) je najboljša napoved druge mere:

**ẑ₂ = r × z₁**

| Korelacija r | Prvi rezultat z₁ = +2 | Napoved z₂ | Regresija |
|---|---|---|---|
| 1 | +2 | +2 | ni je (le talent) |
| 0,5 | +2 | +1 | polovična |
| 0 | +2 | 0 | popolna (le sreča) |

**Talent in sreča.** Če je rezultat = talent + sreča in sta oba enako razpršena, je r = 0,5: skupina z najboljšimi rezultati je imela povprečno več talenta **in** več sreče; sreča se drugič ne ponovi.

## Kje se pokaže

| Primer | Napačna vzročna razlaga | Regresija |
|---|---|---|
| inštruktorji letenja | kazen deluje, pohvala škodi | po skrajni izvedbi sledi povprečnejša |
| golf, 2. dan | pritisk, samozadovoljstvo | sreča prvega dne se ne ponovi |
| naslovnica *Sports Illustrated* | »prekletstvo« | na naslovnico prideš po izjemni sezoni |
| depresivni otroci in pijača | pijača zdravi | skrajni primeri se izboljšajo sami |
| inteligentne ženske in možje | zgodbe o izbiri partnerja | nepopolna korelacija med partnerjema |

## Preizkusi sam

Izberi zgornjih 10 % in poglej njihov drugi rezultat; nato nastavi korelacijo na 1 in na 0.

> [!sim] regression

## Kako se ubraniti

1. Ob izboljšanju ali poslabšanju po skrajnem rezultatu najprej pomisli na regresijo.
2. Za vsak ukrep na skrajnih primerih zahtevaj **kontrolno skupino**.
3. Napovedi delaj regresivne (→ [[study/thinking-fast-and-slow/practices/corrected-prediction|popravljanje napovedi]]).

## Analiza

**Zakaj jo je tako težko videti.** Sistem 1 vsako spremembo razloži z vzrokom; regresija nima vzroka, zato zanjo ni zgodbe. Tudi strokovnjaki jo pogosto spregledajo: Galton je potreboval leta, da jo je razumel, in še danes se pojavlja v ocenah politik, zdravljenj in vodij. *(Claudova ocena)*

**Regresija v sistemih.** Pri ocenjevanju ukrepov (npr. več policije na kriznih točkah) je regresija pogost vir navideznih uspehov: ukrepamo tam, kjer je bilo leto izjemno slabo. *(Claudova povezava)*

## Vprašanja za samopreverjanje

> [!question]- Kakšna je najboljša napoved drugega rezultata, če je prvi z₁ = +2 in korelacija 0,5?
> z₂ = r × z₁ = +1.

> [!question]- Zakaj pri popolni korelaciji regresije ni?
> Ker rezultat določa le trajen dejavnik, sreče ni; drugi rezultat je enak prvemu.

> [!question]- Kaj ima skupno »prekletstvo naslovnice« in izboljšanje po zdravljenju skrajnih primerov?
> Oboje je lahko le regresija k povprečju: izbor po skrajnem rezultatu, ki mu sledi povprečnejši.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/practices/corrected-prediction|popravljanje napovedi]], [[study/thinking-fast-and-slow/biases/law-of-small-numbers|zakon malih števil]].
- **Vodiči:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean|Regresija k povprečju]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy|Regresijska zmota]] (Pinker).

## Zanesljivost

**Visoka.** Statistično dejstvo.
