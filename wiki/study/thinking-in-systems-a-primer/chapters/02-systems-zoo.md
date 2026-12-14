---
type: "chapter"
title: "2. pogl. Kratek obisk v sistemskem živalskem vrtu"
book: "thinking-in-systems-a-primer"
chapter: 2
lang: "sl"
confidence: "medium"
tags: ["poglavje", "prvi-del"]
updated: "2026-12-14"
---
# 2. poglavje: Kratek obisk v sistemskem živalskem vrtu

## Povzetek

Prvo poglavje je dalo besednjak. Drugo je voden ogled **najpreprostejših sistemov, ki se že vedejo zanimivo**. Meadows ga imenuje živalski vrt (*systems zoo*): zbirka primerkov, vsak zaprt v kletko poenostavljajočih predpostavk, da lahko njegovo vedenje jasno opazuješ. Resnični sistemi so bolj divji, a zgrajeni so iz teh živali.

Ogled gre od ene zaloge k dvema:

1. **Ena zaloga, dve tekmujoči uravnoteževalni zanki:** [[study/thinking-in-systems-a-primer/zoo/thermostat|termostat]]. Peč vleče sobo proti nastavitvi, toplota pa uhaja proti zunanji temperaturi. Soba se ustali vmes.
2. **Ena zaloga, krepilna in uravnoteževalna zanka:** [[study/thinking-in-systems-a-primer/zoo/population-and-capital|prebivalstvo in industrijski kapital]]. Rojstva in naložbe krepijo; smrti in amortizacija uravnotežujejo. Kdo zmaga, je odvisno od relativne moči, ta pa se lahko s časom spremeni ([[study/thinking-in-systems-a-primer/zoo/shifting-dominance|premikanje prevlade zank]]).
3. **Sistem z zamiki:** [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|zaloga]] prodajalca avtomobilov. Trije običajni zamiki (zaznava prodaje, odziv, dobava) razumno politiko naročanja spremenijo v nihanje, protiintuitivna rešitev pa je odzivati se *počasneje*.
4. **Dve zalogi, obnovljiva zaloga, ki jo omejuje neobnovljiva:** kapital naftnega podjetja črpa [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource|neobnovljiv vir]]. Rast, vrh in upad; podvojitev vira vrh komaj premakne.
5. **Dve zalogi, obnovljiva zaloga, ki jo omejuje obnovljiva:** ribiška flota lovi [[study/thinking-in-systems-a-primer/zoo/renewable-resource|obnovljiv vir]]. Trije možni izidi (ravnovesje, nihanje, preseganje meja in zlom), kateri se zgodi, pa je odvisno od tega, kako dobro flota še lovi ribe, ko jih je malo.

Spotoma Meadows izpelje splošne lekcije, ki jih izpostavi kot kratke, zapomnljive izjave, in doda razdelek o tem, **kako presojati model**: ne po tem, ali se njegove napovedi uresničijo, ampak po tem, ali je njegova struktura verjetna.

## Ključne ideje

- **Povratna zveza lahko vpliva le na prihodnost.** Informacija pride za dogodkom, zato vsaka uravnoteževalna zanka deluje z zaostankom, pa naj bo še tako majhen.
- **Cilj uravnoteževalne zanke mora upoštevati uhajanje.** Če zalogo hkrati prazni ali polni drug proces, se zanka ustali pred ciljem, razen če cilj (ali odziv) to upošteva.
- **Podobne strukture ustvarjajo podobno vedenje.** Prebivalstvo in kapital ali termostat in bančni račun s provizijami se vedejo podobno, ker so podobne njihove zanke.
- **Zapleteno vedenje pogosto izvira iz premikanja prevlade zank**, ne iz novih vzrokov.
- **Zamik v uravnoteževalni zanki naredi nihanje verjetno.** Sprememba *dolžine* zamika lahko vedenje dramatično spremeni, včasih v nasprotno smer, kot bi pričakoval.
- **Eksponentna rast v fizičnem sistemu potrebuje vsaj eno krepilno zanko, ki jo poganja, in vsaj eno uravnoteževalno, ki jo omejuje.** Noben fizični sistem ne raste večno.
- **Neobnovljive vire omejuje zaloga, obnovljive pa tok.** Zalogo lahko črpaš s katerokoli hitrostjo, dokler je ne zmanjka; obnovljivi vir lahko trajno izkoriščaš le s hitrostjo, s katero se obnavlja.
- **Višje in hitreje ko rasteš, globlje in hitreje padeš**, ko je meja neobnovljiva zaloga.

## Strani

| Stran | Sistem | Simulacija |
|---|---|---|
| [[study/thinking-in-systems-a-primer/zoo/shifting-dominance\|Premikanje prevlade zank]] | ideja za vsemi živalmi | [prebivalstvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population) |
| [[study/thinking-in-systems-a-primer/zoo/thermostat\|Termostat]] | ena zaloga, dve uravnoteževalni zanki | [termostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat) |
| [[study/thinking-in-systems-a-primer/zoo/population-and-capital\|Prebivalstvo in kapital]] | ena zaloga, R + B | [prebivalstvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population) |
| [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays\|Zaloga v trgovini z zamiki]] | uravnoteževalna zanka + trije zamiki | [zaloga](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory) |
| [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource\|Neobnovljiv vir]] | kapital + nafta | [nafta](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/nonrenewable) |
| [[study/thinking-in-systems-a-primer/zoo/renewable-resource\|Obnovljiv vir]] | flota + ribe | [ribištvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery) |

