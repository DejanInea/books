---
type: "concept"
title: "Elementi"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["osnove"]
updated: "2026-12-14"
---
# Elementi

> [!abstract] Definicija
> **Elementi** (*elements*) so deli sistema, ki jih lahko našteješ: igralci, celice, ljudje, stroji, drevesa, računi. So najbolj viden del sistema in za njegovo vedenje običajno **najmanj odločilni**.

## Preprosto povedano

Prosi nekoga, naj opiše sistem, in začel bo z elementi: »Univerza ima študente, profesorje, stavbe, knjižnico …« Elementi so konkretni in števni, lahko pa so tudi neoprijemljivi: ponos šole, ugled, akademska odličnost.

Presenetljiva Meadowsina trditev je, da lahko običajno **zamenjaš vsak element in obdržiš isti sistem**. Nogometna ekipa, ki v desetletju zamenja vse igralce, je še vedno prepoznavno ista ekipa, ki igra isto igro po istih pravilih. Tvoje telo v letih zamenja večino celic in ostane ti. Vladni oddelek s povsem novim osebjem se praviloma vede kot stari.

To ne pomeni, da elementi niso pomembni. Pomeni, da je njihov vpliv na vedenje šibkejši od vpliva povezav in namena, *razen* če sprememba elementa spremeni tudi odnos ali cilj. Nov direktor, ki le zasede stol, spremeni malo. Nov direktor, ki prepiše sistem nagrajevanja, spremeni sistem, prek povezav.

## Zakaj je pomembno

Pojasni ponavljajoče se razočaranje: **odpuščanje ljudi, preurejanje ekip ali izvolitev novih obrazov pogosto spremeni manj, kot smo upali.** Če pravila, informacijski tokovi in cilji ostanejo enaki, nove elemente stisne v staro vedenje. Hkrati pokaže, kam pogledati namesto tega.

## Diagram

Dve ekipi z različnimi igralci, a istimi pravili, ustvarita isto vrsto igre.

```mermaid
flowchart TB
  subgraph Y1["1. leto"]
    A1["Igralci A, B, C"] --> R1["Ista pravila igre"]
  end
  subgraph Y10["10. leto"]
    A2["Igralci X, Y, Z"] --> R2["Ista pravila igre"]
  end
  R1 --> G["Ista vrsta vedenja"]
  R2 --> G
```

## Vedenje skozi čas

Elementi nimajo lastnega značilnega vzorca. Menjava elementov ob nespremenjeni strukturi običajno pusti vzorec na [[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph|grafu vedenja skozi čas]] nespremenjen, razen šuma.

## Primeri

| Področje | Spremenjeni elementi | Zakaj je vedenje ostalo enako |
|---|---|---|
| **Vsakdan** | Kupiš nov telefon | Iste aplikacije, obvestila in navade → enak čas pred zaslonom |
| **Posel / delo** | Ekipa dobi povsem novo zasedbo | Isti cilji, ista orodja, isti roki → isto gašenje požarov |
| **Politika / družba** | Volitve dobi nova stranka | Ista proračunska pravila, ista birokracija, ista struktura lobijev → podobne politike |
| **Zdravje** | Celice v telesu se zamenjajo | Ista DNK in regulacijske povratne zveze → isti ti |
| **Tehnologija** | Kodo prevzame nova ekipa | Ista arhitektura in postopek izdaj → iste vrste hroščev |

## Pogosti nesporazumi

- **»Elementi niso pomembni.«** Pomembni so, ko so *hkrati* prikrite povezave ali cilji, kot vodja, ki postavlja kulturo, ali ključna vrsta (*keystone species*). Meadowsina trditev govori o tipičnem relativnem vplivu.
- **»Ljudje so le elementi.«** Ljudje so elementi, a tudi zaznavajo, odločajo in lahko spreminjajo pravila. Njihova zmožnost, da sistem na novo povežejo, je veliko pomembnejša od njihove identitete kot delov.
- **»Boljši ljudje bodo to popravili.«** Včasih. Pogosteje dobri ljudje v slabi strukturi ustvarjajo slabe izide.

## Poglobljeno

- **Ekološka izjema.** Ključne vrste (volkovi v Yellowstonu, morske vidre v gozdovih kelpa) kažejo, da nekateri elementi nosijo veliko povezav. Njihova odstranitev spremeni celotno mrežo. Meadowsin vrstni red velja za tipične elemente, ne za vozlišča. *(ozadje)*
- **Kadri ali politika.** W. Edwards Deming je ocenil, da večina težav s kakovostjo (rekel je 94 %) izvira iz sistema in ne iz delavcev. Številka je slavna, a bolj hevristika kot meritev. Gre za isto idejo v menedžerski obliki. *(ozadje ⚠️ številka je Demingova ocena, ne podatek)*
- **V tej knjižnici** *(Claudova povezava)*: [[books/steve-jobs|Steve Jobs]] (Isaacson) je protiprimer, s katerim se je vredno prepirati. Sprememba Appla po Jobsovi vrnitvi je videti kot element, ki spremeni sistem, a ob natančnejšem branju je spremenil cilje in povezave (linijo izdelkov, oblikovalsko avtoriteto, linije poročanja). V Meadowsinih izrazih je deloval kot postavljavec ciljev, ne le kot igralec.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/system|Sistem]] · [[study/thinking-in-systems-a-primer/concepts/interconnections|Povezave]] · [[study/thinking-in-systems-a-primer/concepts/purpose|Namen]] · [[study/thinking-in-systems-a-primer/leverage/lp-12-numbers|#12 številke]] (spreminjanje elementov in parametrov je najšibkejši vzvod) · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj je menjava elementov običajno najšibkejši način spreminjanja sistema?
> Vedenje ustvarjajo predvsem povezave in namen. Novi elementi v stari strukturi so stisnjeni v staro vedenje.

> [!question]- Kdaj lahko sprememba elementa spremeni celoten sistem?
> Ko element spremeni tudi povezave ali cilje, na primer vodja, ki prepiše spodbude, ali ključna vrsta.

> [!question]- Navedi neoprijemljiv element univerze.
> Njen ugled, šolski duh ali akademski standardi.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Katere primere Meadows uporabi za neoprijemljive elemente (mislim, da »school pride« in »academic prowess« za univerzo).
