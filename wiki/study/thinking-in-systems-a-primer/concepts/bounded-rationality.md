---
type: "concept"
title: "Omejena racionalnost"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "sl"
confidence: "high"
tags: ["omejena-racionalnost", "informacije", "odlocanje", "zakaj-nas-sistemi-presenecajo"]
updated: "2026-12-14"
---
# Omejena racionalnost

> [!abstract] Definicija
> **Omejena racionalnost** (*bounded rationality*, izraz Herberta Simona) pomeni, da ljudje sprejemajo razumne odločitve **na podlagi informacij, ki jih imajo**, te pa so nepopolne, zakasnele in lokalne. Vsak akter v sistemu se lahko s svojega položaja vede smiselno, sistem kot celota pa lahko še vedno da rezultate, ki jih nihče ne želi. Meadowsin sklep: **spremeni strukturo in informacijske tokove**, ne ljudi.

## Preprosto povedano

Predstavljaj si ribiča, ki se odloča, ali naj kupi še en čoln. Vidi svoj ulov, svoje posojilo, potrebe svoje družine. Ne vidi celotne zaloge rib, naložbenih načrtov drugih flot ali stopnje obnavljanja ribolovnega območja. S tem, kar ve, je nakup čolna racionalen. Vsak ribič sprejme enako racionalno odločitev, in ribolov propade.

Simon je pokazal, da resnični odločevalci ne optimizirajo: **zadovoljijo se** (*satisficing*), iščejo dovolj dobro možnost med redkimi, ki jih opazijo, z uporabo pravil palca, z omejeno pozornostjo in omejenim časom. Meadows doda sistemski del: **kje nekdo stoji v sistemu, določa, katere informacije dobi**, in s tem, kaj je zanj racionalno. Postavi druge ljudi na isto mesto in se bodo večinoma vedli enako.

Zato obtoževanje posameznikov redko popravi sistem. Zamenjaj vodjo, ministra, ribiča, in naslednik, ki se sooča z enakimi spodbudami in enakimi informacijami, sprejema zelo podobne odločitve. Vzvod je v preoblikovanju tega, kar ljudje vidijo, in tega, za kar so nagrajeni.

## Zakaj je pomembno

