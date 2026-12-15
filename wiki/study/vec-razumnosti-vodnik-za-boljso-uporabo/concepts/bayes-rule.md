---
type: "concept"
title: "Bayesovo pravilo"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["pojem", "bayes", "verjetnost", "dokazi", "osnovna-verjetnost"]
updated: "2026-12-15"
---
# Bayesovo pravilo

## Opredelitev

**Bayesovo pravilo** (*Bayes' rule*) pove, koliko verjeti domnevi *H*, ko vidimo podatke *D*:

**P(H | D) = P(D | H) · P(H) / P(D)**

- **P(H)**, *apriorna verjetnost* (*prior*): kako verjetna je bila domneva pred podatki (pogosto **osnovna verjetnost**, *base rate*).
- **P(D | H)**, *verjetje* (*likelihood*): kako verjetni bi bili podatki, če bi bila domneva resnična.
- **P(D)**, *robna verjetnost*: kako verjetni so podatki nasploh, ne glede na domnevo: P(D | H)·P(H) + P(D | ne H)·P(ne H).
- **P(H | D)**, *posteriorna verjetnost* (*posterior*): kaj bi moral verjeti po podatkih.

## Preprosto povedano

Tvoje prepričanje po dokazih naj bo odvisno od treh stvari: kako verjetna je bila zamisel na začetku, kako dobro pojasni dokaz in kako pogost je dokaz sicer. Pozitiven test pomeni malo, če je bolezen redka in so lažno pozitivni izvidi pogosti, ker potem večina pozitivnih izvira iz množice zdravih.

## V knjigi

Pinkerjev osrednji primer je različica klasičnega **problema mamografije** *(⚠️ preveri njegove točne številke)*: 1 % pregledanih žensk ima raka dojke; test jih zazna 90 %; tudi 9 % zdravih žensk ima pozitiven test. Ženska ima pozitiven izvid. Kolikšna je verjetnost, da ima raka? Večina ljudi, tudi večina zdravnikov v raziskavah Davida Eddyja in Gerda Gigerenzerja, reče okoli 80–90 %. Pravilen odgovor je približno **9 %**.

Preizkusi:

> [!sim] bayes

Pomisli na 1.000 žensk: 10 jih ima raka, 9 od njih ima pozitiven test; od 990 zdravih ima pozitiven test približno 89. Od 98 pozitivnih je bolnih le 9. Tako zapisan (z **naravnimi frekvencami**) postane odgovor skoraj očiten. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies|naravne frekvence]]

## Matematika še drugače: razmerje možnosti

Bayesovo pravilo je najpreprostejše v obliki razmerij možnosti (*odds*): **posteriorno razmerje = apriorno razmerje × razmerje verjetij**.
- Apriorno razmerje za raka: 1 : 99.
- Razmerje verjetij pozitivnega testa: 90 % / 9 % = 10.
- Posteriorno razmerje: 10 : 99, torej 10 / 109 ≈ 9 %.

Drugi neodvisni pozitivni test spet pomnoži z 10: 100 : 99, nekaj več kot 50 %. To pokaže gumb »Pozitivne testiraj še enkrat« v orodju. *(ozadje)*

## Zakaj intuicija odpove

- **Zanemarjanje osnovne verjetnosti:** osredotočimo se na to, kako dobro se test ujema z domnevo (90 %), in prezremo, kako redka je domneva. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect|zanemarjanje osnovne verjetnosti]]
- **Zamenjava P(D | H) s P(H | D):** »test je 90-odstotno natančen« beremo kot »pozitiven pomeni 90 % bolan«. Pravniki temu pravijo **tožilčeva zmota**. *(ozadje)*
- **Verjetnosti posameznih dogodkov** so nenaravna oblika; frekvence so naravne (glej [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/ecological-rationality|ekološka racionalnost]]).

## Onkraj medicine

