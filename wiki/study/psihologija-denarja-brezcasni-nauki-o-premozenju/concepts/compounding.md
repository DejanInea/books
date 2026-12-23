---
type: "concept"
title: "Obrestno obrestovanje in čas"
book: "psihologija-denarja-brezcasni-nauki-o-premozenju"
chapter: 4
lang: "sl"
confidence: "medium"
tags: ["pojem", "obrestovanje", "čas", "simulacija"]
updated: "2026-12-23"
---
# Obrestno obrestovanje in čas (*compounding*)

## Opredelitev

**Obrestno obrestovanje** je rast, pri kateri se donos prišteje k glavnici in naslednje leto tudi sam prinaša donos. Premoženje je **zaloga**, donos je **pritok**, ki je sorazmeren z zalogo: to je [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|krepilna zanka]]. Housel poudarja, da je pri obrestovanju najmočnejša spremenljivka **čas**, ne donos ([[study/psihologija-denarja-brezcasni-nauki-o-premozenju/chapters/04-compounding|4. pogl.]]).

Pravilo 72 *(ozadje)*: premoženje se podvoji v približno 72 / donos (%) letih; pri 6 % v 12 letih, pri 9 % v 8 letih.

## Simulacija: kdaj začneš in kako dolgo vztrajaš

> [!sim] compound

Model je **ponazoritven** (Claudov, ne Houslov): od 20. leta naprej vsako leto vložiš izbran znesek, dokler ne nehaš (privzeto pri 65); naložbe se obrestujejo z izbranim realnim donosom do 80. leta, brez dvigov.

**Privzeto (5.000 € na leto od 20. do 65. leta, 6 % realno):** vložiš **225 tisoč**, pri 65 letih imaš **1.152 tisoč**. Če denar pustiš naložen do 80. leta, ne da bi dodal en cent, zraste na **2.829 tisoč**: **59 %** končne vsote nastane po 65. letu, kot pri Buffettu.

<!-- auto:bot:compound:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Obrestno obrestovanje: kdaj začneš in kako dolgo vztrajaš"
  x-axis "leta po 20. letu starosti" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 3000
  line [0, 16.4, 36, 59.6, 87.7, 121, 162, 210, 268, 337, 419, 518, 637, 779, 948, 1152, 1378, 1650, 1975, 2363, 2829]
  line [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 225, 225, 225, 225, 225]
```

*Črte: modra = Premoženje (tisoč €) · oranžna = Denar, ki si ga vložil (tisoč €)*
<!-- /auto:bot:compound:baseline -->

**Začetek 10 let pozneje (pri 30):** vložiš 175 tisoč, le 22 % manj, pri 65 letih pa imaš **595 tisoč**, komaj polovico. Prvih deset let je vrednih več kot zadnjih dvajset.

<!-- auto:bot:compound:late -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Obrestno obrestovanje: kdaj začneš in kako dolgo vztrajaš"
  x-axis "leta po 20. letu starosti" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 2000
  line [0, 0, 0, 0, 10.6, 29.1, 51.2, 77.7, 109, 147, 193, 247, 312, 390, 483, 595, 712, 852, 1020, 1221, 1462]
  line [0, 0, 0, 0, 10, 25, 40, 55, 70, 85, 100, 115, 130, 145, 160, 175, 175, 175, 175, 175, 175]
```

*Črte: modra = Premoženje (tisoč €) · oranžna = Denar, ki si ga vložil (tisoč €)*
<!-- /auto:bot:compound:late -->

**Poskusi:**
- Varčuj le od 20. do 40. leta: vložiš **100 tisoč**, pri 65 letih imaš **862 tisoč**, več kot nekdo, ki je varčeval od 30. do 65. leta (**175 tisoč** vloženih, **595 tisoč**). Čas premaga znesek.
- Donos nastavi na **3 %**: isti prihranki dajo pri 65 letih le **476 tisoč**. Donos šteje, a čas šteje vsaj toliko.

## Kaj model pokaže (in česa ne)

| Model pokaže | Model ne pokaže |
|---|---|
| Zgodnji vložki imajo največ časa za rast | Nihanja in padcev (glej [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/survival|preživetje]]) |
| Večina končne vsote nastane v zadnjih desetletjih | Davkov, stroškov skladov, inflacije nad predpostavljeno |
| Pozno vlaganje je težko nadoknaditi z višjimi zneski | Da je 6 % realnega donosa zagotovljenih |

*(Claudova ocena)*

## Analiza

**Zakaj Buffett pri 65 letih ni bil »gotov«.** Pri obrestovanju se v zadnjem obdobju zgodi največ absolutne rasti, zato je **prekinitev** (prodaja v paniki, propad, prezgodnji dvig) najdražja napaka. Charlie Munger: »Prvo pravilo obrestovanja je, da ga nikoli po nepotrebnem ne prekineš« *(ozadje)*. To je most k Houslovemu 5. poglavju. *(Claudova povezava)*

**Obrestovanje dela tudi proti tebi.** Isti mehanizem velja za dolgove (obresti na obresti pri kreditnih karticah) in za stroške: sklad z 1 odstotno točko višjimi letnimi stroški v 40 letih poje približno tretjino končne vsote enkratnega vložka (0,99⁴⁰ ≈ 0,67). *(Claudova ocena)*

**Povezava s Pinkerjem.** Ljudje pri odločitvah o prihodnosti preveč diskontirajo (hiperbolično [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/temporal-discounting|časovno diskontiranje]]), zato je obrestovanje dvojno nevidno: daleč je in raste nelinearno. *(Claudova povezava)*

## Vprašanja za samopreverjanje

> [!question]- Zakaj je obrestno obrestovanje krepilna zanka?
> Ker je donos (pritok) sorazmeren s premoženjem (zalogo): več premoženja da več donosa, ta pa še več premoženja.

> [!question]- Kaj pokaže simulacija o začetku varčevanja pri 30 namesto pri 20 letih?
> Da vložiš le 22 % manj, pri 65 letih pa imaš skoraj pol manj (595 namesto 1.152 tisoč): prvih deset let je najdragocenejših.

> [!question]- Kaj pomeni Mungerjevo pravilo o obrestovanju?
> Da obrestovanja nikoli ne smeš po nepotrebnem prekiniti, ker se največ absolutne rasti zgodi na koncu.

## Povezave

- **V tej knjigi:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/survival|preživetje]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/volatility-fee|nihajnost je pristojbina]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/tails|repni dogodki]].
- **Vodiči:** [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]], [[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] (Meadows), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/temporal-discounting|Časovno diskontiranje]] (Pinker).

## Zanesljivost

**Srednja.** Pojem in poudarek na času sta iz knjige; model in številke so Claudova ponazoritev.
