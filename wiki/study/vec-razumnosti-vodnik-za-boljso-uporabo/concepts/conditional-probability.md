---
type: "concept"
title: "Pogojna verjetnost"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 4
lang: "sl"
confidence: "high"
tags: ["pojem", "verjetnost", "monty-hall", "neodvisnost"]
updated: "2026-12-15"
---
# Pogojna verjetnost

## Opredelitev

**Pogojna verjetnost** (*conditional probability*) A pri pogoju B je verjetnost, da je A resnično, ko vemo, da je B resnično:

**P(A | B) = P(A in B) / P(B)**

Dogodka sta **neodvisna**, kadar poznavanje enega ne spremeni verjetnosti drugega: P(A | B) = P(A).

## Preprosto povedano

Verjetnost, da je naključni človek košarkar, je majhna; verjetnost, da je nekdo, višji od 2 m, košarkar, je veliko večja. Verjetnost, da je košarkar višji od 2 m, pa je spet drugačna. **P(A | B) in P(B | A) nista isto**, njuna zamenjava pa je ena najpogostejših napak v medicini, pravu in novicah.

## Problem Montyja Halla

Televizijska igra: troje vrat, za enimi avto, za drugimi kozi. Izbereš vrata. Voditelj, **ki ve, kje je avto**, odpre druga vrata s kozo in ti ponudi zamenjavo. Bi zamenjal?

> [!sim] montyhall

**Da: zamenjava zmaga v 2/3 primerov.** Tvoja prva izbira je pravilna v 1/3 primerov. Voditeljeva izbira ni naključna: avtu se mora izogniti. Ko je bila prva izbira napačna (2/3), so torej preostala zaprta vrata avto. Pri 10 vratih (voditelj jih odpre 8) zamenjava zmaga v 9/10, kar logiko naredi bolj vidno.

Problem je zaslovel, ko je Marilyn vos Savant v reviji *Parade* (1990) dala pravilen odgovor in prejela na tisoče pisem, mnogo od doktorjev znanosti, ki so trdili, da se moti; celo Paula Erdősa naj bi prepričala šele računalniška simulacija. *(ozadje ⚠️ preveri, katere dele te zgodbe pove Pinker)*

## Zakaj intuicija odpove

- **»Ostala so dvoja vrata, torej 50 : 50«**: tako voditeljevo dejanje obravnavamo kot neinformativno. A njegovo dejanje je **odvisno od tega, kje je avto**; to je informacija.
- **Neupoštevanje procesa, ki je ustvaril podatke**: če bi voditelj odprl naključna vrata in bi slučajno pokazala kozo, bi bilo res 50 : 50. Verjetnost je odvisna od tega, *kako* je dokaz nastal. *(ozadje)*

## Druge vsakdanje pasti

- **Obratna zamenjava**: »Večina uživalcev heroina je najprej uživala konopljo« (P(konoplja | heroin) je velika) ne pomeni »večina uživalcev konoplje preide na heroin« (P(heroin | konoplja) je majhna).
- **Tožilčeva zmota**: P(ujemanje | nedolžen) = 1 proti milijonu ≠ P(nedolžen | ujemanje). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]]
- **Predpostavljena neodvisnost**: v primeru Sally Clark (1999) je izvedenec verjetnost ene nenadne smrti dojenčka kvadriral in dobil 1 proti 73 milijonom za dve, pri tem pa prezrl, da smrti v isti družini niso neodvisne; obsojena je bila po krivem. *(ozadje)*

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]] (P(D | H) spremeni v P(H | D)), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy|hazarderjeva zmota]] (neodvisnost), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy|zmota konjunkcije]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|omejena racionalnost]]: odločitve so pogojene z razpoložljivimi informacijami. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/04-probability-and-randomness|4. pogl.]]

## Vprašanja za priklic

> [!question]- Opredeli pogojno verjetnost.
> P(A | B) = P(A in B) / P(B): verjetnost A med primeri, kjer velja B.

> [!question]- Zakaj bi moral pri problemu Montyja Halla zamenjati?
> Prva izbira je pravilna z verjetnostjo 1/3; voditelj, ki se mora izogniti avtu, ga pusti za drugimi vrati vsakič, ko je bila tvoja izbira napačna, zato zamenjava zmaga v 2/3.

> [!question]- Kdaj bi bil Monty Hall 50 : 50?
> Če bi voditelj odprl naključna vrata in bi slučajno pokazala kozo.

> [!question]- Navedi primer zamenjave P(A | B) s P(B | A).
> »Večina uživalcev heroina je najprej uživala konopljo«, razumljeno kot »večina uživalcev konoplje preide na heroin«; ali tožilčeva zmota.

> [!question]- Kaj je šlo narobe v primeru Sally Clark?
> Dve nenadni smrti dojenčkov v isti družini so obravnavali kot neodvisni, kar je dalo absurdno majhno verjetnost.

## Zanesljivost

**Visoka** za pojem; preveri, katere anekdote o Montyju Hallu vključi Pinker.

> [!warning] ⚠️ Preveri v knjigi
> - Katere dele zgodbe o Montyju Hallu (vos Savant, Erdős) pove Pinker in v katerem poglavju.
