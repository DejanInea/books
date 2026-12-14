---
type: "zoo"
title: "Zaloga v trgovini z zamiki"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "sl"
confidence: "high"
tags: ["zamiki", "nihanje", "uravnotezevalna-zanka", "zivalski-vrt"]
updated: "2026-12-14"
---
# Zaloga v trgovini z zamiki

> [!abstract] Definicija
> Uravnoteževalna zanka, ki zalogo (zalogo avtomobilov pri prodajalcu) drži pri cilju, a z **zamiki** (*delays*) pri zaznavanju potrebe, pri odzivu nanjo in pri prejemu rezultata. Zamiki povsem razumno politiko **prenihajo in zanihajo**, protiintuitivno zdravilo pa je pogosto odzivati se **počasneje**, ne hitreje.

## Preprosto povedano

Prodajalka avtomobilov želi imeti na dvorišču dovolj avtomobilov za približno deset dni prodaje. Vsak dan jih nekaj proda in nekaj naroči. Če prodaja zraste, naroči več, da zalogo obnovi. Preprosta, razumna uravnoteževalna zanka.

Zdaj dodaj tri realistične zamike:
1. **Zamik zaznave.** Na en dober dan se ne odzove. Prodajo povpreči čez več dni, preden verjame, da se je res spremenila.
2. **Zamik odziva.** Ne zapre vse vrzeli z enim naročilom. Primanjkljaj nadoknadi v nekaj dneh.
3. **Zamik dobave.** Avtomobili, naročeni danes, pridejo iz tovarne čez nekaj dni.

Nato naj povpraševanje zraste za 10 % in tam ostane. Zaloga pade (proda se več, kot pride). Prodajalka to opazi, pozno, in naroči več, da pokrije večjo prodajo *in* obnovi zalogo. Naročila potrebujejo dneve, da pridejo, zato naroča naprej. Ko cev končno dostavi, dostavi preveč. Zaloga prenihá, prodajalka zmanjša naročila, zmanjšanja pridejo pozno in dvorišče se spet izprazni. **En sam trajen 10-% skok ustvari nihanja, ki so mnogo večja od 10 %.**

Meadows nato preizkusi očitne popravke. Skrajšanje zamika zaznave komaj pomaga. **Hitrejši odziv stvar poslabša.** *Počasnejši* odziv nihanje duši. Njena lekcija: zamiki močno določajo vedenje in sprememba njihove dolžine lahko vedenje močno spremeni, v obe smeri.

## Zakaj je pomembno

- **Nihanje je struktura, ne skrivnost.** Razcvet in zlom pri cenah prašičev, stanovanjih, surovinskih ciklih in ciklih zaposlovanja pogosto izvirajo iz te zanke: cilj, vrzel, popravni odziv in zamik.
- **Agresivno popravljanje ojačuje.** Ko ne vidiš cevi (kaj je že naročeno, zaposleno, posajeno, predpisano), močan odziv na vrzel prenihá.
- **Vzvod sta informacija in potrpežljivost.** Upoštevaj, kaj je že v cevi, ali se odzivaj nežneje. Oboje deluje bolje kot hitrejši odziv.

## Diagram

