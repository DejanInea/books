---
type: "practice"
title: "Popravljanje intuitivnih napovedi"
book: "thinking-fast-and-slow"
chapter: 18
lang: "sl"
confidence: "high"
tags: ["praksa", "napovedi", "regresija", "korelacija"]
updated: "2026-12-23"
---
# Popravljanje intuitivnih napovedi (*Correcting intuitive predictions*)

## Zakaj

Intuitivne napovedi so **neregresivne**: sistem 1 z ujemanjem intenzivnosti preslika vtis o dokazu (»izjemen«) na lestvico izida (»izjemen izid«), kot da bi bil dokaz popolnoma zanesljiv ([[study/thinking-fast-and-slow/chapters/18-taming-predictions|18. pogl.]]).

## Postopek v štirih korakih

| Korak | Vprašanje | Julie |
|---|---|---|
| 1. Izhodišče | Kakšen je povprečni izid? | povprečna ocena 3,0 |
| 2. Intuicija | Kateri izid ustreza vtisu o dokazu? | 3,8 |
| 3. Korelacija | Kako močno dokaz napove izid? | r ≈ 0,3 |
| 4. Premik | izhodišče + r × (intuicija − izhodišče) | 3,0 + 0,3 × 0,8 = **3,24** |

**Primeri korelacij in premikov:**

| r | Napoved (izhodišče 3,0, intuicija 3,8) | Pomen |
|---|---|---|
| 1 | 3,8 | dokaz popolnoma zanesljiv |
| 0,5 | 3,4 | na pol poti |
| 0,3 | 3,24 | blizu izhodišča |
| 0 | 3,0 | dokaz nič ne pove |

## Delovni list

1. Kaj napovedujem? Katera je referenčna skupina?
2. Izhodišče (povprečje skupine): ……
3. Moja intuitivna napoved: ……
4. Kako dobro ta vrsta dokazov napove izid (0–1)? ……
5. Popravljena napoved = 2 + 4 × (3 − 2): ……
6. Ali imam razlog sprejeti skrajno napoved (npr. strošek, če zamudim izjemen primer)?

## Kdaj skrajna napoved

- **Tvegani kapital:** strošek, da zamudiš naslednji Google, je večji od stroška mnogih napačnih stav; neregresivne napovedi so lahko smiselne, če so zavestne.
- **Konzervativni bankir:** pri posojilih je napaka v drugo smer dražja; regresivna napoved je bistvena.

## Primerjava dveh kandidatov

Popravek zmanjša razliko med obetavnim in povprečnim kandidatom, a **ohrani vrstni red**. Za izbiro (kdo je boljši) popravek nič ne spremeni; za oceno izida (koliko bo boljši) je ključen.

## Analiza

**Ni povezave s pristranostjo napovedovalca.** Neregresivna napoved ni »optimistična«: napove skrajno slab izid prav tako kot skrajno dobrega. Popravek zmanjša napake v obe smeri. *(Claudova ocena)*

**Z vidika statistike.** Postopek je napoved iz linearne regresije s standardiziranimi spremenljivkami (ẑ = r × z); r ocenimo iz izkušenj ali podatkov. → [[study/thinking-fast-and-slow/concepts/regression-to-the-mean|regresija k povprečju]] *(ozadje)*

## Vprašanja za samopreverjanje

> [!question]- Kolikšna je popravljena napoved, če je izhodišče 50, intuicija 80 in korelacija 0,5?
> 50 + 0,5 × (80 − 50) = 65.

> [!question]- Kdaj je smiselno sprejeti neregresivno napoved?
> Kadar je strošek, da zamudiš izjemen primer, veliko večji od stroška napačnih stav, in le kot zavestno izbiro.

> [!question]- Ali popravek spremeni vrstni red dveh kandidatov?
> Ne; zmanjša razliko med njima, vrstni red pa ostane.

## Povezave

- **V tej knjigi:** [[study/thinking-fast-and-slow/concepts/regression-to-the-mean|regresija k povprečju]], [[study/thinking-fast-and-slow/practices/outside-view|pogled od zunaj]].
- **Vodiči:** [[study/premisli-se-enkrat-zakaj-je-dobro/studies/superforecasters|Supernapovedovalci]] (Premisli še enkrat).

## Zanesljivost

**Visoka.** Postopek je statistično utemeljen.
