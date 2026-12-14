---
type: "concept"
title: "Zaloge kot blažilniki"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["zaloge-in-tokovi", "odpornost"]
updated: "2026-12-14"
---
# Zaloge kot blažilniki

> [!abstract] Definicija
> Ker se zaloge spreminjajo le postopoma, delujejo kot **blažilniki, zamiki in amortizerji**. Dotokom in odtokom omogočijo, da so **nekaj časa neodvisni drug od drugega**, kar sistemom daje tako stabilnost kot vztrajnost.

## Preprosto povedano

Vodni zbiralnik mestu omogoči, da pije enakomerno, čeprav dež pride v sunkih. Zaloga v trgovini strankam omogoči, da kupujejo, kadar želijo, čeprav dobave pridejo dvakrat na teden. Tvoji prihranki ti omogočijo plačati najemnino v mesecu brez prihodkov. V vsakem primeru zaloga **razklopi** dotok od odtoka: ni se jima treba ujemati iz trenutka v trenutek, le v povprečju.

Meadows poudari dve plati. **Darilo:** zaloge sistemom dajejo čas, predvidljivost in prostor za manevriranje, vpijajo pretrese in procesom dovolijo lasten tempo. **Cena:** zaloge sisteme tudi upočasnijo pri spreminjanju. Velika zaloga starih avtomobilov, zastarelega znanja, obstoječih stavb ali nakopičenega onesnaženja še dolgo oblikuje vedenje, potem ko se je dotok že spremenil.

Velik del človeškega truda gre v **upravljanje zalog, da tokovi ostanejo neodvisni**: skladišča, rezerve, prihranki, zaloge za nujne primere, zadrževalniki, jezovi, rezerve v urnikih.

## Zakaj je pomembno

