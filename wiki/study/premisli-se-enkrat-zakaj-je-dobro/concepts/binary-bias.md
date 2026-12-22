---
type: "concept"
title: "Črno-bela pristranost in zapletanje"
book: "premisli-se-enkrat-zakaj-je-dobro"
chapter: 8
lang: "sl"
confidence: "medium"
tags: ["pojem", "polarizacija", "kompleksnost", "simulacija"]
updated: "2026-12-22"
---
# Črno-bela pristranost in zapletanje (*binary bias*, *complexifying*)

## Definicija

**Črno-bela pristranost** je nagnjenost, da zvezni razpon pogledov ali dokazov stisnemo v **dve kategoriji** (*vir: povzetki poglavja*; izraz izvira iz raziskave Fisherja in Keila, 2018 *(ozadje)*). **Zapletanje** (*complexifying*) je Grantov protistrup: sporno temo predstaviš z več pogledi, pridržki in pogoji ([[study/premisli-se-enkrat-zakaj-je-dobro/chapters/08-charged|8. pogl.]]).

## Štiri orodja zapletanja

| Orodje | Primer *(Claudovi primeri po knjigi)* |
|---|---|
| **Razpon pogledov** | Namesto »verjamejo / zanikajo« šest skupin (Šest Amerik) |
| **Pridržki** (*caveats*) | »Dokazi so močni za X, šibkejši za Y.« |
| **Pogoji** (*contingencies*) | »To velja za odrasle, za otroke še ne vemo.« |
| **Mešana čustva** | »Navdušen sem nad tem in hkrati zaskrbljen zaradi…« |

## Simulacija: kako se tabora razhajata ali zbližujeta

> [!sim] polarize

Model je **ponazoritven** (Claudova formalizacija). Dva tabora sta na lestvici mnenj od 0 do 100 pri 50 − G/2 in 50 + G/2; razdalja G je na začetku 10 (tabora pri 45 in 55).
- **Potisk narazen** narašča s črno-belim okvirjanjem: 0,06 · črno-belo · (1 − G/100); ko se tabora približata skrajnostim, se potisk umiri.
- **Privlak skupaj** narašča s kompleksnostjo in poslušanjem: 0,04 · (1 − črno-belo) + 0,04 · poslušanje.
- Razdalja raste ali pada sorazmerno sama s sabo (krepilna zanka): G se spreminja s hitrostjo G · (potisk − privlak).

**Privzeto (črno-belo 0,8, brez poslušanja):** razdalja zraste z 10 na **15,5** v četrt leta, na **23** v pol leta in na **44** v letu; tabora sta tedaj pri 28 in 72. Nihče ne spremeni mnenja o dejstvih; delo opravi dvostranski okvir.

<!-- auto:bot:polarize:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Črno-belo ali kompleksno: kako se dva tabora razhajata ali zbližujeta"
  x-axis "tedni" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 80
  line [45, 44.5, 44, 43.5, 42.9, 42.2, 41.6, 40.8, 40.1, 39.3, 38.4, 37.5, 36.6, 35.6, 34.6, 33.6, 32.6, 31.5, 30.4, 29.4, 28.3]
  line [55, 55.5, 56, 56.5, 57.1, 57.8, 58.4, 59.2, 59.9, 60.7, 61.6, 62.5, 63.4, 64.4, 65.4, 66.4, 67.4, 68.5, 69.6, 70.6, 71.7]
```

*Črte: modra = Tabor A · oranžna = Tabor B*
<!-- /auto:bot:polarize:baseline -->

**Zapleteno (črno-belo 0,3, poslušanje 0,5):** razdalja se skrči na **6,6** v četrt leta, **4,4** v pol leta in **2** v letu.

<!-- auto:bot:polarize:complex -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Črno-belo ali kompleksno: kako se dva tabora razhajata ali zbližujeta"
  x-axis "tedni" [0, 2.6, 5.2, 7.8, 10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.6, 31.2, 33.8, 36.4, 39, 41.6, 44.2, 46.8, 49.4, 52]
  y-axis "" 0 --> 60
  line [45, 45.4, 45.8, 46.1, 46.4, 46.7, 46.9, 47.2, 47.4, 47.6, 47.8, 48, 48.1, 48.3, 48.4, 48.5, 48.6, 48.7, 48.8, 48.9, 49]
  line [55, 54.6, 54.2, 53.9, 53.6, 53.3, 53.1, 52.8, 52.6, 52.4, 52.2, 52, 51.9, 51.7, 51.6, 51.5, 51.4, 51.3, 51.2, 51.1, 51]
```

