---
type: "leverage-point"
title: "9. Zamiki"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["tocka-vzvoda", "povratne-zanke", "zamiki"]
updated: "2026-12-14"
---
# 9. Zamiki: dolžina zamikov glede na hitrost sprememb v sistemu

> [!abstract] Kaj je
> Dolžina **zamikov** (*delays*) v povratni zanki, merjena **glede na to, kako hitro se sistem spreminja**. Zamik, ki je predolg v primerjavi s hitrostjo sprememb, povzroči preseganje in nihanje; prekratek zamik povzroči pretiran odziv na šum. Sprememba zamikov lahko korenito spremeni vedenje, a mnogih zamikov ni mogoče spremeniti.

## Preprosto povedano

Povratna zanka lahko popravi le, kar vidi, ko to vidi, in tako hitro, kot lahko ukrepa. Če informacija pride pozno ali dejanje dolgo učinkuje, zanka popravlja še potem, ko je problem že minil: [[study/thinking-in-systems-a-primer/concepts/delays|nihanje]]. Če bi zamik skrajšal, bi se nihanje zmanjšalo. Zato so zamiki močni.

A mnogi zamiki so fizični: elektrarno gradiš deset let, gozd raste desetletja, otrok potrebuje dve desetletji, da postane delavec, CO₂ stoletja zapušča ozračje. O tem se ni mogoče pogajati. Meadowsina praktična poanta: ko zamika ne moreš skrajšati, **upočasni hitrost sprememb**, da ima sistem čas za odziv, kar je pogosto lažje kot pospešiti odziv.

## Zakaj je na tem mestu seznama

- Zamiki so med najodločilnejšimi strukturnimi lastnostmi povratnih zank, kar jih postavi nad parametre in fizično strukturo.
- A pogosto jih določata fizika ali biologija, kar jih drži pod samimi zankami.
- In »hitreje« ni vedno bolje: prekomerno skrajšan zamik zaznave sistem naredi nemiren.

## Primeri

| Področje | Zamik | Njegova sprememba |
|---|---|---|
| **Osebno** | Tehtanje enkrat na mesec | tedenska povratna informacija omogoča blag popravek |
| **Delo** | Četrtletne ankete strank | stalna povratna informacija; krajši cikli izdaj |
| **Družba** | Statistika, stara več mesecev, ko se določa politika | hitrejši podatki za centralne banke; boljše sprotno napovedovanje |
| **Okolje** | Desetletja med izpusti in segrevanjem | ni mogoče skrajšati: zato zgodaj upočasni izpuste |
| **Tehnologija** | Nadzor, ki opozori po 15 minutah | opozorila v realnem času, a brez opozarjanja na šum |

## V modelih

Prodajalec avtomobilov: hitrejši odziv na zamik, ki ga ni mogoče skrajšati, nihanje **poslabša**; počasnejši odziv ga umiri.

<!-- auto:bot:inventory:slower -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zaloga z zamiki: prodajalec avtomobilov"
  x-axis "dnevi" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 192, 194, 207, 218, 222, 222, 221, 220, 219, 220, 220, 220, 220, 220, 220]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Črte: modra = Avtomobili na dvorišču · oranžna = Želena zaloga (10 dni prodaje)*
<!-- /auto:bot:inventory:slower -->

> [!sim] inventory
> Interaktivno: [Zaloga z zamiki](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory). Skrajšaj zamik dobave (ko bi le lahko!) in primerjaj s skrajšanjem zamika odziva.

## Pasti

- **Pospeševanje odziva namesto zamika.** Kot pokaže model zalog, hitrejši odziv na zakasnjen signal okrepi nihanje.
- **Popolno spregledovanje zamikov.** Po Stermanovih poskusih najpogostejša napaka pri modeliranju: ljudje ravnajo, kot da bi bili učinki takojšnji. *(ozadje)*

## Poglobljeno

**Kateri zamik spremeniti.** V modelu prodajalca se trije zamiki (zaznava, odziv, dobava) vedejo različno. Če vsakega po vrsti razpoloviš: krajši zamik zaznave skoraj nič ne spremeni (zaloga še vedno niha med približno 194 in 234 avtomobili, v osnovi 193–230), krajši zamik dobave nihaje zoži (195–220), krajši zamik odziva pa jih močno razširi (168–281). Preden posežeš, vedi, kateri zamik spreminjaš. *(ozadje, iz modela)*

**Hitrost rasti kot pravi vzvod.** Mnogi svetovni problemi (podnebje, izčrpavanje virov) vključujejo dolge fizične zamike, ki jih ni mogoče spremeniti. Meadowsina posledica: vzvod postane hitrost rasti sama, ker počasnejši sistem da svojim počasnim povratnim zankam čas za delovanje. *(⚠️ preveri njen okvir)*

**V tej knjižnici** *(Claudove povezave)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): zamik med užitkom in »bolečino«, ki sledi, otežuje samopopravljanje; njen nasvet, naj počakamo (približno štiri tedne abstinence), zakasneli zanki da čas za ponastavitev.

## Povezave

[Raziskovalec točk vzvoda](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/delays|Zamiki]] · [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|Zaloga z zamiki]] · [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures|#10 Struktura]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops|#8 Uravnoteževalne zanke]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points|6. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj Meadows zamike meri »glede na hitrost sprememb v sistemu«?
> Zamik je problem le, če se sistem med njim znatno spremeni; isti zamik je v počasnem sistemu neškodljiv, v hitrem pa destabilizira.

> [!question]- Kaj lahko narediš, ko zamika ni mogoče skrajšati?
> Upočasniš hitrost sprememb v sistemu, da ima zakasnela povratna informacija čas delovati.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Njen primer zamika, ki ga ni mogoče spremeniti (mislim, da gradnja elektrarn ali elektroenergetika). Preveri.
