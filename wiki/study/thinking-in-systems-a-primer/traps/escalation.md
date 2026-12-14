---
type: "trap"
title: "Stopnjevanje (eskalacija)"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "tekmovanje", "krepilna-zanka"]
updated: "2026-12-14"
---
# Stopnjevanje (eskalacija)

> [!abstract] Definicija
> Ko je stanje ene zaloge določeno s poskusom, da bi **presegla** stanje druge zaloge, in obratno, se dve uravnoteževalni zanki združita v eno **krepilno zanko**. Rezultat je eksponentna rast na obeh straneh: oboroževalna tekma, cenovna vojna, prepir s povzdigovanjem glasu, licitacijska vojna. Traja, dokler ena stran ne propade ali se kaj ne zlomi. Angleško *escalation*.

## Preprosto povedano

Vsaka stran zase poganja povsem smiselno uravnoteževalno zanko: »Rad bi bil malo pred njimi. Oni imajo več, zato bom dodal.« Če tako razmišlja le ena stran, se ustali malo pred drugo. Če tako razmišljata **obe**, vsak korak ene poveča vrzel druge, kar sproži njen korak, kar spet poveča vrzel prve. Dve uravnoteževalni zanki, vsaka usmerjena v premikajoči se cilj, ki ga postavlja druga, tvorita eno krepilno zanko.

Rast je eksponentna, zato se pospešuje, in jo je od znotraj zelo težko ustaviti, ker vsaka stran vidi le stopnjevanje druge in svoj razumen odziv. »Samo branimo se« drži na obeh straneh.

## Zakaj je pomembno

- Oboroževalne tekme, cenovne vojne, negativne politične kampanje, oglaševalske vojne, inflacija diplom in stopnjevanje osebnih sporov imajo isto strukturo.
- Stopnjevanje kuri vire na obeh straneh, ne da bi spremenilo njun relativni položaj.
- Je past, ker se slabo konča: z izčrpanostjo, propadom ene strani ali nesrečo.

## Izhod (Meadows)

1. **Zavrni tekmovanje:** enostranska razorožitev. Ena stran namerno meri nižje od druge. Težko izvedljivo, a krepilna zanka se tedaj obrne navzdol in tekma se umiri na obeh straneh.
2. **Izpogajaj nov sistem** z uravnoteževalnimi zankami, ki omejujejo stopnjevanje: pogodbe o nadzoru oborožitve, dogovorjene zgornje meje porabe, pravila poštene igre.

## Diagram

```mermaid
flowchart LR
  A["Zaloga strani A<br/>(orožje, oglasi, popusti)"] -->|"+"| TB["Cilj B<br/>(A × (1 + prednost))"]
  TB -->|"+"| BB["B dodaja"]
  BB -->|"+"| B["Zaloga strani B"]
  B -->|"+"| TA["Cilj A<br/>(B × (1 + prednost))"]
  TA -->|"+"| AB["A dodaja"]
  AB -->|"+ · R (stopnjevanje)"| A
  linkStyle 5 stroke:#c0632d,stroke-width:2px
```

*Branje:* v veliki zanki ni nobenega »−«, zato je krepilna. Vsaka stran ima tudi svojo majhno uravnoteževalno zanko (več ko ima A, manjša je vrzel A), a cilj se nenehno odmika.

## Vedenje skozi čas

**Obe želita biti 10 % spredaj:** eksponentna rast na obeh straneh, s 100 na približno 700 v 40 letih. Njun relativni položaj se skoraj ne spremeni.

<!-- auto:bot:escalation:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Stopnjevanje: dve strani, ki želita biti v prednosti"
  x-axis "leta" [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40]
  y-axis "" 0 --> 800
  line [100, 106, 116, 128, 142, 157, 173, 191, 211, 233, 258, 285, 315, 348, 385, 425, 470, 519, 573, 634, 700]
  line [90, 104, 116, 128, 142, 157, 173, 191, 211, 233, 258, 285, 315, 348, 385, 425, 470, 519, 573, 634, 700]
```

*Črte: modra = Stran A · oranžna = Stran B*
<!-- /auto:bot:escalation:baseline -->

**Enostranska zadržanost (B meri 20 % *pod* A):** zanka teče nazaj in obe strani se umirita.

<!-- auto:bot:escalation:unilateral -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Stopnjevanje: dve strani, ki želita biti v prednosti"
  x-axis "leta" [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40]
  y-axis "" 0 --> 100
  line [100, 96.2, 90.7, 85.3, 80.2, 75.4, 70.9, 66.6, 62.6, 58.8, 55.3, 52, 48.9, 45.9, 43.2, 40.6, 38.1, 35.8, 33.7, 31.7, 29.8]
  line [90, 82.7, 77.5, 72.8, 68.4, 64.3, 60.4, 56.8, 53.4, 50.2, 47.2, 44.3, 41.7, 39.2, 36.8, 34.6, 32.5, 30.6, 28.7, 27, 25.4]
```