```mermaid
flowchart LR
  S["Prodaja"] -->|"+ ‖ zaznava"| PS["Zaznana prodaja"]
  PS -->|"+"| DI["Želena zaloga"]
  DI -->|"+"| GAP["Vrzel v zalogi"]
  INV["Zaloga na dvorišču"] -->|"−"| GAP
  GAP -->|"+ ‖ odziv"| O["Naročila"]
  PS -->|"+"| O
  O -->|"+ ‖ dobava"| DL["Dobave"]
  DL -->|"+ · B"| INV
  S -->|"−"| INV
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

*Ena uravnoteževalna zanka (B) s tremi zamiki ‖ na poti okrog.*

## Vedenje skozi čas

**Osnovni primer:** zaznava 5 dni, odziv 3 dni, dobava 5 dni. 25. dan povpraševanje trajno zraste za 10 %. Zaloga pade, prenihá novi cilj in tedne niha, preden se ustali.

<!-- auto:bot:inventory:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zaloga z zamiki: prodajalec avtomobilov"
  x-axis "dnevi" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 193, 206, 227, 228, 216, 214, 221, 225, 220, 217, 219, 222, 221, 219, 219]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Črte: modra = Avtomobili na dvorišču · oranžna = Želena zaloga (10 dni prodaje)*
<!-- /auto:bot:inventory:baseline -->

**Hitrejši odziv (1,5 dneva):** nihanja rastejo, namesto da bi izzvenela. V tem teku naročila nihajo med 0 in skoraj 3-kratnikom običajne prodaje.

<!-- auto:bot:inventory:faster -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zaloga z zamiki: prodajalec avtomobilov"
  x-axis "dnevi" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 195, 223, 234, 201, 213, 249, 209, 190, 254, 241, 174, 225, 279, 213, 172]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Črte: modra = Avtomobili na dvorišču · oranžna = Želena zaloga (10 dni prodaje)*
<!-- /auto:bot:inventory:faster -->

**Počasnejši odziv (7 dni):** nihanje skoraj izgine.

<!-- auto:bot:inventory:slower -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zaloga z zamiki: prodajalec avtomobilov"
  x-axis "dnevi" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 192, 194, 207, 218, 222, 222, 221, 220, 219, 220, 220, 220, 220, 220, 220]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Črte: modra = Avtomobili na dvorišču · oranžna = Želena zaloga (10 dni prodaje)*
<!-- /auto:bot:inventory:slower -->

> [!sim] inventory
> Interaktivno: [Zaloga](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory). Preden premakneš drsnik, napovej: bolje ali slabše? Nato primerjaj črtkane tokove (desna os): naročila nihajo mnogo bolj kot prodaja.

## Primeri

| Področje | Zaloga | Zamiki | Tipično nihanje |
|---|---|---|---|
| **Vsakdan** | Temperatura vode pod tušem | voda potrebuje sekunde, da pride do tebe | prevroče, prehladno, prevroče |
| **Osebno / zdravje** | Krvni sladkor z inzulinom | absorpcija, učinek | nihanja med hipo- in hiperglikemijo |
| **Posel / delo** | Število zaposlenih | opazimo obremenitev, zaposlovanje traja mesece | vala zaposlovanja, nato zamrznitve in odpuščanja |
| **Gospodarstvo** | Stanovanjski fond | dovoljenja in gradnja trajajo leta | gradbeni razcveti in zlomi |
| **Kmetijstvo** | Ponudba prašičev ali goveda | od reje do trga minejo meseci | klasični »prašičji cikel« cen |
| **Tehnologija** | Zmogljivost strežnikov s samodejnim skaliranjem | metrike zaostajajo, instance se zaganjajo počasi | plapolanje: gor, dol, ponovi |

## Pogosti nesporazumi

- **»Hitrejši odziv je vedno boljši.«** Le če vidiš tudi cev. Sicer hitrejši odziv pomeni pretiran odziv.
- **»Nihanja izvirajo iz nihajočega povpraševanja.«** Tu se je povpraševanje spremenilo enkrat. Nihanja nastanejo v sistemu samem.
- **»Odstrani zamike.«** Nekatere lahko skrajšaš (dobavo), mnogih ne. Praktični vzvod je običajno zamike *upoštevati*, ne odpraviti.

## Poglobljeno

**Sistemi drugega reda.** Uravnoteževalna zanka z zamikom se vede kot dušena vzmet: glede na razmerje med hitrostjo odziva in zamikom se cilju približa gladko (nadkritično dušeno), z nekaj nihaji (podkritično dušeno) ali z rastočimi nihaji (nestabilno). Inženirji vodenja mejo imenujejo stabilnostna rezerva; sistemski dinamiki jo kažejo z istimi tremi primeri. *(ozadje)*

**Pivska igra in učinek biča.** Forresterjeva skupina na MIT je izdelala namizno igro štiristopenjske dobavne verige (trgovec, veletrgovec, distributer, tovarna). Igralci skoraj vedno ustvarijo divja nihanja, pri čemer naročila nihajo tem bolj, čim više v verigi so. Analiza Johna Stermana (1989) je pokazala glavni vzrok: igralci prezrejo »dobavno cev« (*supply line*) že oddanih naročil. Logistika temu pravi *učinek biča*. *(ozadje)*

**Popravek z dobavno cevjo.** Standardna izboljšava je naročati glede na zalogo *in* tisto, kar je že naročeno (dobavna cev), ter oboje prilagajati nežno. V modelu to pomeni dodati informacijsko povezavo od cevi do odločitve o naročilu: poseg na točki [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|#6 informacijski tokovi]]. *(ozadje)*

**V tej knjižnici** *(Claudova povezava)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke) opiše ravnovesje užitka in bolečine v možganih z zakasnjenim protiodzivom: »škrati« na strani bolečine pridejo pozno in prenihajo, zato lov na užitek ustvarja nihanja v hrepenenje. To je biološko nihanje zaloge.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|Zaloge kot blažilniki]] · [[study/thinking-in-systems-a-primer/zoo/thermostat|Termostat]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|Omejena racionalnost]] · [[study/thinking-in-systems-a-primer/leverage/lp-09-delays|#9 zamiki]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|#6 informacijski tokovi]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo|2. pogl.]]

## Vprašanja za priklic

> [!question]- Naštej tri zamike v modelu prodajalca avtomobilov.
> Zamik zaznave (povprečenje prodaje, preden verjameš v spremembo), zamik odziva (postopno zapiranje vrzeli) in zamik dobave (od naročila do prihoda).

> [!question]- Zakaj hitrejši odziv nihanje poslabša?
> Prodajalka naroča močneje, medtem ko so prejšnja naročila še na poti. Ko vsa pridejo, zaloga prenihá še bolj, zmanjšanje pa prenihá v drugo smer.

> [!question]- Katera ena informacija bi prodajalkino politiko najbolj izboljšala?
> Koliko avtomobilov je že naročenih, a še ne dobavljenih (dobavna cev), da neha naročati za vrzeli, ki se že zapolnjujejo.

## Zanesljivost

**Visoka** za strukturo in glavni rezultat (hitrejši odziv poslabša, počasnejši duši). **Srednja** za Meadowsine točne številke.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsine vrednosti zamikov (mislim, da zaznava 5 dni, odziv 3 dni, dobava 5 dni in trajen 10-% dvig prodaje; moj model jih uporablja, a preveri).
> - Kaj poroča za vsako spremembo: spominjam se, da skrajšanje zamika zaznave stvari celo nekoliko poslabša, skrajšanje zamika odziva jih poslabša, podaljšanje (na približno 6 dni) pa nihanje duši. Preveri podrobnosti.
> - Ali omeni prašičji cikel ali pivsko igro (mislim, da ne; oboje je ozadje).
