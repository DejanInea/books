---
type: "concept"
title: "Nelinearnost"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "sl"
confidence: "high"
tags: ["nelinearnost", "pragovi", "zakaj-nas-sistemi-presenecajo"]
updated: "2026-12-14"
---
# Nelinearnost

> [!abstract] Definicija
> Odnos je **nelinearen** (*nonlinear*), ko učinek ni sorazmeren z vzrokom: podvojitev potiska ne podvoji rezultata. Ustvari lahko veliko več, veliko manj ali nasprotno. Nelinearnosti so v sistemih pomembne, ker **spreminjajo relativno moč povratnih zank**, zato lahko sistem preklopijo iz enega načina vedenja v drugega.

## Preprosto povedano

Naši umi imajo radi ravne črte. Če ena vreča gnojila pridelek poveča za 10 %, bi ga morali dve za 20 %. Če po cesti tekoče teče 1.000 avtomobilov na uro, bi jih moralo 1.100 teči skoraj enako tekoče. V resnici deseta vreča ne doda ničesar (ali posevek ožge), pri neki gostoti prometa pa se cesta nenadoma zamaši in pretok *pade*.

Meadowsina poanta je, da je svet poln teh pregibov, pragov in nasičenj in da pojasnijo veliko presenečenj. Majhna sprememba blizu praga ima lahko ogromne učinke; velika daleč od njega skoraj nobenih. Ključno je, da lahko nelinearnosti **premaknejo prevlado zank**: ko zaloga prečka območje, kjer se odnos upogne, šibka zanka postane močna. Vedenje nato spremeni značaj brez novega zunanjega vzroka.

Njen ekološki primer (kot se ga spominjam) je gozdni škodljivec, ki ga pri nizki gostoti držijo v šahu plenilci, ko pa njegovo število preseže, kar plenilci zmorejo pojesti, eksplodira. Odnos med številom škodljivcev in plenjenjem je nelinearen: plenjenje se nasiči. Škropljenje z insekticidi je izbruhe odložilo, a je gozdu omogočilo, da je postal tako gost, da je bil vsak izbruh večji.

## Zakaj je pomembno

- **»Še malo več istega« je lahko katastrofalno.** Blizu pragov majhni potiski sisteme prevrnejo: preveč izlovljeno populacijo, preobremenjen strežnik, izgorelega človeka.
- **Ekstrapolacija odpove.** Linearni trendi se zlomijo prav tam, kjer se nelinearnost upogne, pogosto brez opozorila.
- **Ukrepi imajo pri različnih ravneh različne učinke.** Davek, odmerek ali spodbuda, ki deluje pri eni ravni, pri drugi morda ne naredi nič ali škodi.

## Diagram

Promet: ko gostota raste, hitrost sprva pada počasi, nato se zruši, zato pretok (avtomobilov na uro) doseže vrh in nato pade. Predznak ene povezave se pri zmogljivosti obrne, z njim pa tudi vrsta zanke.

```mermaid
flowchart LR
  IN["Avtomobili, ki zapeljejo"] -->|"+"| D["Avtomobili na cesti<br/>(gostota)"]
  D -->|"+ pod zmogljivostjo<br/>− nad zmogljivostjo"| T["Pretok<br/>(avtomobilov, ki odpeljejo na uro)"]
  T -->|"− · B (nad zmogljivostjo postane R)"| D
  linkStyle 2 stroke:#2f6f8f,stroke-width:2px
```

*Pri nizki gostoti več avtomobilov pomeni večji pretok in zastoj se razreši sam (prevladuje B). Nad zmogljivostjo več avtomobilov pomeni manjši pretok, zato se zastoj hrani sam: ista zanka je postala krepilna.*

## Vedenje skozi čas

Model ribištva vsebuje dve nelinearnosti: obnovo rib, ki je največja pri srednji gostoti, in ulov na ladjo, ki se nasiči. Zmerna sprememba tehnologije flote (1,5 → 2,5) sistem premakne čez prag, iz trajnega nihanja v zlom.

<!-- auto:bot:fishery:oscillation -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Obnovljiv vir: ribiška flota + ribe"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 90.4, 81.7, 67.1, 44.4, 21.7, 15.9, 28.9, 52.6, 56.3, 41.2, 23.6, 18.9, 30.5, 49.1, 51.1, 37.4, 23.1, 21.3, 33.6, 48.5]
  line [10, 18.1, 31.5, 50.9, 69.8, 67.6, 45.3, 33.5, 37.8, 52.2, 66.7, 64.4, 46.9, 37.4, 41.8, 54.8, 65.9, 60.9, 45.8, 39.4, 45.1]
