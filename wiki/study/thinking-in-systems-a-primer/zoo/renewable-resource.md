---
type: "zoo"
title: "Obnovljiv vir (kapital + ribe)"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "sl"
confidence: "high"
tags: ["dve-zalogi", "obnovljiv-vir", "preseganje-meja-in-zlom", "zivalski-vrt"]
updated: "2026-12-14"
---
# Obnovljiv vir (kapital + ribe)

> [!abstract] Definicija
> Dve zalogi: **kapital** (ribiška flota), ki raste s ponovno vloženim dobičkom, in **obnovljiv vir** (ribe), ki se obnavlja s hitrostjo, odvisno od lastne velikosti. Krepilna zanka rasti flote naleti na uravnoteževalno zanko upadajočega ulova na ladjo. Glede na to, kako močan in kako hiter je ta uravnoteževalni signal, sistem doseže **ravnovesje**, **niha** ali **preseže meje in se zruši**.

## Preprosto povedano

Flota lovi populacijo rib, ki se razmnožuje. Ko je rib veliko, vsaka ladja ujame veliko, dobiček je visok in lastniki kupijo več ladij. Ko flota raste, populacija rib pada, vsaka ladja ujame manj, dobiček pade in naložbe se upočasnijo. To je uravnoteževalna zanka, ki naj bi sistem držala v mejah.

Od nafte se ta žival razlikuje po tem, da se vir **obnavlja**, hitrost obnove pa je odvisna od njegove velikosti. Majhna populacija rib se obnavlja počasi (malo staršev); prenaseljena tudi (omejena hrana). Obnova je najhitrejša nekje vmes. Zato je obnovljiv vir **omejen s tokom**: oskrbuje lahko večno, a le s hitrostjo, s katero se obnavlja.

Meadows iz iste strukture pokaže tri možne izide. Odloča, kako dobro flota še lovi ribe, ko jih je malo:
1. **Ravnovesje.** Ulov na ladjo hitro pade, ko rib upada, zato flota neha rasti, ko je populacija še zdrava.
2. **Nihanje.** Signal je šibkejši ali poznejši, zato flota prenihá, rib je manj, flota se skrči, ribe si opomorejo in cikel se ponovi.
3. **Preseganje meja in zlom.** Tehnologija (sonar, večje mreže, boljše ladje) ohranja visok ulov na ladjo tudi, ko je rib malo. Uravnoteževalni signal pride prepozno. Ribe so izlovljene pod raven, na kateri si še lahko opomorejo, nato pa propade še flota.

Grenak preobrat: **bolj ko je flota učinkovita, verjetnejši je zlom.** Učinkovitost oslabi prav tisto povratno zvezo, ki bi vir zaščitila.

## Zakaj je pomembno

- **Obnovljiv ne pomeni neizčrpen.** Izkoriščaj nad hitrostjo obnove dovolj dolgo ali potisni zalogo pod prag obnove, in obnovljiv vir se vede kot neobnovljiv.
- **Učinkovitost je lahko nevarna.** Izboljšanje zmožnosti izkoriščanja pri nizki gostoti odstrani opozorilni signal. Enako velja za vsako tehnologijo, ki prikrije redkost.
- **Signal mora priti iz vira.** Trajnostno upravljanje pomeni, da stanje vira izkoriščanje omeji zgodaj: kvote, vezane na ocene populacije, ne na potrebe flote.

## Diagram