- **Pojasni »neracionalne« kolektivne izide** (skupno dobro, oboroževalne tekme, naval na banke, prometne zastoje), ne da bi predpostavili, da je kdo neumen ali zloben.
- **Premakne vprašanje** z »kdo je kriv?« na »katere informacije in spodbude daje ta položaj?«
- **Pokaže na vzvod:** boljši, hitrejši, popolnejši informacijski tokovi ([[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|#6]]) in boljša pravila ([[study/thinking-in-systems-a-primer/leverage/lp-05-rules|#5]]).

## Diagram

Skupni pašnik kot omejena racionalnost: vsak pastir zasebni dobiček vidi takoj, skupna izguba pa ga doseže šibko in pozno.

```mermaid
flowchart LR
  H["Moja čreda"] -->|"+"| MY["Moj dohodek<br/>(viden jasno, zdaj)"]
  MY -->|"+ · R (moja spodbuda)"| H
  H -->|"+"| TOT["Skupna paša"]
  TOT -->|"−"| GR["Trava"]
  GR -->|"+ ‖ (skupno, razredčeno 1/N)"| MY2["Moj donos na žival"]
  MY2 -->|"+ · B (šibka, pozna)"| H
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
```

*Branje:* zanka R (moja čreda → moj dohodek → moja čreda) je močna in takojšnja. Zanka B (moja čreda → skupna paša → trava → moj donos → moja čreda) ima en »−«, zato je uravnoteževalna, a je razdeljena med vse pastirje in zakasnela, zato je vsak od njih komaj čuti.

## Vedenje skozi čas

**Deset pastirjev:** vsak vidi le desetino škode, ki jo povzroči. Čreda preseže mejo in pašnik propade.

<!-- auto:bot:commons:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedija skupnega: skupni pašnik"
  x-axis "leta" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 200
  line [100, 95.4, 89.4, 77.6, 52.2, 2.75, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [10, 20.5, 41.4, 81, 147, 199, 112, 61.2, 33.5, 18.3, 10, 5.48, 3, 1.64, 0.9, 0.49, 0.27, 0.15, 0.08, 0.04, 0.02]
```

*Črte: modra = Trava (% zmogljivosti) · oranžna = Govedo (glav)*
<!-- /auto:bot:commons:baseline -->

**En lastnik:** isti pašnik, iste živali, a odločevalec čuti celotno izgubo. Čreda se ustali pod nosilnostjo. Isti ljudje, drugačen informacijski tok, drugačen sistem.

<!-- auto:bot:commons:private -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedija skupnega: skupni pašnik"
  x-axis "leta" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 100
  line [100, 95.5, 90.7, 83.9, 76.2, 70.1, 67.6, 68.4, 70.4, 71.8, 72.2, 71.8, 71.3, 70.9, 70.9, 71, 71.2, 71.2, 71.2, 71.2, 71.2]
  line [10, 19.5, 34.2, 51.8, 65.2, 68.3, 63.8, 58.6, 55.9, 55.9, 57.3, 58.6, 59.3, 59.2, 58.8, 58.4, 58.3, 58.4, 58.5, 58.6, 58.6]
```

*Črte: modra = Trava (% zmogljivosti) · oranžna = Govedo (glav)*
<!-- /auto:bot:commons:private -->

> [!sim] commons
> Interaktivno: [Tragedija skupnega](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/commons). Spreminjaj število pastirjev in opazuj, kako se spreminja moč povratne zanke, ki jo čuti vsak od njih.

## Primeri

| Področje | Kaj akter vidi | Česa ne vidi | Rezultat |
|---|---|---|---|
| **Vsakdan** | Z avtom bom hitreje v službi | vsi drugi sklepajo enako | prometni zastoji |
| **Osebno / zdravje** | Ta ena sladica, ta en večer na telefonu | kumulativni vzorec | navade, ki jih ni nihče izbral |
| **Posel / delo** | Cilji mojega oddelka | stroški, preneseni na druge oddelke | suboptimizacija |
| **Okolje** | Moj ulov, moje posojilo | celotna zaloga, obnavljanje | propad ribolova |
| **Družba** | Varčevalci slišijo govorico | banka je plačilno sposobna, če nihče ne dvigne | naval na banko |
| **Tehnologija** | Moja storitev ob napaki ponovi zahtevo | tisoče odjemalcev hkrati ponovi zahtevo | nevihta ponovitev, izpad |

## Pogosti nesporazumi

- **»Omejena racionalnost pomeni, da so ljudje neracionalni.«** Ne: racionalni so znotraj meja svojih informacij in položaja.
- **»Samo izobrazimo ljudi.«** Znanje pomaga manj kot preoblikovanje povratne zanke: ljudje se odzivajo na to, kar vidijo *zdaj*, in na to, za kar so nagrajeni.
- **»S popolnimi informacijami bi bilo vse v redu.«** Informacija ni dovolj, če spodbude kažejo drugam. Informacijski tokovi in pravila morajo delovati skupaj.
- **»Potem ni nihče odgovoren.«** Meadows nikogar ne opravičuje; pravi, da odgovornost vključuje oblikovanje sistema tako, da se smiselne lokalne odločitve seštejejo.

## Poglobljeno

**Simon proti ekonomiji.** Herbert Simon (Nobelova nagrada za ekonomijo, 1978) je nasprotoval »ekonomskemu človeku«, ki vse ve in popolno optimizira. Njegova alternativa: odločevalci se zadovoljijo znotraj meja znanja, računanja in časa. Meadows to uporabi za kritiko predpostavke nevidne roke, da posamično optimiziranje samodejno ustvari skupno dobro. *(ozadje)*

**Hevristike in pristranskosti.** Kahneman in Tversky sta pozneje dokumentirala specifična sistematična odstopanja (sidranje, razpoložljivost, odpor do izgube). Gerd Gigerenzer odgovarja, da preproste hevristike pogosto dobro delujejo v okoljih, za katera so se razvile: omejena racionalnost ni le napaka, ampak prilagoditev. Tabora se ne strinjata, koliko zaupati intuiciji, a oba podpirata Meadowsino točko, da informacijsko okolje oblikuje odločitev. *(ozadje)*

**Meadowsina »nevidna noga«.** Meadowsina besedna igra (približno): nevidna roka posameznikovega lastnega interesa lahko postane *nevidna noga*, ki brcne skupno dobro. *(⚠️ preveri, ali je ta izraz v knjigi ali v drugem njenem besedilu)*

**V tej knjižnici** *(Claudove povezave)*: [[books/vec-razumnosti-vodnik-za-boljso-uporabo|Več razumnosti]] (Pinker): cela knjiga o racionalnosti z orodji (verjetnost, Bayes, teorija iger) za širjenje meja in razlago, zakaj racionalni posamezniki ustvarijo neracionalne kolektive (»tragedija skupnega pri racionalnosti«). [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): miselnost znanstvenika kot način posodabljanja omejenega miselnega modela. [[books/sest-klobukov-razmisljanja|Šest klobukov razmišljanja]] (de Bono): namerno orodje za gledanje z več položajev, da vidiš, kaj en položaj skriva. [[books/governing-the-commons-the-evolution-of|Governing the Commons]] (Ostrom) pokaže resnične skupnosti, ki spremenijo svoje informacijske tokove in pravila, tako da se lokalna racionalnost sešteje.

## Povezave

[[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons|Tragedija skupnega]] · [[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/concepts/boundaries|Meje sistema]] · [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure|Dogodki, vedenje, struktura]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|#6 informacijski tokovi]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us|4. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj pomeni »zadovoljevanje« (*satisficing*)?
> Izbira prve dovolj dobre možnosti med tistimi, ki jih opaziš, namesto iskanja optimuma.

> [!question]- Zakaj zamenjava osebe redko spremeni vedenje sistema?
> Naslednik z istega položaja dobi enake informacije in spodbude ter sprejema podobne odločitve.

> [!question]- Kaj se v modelu skupnega pašnika spremeni med scenarijema »10 pastirjev« in »1 lastnik«?
> Le to, kako močno odločevalec čuti skupno izgubo (informacijski tok), in že to spremeni propad v stabilno čredo.

> [!question]- Na kateri dve točki vzvoda kaže omejena racionalnost?
> Informacijski tokovi (#6) ter pravila oziroma spodbude (#5).

## Zanesljivost

**Visoka** za pojem in Simonov izvor. **Srednja** za podrobnosti, kako ga predstavi Meadows (primeri, vrstni red).

> [!warning] ⚠️ Preveri v knjigi
> - Katere primere Meadows uporabi v tem razdelku (mislim, da ribiče in poslovneža, ki se odloča o naložbi).
> - Ali je izraz »nevidna noga« v tej knjigi njen.
