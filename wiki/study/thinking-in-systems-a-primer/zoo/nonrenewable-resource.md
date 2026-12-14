---
type: "zoo"
title: "Neobnovljiv vir (kapital + nafta)"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "sl"
confidence: "high"
tags: ["dve-zalogi", "izcrpavanje", "preseganje-meja", "zivalski-vrt"]
updated: "2026-12-14"
---
# Neobnovljiv vir (kapital + nafta)

> [!abstract] Definicija
> Dve zalogi: **kapital** (vrtine naftnega podjetja), ki raste s ponovno vloženim dobičkom, in **neobnovljiv vir** (nafta v zemlji), ki ga kapital troši. Krepilna zanka poganja eksponentno rast kapitala in črpanja; uravnoteževalna zanka prek izčrpavajočega se vira, ki ga je vse teže in dražje črpati, jo sčasoma premaga. Rezultat je **rast, vrh in upad**, dolgo preden vir fizično izgine.

## Preprosto povedano

Naftno podjetje ima nekaj vrtin. Vsaka vrtina črpa nafto, nafta prinaša denar, del dobička pa kupi nove vrtine. Več vrtin načrpa več nafte in prinese več dobička: krepilna zanka, črpanje raste eksponentno.

A nahajališče je končno. Lahka nafta pod visokim tlakom pride ven prva; kar ostane, je globlje, redkejše, dražje. Zato vsaka vrtina da manj, ko se nahajališče prazni. V nekem trenutku vrtina ne zasluži več dovolj, da bi plačala sebe in svojo zamenjavo. Naložbe padejo pod amortizacijo, zaloga kapitala se krči in črpanje upada, **medtem ko je v zemlji še precej nafte**. Le ne izplača se je več načrpati.

Meadowsina streznitvena lekcija pride, ko vir povečamo. Podvoji ga, celo početveri, in vrh pride le nekaj let pozneje, višje in s strmejšim padcem. Eksponentna rast podvojeni vir porabi v le enem dodatnem obdobju podvojitve. Njena formulacija je blizu: **višje in hitreje ko rasteš, globlje in hitreje padeš.**

## Zakaj je pomembno

- **»Zmanjkalo bo« je napačna slika.** Črpanje doseže vrh in upade zaradi naraščajočih stroškov na enoto, ne zato, ker bi zmanjkalo zadnje kapljice. Ekonomska meja pride precej pred fizično.
- **Večje zaloge kupijo presenetljivo malo časa**, če kapital za črpanje še naprej raste eksponentno.
- **Izbira je v stopnji rasti.** Podjetje ali družba, ki črpanje povečuje počasi, ima iz istega vira nižji vrh in mnogo daljše življenje. Meadows: neobnovljiv vir je **omejen z zalogo**, zato je vprašanje, kako hitro ga porabiti.

## Diagram

```mermaid
flowchart LR
  K["Kapital (vrtine)"] -->|"+"| E["Črpanje"]
  E -->|"+"| PR["Dobiček"]
  PR -->|"+"| I["Naložbe"]
  I -->|"+ · R"| K
  K -->|"+"| D["Amortizacija"]
  D -->|"− · B1"| K
  E -->|"−"| R["Nafta v zemlji"]
  R -->|"+"| Y["Izkoristek na vrtino"]
  Y -->|"+ · B2"| E
  linkStyle 3 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
  linkStyle 8 stroke:#2f6f8f,stroke-width:2px
```

*R: dobiček → naložbe → kapital → črpanje. B1: kapital se obrablja. B2: črpanje izčrpava nafto, zato vsaka vrtina da manj.*

## Vedenje skozi čas

**Osnovni primer:** črpanje raste približno 10 % na leto, vrh doseže okoli 28. leta, ko je pod zemljo še približno 45 % nafte, nato upada. Kapital doseže vrh nekaj let pozneje (34. leto, ostane približno četrtina nafte) in se nato krči.

