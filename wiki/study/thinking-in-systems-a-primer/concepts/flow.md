---
type: "concept"
title: "Tok"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["zaloge-in-tokovi", "osnove"]
updated: "2026-12-14"
---
# Tok

> [!abstract] Definicija
> **Tok** (*flow*) je hitrost spreminjanja zaloge: snov, denar, ljudje ali informacije, ki se **na enoto časa** premikajo v zalogo (dotok) ali iz nje (odtok).

## Preprosto povedano

Če je [[study/thinking-in-systems-a-primer/concepts/stock|zaloga]] voda v kadi, sta tokova pipa in odtok. Rojstva in smrti so tokovi prebivalstva. Prihodki in izdatki so tokovi bančnega računa. Zaposlovanje in odpovedi so tokovi delovne sile. Izpusti in vezava so tokovi CO₂ v ozračju.

Tok se vedno meri *na čas*: litri na minuto, ljudje na leto, evri na mesec. To je najlažji način, kako ločiti tok od zaloge. Če bi ga lahko v trenutku fotografiral in preštel, je zaloga. Če potrebuješ štoparico, je tok.

Tokovi so mesto, kjer **delujejo odločitve**. Zaloge ne moreš neposredno nastaviti (ne moreš se odločiti, da imaš to sekundo na banki 10.000 €), tokove pa lahko spremeniš (zaslužiš, porabiš, prihraniš). V vsaki povratni zanki se informacija o zalogi vrne in prilagodi tok.

## Zakaj je pomembno

- **Vse delovanje poteka prek tokov.** Ukrep, ki cilja neposredno na zalogo (»znižaj brezposelnost na 5 %«), mora delovati prek tokov (stopnja zaposlovanja, izgube delovnih mest, vstop na trg dela), tokovi pa potrebujejo čas, da premaknejo zalogo.
- **Tokova sta lahko razklopljena.** Ker med njima stoji zaloga, se dotok in odtok ne rabita ujemati v vsakem trenutku. To sistemom daje tako rezervo kot vztrajnost ([[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|zaloge kot blažilniki]]).
- **Ljudje vidimo zaloge bolj kot tokove in dotoke bolj kot odtoke.** Zato je najcenejši vzvod, zmanjšanje odtoka, tisti, ki ga najpogosteje spregledamo.

## Diagram

Delovna sila: dva tokova v eno zalogo, eden ven.

```mermaid
flowchart LR
  c1(("☁")) -- "zaposlovanje (ljudi/mesec)" --> S["Zaposleni<br/>(zaloga)"]
  c2(("☁")) -- "premestitve noter" --> S
  S -- "odpovedi + upokojitve (ljudi/mesec)" --> c3(("☁"))
```

## Vedenje skozi čas

Tokovi določajo *naklon* zaloge: zaloga raste, ko je skupni dotok večji od skupnega odtoka, pada, ko je manjši, in je ravna, ko sta enaka. Pri kadi: samo odtok → ravno padanje; pipa = odtok → ravna črta; pipa > odtok → ravno naraščanje s hitrostjo razlike.

<!-- auto:bot:bathtub:fill -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Kad: ena zaloga, dva tokova"
  x-axis "minute" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "Voda v kadi (L)" 0 --> 60
  line [50, 45, 40, 35, 30, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55]
