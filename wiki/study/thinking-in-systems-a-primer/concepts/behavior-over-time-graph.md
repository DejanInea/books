---
type: "concept"
title: "Graf vedenja skozi čas"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["orodja", "vzorci"]
updated: "2026-12-14"
---
# Graf vedenja skozi čas

> [!abstract] Definicija
> **Graf vedenja skozi čas** (*behavior-over-time graph*, BOT) prikazuje zalogo (ali tok) v odvisnosti od časa. Pokaže **vzorec** sistema (rast, upadanje, zasledovanje cilja, nihanje, S-krivuljo, preseganje meja in zlom), ne posameznega dogodka.

## Preprosto povedano

Novice poročajo o *dogodkih*: »zaloga je ta mesec padla za 10 %.« Graf vedenja skozi čas pokaže *vedenje*: zaloga že tri leta niha s periodo 6 mesecev. Graf premakne pozornost od »kaj se je pravkar zgodilo?« k »kaj ta sistem vedno znova počne?«, kar je vprašanje, ki vodi k strukturi.

Meadows grafe vedenja uporablja povsod: kad, ki se prazni in miruje, kava, ki se približuje sobni temperaturi, rastoče prebivalstvo, nihajoče zaloge, črpanje nafte, ki raste in pada. Vsak graf je *podpis*. Ko poznaš glavne oblike, lahko pogledaš krivuljo in uganeš, katere zanke delujejo, ali pogledaš strukturo in uganeš, kakšno krivuljo bo ustvarila.

Pri grafu vedenja šteje **oblika**, ne točne številke: ali raste, pada, se izravna, prenihava, niha, in približno kdaj. Časovna os mora biti dovolj dolga, da pokaže obliko. Mnoge napačne presoje izvirajo iz okna, ki je prekratko, da bi videli preobrat.

## Zakaj je pomembno

- **Je most med dogodki in strukturo.** Dogodki → vzorci (graf) → struktura (zanke) je lestev, po kateri se Meadows vzpne v [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure|dogodki, vedenje, struktura]].
- **Oblike diagnosticirajo zanke.** Čista eksponentna rast → prevladuje ena krepilna zanka. Asimptotično približevanje → uravnoteževalna zanka. Nihanje → uravnoteževalna zanka z zamikom. S-krivulja → prevlada se premakne od R k B. Preseganje meja in zlom → zakasnjena uravnoteževalna zanka in meja, ki jo je mogoče razkrojiti.
- **Je poceni.** Narišeš ga lahko na prtiček, prosiš ljudi, naj narišejo, kar pričakujejo, in primerjaš.

## Glavne oblike

| Oblika | Tipična struktura | Primer v tem vodiču |
|---|---|---|
| **Linearna rast/upadanje** | stalen neto tok, brez povratne zveze | [[study/thinking-in-systems-a-primer/concepts/flow\|polnjenje kadi]] |
| **Eksponentna rast / upadanje** | prevladuje krepilna zanka | [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop\|prebivalstvo]] |
| **Zasledovanje cilja** | prevladuje uravnoteževalna zanka | [[study/thinking-in-systems-a-primer/concepts/balancing-loop\|termostat]] |
| **S-krivulja (logistična)** | najprej prevladuje R, nato B, ko se bliža meja | [[study/thinking-in-systems-a-primer/zoo/shifting-dominance\|premikanje prevlade]] |
| **Nihanje** | uravnoteževalna zanka z zamikom | [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays\|zaloga v trgovini z zamiki]] |
| **Preseganje meja in zlom** | rast prepozno naleti na razkrojljivo mejo | [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons\|tragedija skupnega]], [[study/thinking-in-systems-a-primer/zoo/renewable-resource\|ribištvo]] |

## Diagram

Od grafa do strukture: diagnostična pot.

```mermaid
flowchart TB
  Q["Nariši zalogo v dolgem obdobju"] --> A{"Oblika?"}
  A -->|"se vse bolj pospešuje"| R["Prevladuje krepilna zanka"]
  A -->|"se približuje ravni"| B["Prevladuje uravnoteževalna zanka"]
  A -->|"raste, nato se izravna"| S["R nato B: premikanje prevlade"]
  A -->|"niha okoli ravni"| O["Uravnoteževalna zanka + zamik"]
  A -->|"raste, prenihava, se zruši"| C["Zakasnjena B + razkrojljiva meja"]
```

## Vedenje skozi čas

Štiri oblike, vse izračunane iz modelov, ki jih uporablja ta vodič:

**Eksponentna rast** (prebivalstvo, prevladuje R):

<!-- auto:bot:population:growth -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Prebivalstvo: krepilna in uravnoteževalna zanka"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Prebivalstvo (milijarde)" 0 --> 30
  line [7, 7.43, 7.89, 8.38, 8.9, 9.45, 10, 10.7, 11.3, 12, 12.8, 13.5, 14.4, 15.3, 16.2, 17.2, 18.3, 19.4, 20.6, 21.9, 23.2]
