---
type: "concept"
title: "Korelacija"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "sl"
confidence: "high"
tags: ["pojem", "statistika", "korelacija", "simpson"]
updated: "2026-12-15"
---
# Korelacija

## Definicija

**Korelacijski koeficient** *r* (Pearsonov) meri, kako tesno se dve spremenljivki gibljeta skupaj **premočrtno**. Leži med −1 in +1:
- *r* = +1: točke ležijo točno na naraščajoči premici;
- *r* = 0: ni premočrtne povezave;
- *r* = −1: točke ležijo točno na padajoči premici.

Računsko je *r* povprečje zmnožkov standardiziranih vrednosti: *r* = Σ zₓ · zᵧ / n. Kvadrat *r²* je delež variance ene spremenljivke, ki ga »pojasni« druga.

## Kaj korelacija NI

- **Ni naklon.** *r* = 0,9 je lahko pri zelo položni premici (majhen učinek, malo šuma), *r* = 0,3 pri strmi (velik učinek, veliko šuma).
- **Ni merilo odvisnosti nasploh.** Spremenljivki sta lahko popolnoma odvisni, a ukrivljeno (npr. *y = x²* na simetričnem razponu) in *r* ≈ 0. Zato vedno poglej razsevni diagram; **Anscombov kvartet** so štirje nabori z enakim *r* (0,82) in povsem različnimi slikami. *(ozadje)*
- **Ni vzročnost.** → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding|motilne spremenljivke]]

## Kako velika je »velika« korelacija? *(ozadje)*

V psihologiji je *r* = 0,1 majhen, 0,3 srednji in 0,5 velik učinek (Cohen). Korelacija 0,3 pojasni le 9 % variance, a ima lahko velike praktične posledice, ko velja za veliko ljudi. Pri ocenjevanju povezav »na oko« ljudje močno podcenjujemo šibke in precenjujemo močne korelacije.

## Pasti

- **Omejen razpon**: če gledaš le ljudi z visokimi rezultati na sprejemnem izpitu, je korelacija med izpitom in uspehom na študiju videti majhna, ker nizkih rezultatov ni v vzorcu.
- **Osamelci**: ena skrajna točka lahko ustvari ali uniči korelacijo.
- **Ekološka zmota**: korelacija med povprečji skupin (držav, regij) ne velja nujno za posameznike. Države z več porabljene čokolade imajo več Nobelovih nagrajencev na prebivalca (Messerli 2012), kar ne pove ničesar o tem, ali čokolada pomaga posameznim znanstvenikom. *(ozadje)*
- **Simpsonov paradoks**: povezava v vsaki podskupini je lahko nasprotna povezavi v celoti. Na Berkeleyju so leta 1973 moške sprejeli v večjem deležu kot ženske, a znotraj večine oddelkov ni bilo razlike ali pa so bile ženske v prednosti; ženske so se pogosteje prijavljale na oddelke z nizkim deležem sprejetih (Bickel in sod. 1975). *(ozadje)*
- **Lažne korelacije med časovnimi vrstami**: vse, kar narašča s časom, korelira z vsem drugim, kar narašča s časom.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean|regresija k povprečju]] (posledica nepopolne korelacije), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation|vzročnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding|motilne spremenljivke]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]].
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation|9. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj pomeni r² in koliko variance pojasni korelacija 0,3?
> Delež pojasnjene variance; 0,3² = 9 %.

> [!question]- Zakaj je lahko korelacija blizu nič, čeprav sta spremenljivki močno odvisni?
> Ker r meri le premočrtno povezavo; ukrivljena povezava (npr. y = x²) lahko da r ≈ 0.

> [!question]- Kaj je Simpsonov paradoks?
> Povezava znotraj vsake podskupine je nasprotna povezavi v celotnih podatkih, ker se skupine razlikujejo po tretjem dejavniku.

> [!question]- Kaj je ekološka zmota?
> Sklepanje o posameznikih iz korelacije med povprečji skupin.

> [!question]- Zakaj omejen razpon zmanjša korelacijo?
> Ker vzorec izpusti del razpona, v katerem bi bila povezava vidna, ostane pa šum.

## Zanesljivost

**Visoka.** Standardna statistika; kateri primeri so Pinkerjevi, preveri.