```mermaid
flowchart LR
  S["Ladje"] -->|"+"| C["Ulov"]
  C -->|"+"| PR["Dobiček"]
  PR -->|"+"| I["Naložbe"]
  I -->|"+ · R1"| S
  C -->|"−"| F["Ribe"]
  F -->|"+"| CS["Ulov na ladjo"]
  CS -->|"+"| PR
  CS -->|"+ · B1"| C
  F -->|"+ (najhitreje pri srednji velikosti)"| RG["Obnova"]
  RG -->|"+ · R2/B2"| F
  linkStyle 3 stroke:#c0632d,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

*R1: dobiček → ladje → ulov. B1: ulov → manj rib → manjši ulov na ladjo. Zanka obnove je krepilna, ko je rib malo, in uravnoteževalna, ko jih je preveč.*

## Vedenje skozi čas

**Ravnovesje (privzeta tehnologija):** flota raste, dokler ulov na ladjo ne pokrije ravno stroškov in zamenjave. Ribe se ustalijo pri približno polovici zmogljivosti, ladij je približno 60, ulov pa približno 150 t na leto. To je v tem modelu po naključju ravno največji trajnostni donos.

<!-- auto:bot:fishery:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Obnovljiv vir: ribiška flota + ribe"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 92.8, 88.9, 83.9, 77.2, 69, 60.2, 52.5, 48, 47.1, 48.5, 50.2, 50.9, 50.7, 50.2, 49.8, 49.8, 49.9, 50, 50.1, 50]
  line [10, 14.8, 21.2, 29.6, 39.7, 50.2, 58.9, 63.4, 63.3, 61.1, 59.3, 58.9, 59.3, 60, 60.3, 60.3, 60.1, 60, 59.9, 60, 60]
```

*Črte: modra = Ribe (% zmogljivosti) · oranžna = Ladje*
<!-- /auto:bot:fishery:baseline -->

**Nihanje (boljša tehnologija, 1,5):** ladje ostanejo donosne pri nižji gostoti rib, zato flota prenihá. Ribe in flota nihajo desetletja.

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

**Preseganje meja in zlom (tehnologija 2,5):** ulov doseže vrh okoli 14. leta, ko je rib le še 40 % zmogljivosti, do 18. leta pa rib ni več. Flota sledi.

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
> Interaktivno: [Ribištvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery). Premikaj le drsnik tehnologije od 1 do 2,5 in opazuj, kako sistem preide skozi vsa tri vedenja.

*Opomba o modelu: pod 5 % zmogljivosti se ribe ne morejo več učinkovito razmnoževati (prag depenzacije). To je predpostavka modela, ki zlom naredi nepovraten, ne številka iz knjige.*

## Primeri

| Področje | Obnovljiva zaloga | Kapital za izkoriščanje | Prikrivajoča »učinkovitost« |
|---|---|---|---|
| **Vsakdan** | Tvoja zaloga energije in spanca | tvoj urnik | kofein ohranja visok učinek, medtem ko se zaloga prazni |
| **Osebno / delo** | Dobra volja in zdravje ekipe | pritisk vodstva | nadure in junaštva skrivajo izgorelost, dokler ljudje ne odidejo |
| **Posel** | Pripravljenost baze strank za nakup | stroški trženja | orodja za ciljanje še naprej ožemajo nasičen trg |
| **Okolje** | Ribolov (npr. trska ob Novi Fundlandiji) | flote vlečnih mrež | sonar in tovarniške ladje so ohranjali ulov, medtem ko je populacija padala *(ozadje)* |
| **Okolje** | Gozdovi, rodovitnost prsti | sečnja, kmetovanje | gnojila prikrivajo slabšanje zdravja prsti |
| **Tehnologija** | Zmogljivost vzdrževalcev odprte kode | podjetja, ki so od njih odvisna | samodejni boti za zahtevke skrivajo obremenitev |

## Pogosti nesporazumi

- **»Če je obnovljiv, ga ne more zmanjkati.«** Lahko, če zaloga pade pod prag obnove.
- **»Največji trajnostni donos je varen cilj.«** MSY je na robu: z negotovostjo in zamiki merjenje nanj pogosto prenihá. Ribiška znanost danes cilja pod njim.
- **»Boljša tehnologija pomaga viru.«** Boljša tehnologija izkoriščanja običajno oslabi uravnoteževalno povratno zvezo in naredi zlom verjetnejši, razen če je izkoriščanje omejeno posebej.
- **»Zlom je povzročilo slabo leto.«** Slabo leto je morda sprožilec; struktura je sistem naredila krhkega že dolgo prej.