## Kako presojati model (Meadowsina vprašanja)

Meadows opozori, da modeli iz živalskega vrta niso napovedi. Predlaga, da vsakemu modelu zastaviš tri vprašanja, tu parafrazirana:

1. **Ali se bodo gonilni dejavniki verjetno razvili tako?** (Kaj bodo dejansko naredili cena, povpraševanje, rodnost?)
2. **Če bi se, ali bi se sistem odzval tako?** (Je struktura pravilna?)
3. **Kaj poganja gonilne dejavnike?** (Od kod v resnici prihaja zunanji vhod in ali je del večje zanke?)

Na drugo vprašanje sistemsko razmišljanje odgovori najbolje. Pri prvem in tretjem gredo modeli običajno narobe, ker »zunanji« dejavniki redko res so zunanji. *(⚠️ preveri besedilo)*

## Na kaj biti pozoren pri ponovnem branju

- **Splošne lekcije v okvirjih.** Zberi jih; skupaj so strnjen povzetek sistemske dinamike. Primerjaj jih s povzetkom v Dodatku.
- **Protiintuitivni rezultat poglavja o zalogi.** Beri ga z odprto [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|simulacijo]] in vsako spremembo napovej, preden vidiš Meadowsin graf.
- **Modela nafte in rib kot mini-World3.** Sta okostji z dvema zalogama iz *Mej rasti*. Opazi, koliko njenega poznejšega pogleda na svet (preseganje meja, nevarnost učinkovitosti, omejitve tokov) je že tu.
- **Obseg predpostavk.** Vsak model izpusti cene, ki se odzivajo na redkost, tehnološke spremembe, politiko. Vprašaj se, kaj bi spremenila vsaka opustitev.

## Vprašanja za samopreverjanje

> [!question]- Zakaj se soba, ki jo ogreva termostat, ustali pod nastavitvijo, in kako to popraviš?
> Toplota ves čas uhaja, medtem ko peč dela. Soba se ustali tam, kjer je toplota iz peči enaka izgubam, kar je pod nastavitvijo. Termostat nastavi višje, izoliraj ali uporabi regulator, ki dodaja toploto, dokler obstaja kakršnakoli vrzel.

> [!question]- Prodajalec avtomobilov se na primanjkljaj v zalogi odzove hitreje. Kaj se zgodi z nihanjem?
> Poslabša se. Hitrejši odziv pomeni močnejše naročanje, medtem ko so prejšnja naročila še na poti, zato se prenihaj poveča. Upočasnitev odziva nihanja duši.

> [!question]- Kakšna je razlika med virom, ki ga omejuje zaloga, in virom, ki ga omejuje tok?
> Neobnovljiv vir omejuje njegova zaloga: črpaš ga lahko s katerokoli hitrostjo, dokler ga ne zmanjka. Obnovljiv vir omejuje njegov tok obnove: izkoriščanje nad to hitrostjo zalogo izčrpa.

> [!question]- Če se zaloge nafte podvojijo, približno koliko pozneje doseže črpanje vrh?
> Le za približno en čas podvojitve kapitala za črpanje (nekaj let do desetletje), ker eksponentna rast podvojeno zalogo porabi v enem dodatnem obdobju podvojitve.

> [!question]- Naštej tri možne izide modela ribištva in dejavnik, ki odloča med njimi.
> Ravnovesje, nihanje ali preseganje meja in zlom. Odloča, kako močno ulov flote (in s tem njen dobiček) pade, ko rib zmanjkuje: bolj ko je flota učinkovita pri nizki gostoti, šibkejši je uravnoteževalni signal.

## Poglobljeno

- **Živalski vrt je učni načrt.** Te živali ustrezajo standardnim gradnikom tečajev sistemske dinamike (zasledovanje cilja prvega reda, rast prvega reda, nihanje drugega reda, modela izčrpavanja in izkoriščanja z dvema zalogama). Stermanova *Business Dynamics* vsakemu posveti poglavje, z enačbami. *(ozadje)*
- **Naftni vrh.** Model neobnovljivega vira je različica vrha M. Kinga Hubberta, ki ga je leta 1956 uporabil za napoved vrha ameriške proizvodnje nafte okoli leta 1970. Za konvencionalno ameriško nafto je imel prav, a črpanje iz skrilavcev je pozneje ustvarilo drugi, večji vrh: »gonilni dejavnik« (tehnologija in cena), ki ga preprosti model drži nespremenjenega. *(ozadje)*
- **Ribištvo.** Model obnovljivega vira zrcali ekonomiko ribištva (Gordon–Schaefer): flote z odprtim dostopom se širijo, dokler dobiček ne izgine, pogosto pod velikostjo populacije, ki daje največji trajnostni donos. *(ozadje)*

## Zanesljivost

**Srednja.** Pet sistemov živalskega vrta, prodajalec s tremi zamiki in glavne lekcije so gotovi. Točno besedilo okvirjev z lekcijami, številke v Meadowsinih primerih in vrstni red razdelkov so rekonstruirani.

> [!warning] ⚠️ Preveri v knjigi
> - Točno besedilo vsakega okvirja z lekcijo (moj seznam jih parafrazira in morda sem kakšno izpustil).
> - Tri »vprašanja za preizkus vrednosti modela«: besedilo in kje se pojavijo.
> - Ali razdelek o prebivalstvu in kapitalu izrecno uporabi zvezo »podobne strukture ustvarjajo podobno vedenje«.
> - Številke v primeru prodajalca avtomobilov (mislim, da zaloga za 10 dni in zamiki približno 3–5 dni).