- **Odpornost potrebuje blažilnike.** Sistemi, uglašeni za učinkovitost, z minimalnimi zalogami in brez rezerve, tečejo čudovito, dokler ne pride motnja, nato pa odpovejo naenkrat (glej pretrese dobavnih verig 2020–21 *(ozadje)*). To je [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers|točka vzvoda #11]].
- **Vztrajnost ni neumnost.** Ko se sistem odziva počasi, preden okriviš ljudi, poišči veliko zalogo, ki stoji vmes.
- **Velikost blažilnika je kompromis.** Večji blažilniki pomenijo več stabilnosti, a več stroškov in počasnejši odziv. Splošno pravilne velikosti ni.

## Diagram

Zaloga v trgovini razklopi neenakomerno dobavo od enakomernega povpraševanja.

```mermaid
flowchart LR
  F["Dobave iz tovarne<br/>(v sunkih: dvakrat na teden)"] --> I["Zaloga v trgovini<br/>(blažilna zaloga)"]
  I --> C["Nakupi strank<br/>(enakomerno: vsak dan)"]
  I -. "raven odčita" .-> M["Vodja trgovine"]
  M -. "naroča" .-> F
```

## Vedenje skozi čas

Blažilnik kaže **žagast vzorec**: polni se v skokih, prazni gladko, odtok pa je ves čas enakomeren. Če je blažilnik premajhen, žaga zadene ničlo in odtok se prekine (zmanjka blaga). Kad pokaže najpreprostejšo različico: odtok pet minut teče iz zaloge, preden pride kakršenkoli dotok.

<!-- auto:bot:bathtub:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Kad: ena zaloga, dva tokova"
  x-axis "minute" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "Voda v kadi (L)" 0 --> 50
  line [50, 45, 40, 35, 30, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25]
```

*Črte: modra = Voda v kadi (L)*
<!-- /auto:bot:bathtub:baseline -->

## Primeri

| Področje | Blažilna zaloga | Kaj razklopi | Cena blažilnika |
|---|---|---|---|
| **Vsakdan** | Hrana v hladilniku | nakupovanje (tedensko) od prehranjevanja (dnevno) | vezan denar, zavržena hrana |
| **Osebno** | Rezerva za nujne primere (3–6 mesecev stroškov) | prihodke od najemnine | nižji donos |
| **Posel / delo** | Rezervni čas v projektnem načrtu | trajanje nalog od roka | videti je »neučinkovito« |
| **Okolje** | Organska snov v prsti | dež od potreb poljščin po vodi | ko je izgubljena, jo obnavljaš desetletja |
| **Tehnologija** | Vrsta sporočil (npr. Kafka) | proizvajalce od porabnikov | latenca, prostor |
| **Družba** | Strateške rezerve žita ali nafte | šoke letine/dobave od porabe | stroški skladiščenja in obnavljanja |

## Pogosti nesporazumi

- **»Blažilniki so potrata.«** Vitko razmišljanje (*lean*) obravnava zaloge kot potrato in do neke mere so. A blažilnik je tudi zavarovanje. Njegova odstranitev premakne tveganje iz vidnega stroška v nevidnega.
- **»Dovolj velik blažilnik reši vse.«** Kupi čas, ne rešitve. Če je dotok trajno pod odtokom, se vsak blažilnik sčasoma izprazni.
- **»Vztrajnost je vedno slaba.«** Vztrajnost ščiti pred šumom in paniko. Vprašanje je, ali hitrost sprememb sistema ustreza hitrosti sveta, v katerem živi.

## Poglobljeno

**Učinek biča (*bullwhip effect*).** Ko vsaka stopnja dobavne verige drži blažilnike in se odziva na naročila naslednje stopnje (ne na končno povpraševanje), se majhna nihanja gorvodno ojačajo. To je klasičen rezultat sistemske dinamike, prikazan z MIT-jevo »pivsko igro« (*Beer Game*, ki jo je Forresterjeva skupina razvila v 1960-ih). Blažilniki razklapljajo, a *zakasnjena informacija o blažilnikih* ustvarja nihanje. To vodi naravnost v [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|zalogo v trgovini z zamiki]]. *(ozadje)*

**Učinkovitost proti odpornosti.** Operacijske raziskave kažejo oster kompromis. Ko izkoriščenost gre proti 100 %, zamiki v vrstah neomejeno rastejo (hokejska palica Kingmanove formule). Blažilniki zmogljivosti (rezerva) so tisto, kar ohranja čakalne čase končne. Meadowsina intuicija ima tu natančno matematično obliko. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) ima primere, ko so družbe trošile blažilne zaloge (gozdove, prst, ribe), da bi ohranile enakomerne tokove porabe, dokler se blažilnik ni izpraznil in tok ni zrušil. [[books/the-infinite-game|The Infinite Game]] (Sinek) trdi, da podjetja z »neskončno miselnostjo« ohranjajo rezerve in se upirajo obrezovanju vsakega blažilnika zaradi kratkoročnih številk.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] · [[study/thinking-in-systems-a-primer/concepts/flow|Tok]] · [[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|Zaloga v trgovini z zamiki]] · [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers|#11 blažilniki]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj pomeni, da zaloga »razklopi« dotok in odtok?
> Tokova nista nujno enaka v vsakem trenutku. Zaloga vpije razliko, zato lahko vsak nekaj časa teče v svojem tempu.

> [!question]- Zakaj je lahko zelo učinkovit sistem krhek?
> Učinkovitost pogosto pomeni odstranitev blažilnikov. Brez njih gre vsaka motnja v enem toku naravnost v drugega.

> [!question]- Je vztrajnost velike zaloge dobra ali slaba?
> Oboje. Ščiti pred šumom in pretresi, a upočasni načrtno spremembo. Presojaj po tem, ali hitrost odziva sistema ustreza njegovemu okolju.

## Zanesljivost

**Visoka** za pojem; **srednja** za to, katere primere uporabi Meadows.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri blažilnikov v 1. poglavju (mislim, da zbiralnik, zaloge blaga ter dolga življenjska doba stavb in kapitala kot viri vztrajnosti).
