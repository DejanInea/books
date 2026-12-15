---
type: "concept"
title: "Randomizirani in naravni poskusi"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "sl"
confidence: "high"
tags: ["pojem", "vzročnost", "poskusi", "randomizacija", "ekonometrija"]
updated: "2026-12-15"
---
# Randomizirani in naravni poskusi

## Randomiziran kontroliran poskus

V **randomiziranem kontroliranem poskusu** (RCT) o tem, kdo je deležen posega, odloči **naključje** (met kovanca, žreb). Zato se skupini v povprečju ne razlikujeta v ničemer drugem, ne v znanih ne v neznanih dejavnikih. Razlika v izidu je lahko le posledica posega (ali naključja, ki ga oceni statistika).

V jeziku vzročnih diagramov randomizacija **preseka vse puščice, ki vodijo v X**: nobena motilna spremenljivka ne more več vplivati na to, kdo je zdravljen. V orodju to vidiš kot črtkano puščico γ; naivni naklon postane pravi učinek.

> [!sim] confounder

Sestavni deli dobrega poskusa:
- **Kontrolna skupina** (tudi proti regresiji k povprečju in naravnemu poteku bolezni). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean|regresija k povprečju]]
- **Placebo in zaslepitev** (dvojno slepo: ne vesta ne bolnik ne raziskovalec), da pričakovanja ne vplivajo na izid ali oceno.
- **Vnaprej določena analiza** (predregistracija), da ne ribarimo za značilnimi izidi. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]]

Zgodovina *(ozadje)*: James Lind je leta 1747 primerjal zdravila za skorbut pri 12 mornarjih (citrusi so pomagali), a brez randomizacije; Ronald Fisher je randomizacijo utemeljil v kmetijskih poskusih v 1920-ih; prvi sodobni randomiziran klinični poskus je bil poskus s streptomicinom proti tuberkulozi (Medical Research Council, 1948).

## Meje poskusov

- **Etika**: ljudi ne moremo naključno izpostaviti kajenju, revščini ali zlorabi.
- **Zunanja veljavnost**: izid v izbranem vzorcu (študenti, bolniki brez drugih bolezni) ne velja nujno drugje.
- **Cena in čas**: dolgoročni izidi (smrtnost čez 30 let) so redko dosegljivi.
- **Majhni učinki in nizka moč**: veliko poskusov je premajhnih.

## Naravni poskusi

Kadar randomizacija ni mogoča, iščemo položaje, kjer je **naključje že opravilo delo** *(ozadje)*:
- **John Snow (1854)**: v Londonu sta dve vodovodni podjetji oskrbovali iste ulice, eno z vodo iz onesnaženega dela Temze. Smrtnost zaradi kolere je bila pri njegovih odjemalcih nekajkrat večja, čeprav so bili ljudje sicer podobni.
- **Prekinjena regresija** (*regression discontinuity*): primerjaj tiste tik nad in tik pod mejo (štipendija za tiste z 80 točkami ali več); okoli meje je razvrstitev skoraj naključna.
- **Razlika v razlikah**: primerjaj spremembo v skupini, kjer se je kaj zgodilo, s spremembo v podobni skupini, kjer se ni. Card in Krueger (1994) sta tako primerjala zaposlovanje v restavracijah s hitro prehrano v New Jerseyju (dvig minimalne plače) in sosednji Pensilvaniji.
- **Instrumentalne spremenljivke**: spremenljivka, ki vpliva na X, na Y pa le prek X (npr. loterija za vpis v šolo).
- **Dvojčki in posvojenci**: ločijo vpliv genov in okolja.

Za te metode so Card, Angrist in Imbens leta 2021 dobili Nobelovo nagrado za ekonomijo. *(ozadje)*

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding|motilne spremenljivke]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation|vzročnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy|zmota regresije]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/wisdoms/listen-to-the-system|prisluhni sistemu]]: preden posežeš v sistem, opazuj, kaj se dogaja brez tebe; to je vloga kontrolne skupine. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation|9. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj randomizacija odpravi motilce, tudi neznane?
> Ker o tem, kdo je zdravljen, odloči naključje, zato zdravljenje ne more biti povezano z nobeno drugo lastnostjo.

> [!question]- Čemu služi kontrolna skupina poleg primerjave z zdravljenjem?
> Zajame regresijo k povprečju, naravni potek bolezni in placebo učinek.

> [!question]- Kaj je naravni poskus? Navedi primer.
> Položaj, kjer naključje ali zunanja okoliščina razvrsti ljudi kot v poskusu; npr. Snowova vodovodna podjetja in kolera.

> [!question]- Kako deluje prekinjena regresija?
> Primerja tiste tik nad in tik pod mejo, kjer je razvrstitev skoraj naključna.

> [!question]- Navedi dve omejitvi randomiziranih poskusov.
> Etika (nekaterih stvari ne smemo dodeliti) in zunanja veljavnost (rezultat morda ne velja drugje); tudi cena in čas.

## Zanesljivost

**Visoka** za metode; katere primere navaja Pinker, preveri.

> [!warning] ⚠️ Preveri v knjigi
> - Ali Pinker opiše naravne poskuse in katere (Snow, prekinjena regresija, dvojčki).