```

*Črte: modra = Ribe (% zmogljivosti) · oranžna = Ladje*
<!-- /auto:bot:fishery:oscillation -->

<!-- auto:bot:fishery:collapse -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Obnovljiv vir: ribiška flota + ribe"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 87.3, 69.1, 27.5, 0.04, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [10, 22.4, 47, 79.3, 39.9, 11.4, 3.23, 0.92, 0.26, 0.07, 0.02, 0.01, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

*Črte: modra = Ribe (% zmogljivosti) · oranžna = Ladje*
<!-- /auto:bot:fishery:collapse -->

> [!sim] fishery
> Interaktivno: [Ribištvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery). Poišči nastavitev tehnologije, pri kateri nihanje preide v zlom: sprememba vhoda je majhna, sprememba izida popolna.

## Primeri

| Področje | Nelinearen odnos | Presenečenje |
|---|---|---|
| **Vsakdan** | Spanje in uspešnost | ena kratka noč komaj šteje, teden takih je katastrofa |
| **Osebno / zdravje** | Odmerek in učinek (zdravila, alkohol, kofein) | koristi pri majhnih odmerkih, škoda pri velikih |
| **Posel / delo** | Velikost ekipe in učinek | dodajanje ljudi zamujajočemu projektu ga še bolj zamakne (Brooksov zakon) |
| **Okolje** | Hranila in bistrost jezera | bistro jezero po pragu preskoči v kalno in se ne vrne zlahka |
| **Družba** | Sprejemniki in širjenje norme | dolgo se nič ne zgodi, nato prelomna točka |
| **Tehnologija** | Obremenitev strežnika in odzivni čas | ravno do ~70–80 % izkoriščenosti, nato eksplodira (vrste) |

## Pogosti nesporazumi

- **»Majhni vzroki imajo majhne učinke.«** Blizu praga imajo lahko majhni vzroki ogromne učinke.
- **»Če je več pomagalo, bo še več pomagalo še bolj.«** Večina koristi se nasiči; mnoge se obrnejo.
- **»Pragovi so redki.«** V biologiji, ekologiji in infrastrukturi so pravilo.
- **»Nelinearnost pomeni kaos.«** Pomeni, da vedenje v različnih območjih spremeni značaj; ko poznaš obliko, je pogosto precej predvidljivo.

## Poglobljeno

**Histereza.** Mnogi nelinearni sistemi se ne vrnejo po isti poti, po kateri so prišli. Jezero, ki je po obremenitvi s hranili postalo kalno, lahko ostane kalno, tudi ko obremenitev pade nazaj pod stari prag; sistem ima dve stabilni stanji, v katerem je, pa je odvisno od zgodovine. Okrevanje potrebuje veliko večji potisk od tistega, ki je povzročil preskok. *(ozadje)*

**Nelinearnost vrst.** V preprosti vrsti povprečni čas čakanja narašča približno kot izkoriščenost ÷ (1 − izkoriščenost): pri 50 % obremenitvi je 1 enota, pri 90 % 9, pri 95 % 19. Zato sistemi, ki tečejo »učinkovito« blizu polne zmogljivosti, postanejo počasni in krhki. *(ozadje)*

**Brooksov zakon** (*The Mythical Man-Month*, 1975): dodajanje ljudi zamujajočemu programskemu projektu ga še bolj zamakne. Komunikacijske poti rastejo približno s kvadratom velikosti ekipe, novi ljudje pa potrebujejo uvajanje od najbolj zaposlenih strokovnjakov. To je nelinearnost in zamik hkrati. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt) opiše oster prelom v trendih duševnega zdravja mladostnikov okoli let 2012–2015, vzorec prelomne točke, skladen z nelinearnim pragom v sprejemanju pametnih telefonov in družbenih omrežij. [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke) opiše nelinearnost odmerka in odziva pri užitku in bolečini: več dražljaja sčasoma prinese manj užitka. [[books/odresitev-revolucionarno-znanstveno-dokazano-zdravljenje-kronicne|Odrešitev]] (Gordon in Ziv) kronično bolečino obravnava kot sistem, obtičal v drugem stabilnem stanju, kot neke vrste histerezo.

## Povezave

[[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/zoo/renewable-resource|Obnovljiv vir]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons|Tragedija skupnega]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits|Plasti omejitev]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us|4. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj nelinearnosti naredijo sisteme presenetljive?
> Ko se sistem premika, spreminjajo relativno moč povratnih zank, zato lahko vedenje preklopi način brez novega zunanjega vzroka.

> [!question]- Kaj je histereza?
> Ko se sistem, ki je prečkal prag, ne vrne v staro stanje zgolj z obratom vzroka; potrebuje veliko večji potisk nazaj.

> [!question]- Navedi primer, ko več nečesa prinese manj želenega rezultata.
> Več avtomobilov na zamašeni cesti zmanjša pretok; več ljudi na zamujajočem projektu ga še upočasni; višji odmerki zdravila škodijo.

## Zanesljivost

**Visoka** za pojem; **srednja** za Meadowsine lastne primere.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri v razdelku »Linear Minds in a Nonlinear World«: mislim, da smrekov zavijač v gozdovih vzhodne Kanade, erozija prsti in pridelki ter morda promet. Preveri, katere in kako jih opiše.
> - Besedilo njene trditve, da nelinearnosti spreminjajo relativno moč povratnih zank.
