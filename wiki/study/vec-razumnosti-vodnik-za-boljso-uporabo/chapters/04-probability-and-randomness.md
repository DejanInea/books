---
type: "chapter"
title: "4. pogl. Verjetnost in naključnost"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "sl"
confidence: "medium"
tags: ["poglavje", "verjetnost", "naključnost", "hevristike"]
updated: "2026-12-15"
---
# 4. poglavje: Verjetnost in naključnost

## Povzetek

Večina resničnega sklepanja ne zadeva gotovosti, temveč verjetnosti, zato je drugo orodje **verjetnost**. Pinker začne s samo **naključnostjo**: naključni proces nima spomina ne vzorca, a naključna zaporedja vsebujejo nize in gruče, ki jih ljudje beremo kot pomenljive (gruče rakavih obolenj, »vroči« nizi, vzorci bombardiranja). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness|naključnost in gručenje]]

Nato loči **pomene »verjetnosti«**: klasično (štetje enako verjetnih izidov), frekventistično (delež na dolgi rok), nagnjenostno (fizična težnja) in subjektivno ali bayesovsko (stopnja prepričanja). Veliko zmede, na primer »30-odstotna verjetnost dežja«, razumljena kot »dež na 30 % območja«, izvira iz nepoznavanja, kateri pomen je mišljen. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/probability-interpretations|kaj pomeni verjetnost]]

Intuicija verjetnost ocenjuje z bližnjicami. **Hevristika razpoložljivosti** pogostost presoja po tem, kako zlahka se spomnimo primerov, zato precenjujemo živa, nedavna, medijsko pokrita tveganja (letalske nesreče, napadi morskih psov, terorizem) in podcenjujemo tiha (prometne nesreče, bolezni srca). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic|razpoložljivost]]

Osnovne zakone verjetnosti redno kršimo. **Pravilo konjunkcije** (A in B ne more biti verjetnejše od A) kršimo pri **problemu Linde**. Neupoštevanje **neodvisnosti** povzroči **hazarderjevo zmoto** (in morda tudi vero v »vročo roko«). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy|zmota konjunkcije]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy|hazarderjeva zmota]]

**Pogojna verjetnost** (verjetnost A, če velja B) je mesto, kjer intuicija odpove najbolj: **problem Montyja Halla** je slavni primer. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability|pogojna verjetnost]]

Na koncu **naknadne verjetnosti**: ko se nekaj zgodi, izračunamo, kako malo verjeten je bil prav ta izid, in se čudimo, pri tem pa pozabimo, koliko drugih izidov bi se nam zdelo enako izjemnih. To je **zmota teksaškega ostrostrelca**, ki poganja tudi naključja, »jasnovidne« zadetke in lažna znanstvena odkritja. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter|teksaški ostrostrelec]]

*(⚠️ preveri vrstni red tem v poglavju)*

## Ključne ideje

- **Naključnost se gruči**; nizi so pričakovani, niso dokaz vzroka.
- **»Verjetnost« ima več pomenov**; vedi, na katerega se številka nanaša.
- **Razpoložljivost** naš občutek tveganja popači proti živemu in nedavnemu.
- **P(A in B) ≤ P(A)**, vedno; zgodbe z več podrobnostmi se zdijo verjetnejše, a so manj.
- **Neodvisni dogodki nimajo spomina.**
- **Pogojne verjetnosti niso simetrične**: P(A | B) ≠ P(B | A).
- **Domnevo določi, preden pogledaš podatke**, sicer je vsako naključje videti pomembno.

## Na kaj biti pozoren pri ponovnem branju

- **Primere napačnega zaznavanja tveganja** in številke, ki jih navaja Pinker (npr. smrti zaradi terorizma v primerjavi z drugimi vzroki).
- **Vroča roka**: ali Pinker omeni poznejše raziskave, po katerih je morda vendarle resnična?
- **Monty Hall**: Pinkerjevo pojasnilo in zgodbo o strokovnjakih, ki so se zmotili.

## Vprašanja za samopreverjanje

> [!question]- Zakaj se nam naključna zaporedja zdijo nenaključna?
> Prava naključnost ustvarja nize in gruče; pričakujemo več izmenjevanja, kot ga da, zato v gručah vidimo vzorce.

> [!question]- Naštej štiri razlage verjetnosti.
> Klasična, frekventistična, nagnjenostna in subjektivna (bayesovska).

> [!question]- Zakaj smrti zaradi terorizma precenjujemo v primerjavi s prometnimi nesrečami?
> Razpoložljivost: terorizem je živ in o njem se veliko poroča, zato se primerov zlahka spomnimo.

> [!question]- Kaj pravi pravilo konjunkcije?
> Verjetnost, da sta resnični dve stvari hkrati, ne more biti večja od verjetnosti katere koli od njiju.

> [!question]- Kaj je narobe z izračunom verjetnosti naključja, potem ko se je zgodilo?
> Tarčo izbereš, ko že vidiš izid; med mnogimi naključji, ki bi se lahko zgodila, se nekatera skoraj gotovo zgodijo.

## Povezave

- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure|dogodki, vedenje, struktura]]: iskanje pomena v posameznih naključnih dogodkih je napaka na ravni dogodkov. *(Claudova povezava)*
- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]] (5. pogl.) gradi na pogojni verjetnosti.

## Zanesljivost

**Srednja.** Teme so gotove; vrstni red in primere je treba preveriti.

> [!warning] ⚠️ Preveri v knjigi
> - Vrstni red razdelkov poglavja in statistiko tveganj, ki jo navaja Pinker.
> - Ali omeni novejšo analizo vroče roke (Miller in Sanjurjo).
