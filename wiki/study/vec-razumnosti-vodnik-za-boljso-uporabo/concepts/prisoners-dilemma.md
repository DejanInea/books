---
type: "concept"
title: "Zapornikova dilema"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 8
lang: "sl"
confidence: "high"
tags: ["pojem", "teorija-iger", "sodelovanje", "axelrod", "milo-za-drago"]
updated: "2026-12-15"
---
# Zapornikova dilema

## Definicija

Dva igralca hkrati izbereta: **sodeluj** ali **izdaj**. Izplačila imajo vrstni red **T > R > P > S** (in običajno 2R > T + S):

| | Drugi sodeluje | Drugi izda |
|---|---|---|
| **Sodeluješ** | R = 3 (nagrada za sodelovanje) | S = 0 (naivnež) |
| **Izdaš** | T = 5 (skušnjava) | P = 1 (kazen za obojestransko izdajo) |

Ne glede na potezo drugega je izdaja zate boljša (5 > 3 in 1 > 0). Izdaja je torej **dominantna strategija**, (izdaja, izdaja) pa edino **Nashevo ravnovesje**. A obojestranska izdaja (1, 1) je za oba slabša od sodelovanja (3, 3). **Razumnost vsakega posameznika vodi v izid, ki je slab za oba.**

Ime izhaja iz zgodbe Alberta Tuckerja (1950) o dveh osumljencih, ki ju zaslišujejo ločeno; igro sta pred tem preučevala Flood in Dresher na RAND. *(ozadje)*

## Ponavljajoča se dilema in »milo za drago«

Ko igralca igrata znova in znova, se računica spremeni: izdaja danes ima ceno jutri. Robert Axelrod je leta 1980 organiziral računalniška turnirja strategij. Oba je zmagala najpreprostejša, **milo za drago** (*Tit for Tat*) Anatola Rapoporta: v prvem krogu sodeluj, nato ponovi nasprotnikovo prejšnjo potezo. Axelrod je lastnosti uspešnih strategij povzel takole *(ozadje)*:
- **prijazna**: nikoli ne izda prva;
- **maščevalna**: izdajo takoj kaznuje;
- **odpuščajoča**: ko nasprotnik spet sodeluje, sodeluje tudi ona;
- **jasna**: nasprotnik hitro razume, s kom ima opravka.

Presenetljivo: »milo za drago« **ne premaga nobenega nasprotnika** v posamezni tekmi (lahko le izenači ali izgubi za en krog), vendar zbere največ skupnih točk, ker z drugimi sodelujočimi gradi obojestransko korist.

> [!sim] dilemma

## Šum spremeni zgodbo

V resničnem svetu se poteze napačno izvedejo ali napačno razumejo. Pri dveh igralcih »milo za drago« ena sama napaka sproži dolgo verigo izmeničnih maščevanj. V orodju pri 5 % šuma dva takšna igralca zbereta 2,37 točke na krog, dva **velikodušna** (odpustita tretjino izdaj) pa 2,86. Nowak in Sigmund sta pokazala, da v hrupnem svetu evolucijsko prevladata velikodušni »milo za drago« in **Pavlov** (ponovi potezo, če je bil izid dober, sicer zamenjaj). *(ozadje)* V orodju ima velikodušni »milo za drago« po 150 generacijah pri 5 % šuma 76 % populacije.

## Kdaj sodelovanje propade

- **Znan konec**: če oba vesta, da je zadnji krog 10., bo v 10. izdaja razumna, torej tudi v 9. in tako nazaj do 1. (vzvratna indukcija). Ljudje v poskusih kljub temu sodelujejo do blizu konca.
- **Kratka »senca prihodnosti«**: kdor ne pričakuje ponovnega srečanja, nima razloga za sodelovanje (turisti, anonimni spletni odnosi).
- **Mnogo igralcev**: pri skupinskih dilemah je kazen razpršena, prestopnika težko najdeš. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/public-goods|javne dobrine]]

## Primeri iz resničnega sveta *(ozadje)*

- **Premirje v jarkih prve svetovne vojne** (»živi in pusti živeti«): nasprotne enote so si dolgo vzajemno prizanašale, dokler poveljstva niso začela redno menjavati enot in ukazovati napadov (Axelrod 1984).
- **Oboroževalne tekme**, cenovne vojne, doping v športu.
- **Vzajemni altruizem** pri živalih (Trivers 1971): netopirji vampirji delijo kri s tistimi, ki so delili z njimi.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/game-theory|teorija iger]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/public-goods|javne dobrine in tragedija skupnega]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/chicken-and-coordination|kokoš in koordinacija]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/traps/escalation|eskalacija]]: veriga maščevanj pri šumu je krepilna zanka, ki jo prekine le odpuščanje (»ena stran popusti«), kot pri Meadowsini pasti. *(Claudova povezava)*
- [[books/das-in-dobis-kako-z-dajanjem|Daš in dobiš]] (Grant): uspešni »dajalci« so v resnici velikodušni »milo za drago«, ne brezpogojni sodelavci. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/08-self-and-others|8. pogl.]]

## Vprašanja za priklic

> [!question]- Kakšen je vrstni red izplačil v zapornikovi dilemi?
> T > R > P > S (skušnjava > nagrada > kazen > naivnež).

> [!question]- Kaj je strategija »milo za drago«?
> V prvem krogu sodeluj, nato ponovi nasprotnikovo prejšnjo potezo.

> [!question]- Katere štiri lastnosti uspešnih strategij je naštel Axelrod?
> Prijazna, maščevalna, odpuščajoča, jasna.

> [!question]- Zakaj ima »milo za drago« težave v hrupnem svetu?
> Ena napaka sproži verigo izmeničnih maščevanj; bolje se odrežejo velikodušne strategije.

> [!question]- Zakaj sodelovanje propade, če je znan zadnji krog?
> Vzvratna indukcija: v zadnjem krogu je izdaja razumna, zato tudi v predzadnjem in tako do prvega.

## Zanesljivost

**Visoka** za teorijo in Axelrodove ugotovitve; ali Pinker omenja turnirje, preveri.

> [!warning] ⚠️ Preveri v knjigi
> - Ali Pinker opiše Axelrodove turnirje in strategijo »milo za drago«.