## Poglobljeno

**Logistični model izkoriščanja.** Z obnovo r·F·(1 − F/K) je največja obnova r·K/4 pri F = K/2. Vsako izkoriščanje pod tem ima dve možni ravnovesji: stabilno nad K/2 in nestabilno pod njim. Izkoriščanje potiska zalogo proti nestabilni točki; ko jo prečka, zaloga upada sama od sebe. To je matematični razlog, zakaj se obnovljivi sistemi lahko prevrnejo. *(ozadje)*

**Odprt dostop in ekonomisti.** H. Scott Gordon (1954) je pokazal, da pri ribolovu z odprtim dostopom ladje vstopajo, dokler dobiček ni nič, kar običajno pomeni populacijo precej pod ravnjo, ki da največji trajnostni ulov, in daleč pod ravnjo, ki da največji dobiček. To je ista zgodba kot [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons|tragedija skupnega]], povedana s floto. *(ozadje)*

**Trska na Velikem novofundlandskem plitvinju.** Severna trska ob Novi Fundlandiji je stoletja vzdrževala ribolov. Industrijske vlečne ladje od 1960-ih so ulov povečale; populacija je padala; kvote, temelječe na optimističnih ocenah (deloma zavedenih z visokim ulovom na ladjo), so ostale previsoke. Leta 1992 je Kanada razglasila moratorij. Desetletja pozneje si populacija še vedno ni povsem opomogla. To je blizu Meadowsinemu tretjemu scenariju: učinkovita tehnologija je prikrivala upad, dokler ni bilo prepozno. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/governing-the-commons-the-evolution-of|Governing the Commons]] (Ostrom) vključuje dolgožive obalne ribolove, ki jih upravljajo lokalna pravila (npr. Alanya v Turčiji, kjer ribiči lovišča menjavajo z žrebom), kar je natanko močna, hitra uravnoteževalna zanka, ki so jo vgradili uporabniki sami. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) krčenje gozdov na Velikonočnem otoku obravnava kot obnovljiv vir, potisnjen čez prag obnove.

## Povezave

[[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource|Neobnovljiv vir]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons|Tragedija skupnega]] · [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|Zaloga v trgovini z zamiki]] (nihanje) · [[study/thinking-in-systems-a-primer/concepts/nonlinearity|Nelinearnost]] · [[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|#6 informacijski tokovi]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules|#5 pravila]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo|2. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj za obnovljiv vir pomeni »omejen s tokom«?
> Trajnostno ga je mogoče izkoriščati le do hitrosti njegove obnove. Mejo postavlja tok, ne zaloga.

> [!question]- Zakaj lahko bolj učinkovita flota povzroči zlom?
> Učinkovitost ohranja visok ulov na ladjo tudi, ko je rib malo, zato dobiček ne pade dovolj zgodaj, da bi ustavil rast flote. Uravnoteževalni signal pride prepozno.

> [!question]- Kaj v tem modelu odloča med ravnovesjem, nihanjem in zlomom?
> Kako močno in kako hitro se ulov na ladjo (in s tem naložbe) odzove na upadanje rib, skupaj s tem, kako hitro lahko flota raste.

## Zanesljivost

**Visoka** za strukturo in tri izide. **Srednja** za točen način, kako Meadows spreminja parametre.

> [!warning] ⚠️ Preveri v knjigi
> - Kako Meadows ustvari tri izide: mislim, da s spreminjanjem izkoristka na enoto kapitala pri nizki gostoti vira (tehnologija), a preveri, ali spremeni tudi hitrost rasti flote.
> - Točno besedilo »renewable resources are flow-limited; non-renewable resources are stock-limited«.
> - Ali omeni resnično ribištvo (mislim, da primera z Velikim novofundlandskim plitvinjem ne uporabi; to je ozadje).
