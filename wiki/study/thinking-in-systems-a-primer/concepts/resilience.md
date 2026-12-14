---
type: "concept"
title: "Odpornost (prožnost)"
book: "thinking-in-systems-a-primer"
chapter: 3
lang: "sl"
confidence: "high"
tags: ["odpornost", "povratna-zveza", "zakaj-sistemi-delujejo"]
updated: "2026-12-14"
---
# Odpornost (prožnost)

> [!abstract] Definicija
> **Odpornost** (*resilience*) je zmožnost sistema, da preživi in vztraja v spreminjajočem se okolju: da vpije motnje in se opomore. Izvira iz **bogate strukture številnih povratnih zank**, ki sistem lahko obnovijo na različne načine, v različnih časovnih merilih in z odvečnostjo, na najvišji ravni pa iz zmožnosti, da se uči in to strukturo na novo zgradi.

## Preprosto povedano

Odporen sistem je tisti, ki prenese udarec in si opomore. Telo, ki premaga okužbo, gozd, ki po požaru zraste znova, družina, ki po izgubi službe stopi skupaj, podjetje, ki preživi recesijo. Skupna jim ni togost. Skupno jim je, da imajo **več načinov, kako se vrniti**.

Meadows opiše plasti:
- **Obnavljajoče zanke.** Uravnoteževalne zanke, ki sistem po potisku povlečejo nazaj proti običajnemu stanju (vročina, imunski odziv, prihranki, porabljeni po izgubi).
- **Zanke, ki obnavljajo obnavljajoče zanke** (meta-odpornost). Telo se ne le bori z okužbo, ampak imunski sistem tudi obnovi in prilagodi.
- **Učenje in razvoj.** Na najvišji ravni lahko sistem ustvari povsem nove zanke: družba, ki po krizi izumi novo ustanovo.

Odpornost **ni isto kot stabilnost**. Stalen sistem je lahko krhek (vse je v redu, dokler ni), nihajoč pa izjemno odporen (divji ekosistem, ki niha s sezonami, a se nikoli ne zruši). Meadowsina podoba je planota: na njej sistem lahko tava in zanke ga vračajo; na robovih pade v drugo stanje. **Roba običajno ne vidiš, dokler nisi šel čezenj.**

## Zakaj je pomembno

- **Odpornost pogosto žrtvujemo za produktivnost ali stabilnost**, ker je njena vrednost ob običajnih dneh nevidna. Monokulturno kmetijstvo, vitke dobavne verige in strategije z enim dobaviteljem vse povečajo proizvodnjo in zmanjšajo odpornost.
- **Izguba odpornosti je tiha.** Sistem deluje naprej, dokler ga motnja, ki bi jo nekoč vpil, ne prevrne.
- **Upravljati za odpornost pomeni varovati obnavljajoče mehanizme**, ne le izida: biotsko raznovrstnost, rezerve, rezervni čas, raznoliko znanje, lokalno zmožnost odziva.

## Diagram

Plasti odpornosti: veliko obnavljajočih zank, pa zanke, ki jih vzdržujejo, in zmožnost učenja.

```mermaid
flowchart TB
  D["Motnja"] -->|"+"| G["Odmik od običajnega stanja"]
  G -->|"+"| L1["Obnavljajoča zanka 1<br/>(npr. poraba rezerv)"]
  G -->|"+"| L2["Obnavljajoča zanka 2<br/>(npr. nadomestni dobavitelj)"]
  G -->|"+"| L3["Obnavljajoča zanka 3<br/>(npr. medsebojna pomoč)"]
  L1 -->|"− · B1"| G
  L2 -->|"− · B2"| G
  L3 -->|"− · B3"| G
  M["Meta-raven: obnovi rezerve,<br/>uči se, ustvari nove zanke"] -.->|"+ krepi"| L1
  M -.->|"+"| L2
  M -.->|"+"| L3
  linkStyle 4 stroke:#2f6f8f,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
  linkStyle 6 stroke:#2f6f8f,stroke-width:2px
```

## Vedenje skozi čas

Model ribištva iz 2. poglavja pokaže, kako odpornost zamenjamo za nekaj drugega. S skromno tehnologijo ulov na ladjo hitro pade, ko rib upada, in ta obnavljajoča zanka ohranja populacijo rib na zdravi ravni:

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

Naredi floto bolj *učinkovito* pri lovu redkih rib in ista struktura izgubi obnavljajoči signal. Nekaj časa je ulov večji, nato sistem pade čez rob:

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
> Interaktivno: [Ribištvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery). Tehnologijo dvigaj korak za korakom. Opazi, da je sistem videti v redu (visok ulov) vse do trenutka, ko se zruši.

## Primeri