*Črte: modra = Stran A · oranžna = Stran B*
<!-- /auto:bot:escalation:unilateral -->

**Dogovor o enakosti (obe prednosti 0):** tekma se ustavi, kjer je.

<!-- auto:bot:escalation:parity -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Stopnjevanje: dve strani, ki želita biti v prednosti"
  x-axis "leta" [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40]
  y-axis "" 0 --> 100
  line [100, 95.6, 95.1, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95]
  line [90, 94.4, 94.9, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95]
```

*Črte: modra = Stran A · oranžna = Stran B*
<!-- /auto:bot:escalation:parity -->

> [!sim] escalation
> Interaktivno: [Stopnjevanje](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/escalation). Opazi, da hitrost odziva spremeni le tempo, ne smeri.

*Opomba k modelu: vsaka stran se v 2 letih prilagodi ravni druge × (1 + prednost). Hitrost rasti izhaja iz prednosti: pri ±10 % je približno 5 % na leto.*

## Primeri

| Področje | Zalogi | Kaj se stopnjuje |
|---|---|---|
| **Vsakdan** | Glasnost glasbe dveh sosedov | vse glasneje |
| **Osebno / zdravje** | Prepir | vse ostrejše besede na obeh straneh |
| **Posel / delo** | Oglaševalska proračuna ali cene dveh podjetij | poraba gor ali cene dol, dokler marže ne izginejo |
| **Okolje** | Pesticidi proti odpornosti škodljivcev | močnejše kemikalije, odpornejši škodljivci |
| **Družba** | Vojaški arzenali; negativne kampanje | oboroževalna tekma; vse grši oglasi |
| **Tehnologija** | Neželena pošta proti filtrom; napadi proti obrambi | neskončna oboroževalna tekma |

## Pogosti nesporazumi

- **»Moramo slediti, sicer izgubimo.«** Lokalno včasih res, a tekma sama je izguba: obe strani plačata več za isti relativni položaj.
- **»Začela je druga stran.«** V krepilni zanki ni smiselnega prvega vzroka; obe jo ohranjata.
- **»Enostranska zadržanost je naivna.«** Je tvegana, a v modelu je to poteza, ki zanko obrne. Izpogajane omejitve so varnejša različica.

## Poglobljeno

**Richardsonov model oboroževalne tekme.** Lewis Fry Richardson je v tridesetih letih 20. stoletja napisal prvi matematični model oboroževalnih tekem: orožje vsake strani raste sorazmerno z orožjem druge, minus člen »utrujenosti« zaradi lastnih stroškov. Če so členi odziva močnejši od členov utrujenosti, tekma raste brez meja. Naš model je njegova preprosta različica. *(ozadje)*

**Rdeča kraljica.** V evoluciji se plenilci in plen ali zajedavci in gostitelji stopnjujejo na enak način (»teči moraš na vso moč, da ostaneš na istem mestu«). Odpornost na pesticide in antibiotike sta človeški različici. *(ozadje)*

**Milo za drago in umirjanje.** Strategija GRIT Charlesa Osgooda (1962) je predlagala majhne, napovedane, enostranske popustitve, ki se nadaljujejo, če jih druga stran vrne, kot izhod iz spirale hladne vojne: praktična oblika Meadowsinega prvega izhoda. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/life-3-0-being-human-in|Life 3.0]] (Tegmark) obravnava tekmo v zmogljivostih umetne inteligence med podjetji ali državami kot past stopnjevanja in zagovarja dogovore (Meadowsin drugi izhod). [[books/1984|1984]] (Orwell) si zamisli trajno, nadzorovano vojno kot stabilno stanje stopnjevanja. [[books/the-laws-of-human-nature|The Laws of Human Nature]] (Greene): zavist in grandioznost kot psihološko gorivo osebnega stopnjevanja.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/traps/policy-resistance|Odpor proti ukrepom]] · [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|Uspeh uspešnim]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 krepilne zanke]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kako dve uravnoteževalni zanki tvorita krepilno zanko?
> Cilj vsake strani je določen z zalogo druge (plus prednost), zato vsak popravek ene strani dvigne cilj druge.

> [!question]- Naštej Meadowsina izhoda.
> Enostranska razorožitev (zavrni tekmovanje) in pogajanje o sistemu z uravnoteževalnimi zankami, ki omejujejo stopnjevanje.

> [!question]- Kaj se v modelu spremeni, ko se obe strani odzivata hitreje?
> Le tempo tekme; smer ostane enaka.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri: mislim, da ameriško-sovjetska oboroževalna tekma in glasni sosedje ali oglaševanje. Preveri.
