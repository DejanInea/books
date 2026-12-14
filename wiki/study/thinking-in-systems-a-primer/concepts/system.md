---
type: "concept"
title: "Sistem"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["osnove"]
updated: "2026-12-14"
---
# Sistem

> [!abstract] Definicija
> **Sistem** (*system*) je množica elementov, ki so med seboj povezani tako, da so smiselno organizirani za doseganje nečesa. Ima tri vrste delov: **elemente**, **povezave** in **namen (funkcijo)**.

## Preprosto povedano

Kup peska ni sistem. Dodaj ali odvzemi pest in je še vedno kup, v njem pa ni nič organizirano k čemurkoli. Nogometna ekipa, drevo, podjetje, tvoj prebavni sistem in mesto *so* sistemi. Njihovi deli so povezani, povezave poskrbijo, da se celota vede drugače kot katerikoli del sam, in celota nenehno nekaj proizvaja: zmage, rast, dobiček, hranila, prostor za življenje.

Praktični preizkus, ki ga predlaga Meadows, je približno takšen. Ali lahko prepoznaš dele? Ali vplivajo drug na drugega? Ali celota ustvarja učinek, drugačen od delov samih? Ali ta učinek vztraja v različnih okoliščinah? Če da, gledaš sistem in njegovo vedenje bo večinoma izhajalo iz tega, **kako je sestavljen**.

Sistemi se lahko **sami vzdržujejo**: prilagajajo se, popravljajo, razvijajo in se upirajo zunanjemu pritisku. Zato so tako koristni in tako frustrirajoči. Ista organizacija, ki gozdu omogoči, da si opomore po požaru, birokraciji omogoči, da preživi reformo.

## Zakaj je pomembno

Ko nekaj imenuješ sistem, se spremenijo tvoja vprašanja. »Kdo je kriv?« postane »katera struktura to ustvarja?« »Kateri dogodek je to povzročil?« postane »katerega vzorca je to en primer?« Hkrati te opozori, da pritisk na sistem izzove odzive sistema, pogosto takšne, ki jih nisi nameraval.

## Diagram

Trije deli in njihova relativna teža pri določanju vedenja.

```mermaid
flowchart LR
  E["Elementi<br/>(igralci, celice, zaposleni)"] -- "povezani s" --> I["Povezave<br/>(pravila, tokovi, informacije)"]
  I -- "organizirane k" --> P["Namen / funkcija<br/>(kar dejansko počne)"]
  P -. "oblikuje" .-> I
  I -. "izbira, omejuje" .-> E
```

*Vpliv na vedenje: elementi (najmanj) < povezave < namen (največ).*

## Vedenje skozi čas

Za »sistem« ni enega samega vzorca. Bistvo knjige je, da ima vsaka struktura svoj značilni vzorec. Glavne oblike so na strani [[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph|graf vedenja skozi čas]].

## Primeri

| Področje | Sistem | Elementi | Povezave | Namen (iz vedenja) |
|---|---|---|---|---|
| **Vsakdan** | Tvoje gospodinjstvo | ljudje, sobe, denar, urniki | opravila, pogovori, skupni proračun | da so vsi siti, pod streho in pri pameti |
| **Posel / delo** | Ekipa za podporo | agenti, zahtevki, orodja | pravila usmerjanja, SLA, poti eskalacije | *hitro* reševanje zahtevkov (če se meri hitrost) |
| **Osebno / zdravje** | Uravnavanje telesne temperature | koža, žile, znojnice, hipotalamus | živčni signali, pretok krvi | vzdrževanje ~37 °C |
| **Okolje** | Gozd | drevesa, glive, živali, prst | kroženje hranil, senca, širjenje semen | vzdrževanje sebe, recikliranje, rast |
| **Tehnologija** | Sistem priporočil | uporabniki, vsebine, model | kliki → učenje → razvrstitve → kliki | čim večja vpletenost, ne glede na izrečeni cilj |

## Pogosti nesporazumi

