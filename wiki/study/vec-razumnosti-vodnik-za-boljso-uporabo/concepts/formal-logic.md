---
type: "concept"
title: "Formalna logika: veljavnost in resničnost"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 3
lang: "sl"
confidence: "high"
tags: ["pojem", "logika", "veljavnost", "pogojniki"]
updated: "2026-12-15"
---
# Formalna logika: veljavnost in resničnost

## Opredelitev

**Formalna logika** (*formal logic*) preučuje, kateri sklepi sledijo iz premis **samo zaradi njihove oblike**. Argument je **veljaven** (*valid*), če mora biti sklep resničen, kadar so premise resnične; je **resničen** (*sound*), če je veljaven *in* so njegove premise dejansko resnične.

## Preprosto povedano

»Vse ribe znajo leteti. Postrv je riba. Torej postrv zna leteti.« je veljaven (oblika je brezhibna), a ne resničen (prva premisa je napačna). »Nekateri politiki lažejo. Nekateri lažnivci so bogati. Torej so nekateri politiki bogati.« ima morda resničen sklep, a je neveljaven: ne sledi. Logika preverja cevi, ne vode.

## Štiri pogojne oblike

Za pravilo **»če P, potem Q«**:

| Oblika | Vzorec | Veljavna? | Primer |
|---|---|---|---|
| **Modus ponens** | P, torej Q | ✓ | Dežuje, torej je cesta mokra. |
| **Modus tollens** | ne Q, torej ne P | ✓ | Cesta je suha, torej ni deževalo. |
| Potrjevanje posledka | Q, torej P | ✗ | Cesta je mokra, torej je deževalo. (Škropilnik?) |
| Zanikanje antecedensa | ne P, torej ne Q | ✗ | Ni deževalo, torej je cesta suha. (Škropilnik?) |

Neveljavni obliki se zdita naravni, ker »če« v vsakdanjem govoru pogosto pomeni »če in samo če« (»če pokosiš travo, ti plačam« pomeni, da sicer ne plačam). Logični »če« je šibkejši. *(ozadje)*

## V knjigi

Pinker logiko predstavi kot prvo normativno orodje: argument lahko preveriš, ne da bi vedel, ali je vsebina resnična, kar je obramba pred prepričevanjem z verjetnostjo. Predstavi tudi logične veznike (*in*, *ali*, *ne*), razliko med vključujočim in izključujočim »ali« ter kako ljudje napačno beremo »nekateri« in »vsi«. *(⚠️ preveri, koliko formalnega zapisa uporabi)*

## Zakaj intuicija odpove

- **Verjetnost sklepa povozi obliko** → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/belief-bias|pristranskost prepričanja]].
- **Iščemo potrditev, ne ovržbe** → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/wason-selection-task|Wasonova naloga]]; modus tollens je oblika, ki je ljudem najtežja.
- **Pogovorna implikatura**: jezik nosi več kot logika (Grice). »Nekateri študenti so naredili izpit« namiguje »ne vsi«, čeprav logično »nekateri« dopušča »vsi«. *(ozadje)*

## Pogosti nesporazumi

- **»Logično pomeni resnično.«** Veljaven argument z napačno premiso lahko dokaže karkoli.
- **»Neveljaven argument ima napačen sklep.«** Ne: sklep je lahko resničen; argument ga le ne utemelji.
- **»Logika je vsa razumnost.«** Obvladuje gotovost; večina resničnega sklepanja zadeva verjetnosti (4.–5. pogl.).

## Poglobljeno

- **Izjavna proti predikatni logiki**: prva obravnava cele izjave (P, Q), druga »vsi« in »nekateri« (kvantifikatorje); Aristotelovi silogizmi so njen del. *(ozadje)*
- **Gödelova nepopolnost** omejuje formalne sisteme od znotraj; Pinkerjeva poanta je skromnejša: logika je nujna, ni pa zadostna za dobro sklepanje. *(ozadje)*

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/wason-selection-task|Wasonova naloga]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/belief-bias|pristranskost prepričanja]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/informal-fallacies|neformalne zmote]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/family-resemblance|družinska podobnost]].
- *Thinking in Systems*: diagrami vzročnih zank uporabljajo povezave »+« in »−«, logiko smeri sprememb namesto resničnosti; predznak preverimo s štetjem, tako kot dokaz. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/03-logic-and-critical-thinking|3. pogl.]]

## Vprašanja za priklic

> [!question]- Opredeli veljaven in resničen argument.
> Veljaven: če so premise resnične, mora biti sklep resničen. Resničen (*sound*): veljaven, premise pa so dejansko resnične.

> [!question]- Naštej obe veljavni in obe neveljavni pogojni obliki.
> Veljavni: modus ponens (P → Q) in modus tollens (ne Q → ne P). Neveljavni: potrjevanje posledka (Q → P) in zanikanje antecedensa (ne P → ne Q).

> [!question]- Zakaj se neveljavni obliki zdita naravni?
> Vsakdanji »če« pogosto pomeni »če in samo če«, za kar bi bili veljavni.

> [!question]- Ima lahko neveljaven argument resničen sklep?
> Da; neveljavnost pomeni le, da ga premise ne zagotavljajo.

## Zanesljivost

**Visoka** za logiko; srednja za podrobnosti Pinkerjeve predstavitve.

> [!warning] ⚠️ Preveri v knjigi
> - Koliko formalnega zapisa in katere primere uporabi Pinker.
