---
type: "trap"
title: "Uspeh uspešnim"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "tekmovanje", "neenakost", "krepilna-zanka"]
updated: "2026-12-14"
---
# Uspeh uspešnim

> [!abstract] Definicija
> Ko so zmagovalci tekmovanja **nagrajeni s sredstvi, ki jim pomagajo spet zmagati**, nastopi krepilna zanka. Če zmagovalci lahko kar naprej zmagujejo, sčasoma poberejo vse, poraženci pa so izrinjeni. Angleško *success to the successful*, imenujemo jo tudi *tekmovalno izključevanje* (*competitive exclusion*).

## Preprosto povedano

Meadows za ponazoritev uporabi družabno igro Monopoly: vsi začnejo enako, kdor pa pride v vodstvo, kupuje posesti, od drugih pobira najemnino in z njo kupuje še več posesti. Majhno zgodnje vodstvo, ki je prav toliko posledica sreče kot spretnosti, preraste v popoln nadzor. Igra se vedno konča z enim zmagovalcem, ki ima vse, in pravila to zagotavljajo.

Resnični sistemi delujejo enako, kadar uspeh prinese vire za nov uspeh: večje podjetje dobi cenejše posojilo in boljše dobavitelje; bolje financirana šola privabi boljše učitelje; priljubljena objava se prikaže več ljudem; otroci bogate družine dobijo boljšo izobrazbo in poznanstva. Dva tekmeca, ki si delita omejen bazen, vsak poganja krepilno zanko, zanki pa sta povezani: kar eden pridobi, drugi izgubi.

Past ni v tem, da nekdo zmaga; je v tem, da **struktura majhno, morda naključno prednost spremeni v trajno** in poražencu vzame možnost, da bi spet tekmoval.

## Zakaj je pomembno

- Pojasni velik del vztrajanja in rasti neenakosti med ljudmi, podjetji, regijami in državami.
- Pojasni monopole in trge, kjer »zmagovalec pobere vse«, zlasti pri omrežnih podjetjih.
- V ekologiji je to načelo **tekmovalnega izključevanja**: dve vrsti, ki tekmujeta za povsem isto nišo, ne moreta sobivati; ena prevlada.

## Izhod (Meadows)

1. **Diverzifikacija:** poraženci zapustijo igro in začnejo novo, v drugi niši (v ekologiji se vrste razločijo, da ne tekmujejo za isti vir).
2. **Omeji zmagovalčev dobitek:** protimonopolni zakoni, strogo omejena prednost zmagovalcev.
3. **Izravnaj igrišče:** ukrepi, ki poražencem dajo sredstva, da spet tekmujejo: davki na dediščino, javno šolstvo, podpora najrevnejšim, progresivna obdavčitev, pravila, ki del dobitkov prerazdelijo. Meadows ugotavlja, da imajo številne družbe (in tradicionalne kulture) take izravnalne mehanizme vgrajene. *(⚠️ preveri njene primere)*

## Diagram

```mermaid
flowchart LR
  RA["Viri A"] -->|"+"| SA["Delež nagrad A"]
  SA -->|"+ · R1"| RA
  SA -->|"−"| SB["Delež nagrad B"]
  SB -->|"+"| RB["Viri B"]
  RB -->|"− · R2"| SA
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 4 stroke:#c0632d,stroke-width:2px
```

*Branje:* R1: viri A → delež A → viri A, brez »−«. R2: delež A → delež B (−) → viri B (+) → delež A (−), dva »−«, torej tudi krepilna. Obe zanki potiskata v isto smer: ko je A spredaj, gre A še bolj naprej **in** B še bolj zaostaja.

## Vedenje skozi čas

**Večji dobi več (prednost 2), začetek 55/45:** A pobere skoraj vse; B je izrinjen.

<!-- auto:bot:success:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Uspeh uspešnim: dva tekmeca, ena nagrada"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [55, 56.4, 58.1, 60.2, 62.8, 65.8, 69.2, 72.9, 76.6, 80.3, 83.6, 86.6, 89.2, 91.3, 93.1, 94.5, 95.7, 96.6, 97.3, 97.9, 98.4]
  line [45, 43.6, 41.9, 39.8, 37.2, 34.2, 30.8, 27.1, 23.4, 19.7, 16.4, 13.4, 10.8, 8.69, 6.92, 5.48, 4.33, 3.4, 2.67, 2.09, 1.64]
```

*Črte: modra = Viri A · oranžna = Viri B*
<!-- /auto:bot:success:baseline -->

**Nagrade sorazmerne velikosti (prednost 1):** razmerje 55/45 vztraja, a ne raste. Past potrebuje nagrade, ki rastejo *hitreje* kot velikost.

<!-- auto:bot:success:proportional -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Uspeh uspešnim: dva tekmeca, ena nagrada"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 60
  line [55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55]
  line [45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45]
```

*Črte: modra = Viri A · oranžna = Viri B*
<!-- /auto:bot:success:proportional -->

**Izravnalni mehanizem (60 % nagrad razdeljenih enako):** tekmeca se zbližata.