- **»Vse je sistem, zato beseda nič ne pomeni.«** Ni vse. Kup, naključna zbirka, seznam nepovezanih dejstev niso sistemi. Beseda se izplača, ko povezave ustvarjajo vedenje, ki ga deli nimajo.
- **»Sistemi imajo načrtovalce, ki so izbrali namen.«** Večina namenov nastane sama. Nihče ni načrtoval prometnih zastojev ali namena trga.
- **»Če želiš razumeti sistem, temeljito preuči njegove dele.«** Potrebno, a ne zadostno. Najpomembnejše lastnosti živijo v odnosih.
- **»Sistem je vlada / podjetje / ›oni‹.«** V večini sistemov, nad katerimi se pritožuješ, si tudi sam: kot element, čigar vedenje oblikujejo in ki jih pomaga oblikovati.

## Poglobljeno

**Emergenca.** Lastnost, na katero Meadows kaže z »več kot vsota delov«, običajno imenujemo *emergenca* (*emergence*): mokrota iz molekul vode, zastoji iz voznikov, zavest iz nevronov. Sistemsko razmišljanje emergence ne pojasni. Za en velik razred emergence (vedenje, ki se razvija skozi čas) pa da besednjak: zaloge, tokove, povratne zanke. *(ozadje)*

**Kam spada Meadows.** Splošna teorija sistemov (von Bertalanffy) je poudarjala odprte sisteme in celovitost. Kibernetika (Wiener, Ashby) je poudarjala povratno zvezo in nadzor. Sistemska dinamika (Forrester, Meadowsin učitelj) je poudarjala zaloge, tokove in simulacijo skozi čas. *Thinking in Systems* je trdno v sistemski dinamiki, kibernetične ideje, kot je Ashbyjeva zahtevana raznolikost (*requisite variety*), pa se pojavijo v poglavjih o odpornosti in samoorganizaciji. *(ozadje)*

**Meje so izbrane.** Ali je »sistem« tvoja ekipa, tvoje podjetje ali tvoja panoga, je odvisno od vprašanja, ki ga zastavljaš. 4. poglavje se k temu vrne: naravnih meja ni, so le koristne. → [[study/thinking-in-systems-a-primer/concepts/boundaries|meje sistema]]

**V tej knjižnici** *(Claudove povezave)*: [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber in Wengrow) trdi, da so zgodnje človeške družbe sezonsko namerno menjavale družbene sisteme. Ljudje so izbirali povezave in namene, ne le podedovali. [[books/livewired-the-inside-story-of-the|Livewired]] (Eagleman) obravnava možgane kot sistem, ki nenehno na novo povezuje svoje povezave, da ustrezajo vhodom.

## Povezave

- Njegovi deli: [[study/thinking-in-systems-a-primer/concepts/elements|elementi]], [[study/thinking-in-systems-a-primer/concepts/interconnections|povezave]], [[study/thinking-in-systems-a-primer/concepts/purpose|namen]].
- Kako deluje: [[study/thinking-in-systems-a-primer/concepts/stock|zaloge]], [[study/thinking-in-systems-a-primer/concepts/flow|tokovi]], [[study/thinking-in-systems-a-primer/concepts/feedback-loop|povratne zanke]].
- Zakaj tako dobro deluje: [[study/thinking-in-systems-a-primer/concepts/resilience|odpornost]], [[study/thinking-in-systems-a-primer/concepts/self-organization|samoorganizacija]], [[study/thinking-in-systems-a-primer/concepts/hierarchy|hierarhija]].
- Poglavje: [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl. Osnove]].

## Vprašanja za priklic

> [!question]- Katere tri vrste delov ima vsak sistem?
> Elemente, povezave in namen (pri človeških sistemih) ali funkcijo (pri nečloveških).

> [!question]- Kaj loči sistem od zgolj zbirke?
> Njegovi deli so povezani tako, da celota ustvarja značilno vedenje, ki vztraja in ga noben del ne ustvari sam.

> [!question]- Zakaj je sisteme pogosto težko spremeniti, tudi ko si vsi v njih želijo spremembe?
> Sami se vzdržujejo. Povratne zanke obnavljajo njihovo vedenje, struktura pa ustvarja iste izide ne glede na to, kdo zaseda vloge.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Točna Meadowsina definicija. Precej prepričan sem, da je blizu »an interconnected set of elements that is coherently organized in a way that achieves something«, a besedilo preveri, preden ga citiraš.
> - Njen seznam vprašanj, s katerimi presodiš, ali je nekaj sistem.
