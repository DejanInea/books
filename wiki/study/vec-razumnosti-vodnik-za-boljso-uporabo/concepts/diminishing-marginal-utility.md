---
type: "concept"
title: "Padajoča mejna korist"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["pojem", "korist", "bernoulli", "tveganje", "neenakost"]
updated: "2026-12-15"
---
# Padajoča mejna korist

## Definicija

**Mejna korist** je dodatna korist, ki jo prinese ena dodatna enota dobrine. **Padajoča mejna korist** (*diminishing marginal utility*) pomeni, da je vsaka naslednja enota vredna manj od prejšnje: prvi kos kruha lačnemu pomeni veliko, deseti skoraj nič. Funkcija koristi je zato **konkavna** (ukrivljena navzdol).

## Bernoulli in peterburški paradoks *(ozadje)*

Igra: mečeš kovanec, dokler ne pade grb. Če pade v *n*-tem metu, dobiš 2ⁿ dukatov. Pričakovana vrednost je ½·2 + ¼·4 + ⅛·8 + … = 1 + 1 + 1 + … = **neskončno**, vendar nihče ne bi plačal več kot nekaj dukatov za igranje.

Daniel Bernoulli je leta 1738 predlagal, da ljudje ne vrednotijo denarja, ampak njegovo korist, in da korist raste približno **logaritemsko**. Z *u(x) = ln x* je pričakovana korist igre končna: Σ 2⁻ⁿ · ln 2ⁿ = 2 ln 2, kar ustreza gotovemu znesku **4 dukatov**. (Za natančnejši izračun bi morali upoštevati še začetno premoženje; zaključek ostane enak.)

## Posledice

- **Nenaklonjenost tveganju.** Pri konkavni koristi je stava 50 : 50 za +100 ali −100 slabša od nič: izguba 100 boli bolj, kot razveseli dobiček 100. Nenaklonjenost tveganju tako ni napaka, ampak matematična posledica konkavnosti.
- **Zavarovanje.** Plačaš majhno zagotovo izgubo (premijo), da se izogneš majhni možnosti uničujoče izgube. Pričakovana vrednost je negativna (zavarovalnica mora zaslužiti), pričakovana korist pa pozitivna.
- **Neenakost in prerazporejanje.** Če ima tisočak revnemu večjo korist kot bogatemu, prenos poveča skupno korist. To je eden od klasičnih argumentov za progresivno obdavčitev; nasprotni argumenti so spodbude in pravice do lastnine. *(ozadje)*
- **Sreča in dohodek.** Zadovoljstvo z življenjem raste približno z **logaritmom** dohodka: podvojitev dohodka da približno enak prirast, ne glede na to, ali gre od 1.000 na 2.000 ali od 50.000 na 100.000 (Stevenson in Wolfers 2008; Killingsworth 2021). *(ozadje; ⚠️ preveri, ali Pinker to navaja v tem poglavju)*

## Kako vpliva v orodju

V orodju je korist pri pričakovani koristi *u(stanje) = stanje^α*. Pri α = 1 je korist linearna in pričakovana korist se ujema s pričakovano vrednostjo (»vseeno«); nižji kot je α, bolj je funkcija ukrivljena in bolj je izbiralec nenaklonjen tveganju.

> [!sim] risk

## Meje

- **Konkavnost na majhnih zneskih ne zadošča.** Rabin (2000) je pokazal: če nekdo zavrne stavo 50 : 50 za +110 / −100 pri katerem koli premoženju, bi moral po teoriji pričakovane koristi zavrniti tudi stavo −1.000 / + neskončno. Zavračanje majhnih stav zato ni posledica padajoče mejne koristi bogastva, ampak **nenaklonjenosti izgubi**. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory|teorija obetov]] *(ozadje)*
- **Ljudje včasih iščejo tveganje** (srečke, igre na srečo), kar čisto konkavna korist ne razloži.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility|pričakovana korist]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory|teorija obetov]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/temporal-discounting|diskontiranje prihodnosti]] (podobna ukrivljenost vrednosti skozi čas).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/nonlinearity|nelinearnost]]: konkavna korist je nelinearna povezava med zalogo (bogastvom) in tem, kar zaloga pomeni. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/06-risk-and-reward|6. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj je peterburški paradoks in kako ga je razrešil Bernoulli?
> Igra z neskončno pričakovano vrednostjo, za katero nihče ne bi plačal veliko; Bernoulli je predlagal, da je korist denarja logaritemska, zato je pričakovana korist končna (približno 4 dukate).

> [!question]- Zakaj iz padajoče mejne koristi sledi nenaklonjenost tveganju?
> Ker pri konkavni koristi izguba zneska zmanjša korist bolj, kot jo enak dobiček poveča.

> [!question]- Kakšen argument za prerazporejanje izhaja iz padajoče mejne koristi?
> Ista vsota prinese revnemu več koristi, kot je bogati izgubi, zato prenos poveča skupno korist.

> [!question]- Kaj pokaže Rabinov argument?
> Da zavračanja majhnih stav ne moremo razložiti s konkavno koristjo bogastva; potrebna je nenaklonjenost izgubi.

## Zanesljivost

**Visoka.** Matematika in zgodovina sta dobro znani; ali Pinker navaja podatke o sreči in dohodku, preveri.
