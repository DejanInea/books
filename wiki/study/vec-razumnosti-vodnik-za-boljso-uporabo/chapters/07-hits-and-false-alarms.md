---
type: "chapter"
title: "7. pogl. Zadetki in lažni alarmi (zaznavanje signala in statistično odločanje)"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 7
lang: "sl"
confidence: "medium"
tags: ["poglavje", "zaznavanje-signala", "statistika", "odločanje", "pravo"]
updated: "2026-12-15"
---
# 7. poglavje: Zadetki in lažni alarmi (zaznavanje signala in statistično odločanje)

## Povzetek

Veliko odločitev ima isto obliko: dokazi so **šumni**, odgovoriti pa moramo z »da« ali »ne«. Je senca na rentgenu tumor? Je obtoženi kriv? Je pika na radarju letalo? Je učinek v poskusu resničen? Pinker za vse uporabi **teorijo zaznavanja signala** (*signal detection theory*), ki se je razvila iz radarja med drugo svetovno vojno in psihofizike v petdesetih letih. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection|teorija zaznavanja signala]]

> [!sim] signal

Ključna misel je, da sta v vsaki takšni odločitvi **dve ločeni količini**:
- **Občutljivost** (*d′*): kako dobro dokazi ločijo signal od šuma. Odvisna je od kakovosti dokazov, instrumentov, strokovnosti.
- **Kriterij** (*β* ali *c*): koliko dokazov zahtevamo, preden rečemo »da«. To je **izbira**, ne dejstvo.

Štirje izidi (zadetek, zgrešitev, lažni alarm, pravilna zavrnitev) so neizogibni. Pri dani občutljivosti premik kriterija **zamenja eno napako za drugo**: manj zgrešitev pomeni več lažnih alarmov in obratno. Oboje hkrati lahko zmanjša le **večja občutljivost**, torej boljši dokazi.

Kam postaviti kriterij, je **vprašanje vrednot**, ne statistike: odvisno je od tega, kako pogost je signal (osnovna verjetnost) in kako draga je vsaka napaka. Pinkerjev glavni primer je **pravo**: Blackstonovo načelo (»bolje, da deset krivih uide, kot da en nedolžen trpi«) je izjava o razmerju cen napak, »onkraj razumnega dvoma« pa je visoko postavljen kriterij. Ko družba spremeni dokazni standard (na primer, s »prevlade dokazov« pri disciplinskih postopkih na univerzah), ne odloča o resnici, ampak o tem, koliko nedolžnih je pripravljena obsoditi, da bi ujela več krivih. *(⚠️ preveri, katere pravne primere Pinker navaja)*

Drugi del poglavja pokaže, da je **testiranje statistične značilnosti** isti okvir: ničelna domneva je »šum«, raven značilnosti *α* (običajno 5 %) je dovoljen delež lažnih alarmov, moč testa je delež zadetkov. Pinker opozori na pogosto napako: **p-vrednost ni verjetnost, da je ničelna domneva resnična**. Je verjetnost tako skrajnih podatkov, *če* bi bila resnična. Ta zamenjava, skupaj z nizko močjo, zanemarjenimi osnovnimi verjetnostmi in »ribarjenjem« za značilnimi izidi, je del razlage za **krizo ponovljivosti**. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]]

## Ključne ideje

- **Dve številki, ne ena**: občutljivost (kakovost dokazov) in kriterij (pripravljenost reči »da«).
- **Kompromis je neizogiben**: pri dani občutljivosti zmanjšaš zgrešitve le s ceno več lažnih alarmov.
- **Optimalni kriterij** je odvisen od osnovne verjetnosti in cen napak; je moralna, ne le tehnična odločitev.
- **Pri redkih signalih je večina alarmov lažnih**, tudi pri zelo dobrem detektorju (presejanje, varnost).
- **p < 0,05 ni »95 % verjetnost, da je res«**; brez apriorne verjetnosti tega ne moremo vedeti.

## Številke iz orodja

| Primer | Nastavitev | Izid |
|---|---|---|
| Presejanje za raka | d′ = 2, osnovna verjetnost 1 %, zgrešitev 20-krat dražja | pri kriteriju 1: 84 % zadetkov, 16 % lažnih alarmov; od pozitivnih je bolnih le 5 % |
| Porota (Blackstone) | d′ = 1,5, polovica obtoženih krivih, napačna obsodba 10-krat hujša | optimalni kriterij obsodi 22 % krivih in 1 % nedolžnih |
| Varnost na letališču | d′ = 3, ena grožnja na 10.000 | na 100.000 potnikov 9 zadetkov in 6.680 lažnih alarmov: alarm je resničen v 0,14 % |

## Na kaj biti pozoren pri ponovnem branju

- Katere primere Pinker uporabi za uvod v teorijo (radiologija, pričevanja, radar).
- Kako obravnava **dokazne standarde** in spor okoli univerzitetnih disciplinskih postopkov.
- Kako razloži **napačno razlago p-vrednosti** in povezavo s krizo ponovljivosti.

## Vprašanja za samopreverjanje

> [!question]- Kateri dve količini loči teorija zaznavanja signala?
> Občutljivost (kako dobro dokazi ločijo signal od šuma) in kriterij (koliko dokazov zahtevamo za »da«).

> [!question]- Kaj se zgodi, ko pri isti občutljivosti znižaš kriterij?
> Več zadetkov in manj zgrešitev, a tudi več lažnih alarmov.

> [!question]- Od česa je odvisen optimalni kriterij?
> Od osnovne verjetnosti signala in od razmerja cen zgrešitve in lažnega alarma.

> [!question]- Kaj pove Blackstonovo načelo v jeziku zaznavanja signala?
> Da je lažni alarm (obsodba nedolžnega) 10-krat dražji od zgrešitve, zato mora biti kriterij visok.

> [!question]- Kaj p-vrednost NI?
> Verjetnost, da je ničelna domneva resnična (ali da je rezultat naključje).

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect|zanemarjanje osnovne verjetnosti]] (zakaj je večina alarmov lažnih), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter|teksaški ostrostrelec]] (veliko testov, nekaj lažnih alarmov), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility|pričakovana korist]] (verjetnost × cena).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/wisdoms/honor-information|spoštuj informacije]]: večja občutljivost (boljše informacije) je edini način, da izboljšaš obe vrsti napak hkrati. *(Claudova povezava)*

## Zanesljivost

**Srednja.** Teorija je standardna; Pinkerjevi primeri, posebej pravni, potrebujejo preverjanje.

> [!warning] ⚠️ Preveri v knjigi
> - Katere pravne primere in dokazne standarde Pinker obravnava (Blackstone, univerzitetni postopki).
> - Ali je statistična značilnost obravnavana v tem poglavju ali v 9.
