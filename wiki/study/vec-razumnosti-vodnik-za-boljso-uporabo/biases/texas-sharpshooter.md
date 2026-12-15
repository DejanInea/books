---
type: "bias"
title: "Zmota teksaškega ostrostrelca"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "sl"
confidence: "high"
tags: ["napaka-mišljenja", "naknadno", "naključje", "p-hacking"]
updated: "2026-12-15"
---
# Zmota teksaškega ostrostrelca

## Napaka

Vzorec najdemo **potem**, ko pogledamo podatke, in nato njegovo neverjetnost obravnavamo kot dokaz (*Texas sharpshooter fallacy*). Ime izvira od Teksašana, ki strelja v steno skednja in nato okoli najgostejše gruče lukenj nariše tarčo. Pinker osnovno napako opiše kot zamenjavo **vnaprejšnjih in naknadnih verjetnosti**. *(⚠️ preveri Pinkerjev izraz)*

## Klasični primeri

- **Naključja**: pomisliš na prijatelja in zazvoni telefon. Verjetnost *tega* klica v *tem* trenutku je majhna; verjetnost, da se *neko* tako naključje zgodi *nekomu* med milijoni ljudi vsak dan, je skoraj 1.
- **Problem rojstnih dni**: v skupini 23 ljudi je verjetnost, da imata dva isti rojstni dan, več kot 50 %, ker je parov 253. *(ozadje)*
- **»Zadetki« jasnovidcev** in Nostradamusove »napovedi«, naknadno prilagojene dogodkom.
- **Gruče raka** in »nesrečni« kraji, izbrani izmed tisočev krajev. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness|naključnost]]

## V znanosti

Ista napaka, narejena s statistiko, je **p-hacking** in **vrt razcepljenih poti**: preizkusiš veliko izidov, podskupin ali analiz in poročaš o tisti, ki je izšla »značilna«. Pri 20 neodvisnih testih s *p* < 0,05 je en lažno pozitiven pričakovan. To je pomemben vzrok **krize ponovljivosti**. Zdravilo je **predhodna registracija**: domnevo in analizo zapišeš, preden vidiš podatke. *(ozadje)* → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]]

## Zakaj jo um dela

Zgrajeni smo, da opazimo vzorce in da nas presenetijo, ne da bi šteli vse nevzorce, ki smo jih prezrli. Vsako naključje je živo; milijoni nenaključij ne pustijo spomina.

## Orodje, ki jo popravi

- **Vprašaj: koliko priložnosti je bilo, da se zgodi kaj takega?**
- **Tarčo določi pred strelom**: odloči, kaj bi štelo za dokaz, preden pogledaš.
- **Ponovi**: resničen učinek se pokaže znova v novih podatkih; narisana tarča se ne.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness|Naključnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conspiracy-thinking|zarotniško mišljenje]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|zasledovanje napačnega cilja]]: ko »značilni rezultati« postanejo cilj raziskovanja, sledi p-hacking. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/04-probability-and-randomness|4. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj je zmota teksaškega ostrostrelca?
> Naknadno risanje tarče okoli podatkov in obravnavanje neverjetnosti vzorca kot dokaza.

> [!question]- Zakaj ni presenetljivo, da imata dva od 23 ljudi isti rojstni dan?
> Parov je 253, zato je verjetnost vsaj enega ujemanja več kot 50 %.

> [!question]- Kako je p-hacking povezan s teksaškim ostrostrelcem?
> Izvajanje mnogih analiz in poročanje o značilni je izbira tarče, potem ko vidiš strele.

> [!question]- Kakšno je zdravilo v znanosti?
> Predhodna registracija domnev in analiz ter ponovitev na novih podatkih.

## Zanesljivost

**Visoka.** Preveri Pinkerjevo izrazje in primere.

> [!warning] ⚠️ Preveri v knjigi
> - Ali Pinker uporablja izraz »teksaški ostrostrelec« in katere primere naključij navaja.