| Področje | Odporna zasnova | Učinkovitost, ki jo razjeda |
|---|---|---|
| **Vsakdan** | hladilnik in shramba z nekaj rezervami | kupovanje natanko tistega, kar potrebuješ za vsak obrok |
| **Osebno / zdravje** | spanje, raznolika telesna dejavnost, družbene vezi | kronično preobremenjevanje, »ker zmorem« |
| **Posel / delo** | več dobaviteljev, navzkrižno usposobljeni zaposleni | en sam vir, vsak specialist, brez rezerve |
| **Okolje** | raznolika mešana kultura, žive meje | visokodonosna monokultura z velikimi vložki |
| **Družba** | lokalno odločanje, medsebojna pomoč | popolna centralizacija |
| **Tehnologija** | odvečnost, postopna degradacija, varnostne kopije | ena regija, brez nadomestne poti, tesno sklopljene storitve |

## Pogosti nesporazumi

- **»Odporen = stabilen.«** Stabilnost govori o tem, koliko sistem niha; odpornost o tem, ali si opomore.
- **»Odporen = nespremenljiv.«** Najbolj odporni sistemi se pogosto močno spreminjajo: prilagajajo se, učijo in reorganizirajo.
- **»Odpornost lahko merimo po tem, kako dobro gre.«** Dobra uspešnost o odpornosti pove malo; rob je neviden, dokler ga ne prečkaš.
- **»Odvečnost je potrata.«** Odvečne zanke *so* odpornost. Njihovo rezanje je ob običajnem dnevu videti zastonj.

## Poglobljeno

**Inženirska in ekološka odpornost.** Holling (1973) je ločil dva pomena: kako hitro se sistem vrne v ravnovesje (inženirska odpornost) in kako veliko motnjo lahko vpije, preden preide v drug režim (ekološka odpornost). Jezero si lahko hitro opomore od majhnih sunkov hranil, a po enem velikem sunku trajno preskoči iz bistrega v kalno. Meadowsina podoba planote ustreza ekološkemu pomenu. *(ozadje)*

**Zahtevana raznolikost.** Ashbyjev zakon zahtevane raznolikosti (*law of requisite variety*) pravi, da regulator potrebuje vsaj toliko možnih odzivov, kolikor je vrst motenj, s katerimi mora opraviti. To je formalni razlog, zakaj je raznolikost obnavljajočih zank pomembna: sistem z enim načinom odziva je odporen le proti eni vrsti pretresa. *(ozadje)*

**Zgodnji opozorilni signali.** Sistemi blizu prelomne točke pogosto kažejo »kritično upočasnitev« (*critical slowing down*): od majhnih motenj si opomorejo počasneje, njihova nihanja pa postanejo večja in bolj avtokorelirana. Ekologi (Scheffer in drugi) jih uporabljajo kot opozorilo, da je rob planote blizu. To deloma odgovori na Meadowsino skrb, da je odpornost nevidna. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/lifespan-why-we-ageand-why-we|Lifespan]] (Sinclair) opiše staranje kot postopno izgubo zmožnosti telesa, da se popravi in obnovi, kot izgubo odpornosti, ki se pokaže kot krhkost dolgo pred katerokoli posamezno boleznijo. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant) govori deloma o gradnji osebne meta-odpornosti: učenja, kako se učiti in kako si opomoči po neuspehih. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) primerja družbe, ki so ohranile raznolike nadomestne možnosti, s tistimi, ki so vse stavile na en sistem.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/self-organization|Samoorganizacija]] · [[study/thinking-in-systems-a-primer/concepts/hierarchy|Hierarhija]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|Zaloge kot blažilniki]] · [[study/thinking-in-systems-a-primer/zoo/renewable-resource|Obnovljiv vir]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity|Nelinearnost]] · [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers|#11 blažilniki]] · [[study/thinking-in-systems-a-primer/chapters/03-why-systems-work-so-well|3. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj sistem strukturno naredi odpornega?
> Številne povratne zanke, ki ga lahko obnovijo na različne načine in v različnih časovnih merilih, z odvečnostjo, pa zanke višje ravni, ki te zanke obnavljajo in sistemu omogočajo učenje.

> [!question]- Zakaj odpornost tako pogosto žrtvujemo?
> Njene koristi so v običajnih časih nevidne, učinkovitost, pridobljena z njeno odstranitvijo, pa se takoj pokaže v proizvodnji in stroških.

> [!question]- Navedi primer sistema, ki močno niha, a je zelo odporen.
> Naravni ekosistem s sezonskimi nihanji populacij ali človeško telo, katerega srčni utrip in temperatura se ves čas spreminjata, a se vedno vrneta v običajni razpon.

## Zanesljivost

**Visoka** za pojem in glavne točke; **srednja** za Meadowsine lastne primere.

> [!warning] ⚠️ Preveri v knjigi
> - Podoba odpornosti kot planote (ali pokrajine) z robovi: preveri, ali jo Meadows uporabi.
> - Njeni primeri odpornosti, izgubljene zaradi produktivnosti: mislim, da omeni industrijsko kmetijstvo ali gozdarstvo, dobavo »ravno ob pravem času« in morda človeško telo pod stresom.
> - Ali je »meta-resilience« njen točen izraz.
