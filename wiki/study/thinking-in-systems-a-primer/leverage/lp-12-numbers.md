---
type: "leverage-point"
title: "12. Številke"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["tocka-vzvoda", "parametri"]
updated: "2026-12-14"
---
# 12. Številke: konstante in parametri

> [!abstract] Kaj je
> **Parametri** (*numbers, parameters*): številke, ki določajo velikost tokov in raven ciljev: subvencije, davki, standardi, proračuni, obrestne mere, omejitve hitrosti, število zaposlenih. Meadows jih postavi na **dno** svojega seznama: dobijo skoraj vso našo pozornost, a redko spremenijo vedenje sistema.

## Preprosto povedano

Večina javnih razprav je o številkah: naj bo davek 20 % ali 22 %, proračun višji za 3 % ali 5 %, minimalna plača 1.000 ali 1.100? To je pomembno za prizadete, a **strukture** sistema ne spremeni: iste zaloge, iste zanke, isti cilji, isti ljudje, ki odločajo. Sistem, ki se je slabo vedel pri 20 %, se običajno slabo vede tudi pri 22 %, le malo bolj ali manj.

Meadowsina podoba: trud, vložen v parametre, je pogosto kot prestavljanje ležalnikov na Titaniku. Pri številkah imajo ljudje občutek, da nekaj delajo, ker jih je lahko spremeniti in o njih lahko razpravljati.

## Zakaj je na dnu seznama

- **Parametri ne spremenijo vrste vedenja.** Eksponentna rast ostane eksponentna, nihanje ostane nihanje, preseganje meja ostane preseganje; spremenita se le časovni potek in velikost.
- **Sistemi so za večino parametrov neobčutljivi.** Povratne zanke izravnajo: če dvigneš eno številko, zanke potegnejo druge stvari nazaj.
- **Izjema:** parameter je pomemben, ko sistem potisne čez prag, ki preklopi prevlado zank, ali ko spremeni eno od višjih točk vzvoda: velikost blažilnika (#11), dolžino zamika (#9), ojačanje zanke (#7, na primer obrestna mera v krepilni zanki).

## Primeri

| Področje | Sprememba parametra | Kaj naredi / česa ne |
|---|---|---|
| **Osebno** | Varčevanje 10 % namesto 8 % | malo pomaga; navade za porabo se ne spremenijo |
| **Delo** | Za 5 % višji prodajni cilj | več pritiska, isti sistem; lahko sproži [[study/thinking-in-systems-a-primer/traps/rule-beating|izigravanje pravil]] |
| **Družba** | Rahel dvig globe za onesnaževanje | dokler je plačilo cenejše od spremembe, se nič ne spremeni |
| **Okolje** | Malo večja ali malo manjša ribolovna kvota | premakne čas propada, razen če prestopi prag trajnosti |
| **Tehnologija** | Podvojitev časovne omejitve | problem skrije, ne odpravi |

## V modelih

Model naftnega podjetja pokaže, kako šibek je lahko parameter. Celo **štirikrat** več nafte premakne vrh le za približno 14 let; oblika (rast, vrh, upad) ostane enaka.

<!-- auto:bot:nonrenewable:quadruple -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Neobnovljiv vir: kapital naftnega podjetja + nafta"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [5, 8.16, 13.3, 21.5, 34.3, 53.3, 79.4, 110, 133, 130, 94.6, 51.9, 25.7, 13.4, 7.52, 4.48, 2.82, 1.86, 1.27, 0.89, 0.64]
  line [5, 8.22, 13.5, 22, 35.4, 56.3, 87, 128, 176, 213, 218, 187, 146, 114, 88.7, 69, 53.8, 41.9, 32.6, 25.4, 19.8]
```

*Črte: modra = Črpanje (enot/leto) · oranžna = Kapital (vrtine)*
<!-- /auto:bot:nonrenewable:quadruple -->

> [!sim] nonrenewable
> Interaktivno: [Neobnovljiv vir](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/nonrenewable). Spreminjaj velikost vira: časovni potek se premakne, vzorec ne.

## Pasti

- **Neskončni spori o parametrih.** Politični spori se pogosto osredotočijo na številke prav zato, ker ne ogrožajo strukture.
- **Zamenjava praga za parameter.** Blizu prelomne točke (zaloga rib, pašnik) majhna sprememba številke *lahko* spremeni vse. Vedi, kje so pragovi.

## Poglobljeno

**Analiza občutljivosti.** Modelarji sistemske dinamike redno ugotavljajo, da je vedenje modela robustno za večino sprememb parametrov in občutljivo za nekaj njih: tiste, ki vplivajo na ojačanje zank, zamike ali pragove. To je tehnična podlaga Meadowsine razvrstitve. *(ozadje)*

**Meadowsina previdnost.** Seznam predstavi kot okviren in razvrstitev kot približno; poudari tudi, da lahko parametri postanejo točke vzvoda, ko delujejo skupaj z višjo strukturo. *(⚠️ preveri besedilo)*

**V tej knjižnici** *(Claudove povezave)*: [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott): države zlahka vidijo in prilagajajo številke (davčne stopnje, kvote) in jih rade zamenjajo za nadzor nad veliko bogatejšim sistemom pod njimi.

## Povezave

[Raziskovalec točk vzvoda](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers|#11 Blažilniki]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity|Nelinearnost]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points|6. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj so parametri šibka točka vzvoda?
> Spremenijo velikost in časovni potek vedenja, ne pa njegove vrste; zanke in cilji ostanejo isti.

> [!question]- Kdaj lahko parameter postane močna točka vzvoda?
> Ko prestopi prag, ki premakne prevlado zank, ali ko spremeni zamik, blažilnik ali ojačanje zanke.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Podoba »ležalnikov na Titaniku« in njeni primeri (mislim, da razprava o ameriškem zveznem proračunu). Preveri.
