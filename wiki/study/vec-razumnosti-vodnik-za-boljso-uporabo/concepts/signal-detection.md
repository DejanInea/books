---
type: "concept"
title: "Teorija zaznavanja signala"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 7
lang: "sl"
confidence: "high"
tags: ["pojem", "zaznavanje-signala", "odločanje", "medicina", "pravo"]
updated: "2026-12-15"
---
# Teorija zaznavanja signala

## Definicija

**Teorija zaznavanja signala** (*signal detection theory*, SDT) opisuje odločanje »da / ne« na podlagi šumnih dokazov. Dokaz (npr. kako sumljiva je senca na rentgenu) je porazdeljen različno, ko signala ni (**šum**) in ko je (**signal + šum**); porazdelitvi se prekrivata. Odločevalec izbere **kriterij**: nad njim reče »da«.

| | Rečeš »da« | Rečeš »ne« |
|---|---|---|
| **Signal je** | zadetek | zgrešitev |
| **Signala ni** | lažni alarm | pravilna zavrnitev |

## Dve količini

- **Občutljivost** *d′* = razdalja med povprečjema porazdelitev v enotah standardnega odklona. V praksi *d′ = z(delež zadetkov) − z(delež lažnih alarmov)*. *d′ = 0* pomeni ugibanje; *d′ = 3* je zelo dober detektor.
- **Kriterij** *c* (mesto ločnice) ali *β* (razmerje verjetij na ločnici). Liberalen kriterij: veliko zadetkov in veliko lažnih alarmov; konservativen: malo obojega.

Premikaj kriterij in opazuj, kako se zadetki in lažni alarmi spreminjajo skupaj; spremeni *d′* in krivulja ROC se izboči.

> [!sim] signal

## Optimalni kriterij *(ozadje)*

Reci »da«, ko je razmerje verjetij dokaza večje od

**β* = [P(šum) / P(signal)] × [cena lažnega alarma / cena zgrešitve]**

(natančneje, v drugem oklepaju sta vsota koristi pravilne zavrnitve in cene lažnega alarma ter vsota koristi zadetka in cene zgrešitve). Pri normalnih porazdelitvah z enakim odklonom je optimalna ločnica *c* = ln β* / d′ + d′ / 2. Posledice:
- **Redek signal** potisne kriterij navzgor. Pri presejanju za raka z 1-odstotno razširjenostjo je optimalni kriterij visok, čeprav je zgrešitev 20-krat dražja od lažnega alarma (v orodju: β* ≈ 5, *c* ≈ 1,8).
- **Draga zgrešitev** ga potisne navzdol. Dimni alarm naj zatuli že ob zažgani palačinki.
- **Draga napačna obsodba** (Blackstone, 10 : 1) ga potisne zelo visoko. Pri šibkih dokazih (*d′* = 1,5) optimalni kriterij obsodi le 22 % krivih, a tudi le 1 % nedolžnih.

## Krivulja ROC

**ROC** (*receiver operating characteristic*) nariše delež zadetkov proti deležu lažnih alarmov za vse možne kriterije. Diagonala je ugibanje; čim bolj je krivulja izbočena proti levemu zgornjemu kotu, tem večja je *d′*. Ploščina pod krivuljo (AUC) je verjetnost, da naključni signal dobi višjo oceno kot naključni šum; uporablja se za ocenjevanje diagnostičnih testov in klasifikatorjev strojnega učenja. *(ozadje)*

## Primeri uporabe

- **Medicina**: radiologi se razlikujejo tako po *d′* kot po kriteriju; drugo mnenje in umetna inteligenca lahko povečata *d′*.
- **Prepoznave osumljencev**: zaporedna predstavitev je bila dolgo hvaljena kot natančnejša, analize ROC pa so pokazale, da priče v glavnem le postanejo previdnejše (višji kriterij), ne natančnejše (Wixted in sod.). *(ozadje)*
- **Pravo**: »onkraj razumnega dvoma« je visok kriterij, »prevlada dokazov« (civilne zadeve) nizek. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/07-hits-and-false-alarms|7. pogl.]]
- **Varnost**: pri eni grožnji na 10.000 je tudi pri *d′ = 3* resničen le približno vsak 700. alarm.

## Pogoste napake v razumevanju

- **»Natančnejši test pomeni manj lažnih alarmov.«** Ne nujno; morda je le bolj konservativen in ima več zgrešitev.
- **»Odstotek pravilnih odgovorov meri kakovost.«** Ne; pri redkih signalih »vedno reci ne« doseže 99 % pravilnih.
- **»Kriterij je tehnično vprašanje.«** Kriterij je odvisen od cen napak, torej od vrednot.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect|zanemarjanje osnovne verjetnosti]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]] (razmerje verjetij), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]] (isti okvir), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility|pričakovana korist]].
- [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Barrett): možgani kot napovedovalec, ki nenehno postavlja kriterije za šumne zaznave telesa. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/07-hits-and-false-alarms|7. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj meri d′?
> Kako dobro dokazi ločijo signal od šuma: razdalja med porazdelitvama v standardnih odklonih.

> [!question]- Kako izračunaš d′ iz deležev?
> d′ = z(delež zadetkov) − z(delež lažnih alarmov).

> [!question]- Zakaj redek signal potisne optimalni kriterij navzgor?
> Ker je šuma veliko več, bi nizek kriterij ustvaril ogromno lažnih alarmov.

> [!question]- Kaj prikazuje krivulja ROC?
> Delež zadetkov proti deležu lažnih alarmov za vse kriterije pri dani občutljivosti.

> [!question]- Zakaj odstotek pravilnih odgovorov ni dobro merilo detektorja?
> Ker je odvisen od osnovne verjetnosti in kriterija; pri redkih signalih ga visoko dvigne že »vedno reci ne«.

## Zanesljivost

**Visoka** za teorijo; katere primere navaja Pinker, preveri.

> [!warning] ⚠️ Preveri v knjigi
> - Pinkerjeve primere (radiologija, pričevanja, porote, radar) in ali uporablja izraz d′.