```

*Črte: modra = Voda v kadi (L)*
<!-- /auto:bot:bathtub:fill -->

*Naklon zaloge se spremeni v trenutku, ko se spremeni dotok (5. minuta), njena raven pa nosi vso zgodovino.*

> [!sim] bathtub
> Interaktivno: [Kad](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/bathtub). Črtkane črte (desna os) so tokovi, polna črta je zaloga.

## Primeri

| Področje | Zaloga | Dotoki | Odtoki | Spregledani vzvod |
|---|---|---|---|---|
| **Vsakdan** | Nered doma | kupljene stvari, darila | podarjene, zavržene stvari | odtok: pravilo »ena noter, ena ven« |
| **Osebno** | Energija za dan | spanje, hrana, odmori | delo, skrbi, zasloni | odtok: manj izčrpavajočih sestankov |
| **Posel / delo** | Stranke | pridobivanje | odhajanje (*churn*) | odtok: odhajanje je pogosto ceneje zmanjšati kot povečati pridobivanje |
| **Okolje** | Podtalnica | napajanje z dežjem | črpanje | odtok: omejitve črpanja |
| **Tehnologija** | Zaostanek hroščev | novi najdeni hrošči | popravljeni hrošči | dotok: manj ustvarjenih hroščev (testi, zasnova) |

## Pogosti nesporazumi

- **»Tokovi in zaloge se merijo v istih enotah.«** Ne: stvari proti stvarem na čas. Mešanje je najpogostejša sistemska napaka (primanjkljaj proti dolgu, izpusti proti koncentraciji).
- **»Če se dotok krči, se krči tudi zaloga.«** Le če pade pod odtok.
- **»Tok je mogoče spremeniti v trenutku.«** Včasih (pipa). A mnogi tokovi so odvisni od drugih zalog (kapitala, znanja, zaupanja), zato se tudi oni spreminjajo počasi.

## Poglobljeno

**Infinitezimalni račun v ozadju.** Tok je odvod zaloge: dS/dt = Σ dotokov − Σ odtokov. Zaloga je integral tokov. Meadows se zapisu izogne, a vsaka slika v knjigi je prevod tega odnosa. Spoznanje, da **zaloge integrirajo, tokovi pa odvajajo**, pojasni, zakaj zaloge zgladijo šum v tokovih in zakaj je odzivanje na dnevni šum toka običajno pretiravanje. *(ozadje)*

**Informacijski tokovi so drugačni.** Snovni tok izčrpa svoj vir (voda zapusti rezervoar). Informacijski ne: če nekomu poveš raven v rezervoarju, se rezervoar ne izprazni. Zato Meadows informacijske povezave riše kot tanke puščice, ločene od cevi. Mnogi sistemski problemi izvirajo iz tega, da z informacijo ravnamo, kot da bi bila redka, s snovjo pa, kot da bi bila neskončna. *(ozadje ⚠️ preveri konvencije diagramov v knjigi)*

**V tej knjižnici** *(Claudove povezave)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke) ravnovesje užitka in bolečine opisuje v jeziku tokov. Ponavljajoči se dopaminski sunki so dotoki, ki sprožijo izravnalne odtoke (toleranco), zaloga osnovnega razpoloženja pa drsi navzdol. [[books/lifespan-why-we-ageand-why-we|Lifespan]] staranje uokviri kot odtok popravil, ki zaostaja za dotokom poškodb.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] · [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium|Dinamično ravnovesje]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|Zaloge kot blažilniki]] · [[study/thinking-in-systems-a-primer/concepts/feedback-loop|Povratna zanka]] · [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures|#10 struktura zalog in tokov]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Kako ugotoviš, ali je nekaj zaloga ali tok?
> Po enotah. Zaloga je količina v trenutku (litri, ljudje). Tok je količina na enoto časa (L/min, ljudje/leto).

> [!question]- Kje v sistemu delujejo odločitve: na zalogah ali na tokovih?
> Na tokovih. Zaloge se spreminjajo le kot posledica tokov.

> [!question]- Podjetje veliko vlaga v nove stranke, medtem ko jih vsako leto odide 30 %. Kateri vzvod je spregledan?
> Odtok, odhajanje strank. Njegovo zmanjšanje poveča zalogo strank enako učinkovito kot več pridobivanja, pogosto ceneje.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsino opažanje, da ljudje posvečamo več pozornosti zalogam kot tokovom in dotokom kot odtokom: preveri, kje in kako ga izreče.
