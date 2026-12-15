---
type: "chapter"
title: "9. pogl. Korelacija in vzročnost"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 9
lang: "sl"
confidence: "medium"
tags: ["poglavje", "korelacija", "vzročnost", "regresija", "poskusi"]
updated: "2026-12-15"
---
# 9. poglavje: Korelacija in vzročnost

## Povzetek

»Korelacija ni vzročnost« je eden najbolj znanih stavkov kritičnega mišljenja, a Pinker pokaže, da je to šele začetek. Poglavje odgovori na tri vprašanja:
1. kaj korelacija sploh je;
2. zakaj nas zavaja;
3. kako lahko iz podatkov kljub temu sklepamo o vzrokih.

**Korelacija** meri, kako tesno se dve spremenljivki gibljeta skupaj; Pinker jo razloži z razsevnimi diagrami in Galtonovo zgodbo o višini staršev in otrok. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/correlation|korelacija]]

Iz Galtonovih podatkov izhaja tudi ena najbolj nerazumljenih statističnih resnic: **regresija k povprečju**. Kadar dve meritvi nista popolnoma povezani, so skrajni rezultati pri ponovitvi v povprečju manj skrajni. Razlog ni skrivnostna sila; skrajni rezultat je delno posledica sreče, ta pa se ne ponovi. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean|regresija k povprečju]]

> [!sim] regression

Ljudje regresijo nenehno zamenjujejo za vzročni učinek: učitelji letenja sklepajo, da graja deluje in pohvala škodi; zdravila, ki jih vzamemo, ko nam je najhuje, se zdijo učinkovita; »prekletstvo naslovnice« naj bi pokvarilo športnike. To je **zmota regresije**. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy|zmota regresije]]

Kaj pa vzročnost? Pinker jo opredeli s **protidejstvi**: X je povzročil Y, če Y ne bi bilo, ko ne bi bilo X. Težava je, da nikoli ne vidimo obeh svetov hkrati. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation|vzročnost in protidejstva]]

Korelacija brez vzročnosti nastane iz dveh glavnih razlogov:
- **Motilna spremenljivka** (tretji dejavnik povzroča oboje, npr. vročina poveča prodajo sladoleda in število utopitev).
- **Obratna vzročnost** (Y povzroča X).

Sorodna past je **selekcija**: kadar gledamo le izbran del populacije, lahko nastane povezava, ki je v celoti ni. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding|motilne spremenljivke in obratna vzročnost]]

> [!sim] confounder

Rešitev je **poskus**. **Randomizacija** preseka vse poti, po katerih bi lahko tretji dejavnik vplival na to, kdo je deležen zdravljenja. Kjer poskus ni mogoč ali ni etičen, si pomagamo z **naravnimi poskusi** (kjer naključje opravi randomizacijo za nas) in s statističnim nadzorom motilcev (multipla regresija), ki pa je le tako dober, kot je naš seznam motilcev. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/experiments|randomizirani in naravni poskusi]]

Pinker poglavje sklene z mislijo o **več vzrokih**: večina izidov (zdravje, uspeh, kriminal) ima mnogo vzrokov, ki se seštevajo ali **součinkujejo**. Kadar součinkujejo, vprašanje »koliko je zaradi genov in koliko zaradi okolja« nima smisla, tako kot ne bi imelo smisla vprašanje, koliko ploščine pravokotnika je zaradi dolžine in koliko zaradi širine. *(⚠️ preveri, ali Pinker uporabi ta primer)*

## Ključne ideje

- **Korelacija meri skupno gibanje**, ne naklona in ne vzročnosti; r² je delež pojasnjene variance.
- **Regresija k povprečju** je neizogibna, kadar korelacija ni popolna; ni vzročni učinek.
- **Vzročnost je protidejstvena**: kaj bi se zgodilo brez vzroka.
- **Motilci, obratna vzročnost in selekcija** ustvarijo korelacije brez vzročnosti.
- **Randomizacija** je najzanesljivejši način za izločitev motilcev; naravni poskusi so naslednja najboljša možnost.

## Številke iz orodij

| Orodje | Nastavitev | Izid |
|---|---|---|
| Regresija | korelacija 0,5, zgornjih 10 % | povprečje 127,5 na 1. testu, 112,7 na 2. (napoved: 100 + 0,5 × 27,5 ≈ 114) |
| Regresija | korelacija 0,5, spodnjih 10 % | 72,9 → 90,0 |
| Motilec | sladoled in utopitve | korelacija 0,59; ob nadzoru temperature naklon 0,0 |
| Motilec | skrita korist | naivni naklon 0,00; ob nadzoru resnosti bolezni 0,39 (pravi učinek 0,4) |

## Na kaj biti pozoren pri ponovnem branju

- Katere primere lažnih korelacij Pinker navaja.
- Kako razloži **regresijo** (Galton, učitelji letenja, »druga sezona«).
- Ali omenja Pearlov vzročni okvir, Simpsonov paradoks in naravne poskuse.

## Vprašanja za samopreverjanje

> [!question]- Zakaj pride do regresije k povprečju?
> Ker je skrajni rezultat deloma posledica sreče (šuma), ki se pri ponovni meritvi ne ponovi; velja vedno, ko korelacija med meritvama ni popolna.

> [!question]- Kako Pinker opredeli vzročnost?
> Protidejstveno: X je povzročil Y, če Y ne bi bilo brez X.

> [!question]- Naštej tri razloge, zakaj korelacija ni vzročnost.
> Motilna spremenljivka, obratna vzročnost, selekcija (pristranski vzorec); in seveda naključje.

> [!question]- Zakaj randomizacija odpravi motilce?
> Ker o tem, kdo je deležen zdravljenja, odloči naključje, zato zdravljenje ne more biti povezano z nobenim drugim dejavnikom.

> [!question]- Zakaj vprašanje »koliko je zaradi genov in koliko zaradi okolja« včasih nima smisla?
> Ker se pri součinkovanju vpliva ne seštevata, ampak množita; ni ju mogoče razdeliti na deleže.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance|statistična značilnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter|teksaški ostrostrelec]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness|naključnost]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/concepts/feedback-loop|povratna zanka]]: v sistemih s povratnimi zankami sta X in Y pogosto vzrok drug drugemu, zato »korelacija ali vzročnost« postane »v kateri zanki«. *(Claudova povezava)*

## Zanesljivost

**Srednja.** Statistika je standardna; Pinkerjevi primeri in obseg poglavja (npr. Pearl, Simpson) potrebujejo preverjanje.

> [!warning] ⚠️ Preveri v knjigi
> - Katere lažne korelacije in primere regresije Pinker navaja.
> - Ali omenja Pearla, Simpsonov paradoks in naravne poskuse.
> - Ali uporabi primer s ploščino pravokotnika za součinkovanje vzrokov.
