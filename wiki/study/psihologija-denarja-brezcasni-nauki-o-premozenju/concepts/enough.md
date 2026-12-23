---
type: "concept"
title: "Dovolj in premični cilji"
book: "psihologija-denarja-brezcasni-nauki-o-premozenju"
chapter: 3
lang: "sl"
confidence: "medium"
tags: ["pojem", "dovolj", "pričakovanja", "simulacija"]
updated: "2026-12-23"
---
# Dovolj in premični cilji (*enough, moving goalposts*)

## Opredelitev

**Dovolj** je stanje, v katerem dodaten denar ne bi bistveno izboljšal življenja, tveganje za več pa bi lahko ogrozilo to, kar imaš ([[study/psihologija-denarja-brezcasni-nauki-o-premozenju/chapters/03-never-enough|3. pogl.]]). **Premični cilji** so pojav, da se ob vsakem povišanju dohodka dvignejo tudi pričakovanja, zato občutek »dovolj« nikoli ne pride.

Housel to strne v enačbo: **sreča je izid minus pričakovanja** (*happiness is just results minus expectations*; *vir: povzetek na sloww.co*). Najzanesljivejša pot do več sreče je zato pogosto **manj pričakovanj**, ne več izidov.

## Simulacija: dohodek, pričakovanja in zadovoljstvo

> [!sim] goalposts

Model je **ponazoritven** (Claudova formalizacija, ne Houslova):
- **dohodek** I raste za izbran odstotek na leto (začne pri 100);
- **pričakovanja** E (= življenjski slog, ki se ti zdi potreben in ga porabiš) se s hitrostjo *a* približujejo **referenčni točki**: primerjava × I, kjer primerjava pove, s kom se primerjaš (1 = s sabi enakimi, 1,2 = z ljudmi, ki zaslužijo 20 % več);
- **zadovoljstvo** = (I − E) / I: delež dohodka, ki ostane nad pričakovanji;
- **prihranki** so zaloga: dS/dt = I − E (če je E > I, je to dolg).

**Privzeto (dohodek +5 % na leto, prilagajanje 0,5, primerjava 1):** dohodek se v 30 letih več kot početveri (**447**), zadovoljstvo pa se ustali pri le okoli **9 %**: pričakovanja tečejo tik za dohodkom.

<!-- auto:bot:goalposts:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Nikoli dovolj: dohodek, pričakovanja in zadovoljstvo"
  x-axis "leta" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 500
  line [100, 108, 116, 125, 135, 145, 157, 169, 182, 196, 212, 228, 246, 265, 285, 308, 332, 357, 385, 415, 447]
  line [100, 102, 108, 115, 123, 132, 143, 154, 166, 178, 192, 207, 223, 241, 259, 280, 301, 325, 350, 377, 407]
```

*Črte: modra = Dohodek (začetek = 100) · oranžna = Pričakovanja in poraba*
<!-- /auto:bot:goalposts:baseline -->

**Lestev primerjanja (primerjava 1,2):** ista rast dohodka te pusti pri **−9 %**, vedno ti nekaj manjka; po 30 letih imaš za **6,1 leta** začetnega dohodka dolga.

<!-- auto:bot:goalposts:ladder -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Nikoli dovolj: dohodek, pričakovanja in zadovoljstvo"
  x-axis "leta" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 500
  line [100, 108, 116, 125, 135, 145, 157, 169, 182, 196, 212, 228, 246, 265, 285, 308, 332, 357, 385, 415, 447]
  line [100, 113, 125, 136, 147, 158, 171, 184, 199, 214, 231, 249, 268, 289, 311, 336, 362, 390, 420, 453, 488]
```

*Črte: modra = Dohodek (začetek = 100) · oranžna = Pričakovanja in poraba*
<!-- /auto:bot:goalposts:ladder -->

**Poskusi:**
- Primerjava **0,8** (življenje pod svojimi zmožnostmi): zadovoljstvo **27 %**, prihranki za **18 let** začetnega dohodka. Prihranek pride iz pričakovanj, ne iz dohodka.
- Rast dohodka **0**: zadovoljstvo pade na **0** in tam ostane. Povišica prija le, dokler je pričakovanja ne dohitijo.

## Kaj model pokaže (in česa ne)

| Model pokaže | Model ne pokaže |
|---|---|
| Rast dohodka sama ne prinese trajnega zadovoljstva | Da dohodek ni pomemben (pri nizkih dohodkih je zelo) |
| Primerjanje z višjimi je enako močno kot sama rast | Nedenarnih virov zadovoljstva (odnosi, smisel) |
| Isti dohodek da prihranke ali dolg glede na pričakovanja | Da se pričakovanja lahko zavestno ustavijo |

*(Claudova ocena)*

## Analiza

**Matematika tekočega traku.** V modelu je ustaljeno zadovoljstvo pri primerjavi 1 približno g / (a + g), kjer je g rast dohodka in a hitrost prilagajanja: 0,05 / 0,55 ≈ 9 %. Zadovoljstvo je torej odvisno od **hitrosti rasti**, ne od ravni dohodka; ko rast neha, izgine. To je formalna oblika Houslove trditve, da več denarja ne pomaga, če pričakovanja rastejo z njim. *(Claudova ocena)*

> [!contradiction]
> Raziskave o dohodku in sreči niso enotne. Easterlinov paradoks (1974) pravi, da rast dohodka države dolgoročno ne poveča sreče, kar se ujema s Houslom. Kahneman in Deaton (2010) sta našla plato doživetega blagostanja pri okoli 75.000 $ na leto, Killingsworth (2021) in skupna raziskava Killingsworth, Kahneman in Mellers (2023) pa sta pokazala, da blagostanje pri večini ljudi raste z logaritmom dohodka tudi nad to mejo. Dohodek torej pomaga, a v **logaritmu**, in primerjava ostaja pomembna. *(ozadje)* Glej tudi [[study/thinking-fast-and-slow/concepts/experienced-well-being|doživeto blagostanje]] pri Kahnemanu.

**Sistemski pogled.** Pričakovanja so **zaloga s prilagajanjem k cilju**, ki se premika: [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance|drsenje ciljev]] pri Meadowsovi v obratni smeri: namesto da bi standard drsel navzdol, drsi navzgor. *(Claudova povezava)*

## Vprašanja za samopreverjanje

> [!question]- Kako Housel opredeli srečo v 3. poglavju?
> Kot izid minus pričakovanja: če pričakovanja rastejo enako hitro kot izidi, se sreča ne poveča.

> [!question]- Kaj pokaže simulacija, ko se primerjaš z ljudmi, ki zaslužijo 20 % več?
> Da te ista rast dohodka pusti z negativnim zadovoljstvom (okoli −9 %) in v dolgu: primerjanje je enako močno kot rast dohodka.

> [!question]- Od česa je v modelu odvisno ustaljeno zadovoljstvo?
> Od hitrosti rasti dohodka glede na hitrost prilagajanja pričakovanj (približno g / (a + g)), ne od ravni dohodka; ko rast neha, zadovoljstvo izgine.

## Povezave

- **V tej knjigi:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/rich-vs-wealthy|bogat in premožen]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/man-in-the-car|paradoks moškega v avtomobilu]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/saving-without-a-goal|varčevanje brez cilja]].
- **Vodiči:** [[study/thinking-fast-and-slow/concepts/experienced-well-being|Doživeto blagostanje]] (Kahneman), [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance|Drsenje k slabši uspešnosti]] (Meadows).

## Zanesljivost

**Srednja.** Enačba in pojem sta iz knjige; model in številke so Claudova ponazoritev, raziskave o dohodku in sreči so ozadje.
