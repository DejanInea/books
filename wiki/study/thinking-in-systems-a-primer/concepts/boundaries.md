---
type: "concept"
title: "Meje sistema"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "sl"
confidence: "high"
tags: ["meje", "miselni-modeli", "zakaj-nas-sistemi-presenecajo"]
updated: "2026-12-14"
---
# Meje sistema

> [!abstract] Definicija
> **Meja sistema** (*system boundary*) je črta, ki jo narišemo okoli tega, kar vključimo v model ali analizo. Meadows vztraja, da **ločenih sistemov ni**: svet je kontinuum in vsako mejo narišemo mi, za nek namen. Prava meja je odvisna od vprašanja, napačna pa je velik vir presenečenj.

## Preprosto povedano

Vsak diagram zalog in tokov ima na robovih oblačke: voda pride od »nekod« in odteče »nekam«. Oblački označujejo, kje smo nehali biti pozorni. Ne označujejo, kje se svet konča. Voda iz odtoka gre v čistilno napravo, nato v reko, nato v morje, nato v oblake, nato v dež, ki napolni zbiralnik, ki napaja tvojo pipo.

Risanju meje se ni mogoče izogniti; nihče ne more misliti o vsem hkrati. Težava nastane, ko **pozabimo, da je bila meja naša izbira**, in ravnamo, kot da tisto zunaj ne obstaja. Takrat se izpuščeni deli vrnejo kot presenečenja: onesnaženje, ki se vrne v pitni vodi, promet, ki ga privabi nova cesta, odziv konkurentov na naše znižanje cen.

Meadowsin napotek je, naj meje rišemo **za vprašanje, ki ga rešujemo**, ne iz navade, po strokah ali političnih mejah. Preozka meja zgreši zanke, ki ugriznejo nazaj. Preširoka naredi model tako velik, da ga nihče ne razume. In mejo na novo nariši, ko se spremeni vprašanje.

## Zakaj je pomembno

- **Problemi pogosto živijo čez meje.** Onesnaženje zraka prečka državne meje, upravljanje rek prečka občine, zdravje prečka medicino, prehrano in stanovanja. Ustanove, organizirane po mejah, teh problemov ne vidijo celih.
- **Eksternalije so izbira meje.** Strošek »zunaj« računovodstva podjetja je še vedno znotraj sveta.
- **Meje strok skrivajo povratne zveze.** Ekonomistov model lahko okolje obravnava kot oblaček; ekologov lahko tako obravnava gospodarstvo.

## Diagram

Oblački iz 1. poglavja, odprti: vsak »zunaj« je drug sistem, ki vrača povratno zvezo.

```mermaid
flowchart LR
  C1(("☁ ›vir‹")) --> W["Voda v kadi"]
  W --> C2(("☁ ›ponor‹"))
  C2 -. "v resnici: čistilna naprava" .-> SP["Čistilna naprava"]
  SP -. "prečiščena voda" .-> R["Reka"]
  R -. "izhlapevanje, dež" .-> RS["Zbiralnik"]
  RS -. "v resnici: ›vir‹" .-> C1
```

*Kaj je znotraj meje, je odvisno od vprašanja: za »kako polna je moja kad?« so oblački v redu; za »je naša oskrba z vodo varna?« niso.*

## Vedenje skozi čas

Meje nimajo lastne krivulje, a preozko narisana meja ustvari značilno presenečenje: ukrep, ki sprva deluje, nato pa odpove, ko se odzove izključeni del sistema (glej [[study/thinking-in-systems-a-primer/traps/policy-resistance|odpor proti ukrepom]] in [[study/thinking-in-systems-a-primer/traps/shifting-the-burden|prelaganje bremena na posrednika]]).

## Primeri

