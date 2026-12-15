---
type: "concept"
title: "Pričakovana korist"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["pojem", "odločanje", "von-neumann-morgenstern", "tveganje"]
updated: "2026-12-15"
---
# Pričakovana korist

## Definicija

**Pričakovana korist** (*expected utility*) možnosti je povprečje koristi njenih možnih izidov, uteženo z verjetnostmi: EU = Σ *pᵢ · u(xᵢ)*. Teorija pričakovane koristi pravi, naj izbereš možnost z največjo pričakovano koristjo.

Ključna razlika od **pričakovane vrednosti** (Σ *pᵢ · xᵢ*): v izračun ne gre znesek, ampak to, koliko ti znesek *pomeni*. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/diminishing-marginal-utility|padajoča mejna korist]]

## Zakaj je to merilo razumnosti

Von Neumann in Morgenstern (1944) sta dokazala: če izbire izpolnjujejo nekaj aksiomov, obstaja funkcija koristi, pri kateri se oseba obnaša, kot da maksimira pričakovano korist. Glavni aksiomi *(ozadje; Pinkerjeva imena ⚠️ preveri)*:

| Aksiom | Vsebina | Kaj se zgodi, če ga kršiš |
|---|---|---|
| Popolnost (primerljivost) | Za vsak par možnosti imaš raje eno ali pa ti je vseeno. | Ne moreš izbrati. |
| Tranzitivnost | A > B in B > C ⇒ A > C. | Postaneš »denarna črpalka«. |
| Zveznost | Med boljšim in slabšim izidom obstaja loterija, ki je enako dobra kot srednji. | Neskončno visoke vrednosti (nič ni »vredno katerega koli tveganja«). |
| Neodvisnost | Če A > B, potem (A z verjetnostjo p, sicer C) > (B z verjetnostjo p, sicer C). | Allaisov paradoks; odločitev se spremeni zaradi nepomembnega skupnega dela. |

Aksiomi ne povedo, kaj naj ceniš. Povedo le, da naj se tvoje izbire ne izpodbijajo med sabo.

## Preizkusi

Orodje primerja tri merila na isti izbiri: pričakovano vrednost, pričakovano korist (s konkavno koristjo končnega stanja) in teorijo obetov.

> [!sim] risk

Opazi: pričakovana korist **ni odvisna od okvira**. Pri obeh primerih z boleznijo da isti odgovor, ker so končna stanja ista; teorija obetov pa izbiro obrne. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/framing-effect|učinek uokvirjanja]]

## Allaisov paradoks *(ozadje)*

- Izbira 1: **A** = 1 milijon zagotovo; **B** = 10 % za 5 milijonov, 89 % za 1 milijon, 1 % nič. Večina izbere A.
- Izbira 2: **C** = 11 % za 1 milijon, sicer nič; **D** = 10 % za 5 milijonov, sicer nič. Večina izbere D.

Če odštejemo skupni del (89 % za 1 milijon v A in B; 89 % za nič v C in D), sta para enaka, zato bi moral kdor izbere A izbrati tudi C. Gotovost v A ima posebno privlačnost, ki je pričakovana korist ne zajame (**učinek gotovosti**).

## Kritike in razprave

- **Opis ali norma?** Kot opis vedenja teorija pade (Allais, uokvirjanje). Kot norma je močnejša, a tudi tam jo izpodbijajo: ali je obžalovanje razumen del koristi? Če da, je izbira A v Allaisu lahko razumna.
- **Od kod verjetnosti?** Savage (1954) je teorijo razširil na subjektivne verjetnosti; pri radikalni negotovosti (Knight, Keynes) pa številk sploh nimamo. *(ozadje)*
- **Merjenje koristi.** Korist je definirana iz izbir; nevarnost krožnosti (»izbral je, torej je maksimiral korist«).

## Pogoste napake v razumevanju

- **»Pričakovana korist pomeni sebičnost ali denar.«** Korist lahko vključuje karkoli: dobrobit drugih, moralo, mir.
- **»Racionalno je maksimirati pričakovano vrednost.«** Ne, če je korist konkavna; zavarovanje je pri tem razumno, čeprav ima negativno pričakovano vrednost.
- **»Teorija pravi, da ljudje računajo verjetnosti.«** Pravi le, da se razumen izbiralec obnaša, *kot da* bi.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory|teorija obetov]] (opisna alternativa), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/rationality|razumnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection|zaznavanje signala]] (ista logika: verjetnost × cena).
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/06-risk-and-reward|6. pogl.]]

## Vprašanja za priklic

> [!question]- Kako se pričakovana korist razlikuje od pričakovane vrednosti?
> Namesto zneskov povpreči koristi zneskov (koliko ti izid pomeni), utežene z verjetnostmi.

> [!question]- Kateri aksiom krši Allaisov paradoks?
> Neodvisnost.

> [!question]- Zakaj je zavarovanje lahko razumno, čeprav ima negativno pričakovano vrednost?
> Ker je korist konkavna: zagotovljena majhna izguba premije ima večjo pričakovano korist kot majhna možnost uničujoče izgube.

> [!question]- Ali teorija pričakovane koristi pove, kaj naj ceniš?
> Ne; zahteva le skladnost izbir.

## Zanesljivost

**Visoka** za teorijo; Pinkerjev izbor aksiomov preveri v knjigi.
