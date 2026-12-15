---
type: "concept"
title: "Vzročnost in protidejstva"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "sl"
confidence: "medium"
tags: ["pojem", "vzročnost", "protidejstva", "pearl", "hume"]
updated: "2026-12-15"
---
# Vzročnost in protidejstva

## Definicija

**Protidejstvena opredelitev** (*counterfactual*): X je povzročil Y, če se Y ne bi zgodil, ko se X ne bi zgodil (pri čemer je vse drugo enako). David Hume je vzročnost najprej opisal kot stalno zaporedje (X mu vedno sledi Y), nato pa dodal protidejstveno različico; v 20. stoletju jo je razvil David Lewis. *(ozadje)*

## Temeljni problem vzročnega sklepanja

Za vsakega posameznika vidimo **le en svet**: ali je vzel zdravilo ali ne. Kaj bi se zgodilo v drugem svetu, je **potencialni izid**, ki ga ne opazimo (Rubin, Holland 1986). Vzročnega učinka zato nikoli ne izmerimo pri posamezniku; ocenimo ga lahko le **v povprečju** za skupino, in to le, če sta skupini z vzrokom in brez njega primerljivi v vsem drugem. To je naloga poskusa. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments|poskusi]] *(ozadje)*

## Zapletenost vzrokov

- **Verjetnostni vzroki**: kajenje povzroča raka pljuč, čeprav ga mnogi kadilci ne dobijo, nekateri nekadilci pa ga. Vzrok poveča verjetnost, ne zagotovi izida.
- **Potrebni in zadostni pogoji**: kisik je potreben za požar, ni pa zadosten; vžigalica brez kisika ne povzroči ničesar. Pri vsakdanjem govoru za »vzrok« izberemo nenavaden ali spremenljiv dejavnik (vžigalico), ne ozadja (kisika).
- **Vzročne verige**: X → M → Y; vmesni člen pojasni, *kako* X deluje.
- **Več vzrokov, ki se seštevajo ali součinkujejo**: kadar se učinki množijo (npr. genetska nagnjenost se pokaže le v določenem okolju), vprašanje »koliko odstotkov je zaradi česa« izgubi smisel. Ploščina pravokotnika ni »60 % dolžina in 40 % širina«. *(⚠️ preveri, ali je to Pinkerjev primer)*
- **Pretirana določenost**: dva strelca hkrati zadeneta tarčo; po protidejstveni preizkušnji ni kriv nobeden, ker bi tarča umrla tudi brez vsakega od njiju. Filozofska razprava o tem je dolga. *(ozadje)*

## Pearlova lestev vzročnosti *(ozadje)*

Judea Pearl (*The Book of Why*, 2018) loči tri ravni:
1. **Povezanost**: kaj vidim? P(Y | X), kar dajo podatki.
2. **Poseg**: kaj se zgodi, če *naredim* X? P(Y | do(X)), kar da poskus.
3. **Protidejstva**: kaj bi se zgodilo, če bi bil X drugačen? Kar zahtevajo pravo in odgovornost.

Iz podatkov prve ravni sklepati o drugi lahko le z **vzročnim modelom** (diagramom, kdo vpliva na koga). Pearl je razvil pravila (kriterij zadnjih vrat), ki povedo, katere spremenljivke je treba nadzorovati, in katere ne smemo (trkalnike). → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding|motilne spremenljivke]]

## Hillovi kriteriji *(ozadje)*

Ko poskus ni mogoč (kajenje in rak), je Austin Bradford Hill (1965) predlagal znake, ki skupaj podpirajo vzročnost: moč povezave, doslednost med študijami, specifičnost, časovni vrstni red (vzrok pred posledico), gradient odmerka, verjeten mehanizem, skladnost z drugim znanjem, eksperimentalni dokazi in analogija. Nobeden ni zadosten sam po sebi.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation|korelacija]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding|motilne spremenljivke in obratna vzročnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments|poskusi]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure|dogodki, vedenje, struktura]]: Meadows opozori, da »vzrok« v sistemih pogosto ni dogodek, ampak struktura povratnih zank. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/09-correlation-and-causation|9. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj je protidejstvena opredelitev vzročnosti?
> X je povzročil Y, če se Y ne bi zgodil brez X, pri čemer je vse drugo enako.

> [!question]- Kaj je temeljni problem vzročnega sklepanja?
> Za posameznika vidimo le en potencialni izid (z vzrokom ali brez), nikoli obeh.

> [!question]- Katere so tri stopnice Pearlove lestve?
> Povezanost (opazovanje), poseg (kaj se zgodi, če naredim X), protidejstva (kaj bi bilo, če).

> [!question]- Kaj pomeni, da je vzrok verjetnosten?
> Da poveča verjetnost izida, ne pa da ga vedno povzroči (kajenje in rak).

> [!question]- Naštej tri Hillove kriterije.
> Npr. moč povezave, časovni vrstni red, gradient odmerka (še: doslednost, mehanizem, skladnost …).

## Zanesljivost

**Srednja.** Pojmi so standardni; kako globoko jih obravnava Pinker (Pearl, potencialni izidi), preveri.

> [!warning] ⚠️ Preveri v knjigi
> - Ali Pinker omenja Pearla, potencialne izide in Hillove kriterije.