<!-- auto:bot:nonrenewable:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Neobnovljiv vir: kapital naftnega podjetja + nafta"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 60
  line [5, 8.07, 12.8, 19.5, 27.8, 35.1, 35.9, 26.8, 14.5, 6.92, 3.47, 1.88, 1.09, 0.67, 0.43, 0.29, 0.2, 0.14, 0.1, 0.08, 0.06]
  line [5, 8.19, 13.2, 20.9, 31.5, 44.4, 55.6, 58.6, 51.2, 40, 31.1, 24.2, 18.9, 14.7, 11.4, 8.91, 6.93, 5.4, 4.2, 3.27, 2.55]
```

*Črte: modra = Črpanje (enot/leto) · oranžna = Kapital (vrtine)*
<!-- /auto:bot:nonrenewable:baseline -->

**Dvakrat več nafte:** vrh pride približno 7 let pozneje, približno dvakrat višji, padec pa je strmejši.

<!-- auto:bot:nonrenewable:double -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Neobnovljiv vir: kapital naftnega podjetja + nafta"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 200
  line [5, 8.13, 13.1, 20.9, 32.1, 46.8, 62.1, 70, 60.6, 38.2, 19.1, 9.55, 5.09, 2.91, 1.77, 1.13, 0.75, 0.52, 0.37, 0.27, 0.2]
  line [5, 8.21, 13.4, 21.6, 34.1, 52.1, 75.3, 98.8, 112, 106, 86, 67, 52.2, 40.6, 31.6, 24.6, 19.2, 14.9, 11.6, 9.04, 7.04]
```

*Črte: modra = Črpanje (enot/leto) · oranžna = Kapital (vrtine)*
<!-- /auto:bot:nonrenewable:double -->

**Štirikrat več nafte:** še 7 let. V tem modelu vsaka podvojitev vira vrh zamakne za en čas podvojitve kapitala (70 ÷ 10 % ≈ 7 let).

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
> Interaktivno: [Nafta](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/nonrenewable). Poskusi 1000, 2000, 4000, 8000 in zabeleži leto vsakega vrha. Nato znižaj delež vlaganja: nižji vrh in mnogo daljši rep.

*Opomba o modelu: cena nafte in stroški črpanja so stalni. Meadows preuči tudi, kaj se zgodi, ko cena z redkostjo raste (črpanje traja dlje, nato pade še močneje); ta model tega ne vključuje.*

## Primeri

| Področje | Neobnovljiva zaloga | Kapital za črpanje | Kaj se običajno zgodi |
|---|---|---|---|
| **Vsakdan** | Dobroimetje na darilni kartici | tvoje navade porabe | poraba se pospeši, ker se zdi »zastonj«, nato je ni več |
| **Osebno** | Dediščina ali nepričakovan dobitek | življenjski slog, ki raste z njim | poraba raste s stanjem, nato oster, pozen rez |
| **Posel / delo** | Enkraten trg (modna muha, časovno okno licence) | prodajna ekipa, oglaševalski proračun | hitra rast, vrh, zlom, ko zmanjka lahkih strank |
| **Okolje** | Fosilna podtalnica (npr. vodonosnik Ogallala) | črpalke in namakanje | naraščajoče črpanje, padajoča gladina, opuščeni vodnjaki *(ozadje)* |
| **Družba** | Konvencionalna nafta v bazenu | vrtine, rafinerije | vrh po Hubbertu |
| **Tehnologija** | Dobra volja zgodnjih uporabnikov (»proračun zaupanja«) | funkcije za monetizacijo | rast, dokler se uporabniki ne počutijo izkoriščene, nato upad |

## Pogosti nesporazumi

