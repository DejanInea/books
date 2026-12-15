---
type: "concept"
title: "Regresija k povprečju"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "sl"
confidence: "high"
tags: ["pojem", "statistika", "regresija", "galton"]
updated: "2026-12-15"
---
# Regresija k povprečju

## Definicija

**Regresija k povprečju** (*regression to the mean*): kadar sta dve meritvi povezani nepopolno (|*r*| < 1), so tisti, ki so bili pri prvi meritvi skrajni, pri drugi v povprečju **bližje povprečju**. V standardiziranih enotah je pričakovana druga meritev *r*-krat prva:

**E[X₂ | X₁] = μ + r · (X₁ − μ)**

## Zakaj

Vsak rezultat je **znanje + sreča**. Med tistimi z izjemno visokim rezultatom so nadpovprečno pogosti tisti, ki so imeli tudi srečo. Znanje ostane, sreča se ne ponovi. Pri *r* = 1 (samo znanje) regresije ni; pri *r* = 0 (samo sreča) skupina pade vse do povprečja.

> [!sim] regression

V orodju pri korelaciji 0,5 zgornjih 10 % na prvem testu doseže povprečje 127,5, na drugem pa 112,7, ne da bi se jim karkoli zgodilo. Spodnjih 10 % se dvigne z 72,9 na 90,0.

## Galton

Francis Galton je leta 1886 opazil, da imajo zelo visoki starši v povprečju nekoliko nižje otroke, zelo nizki pa nekoliko višje, in pojav poimenoval »regresija k povprečnosti«. Mislil je, da gre za biološko silo, a gre za čisto statistiko: deluje tudi **v obratni smeri** (zelo visoki otroci imajo v povprečju nekoliko nižje starše), kar dokazuje, da ni vzročna. *(ozadje)*

## Kaj regresija NI

- **Ni zmanjševanje razpršenosti.** Populacija se ne zbija k povprečju; novi skrajneži nadomestijo stare.
- **Ni vzročni učinek.** Ne potrebuje nobenega mehanizma, le nepopolno korelacijo in izbiro po skrajnosti.
- **Ni »izravnava«.** Sreča se ne vrača, da bi poravnala račun (to bi bila hazarderjeva zmota); preprosto se ne ponovi. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy|hazarderjeva zmota]]

## Kje jo srečamo

- **Šport**: »prekletstvo naslovnice«, »zmota druge sezone«, novinec leta, ki naslednje leto razočara.
- **Medicina**: k zdravniku gremo, ko nam je najhuje; po tem se bo večini izboljšalo ne glede na zdravljenje.
- **Promet**: kamere za merjenje hitrosti postavijo na mesta, kjer je bilo lani nenavadno veliko nesreč; naslednje leto jih je manj tudi brez kamer.
- **Poslovanje**: najboljši skladi lanskega leta letos v povprečju niso najboljši; podjetja, »rešena« z novim direktorjem po slabem letu.
- **Izobraževanje**: šole z najslabšimi rezultati, ki dobijo dodatno pomoč, se izboljšajo; najboljše, ki dobijo nagrado, nazadujejo.

## Kako se zaščititi

- **Kontrolna skupina**, izbrana po istem merilu (enako skrajna), a brez posega.
- **Ne izbiraj po enem samem merjenju**; povpreči več meritev, preden razvrstiš.
- **Napovej regresijo**: pri oceni prihodnjega rezultata začni pri povprečju in se mu oddalji le za *r*-krat toliko, kolikor je oddaljen trenutni rezultat (Kahnemanov nasvet za intuitivne napovedi).

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy|zmota regresije]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation|korelacija]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments|poskusi s kontrolno skupino]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness|naključnost]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium|dinamično ravnovesje]]: populacija ostane stabilna, čeprav se posamezniki gibljejo, tako kot zaloga ob enakih dotokih in odtokih. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation|9. pogl.]]

## Vprašanja za priklic

> [!question]- Kakšna je pričakovana druga meritev pri korelaciji r?
> E[X₂ | X₁] = μ + r · (X₁ − μ): odmik od povprečja se zmanjša na r-krat toliko.

> [!question]- Zakaj Galtonovo opažanje ni bilo biološka sila?
> Ker deluje tudi v obratni smeri (od otrok k staršem), kar vzročni učinek ne bi.

> [!question]- Ali regresija pomeni, da se populacija s časom zbija k povprečju?
> Ne; razpršenost ostane, skrajneže le zamenjajo drugi.

> [!question]- Kako se zaščitiš pred napačnim pripisovanjem regresije posegu?
> S kontrolno skupino, izbrano po istem merilu, a brez posega.

> [!question]- Kako bi Kahneman svetoval napovedati prihodnji rezultat?
> Začni pri povprečju in se mu oddalji le za r-krat toliko, kolikor je oddaljen trenutni rezultat.

## Zanesljivost

**Visoka.** Matematično nesporno; katere primere navaja Pinker, preveri.