```

*Črte: modra = Prebivalstvo (milijarde)*
<!-- /auto:bot:population:growth -->

**Zasledovanje cilja** (termostat, prevladuje B):

<!-- auto:bot:thermostat:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Termostat: dve tekmujoči uravnoteževalni zanki"
  x-axis "ure" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 13.9, 15.6, 16.3, 16.6, 16.8, 16.8, 16.8, 16.8, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9, 16.9]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Črte: modra = Temperatura sobe (°C) · oranžna = Nastavitev termostata (°C)*
<!-- /auto:bot:thermostat:baseline -->

**S-krivulja** (prebivalstvo, pri katerem rojstva z rastjo padajo, R nato B):

<!-- auto:bot:population:transition -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Prebivalstvo: krepilna in uravnoteževalna zanka"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Prebivalstvo (milijarde)" 0 --> 20
  line [7, 7.41, 7.8, 8.17, 8.51, 8.82, 9.11, 9.37, 9.6, 9.81, 9.99, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.8, 10.9, 10.9]
```

*Črte: modra = Prebivalstvo (milijarde)*
<!-- /auto:bot:population:transition -->

**Preseganje meja in zlom** (skupni pašnik):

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

*Nihanje bo prikazano na strani o zalogi v trgovini (2. pogl.).*

## Primeri

| Področje | Zaloga za graf | Okno, ki pokaže vzorec |
|---|---|---|
| **Vsakdan** | Ure spanja na noč | 3 meseci, ne en slab teden |
| **Osebno** | Stanje prihrankov | leta, da vidiš obrestovanje ali razkrajanje |
| **Posel / delo** | Odprti zahtevki | leto, da vidiš tedenske cikle in sezonska nihanja |
| **Okolje / družba** | Ulov rib ali gozdnatost | desetletja, da vidiš preseganje meja |
| **Tehnologija** | Latenca storitve | meseci, da vidiš počasno slabšanje (drsenje) |

## Pogosti nesporazumi

- **»To je le graf.«** Bistvo ni graf, ampak vprašanje *katera struktura bi ustvarila to obliko?*
- **»Potrebni so natančni podatki.«** Groba skica oblike je pogosto dovolj za razmislek o strukturi, risanje *pričakovanj*, preden pridejo podatki, pa je močna vaja.
- **»Kratka okna so v redu.«** Prekratko okno skrije preobrat S-krivulje ali vrh pred zlomom. Zgodnja eksponentna rast je videti skoraj linearna.
- **»Ista oblika, isti vzrok.«** Oblike zožijo možnosti; strukture ne dokažejo. Različne strukture lahko ustvarijo podobne krivulje.

## Poglobljeno

**Referenčni načini.** V formalni sistemski dinamiki se graf vedenja problema imenuje *referenčni način* (*reference mode*). Model najprej presojamo po tem, ali lahko referenčni način reproducira iz pravih razlogov, šele nato po številčnem ujemanju. *(ozadje)*

**Ekvifinalnost.** Različne strukture lahko ustvarijo isto krivuljo. S-krivulja lahko izvira iz omejitve virov, povpraševanja ali prostora. Graf vedenja zato ustvarja hipoteze o strukturi, med njimi pa odločajo drugi dokazi. *(ozadje)*

**Vaja za ponovno branje.** Pred vsakim sistemom iz živalskega vrta v 2. poglavju prekrij Meadowsin graf, iz strukture nariši svojo napoved, nato primerjaj. Razlike med tvojo skico in njeno pokažejo, kje je tvoja intuicija linearna. *(Claudov predlog)*

**V tej knjižnici** *(Claudova povezava)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) je pravzaprav knjiga grafov vedenja: prebivalstvo, gozdnatost in pridelava hrane skozi stoletja, ki kažejo preseganje meja in zlom (Velikonočni otok, Nordijci na Grenlandiji) ob S-krivuljah (Japonska v obdobju Tokugava).

## Povezave

[[study/thinking-in-systems-a-primer/concepts/events-behavior-structure|Dogodki, vedenje, struktura]] · [[study/thinking-in-systems-a-primer/concepts/feedback-loop|Povratna zanka]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/wisdoms/get-the-beat|Ujemi ritem sistema]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Katera struktura običajno ustvari nihanje?
> Uravnoteževalna zanka z znatnim zamikom med zalogo in popravnim odzivom.

> [!question]- Kaj ti S-krivulja pove o prevladi zank?
> Sprva prevladuje krepilna zanka (pospešena rast), nato se ob bližanju meje okrepi uravnoteževalna zanka in prevzame (rast se upočasni in izravna).

> [!question]- Zakaj mora biti časovno okno dovolj dolgo?
> Kratka okna lahko skrijejo obliko. Zgodnja eksponentna rast je videti linearna, vrh pred zlomom pa kot zdrava rast.

## Zanesljivost

**Visoka** za orodje in oblike. Meadowsin izraz je morda »behavior-over-time graph« ali »time graph«.

> [!warning] ⚠️ Preveri v knjigi
> - Ali Meadows osnovne vzorce vedenja našteje skupaj na enem mestu ali jih uvaja enega za drugim skozi živalski vrt.
