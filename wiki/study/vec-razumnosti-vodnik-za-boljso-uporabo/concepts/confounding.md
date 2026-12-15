---
type: "concept"
title: "Motilne spremenljivke in obratna vzročnost"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "sl"
confidence: "high"
tags: ["pojem", "vzročnost", "motilci", "selekcija", "berkson"]
updated: "2026-12-15"
---
# Motilne spremenljivke in obratna vzročnost

## Trije načini, kako korelacija nastane brez vzročnosti

| Struktura | Diagram | Primer |
|---|---|---|
| **Motilna spremenljivka** (*confounder*) | X ← Z → Y | vročina → sladoled, vročina → utopitve |
| **Obratna vzročnost** | X ← Y | »ljudje, ki telovadijo, so zdravi« (ali bolni manj telovadijo?) |
| **Selekcija / trkalnik** (*collider*) | X → C ← Y, gledamo le izbrane C | med igralci lige NBA višina ne korelira s točkami |

Plus vedno še **naključje**: pri dovolj veliko primerjavah se kakšna korelacija pojavi sama. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter|teksaški ostrostrelec]]

## Motilne spremenljivke

Tretja spremenljivka Z vpliva na X in na Y, zato se X in Y gibljeta skupaj, čeprav X na Y ne vpliva. V linearnem modelu orodja je naivni naklon Y na X enak **β + γ·δ**: pravi učinek plus pot prek Z.

> [!sim] confounder

- **Sladoled in utopitve**: korelacija 0,59, pravi učinek 0; ob nadzoru temperature naklon pade na nič.
- **Skrita korist**: zdravniki zdravijo najbolj bolne. Zdravljenje pomaga (β = 0,4), resnost bolezni pa poslabša izid; v surovih podatkih je naklon **0,00** in zdravljenje je videti neuporabno. Ob nadzoru resnosti se pokaže 0,39. Motilec lahko učinek ne le ustvari, ampak tudi **skrije** ali obrne (Simpsonov paradoks). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation|korelacija]]
- Klasični primeri iz medicine *(ozadje)*: hormonsko nadomestno zdravljenje je v opazovalnih študijah kazalo zaščito pred boleznimi srca, v randomiziranem poskusu (Women's Health Initiative 2002) pa ne; ženske, ki so ga jemale, so bile v povprečju bolj zdrave in premožne.

## Obratna vzročnost

Y povzroča X, ne obratno. Primeri: več policistov v okrožjih z več kriminala (kriminal privabi policijo); ljudje v bolnišnicah pogosteje umrejo (bolni gredo v bolnišnico); zmerni pivci so zdravejši od abstinentov (med abstinenti so tudi tisti, ki so nehali piti zaradi bolezni, t. i. »bolni nekdanji pivci«). *(ozadje)* Pomaga **časovni vrstni red**: vzrok mora biti pred posledico, kar longitudinalne študije lahko preverijo.

## Selekcija in Berksonov paradoks

Če gledamo samo primere, izbrane po kombinaciji dveh lastnosti, med njima nastane navidezna **negativna** korelacija. Med hospitaliziranimi bolniki sta dve bolezni videti negativno povezani, ker zadostuje že ena za sprejem (Berkson 1946). Med slavnimi je lepota videti negativno povezana s talentom, ker je za slavo dovolj ena od obeh. Nadzor **trkalnika** (izbira po njem) povezavo ustvari; Pearl zato opozori, da »nadzoruj vse, kar lahko« ni dobro pravilo. *(ozadje)*

## Kako nadzorovati motilce

- **Randomizacija**: najboljša, ker nadzoruje tudi motilce, ki jih ne poznamo. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments|poskusi]]
- **Statistični nadzor** (multipla regresija, stratifikacija, ujemanje): deluje le za izmerjene motilce, pri tem pa lahko napake v meritvah motilca pustijo »preostalo motenje«.
- **Vzročni diagram**: povej, kaj misliš, da na kaj vpliva, in iz tega izpelji, kaj nadzorovati (kriterij zadnjih vrat).

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation|vzročnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments|randomizirani in naravni poskusi]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates|prepovedane osnovne verjetnosti]] (skupinske razlike, ki jih pogosto povzročijo motilci).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/feedback-loop|povratna zanka]]: v zanki sta X → Y in Y → X hkrati; obratna vzročnost je pogosto le druga polovica zanke. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation|9. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj je motilna spremenljivka?
> Tretja spremenljivka, ki vpliva na X in na Y in tako ustvari povezavo med njima.

> [!question]- Ali lahko motilec učinek tudi skrije?
> Da; če Z poveča X in zmanjša Y (npr. resnost bolezni in zdravljenje), je lahko naivna povezava nič ali celo nasprotna.

> [!question]- Kaj je Berksonov paradoks?
> Navidezna (običajno negativna) povezava, ki nastane, ko gledamo le primere, izbrane po kombinaciji dveh lastnosti.

> [!question]- Zakaj zmerni pivci v nekaterih študijah izgledajo bolj zdravi od abstinentov?
> Ker so med abstinenti tudi tisti, ki so nehali piti zaradi bolezni (obratna vzročnost / selekcija).

> [!question]- Zakaj je randomizacija boljša od statističnega nadzora?
> Ker nadzoruje tudi neznane in neizmerjene motilce.

## Zanesljivost

**Visoka** za pojme; katere primere uporabi Pinker, preveri.

> [!warning] ⚠️ Preveri v knjigi
> - Katere primere motilcev in obratne vzročnosti Pinker navaja.