Pinker Bayesa uporabi kot model **vsakega posodabljanja prepričanj**: izjemne trditve (jasnovidci, čudeži, zarote) začnejo z zelo majhno apriorno verjetnostjo, zato potrebujejo izjemne dokaze. Ponavljanje poskusov v znanosti deluje kot ponovljeno testiranje: vsaka neodvisna potrditev pomnoži razmerje možnosti. Bayes pojasni tudi, zakaj razumni ljudje z različnimi apriornimi prepričanji vidijo iste dokaze in se še vedno ne strinjajo, čeprav bi se z naraščanjem dokazov morali zbližati. *(⚠️ preveri, katere uporabe Pinker obravnava)*

## Pogosti nesporazumi

- **»Bayes pomeni, da so prepričanja subjektivna, torej gre vse.«** Apriorne verjetnosti se lahko razlikujejo, pravilo posodabljanja pa je strogo in z dovolj dokazi se posteriorne verjetnosti zbližajo.
- **»Test z 90-odstotno občutljivostjo ima prav v 90 % primerov.«** Le če je osnovna verjetnost ravno taka; natančnost je odvisna od razširjenosti.
- **»Osnovne verjetnosti so predsodek.«** Včasih je njihova uporaba prepovedana iz moralnih razlogov, kar je drugo vprašanje kot to, ali so informativne. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates|prepovedane osnovne verjetnosti]]

## Poglobljeno

- **Bayesovski možgani.** Teorije napovedujočega procesiranja zaznavanje modelirajo kot bayesovsko sklepanje: možgani združijo apriorna pričakovanja s čutnimi dokazi. Na tem gradi Barrettova *Kako nastajajo čustva*. *(ozadje)*
- **Bayesovska proti frekventistični statistiki:** 7. poglavje (testiranje značilnosti) pokaže drugo šolo in zakaj vrednost *p* ni verjetnost, da je domneva resnična. *(ozadje)*

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies|Naravne frekvence]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect|zanemarjanje osnovne verjetnosti]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability|pogojna verjetnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]].
- *Thinking in Systems*: bayesovsko posodabljanje je [[study/thinking-in-systems-a-primer/concepts/balancing-loop|uravnoteževalna zanka]] med prepričanjem in dokazi; [[study/thinking-in-systems-a-primer/wisdoms/stay-humble|ostani skromen, ostani učenec]] je ista drža. *(Claudova povezava)*
- [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Barrett): napovedujoči možgani. [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): posodabljanje namesto obrambe. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/05-beliefs-and-evidence|5. pogl.]]

## Vprašanja za priklic

> [!question]- Naštej štiri člene Bayesovega pravila.
> Apriorna verjetnost P(H), verjetje P(D|H), robna verjetnost podatkov P(D) in posteriorna verjetnost P(H|D).

> [!question]- Pri 1-odstotni razširjenosti, 90-odstotni občutljivosti in 9 % lažno pozitivnih: kolikšna je verjetnost bolezni po pozitivnem testu?
> Približno 9 %: od 1.000 ljudi je 9 pravilno pozitivnih in približno 89 lažno pozitivnih.

> [!question]- Zapiši Bayesovo pravilo v obliki razmerij možnosti.
> Posteriorno razmerje = apriorno razmerje × razmerje verjetij, pri čemer je razmerje verjetij P(D|H) / P(D|ne H).

> [!question]- Zakaj izjemne trditve v bayesovskem smislu zahtevajo izjemne dokaze?
> Njihova apriorna verjetnost je zelo majhna, zato jo lahko opazno dvigne le dokaz z zelo velikim razmerjem verjetij (zelo malo verjeten, če je trditev napačna).

> [!question]- Kaj je tožilčeva zmota?
> Zamenjava verjetnosti dokaza ob nedolžnosti z verjetnostjo nedolžnosti ob dokazu.

## Zanesljivost

**Visoka** za pravilo in matematiko; preveri Pinkerjevo točno različico primera mamografije in nadaljnje uporabe.

> [!warning] ⚠️ Preveri v knjigi
> - Številke, ki jih Pinker uporabi v problemu mamografije.
> - Katere uporabe Bayesa (paranormalne trditve, ponovljivost, medicina) obravnava.
