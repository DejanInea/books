---
type: "bias"
title: "Zanemarjanje osnovne verjetnosti"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["napaka-mišljenja", "bayes", "reprezentativnost", "medicina"]
updated: "2026-12-15"
---
# Zanemarjanje osnovne verjetnosti

## Napaka

Pri presoji posameznega primera prezremo, kako pogosto je nekaj nasploh (**osnovna verjetnost**, apriorna), in se zanesemo le na to, kako dobro se dokaz ujema (*base-rate neglect*).

## Klasični primeri

- **Medicinski testi**: pri 1-odstotni razširjenosti, 90-odstotni občutljivosti in 9 % lažno pozitivnih ljudje verjetnost bolezni po pozitivnem testu ocenijo na približno 80–90 %; v resnici je okoli 9 %. Preizkusi:

> [!sim] bayes

- **Problem taksija** (Tversky in Kahneman): 85 % taksijev v mestu je zelenih, 15 % modrih. Priča, zanesljiva v 80 %, pravi, da je bil taksi, ki je pobegnil s kraja nesreče, moder. Večina reče 80 %; odgovor je 41 % (0,15 × 0,8 / (0,15 × 0,8 + 0,85 × 0,2)). *(ozadje)*
- Raziskavi **Tom W.** in **»inženir ali pravnik«**: ljudje iz osebnostnega opisa napovejo študijsko področje in prezrejo, koliko študentov je na posameznem področju. *(ozadje)*

## Zakaj jo um dela

**Reprezentativnost**: sprašujemo »kako zelo je to podobno X?« namesto »kako verjetno je X?«. Dokaz je konkreten in živ; osnovna verjetnost je abstraktna in bleda. Osnovne verjetnosti uporabimo bolje, ko se zdijo **vzročne** (»modri taksiji povzročijo 85 % nesreč«), kot kadar so zgolj statistične. *(ozadje)*

## Zakaj je pomembno

- **Presejalni programi**: množično presejanje za redka stanja ustvari veliko lažno pozitivnih izvidov, škode zaradi nadaljnjih preiskav in tesnobe.
- **Varnost in odkrivanje goljufij**: tudi zelo natančen detektor redkih dogodkov (teroristov, goljufov) označi večinoma nedolžne.
- **Sodišča**: ujemajoče se dokaze (DNK, vlakna) je treba pretehtati glede na to, koliko ljudi bi se lahko ujemalo.

## Orodje, ki jo popravi

- **Začni z osnovno verjetnostjo**, nato jo prilagodi dokazu.
- **Prevedi v naravne frekvence** in štej. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies|naravne frekvence]]
- **Vprašaj: med vsemi primeri s tem dokazom, koliko jih je X?**

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates|prepovedane osnovne verjetnosti]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy|zmota konjunkcije]] (tudi reprezentativnost), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection|zaznavanje signala]] (7. pogl.).
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/05-beliefs-and-evidence|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj je zanemarjanje osnovne verjetnosti?
> Prezremo apriorno pogostost kategorije in presojamo le po tem, kako dobro se dokaz ujema z njo.

> [!question]- Pri problemu taksija (15 % modrih, priča zanesljiva v 80 %): kolikšna je verjetnost, da je bil taksi moder?
> Približno 41 %.

> [!question]- Zakaj zelo natančni detektorji redkih dogodkov označijo večinoma nedolžne?
> Ker ogromno število nedolžnih, pomnoženo z majhnim deležem lažno pozitivnih, preseže peščico resničnih primerov.

> [!question]- Kdaj osnovne verjetnosti uporabimo bolje?
> Ko se zdijo vzročno pomembne, ne le statistične, in ko so predstavljene kot naravne frekvence.

## Zanesljivost

**Visoka.** Klasične, dobro ponovljene ugotovitve.