<!-- auto:bot:success:levelling -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Uspeh uspešnim: dva tekmeca, ena nagrada"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 60
  line [55, 54.7, 54.5, 54.3, 54.1, 53.9, 53.7, 53.5, 53.3, 53.2, 53, 52.8, 52.7, 52.6, 52.4, 52.3, 52.2, 52.1, 52, 51.9, 51.8]
  line [45, 45.3, 45.5, 45.7, 45.9, 46.1, 46.3, 46.5, 46.7, 46.8, 47, 47.2, 47.3, 47.4, 47.6, 47.7, 47.8, 47.9, 48, 48.1, 48.2]
```

*Črte: modra = Viri A · oranžna = Viri B*
<!-- /auto:bot:success:levelling -->

> [!sim] success
> Interaktivno: [Uspeh uspešnim](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/success). Poskusi le 51 % prednosti: izid je enak, le počasnejši.

*Opomba k modelu: vsako leto se fiksna nagrada (10) razdeli sorazmerno z viri na potenco »prednosti«; viri se amortizirajo 10 % na leto. Scenarij izravnave potrebuje več kot polovico nagrad razdeljenih enako, da premaga prednost 2: pod tem zmagovalec še vedno zmaga, le z manjšo razliko.*

## Primeri

| Področje | Tekmeca | Kaj kupi uspeh |
|---|---|---|
| **Vsakdan** | Dve kavarni na ulici | bolj obiskana je videti boljša, privabi več gostov |
| **Osebno / zdravje** | Otroci v razredu | zgodnji bralci dobijo več pohval in vaje, berejo več |
| **Posel / delo** | Podjetja na omrežnem trgu | več uporabnikov naredi izdelek vrednejši, kar prinese še več uporabnikov |
| **Okolje** | Vrste v isti niši | hitreje rastoča pobere vir |
| **Družba** | Bogate in revne družine | bogastvo kupi izobrazbo, poznanstva, kapital |
| **Tehnologija** | Vsebine na platformi | priljubljene objave so priporočene in postanejo še bolj priljubljene |

## Pogosti nesporazumi

- **»Zmagovalci si to zaslužijo; bili so boljši.«** Včasih, a v modelu začetek 51/49, čista sreča, da enak rezultat. Struktura okrepi vsako začetno razliko.
- **»Prosta konkurenca prepreči monopol.«** Neomejena konkurenca s to strukturo monopol *ustvari*; zato trgi potrebujejo pravila.
- **»Izravnavanje ubije spodbudo.«** Delno izravnavanje ohranja tekmovanje (poraženci lahko še igrajo); odstrani le trajno izključitev.

## Poglobljeno

**Matejev učinek.** Sociolog Robert K. Merton (1968) je učinek poimenoval po evangeliju (»kdor ima, se mu bo dalo«): znani znanstveniki za isto delo dobijo več priznanja kot neznani. Najdemo ga v citatih, financiranju, bralnih spretnostih v šoli (Stanovich) in dohodkih. *(ozadje)*

**Naraščajoči donosi in zaklepanje.** Ekonomist W. Brian Arthur je pokazal, kako trgi z naraščajočimi donosi (omrežni učinki, krivulje učenja) zaklenejo zmagovalca, ki ni nujno najboljša tehnologija, določijo pa ga zgodnji, majhni, pogosto naključni dogodki. *(ozadje)*

**Prednostno povezovanje.** V znanosti o omrežjih (Barabási–Albert, 1999) se novi vozli prednostno povezujejo z že dobro povezanimi. Rezultat so omrežja »brez merila« z nekaj ogromnimi vozlišči: uspeh uspešnim kot zakon rasti omrežij. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber in Wengrow): številne pretekle družbe so namerno vzdrževale izravnalne mehanizme in prehajale med enakostnimi in hierarhičnimi ureditvami; neenakost je struktura, ne usoda. [[books/the-great-transformation-the-political-and|The Great Transformation]] (Polanyi): samoregulativni trg in zaščitno protigibanje družbe, izravnalna zanka. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant): kako sistemi, ki dajejo druge priložnosti (na primer finske šole), ohranijo v igri tiste, ki se razcvetijo pozno. [[books/steve-jobs|Steve Jobs]] (Isaacson): ekosistem iPod–iTunes–iPhone kot namerno zgrajena zanka uspeha uspešnim.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/traps/escalation|Stopnjevanje]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons|Tragedija skupnega]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 krepilne zanke]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules|#5 pravila]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj naredi uspeh samookrepljujoč?
> Zmaga prinese vire, ki povečajo možnost ponovne zmage, viri poraženca pa se krčijo.

> [!question]- Zakaj drobna začetna prednost vodi v enak izid?
> Struktura okrepi vsako razliko; manjša razlika le dlje raste.

> [!question]- Naštej tri Meadowsine izhode.
> Diverzifikacija (poraženec igra drugo igro), omejitev zmagovalčevega dobitka (protimonopolno pravo) in izravnava igrišča (prerazdelitev, javno šolstvo, davki na dediščino).

## Zanesljivost

**Visoka** za strukturo, Monopoly, tekmovalno izključevanje in izhode.

> [!warning] ⚠️ Preveri v knjigi
> - Katere izravnalne mehanizme Meadows navede kot primere (mislim: davke na dediščino, javno šolstvo, tradicije, podobne potlaču). Preveri.
