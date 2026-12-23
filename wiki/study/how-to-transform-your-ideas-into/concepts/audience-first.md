---
type: "concept"
title: "Najprej občinstvo: računica"
book: "how-to-transform-your-ideas-into"
chapter: 4
lang: "sl"
confidence: "low"
tags: ["pojem", "občinstvo", "zaloge-in-tokovi", "osip", "simulacija"]
updated: "2026-12-23"
---
# Najprej občinstvo: računica

> [!warning] ⚠️ Preveri v knjigi
> - Model je moja ponazoritev nasveta iz poglavja, ne avtoričin; stopnje so izmišljene, a verjetne za manjši programski izdelek.

## Model

Dve **zalogi** (*stocks*): **občinstvo** (sledilci, novičnik, čakalni seznam) in **plačljive stranke**.

| Tok | Pravilo |
|---|---|
| v občinstvo | vsebine in trženje (od začetnega meseca naprej) + priporočila strank |
| iz občinstva | 3 % na mesec izgubi zanimanje; po izidu (6. mesec) vsak mesec del postane stranke |
| iz strank | osip (*churn*), delež, ki vsak mesec odpove |

Dve **povratni zanki** (*feedback loops*): priporočila tvorijo **krepilno zanko (R)**, več strank → več sledilcev → več strank; osip tvori **uravnoteževalno zanko (B)**, več strank → več odpovedi. Brez priporočil se število strank ustali tam, kjer so nove stranke = odpovedi, torej pri konverzijah ÷ osip.

> [!sim] saas

## Trije poteki

**Pozni začetek (privzeto):** občinstvo začneš graditi šele ob izidu (6. mesec). Po letu dni približno 44 plačljivih strank, po dveh letih okoli 300.

<!-- auto:bot:saas:late -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Najprej občinstvo: od sledilcev do plačljivih strank"
  x-axis "meseci" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 2000
  line [0, 0, 0, 0, 0, 0, 116, 225, 328, 426, 521, 613, 702, 791, 878, 965, 1051, 1138, 1226, 1314, 1404]
  line [0, 0, 0, 0, 0, 0, 2.04, 7.88, 17.1, 29.3, 44.1, 61.4, 80.8, 102, 125, 150, 177, 205, 234, 265, 297]
```

*Črte: modra = Občinstvo (sledilci) · oranžna = Plačljive stranke*
<!-- /auto:bot:saas:late -->

**Najprej občinstvo (začetek v mesecu 0):** na dan izida čaka okoli 550 sledilcev; tri mesece po izidu je strank 54 namesto 12, po dveh letih okoli 450 namesto 300. Šestmesečna prednost se nikoli ne izgubi.

<!-- auto:bot:saas:early -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Najprej občinstvo: od sledilcev do plačljivih strank"
  x-axis "meseci" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 2000
  line [0, 118, 232, 341, 447, 549, 629, 709, 788, 867, 947, 1027, 1109, 1192, 1275, 1361, 1448, 1537, 1628, 1721, 1816]
  line [0, 0, 0, 0, 0, 0, 20.6, 42.8, 66.4, 91.5, 118, 145, 174, 204, 236, 268, 301, 336, 372, 409, 447]
```

*Črte: modra = Občinstvo (sledilci) · oranžna = Plačljive stranke*
<!-- /auto:bot:saas:early -->

**Najprej občinstvo, a luknjasto vedro (osip 15 %):** po dveh letih okoli 250 strank, manj kot pri poznem začetku z običajnim osipom. Brez zadržanja zgrajeno občinstvo odteče.

<!-- auto:bot:saas:leaky -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Najprej občinstvo: od sledilcev do plačljivih strank"
  x-axis "meseci" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 2000
  line [0, 118, 232, 341, 447, 549, 629, 708, 786, 862, 937, 1011, 1084, 1155, 1226, 1295, 1362, 1429, 1494, 1559, 1622]
  line [0, 0, 0, 0, 0, 0, 19.5, 38.3, 56.7, 74.5, 91.9, 109, 126, 142, 158, 173, 189, 204, 218, 233, 247]
```

*Črte: modra = Občinstvo (sledilci) · oranžna = Plačljive stranke*
<!-- /auto:bot:saas:leaky -->

## Kaj pokaže model

1. **Čas je vložek, ki ga ne moreš kupiti nazaj.** Občinstvo je zaloga; zaloge se polnijo s časom (*zamik*, *delay*). Šest mesecev prednosti ostane šest mesecev.
2. **Zadržanje je pomembnejše od pridobivanja.** Osip določa strop; zato je poglavje knjige o merilih pomembnejše od poglavja o izidu. → [[study/how-to-transform-your-ideas-into/concepts/metrics-that-matter|merila, ki štejejo]]
3. **Priporočila so edina zanka, ki se obrestuje.** Vsebine dodajajo stalen dotok; stranke, ki pripeljejo druge, dodajajo rastočega.

## Analiza

To je Meadowsina kad v obliki zagonskega podjetja: občinstvo se polni z vsebinami in prazni z izgubo zanimanja in konverzijo, stranke pa odtekajo z osipom ([[study/thinking-in-systems-a-primer/index|Thinking in Systems]]). *(Claudova povezava)* Pravo občinstvo je redko tako čisto: viralna objava doda skok, občinstvo napačnega segmenta pa skoraj ne kupuje. *(Claudova ocena)*

> [!question]- Kaj v modelu omejuje število plačljivih strank, kadar ni priporočil?
> Uravnoteževalna zanka osipa: stranke se ustalijo tam, kjer so nove stranke enake odpovedim (konverzije ÷ osip).

> [!question]- Katera zanka v modelu je krepilna in katera uravnoteževalna?
> Krepilna: priporočila (stranke pripeljejo sledilce, ki postanejo stranke). Uravnoteževalna: osip (več strank, več odpovedi).

> [!question]- Zakaj se v modelu šestmesečna prednost pri gradnji občinstva nikoli ne izgubi?
> Občinstvo je zaloga, ki se polni s časom; zgodnji začetek obdrži dodatne sledilce, ti pa še naprej postajajo stranke.