*Črte: modra = Tabor A · oranžna = Tabor B*
<!-- /auto:bot:polarize:complex -->

**Poskusi:**
- Črno-belo pusti pri 0,8 in dodaj poslušanje 0,5: razdalja še vedno raste, le počasneje (**20** po letu namesto 44). Poslušanje pomaga, a okvir je enako pomemben.
- Poišči prelomno točko: brez poslušanja se potisk in privlak izravnata okoli **0,4** črno-belega. Pod njo se tabora zbližujeta.

## Kaj model pove (in česa ne) *(Claudova ocena)*

| Model pokaže | Model ne pokaže |
|---|---|
| Polarizacija je **krepilna zanka**; majhna razlika v okviru da velike razlike v letu | Vloge medijev, algoritmov in političnih spodbud, ki okvir oblikujejo |
| Obstaja **prelomna točka**: pod njo se razlike same zmanjšujejo | Da so nekatera vprašanja res dvostranska (da/ne pri referendumu) |
| Okvir in poslušanje sta **ločena vzvoda** | Razlike med dejstvi in vrednotami |

## Analiza

**Fisher in Keil.** V izvirni raziskavi so ljudje dobili podatke, ki so bili zvezno porazdeljeni, a so jih pri sklepanju obravnavali, kot da so dvojiški; razlike, ki prečkajo mejo »dobro/slabo«, so precenili, enako velike razlike znotraj kategorije pa podcenili *(ozadje)*. *(Claudova povezava)*

**Afektivna polarizacija.** Raziskave kažejo, da so se v ZDA mnenja o politikah razšla manj, kot se je povečala **sovražnost** do druge strani *(ozadje)*. To podpira Grantovo tezo, da je problem v okviru in identiteti bolj kot v vsebini. *(Claudova povezava)*

**Eskalacija pri Meadowsovi.** Simulacija je družbena različica pasti **eskalacije**: vsaka stran se odzove na drugo in skupaj se dvigneta ([[study/thinking-in-systems-a-primer/traps/escalation|eskalacija]]). Meadowsova predlaga izhod z enostranskim umikom ali dogovorom; Grant z zapletanjem in poslušanjem. *(Claudova povezava)*

## Vprašanja za samopreverjanje

> [!question]- Kaj je črno-bela pristranost?
> Nagnjenost, da zvezni razpon pogledov ali dokazov stisnemo v dve kategoriji.

> [!question]- Katera štiri orodja zapletanja opiše vodič?
> Razpon pogledov, pridržki, pogoji in mešana čustva.

> [!question]- Kaj se v simulaciji »polarize« zgodi, če dodaš poslušanje, a ohraniš močan črno-bel okvir?
> Razdalja med taboroma še vedno raste, le počasneje (20 namesto 44 po letu); okvir je enako pomemben kot poslušanje.

> [!question]- Zakaj je polarizacija v modelu krepilna zanka?
> Ker se razdalja spreminja sorazmerno sama s sabo: večja razdalja pomeni hitrejše nadaljnje razhajanje, dokler je potisk močnejši od privlaka.

## Povezave

- **V tej knjigi:** [[study/premisli-se-enkrat-zakaj-je-dobro/studies/difficult-conversations-lab|laboratorij za težke pogovore]], [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/quality-listening|kakovostno poslušanje]], [[study/premisli-se-enkrat-zakaj-je-dobro/concepts/rethinking-cycle|krog ponovnega premisleka]] (druga simulacija).
- **Vodiči:** [[study/thinking-in-systems-a-primer/traps/escalation|Eskalacija]], [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] (Meadows).

## Zanesljivost

**Srednja.** Pojma sta iz knjige; model in številke so Claudova ponazoritev, raziskave Fisherja in Keila ter afektivne polarizacije so iz ozadja.