- **»Zalog imamo za 50 let.«** Razmerja med zalogami in proizvodnjo predpostavljajo stalno črpanje. Pri eksponentni rasti porabe iste zaloge trajajo mnogo manj.
- **»Odkritja bodo to rešila.«** Večja zaloga vrh premakne le za en čas podvojitve na vsako podvojitev zaloge.
- **»Vrh pomeni, da ga ni več.«** Ob vrhu ostane velik del; narastejo stroški, da ga dobiš.
- **»Višje cene rešijo redkost.«** Naredijo revnejša nahajališča donosna in podaljšajo črpanje, a financirajo tudi več rasti, zato je končni upad lahko strmejši.

## Poglobljeno

**Hubbertov vrh.** Geolog M. King Hubbert je leta 1956 ameriški proizvodnji nafte prilagodil zvonasto krivuljo in napovedal vrh okoli leta 1970. Ameriška konvencionalna proizvodnja je res dosegla vrh leta 1970. Desetletja pozneje sta horizontalno vrtanje in frakiranje odprla nafto iz skrilavcev in ameriška proizvodnja je leta 2018 presegla stari vrh. To je Meadowsino svarilo o »gonilnih dejavnikih« v praksi: tehnologija in cena, v preprostem modelu stalni, sta se spremenili. Vira nista naredili neskončnega; dodali sta novo zalogo z lastno, strmejšo krivuljo izčrpavanja. *(ozadje)*

**Eksponentne zaloge.** Pri stopnji rasti g in zalogi, ki bi pri današnji porabi trajala T₀ let, zaloga ob eksponentni rasti traja T = ln(1 + g·T₀)/g let. Pri g = 5 % in T₀ = 100 let: T = ln(6)/0,05 ≈ 36 let. Bartlett je to imenoval »eksponentni čas izteka«. *(ozadje)*

**Energijski donos na vložek (EROI).** Fizično je »izkoristek na vrtino« energija, vrnjena na enoto vložene energije. Ko pada (stara velikanska nahajališča so imela EROI okoli 50–100 : 1, nekateri sodobni viri so pod 10 : 1), gre vse več proizvodnje gospodarstva v pridobivanje energije, kar je mehanizem za B2. *(ozadje ⚠️ številke EROI se med študijami močno razlikujejo)*

**V tej knjižnici** *(Claudove povezave)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) vključuje družbe, ki so med rastjo izčrpale dejansko neobnovljive zaloge (prastare gozdove na Velikonočnem otoku, prst). [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane) naredi globoko poanto, da je že kompleksno življenje odvisno od energijskega presežka na enoto vložka, biološkega dvojnika EROI.

## Povezave

[[study/thinking-in-systems-a-primer/zoo/renewable-resource|Obnovljiv vir]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/zoo/population-and-capital|Prebivalstvo in kapital]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits|Plasti omejitev]] · [[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] · [[study/thinking-in-systems-a-primer/chapters/02-systems-zoo|2. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj črpanje upada, čeprav nafta ostaja v zemlji?
> Vsaka vrtina da manj, ko se nahajališče prazni. Ko dobiček na vrtino ne pokrije več amortizacije, se zaloga kapitala krči, zato črpanje pade, preden vir fizično izgine.

> [!question]- Za koliko podvojitev vira zamakne vrh?
> Za približno en čas podvojitve kapitala za črpanje: v tem modelu približno 7 let pri 10-% rasti.

> [!question]- Kaj za neobnovljiv vir pomeni »omejen z zalogo«?
> Njegovo skupno rabo določa zaloga; mogoča je katerakoli hitrost črpanja, dokler ga ne zmanjka. Prava izbira je hitrost in s tem, kako dolgo bo trajal.

## Zanesljivost

**Visoka** za strukturo in glavne lekcije. **Srednja** za to, katere scenarije pokaže Meadows.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini teki: mislim, da pokaže osnovni primer, nato podvojen in početverjen vir ter tek z naraščajočo ceno nafte. Preveri, koliko let poroča med vrhovi.
> - Točno besedilo »the higher and faster you grow, the farther and faster you fall«.
> - Ali model nafte opremi z izrecnimi številkami (življenjska doba vrtine, delež vlaganja). Moje so ponazoritvene.