| Področje | Preozka meja | Kaj se vrne |
|---|---|---|
| **Vsakdan** | »Moja hiša je čista« (smeti so odnesene) | odlagališče, stroški odvoza, mikroplastika v hrani |
| **Osebno / zdravje** | Zdravljenje simptoma (bolečine) | vzrok (drža, stres) ostane |
| **Posel / delo** | Proračun oddelka | stroški, preloženi na druge oddelke ali stranke |
| **Okolje** | Nova avtocesta proti zastojem | inducirano povpraševanje: več vožnje, v nekaj letih novi zastoji |
| **Družba** | Izpusti države | proizvodnja preseljena v tujino; uvoženi izpusti |
| **Tehnologija** | Zmogljivost ene storitve | obremenitev, ki jo prenese na skupne baze podatkov |

## Pogosti nesporazumi

- **»Prava meja je organizacijska ali državna.«** Prava je tista, ki vključuje pomembno povratno zvezo za vprašanje.
- **»Širše je vedno bolje.«** Meja, ki vključuje vse, model naredi neuporaben. Veščina je namerno izbrati, kaj izpustiti.
- **»Eksternalije so zunaj sistema.«** So zunaj *modela*, nikoli zunaj sveta.

## Poglobljeno

**Inducirano povpraševanje.** Prometne raziskave dosledno ugotavljajo, da dodajanje zmogljivosti cest na zastojnih območjih v nekaj letih ustvari nov promet, skoraj sorazmerno (Duranton in Turner sta to imenovala »temeljni zakon prometnih zastojev«, 2011). Cestni projekt, ki mejo nariše pri »sedanjem prometu«, zgreši povratno zvezo od časa potovanja do odločitev o potovanju. *(ozadje)*

**Kritične sistemske hevristike.** Werner Ulrich je trdil, da je risanje meje tudi moralno in politično dejanje: kdo je vključen kot deležnik, čigavi stroški štejejo. Meadowsino »razširi meje skrbi« (7. pogl.) kaže v isto smer. *(ozadje)*

**Planetarne meje.** Rockström in sodelavci (2009) so predlagali planetarne meje (podnebje, biotska raznovrstnost, dušik itd.), znotraj katerih lahko človeštvo varno deluje. To je namerni poskus, da mejo gospodarstva narišemo dovolj široko, da vključuje sistem Zemlje. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/the-great-transformation-the-political-and|The Great Transformation]] (Polanyi) trdi, da je bilo tržno gospodarstvo »izvzeto« iz družbe: obravnavanje zemlje, dela in denarja kot blaga nariše ekonomsko mejo tako, da izključi družbeno tkivo, ki se nato odzove. [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott) kaže, kako države rišejo meje okoli tega, kar lahko izmerijo, in zgrešijo vse drugo. [[books/sest-klobukov-razmisljanja|Šest klobukov razmišljanja]] (de Bono) je deloma metoda za namerno širjenje meje razprave.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/system|Sistem]] · [[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] (oblački) · [[study/thinking-in-systems-a-primer/concepts/hierarchy|Hierarhija]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|Omejena racionalnost]] · [[study/thinking-in-systems-a-primer/wisdoms/defy-the-disciplines|Preseži meje strok]] · [[study/thinking-in-systems-a-primer/wisdoms/expand-the-boundary-of-caring|Razširi meje skrbi]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us|4. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj predstavljajo oblački v diagramu zalog in tokov?
> Mejo modela: vire in ponore, ki jih nismo izbrali za preučevanje. Niso rob resničnega sistema.

> [!question]- Kako izbrati mejo sistema?
> Po vprašanju: vključi dele, katerih povratna zveza je zanj pomembna, ne glede na stroke ali politične meje, preostalo pa namerno izpusti.

> [!question]- Zakaj gradnja več cest pogosto ne odpravi zastojev?
> Meja je bila narisana okoli sedanjega prometa. Krajši časi potovanja privabijo več voženj, ki zapolnijo novo zmogljivost: povratna zveza zunaj prvotne meje.

## Zanesljivost

**Visoka** za pojem; **srednja** za Meadowsine primere.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri v razdelku »Nonexistent Boundaries«: mislim, da obravnava oblačke v diagramih, odpadne vode in reke ter morda načrtovanje avtocest. Preveri.
> - Besedilo »there are no separate systems; the world is a continuum«.
