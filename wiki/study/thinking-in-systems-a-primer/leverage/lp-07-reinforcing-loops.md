---
type: "leverage-point"
title: "7. Krepilne zanke"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["tocka-vzvoda", "povratne-zanke", "krepilna-zanka"]
updated: "2026-12-14"
---
# 7. Krepilne zanke: moč ojačanja gonilnih zank

> [!abstract] Kaj je
> **Ojačanje** (*gain*) krepilnih zank sistema (*reinforcing feedback loops*): kako močno rast hrani še več rasti (ali upad še več upada). Krepilna zanka, ki ni brzdana, bo sčasoma uničila svoj sistem. **Upočasnitev** krepilne zanke je običajno učinkovitejša kot krepitev uravnoteževalnih zank, ki se ji upirajo.

## Preprosto povedano

Krepilne zanke so motorji sistema: rast prebivalstva, obrestno obrestovanje, epidemije, priporočila od ust do ust, bogati, ki postajajo bogatejši, panična prodaja. Sistemom dajejo moč rasti in moč, da jim uidejo iz rok. Ker ima vsak fizični sistem meje, nebrzdana krepilna zanka nanje sčasoma naleti, običajno s preseganjem.

Brzdati jo je mogoče na dva načina: okrepiš uravnoteževalne zanke (več policije, več regulacije, več zdravljenja) ali zmanjšaš **ojačanje** same krepilne zanke (počasnejša rast, nižje obresti, manj stikov). Meadows trdi, da je drugi običajno boljši vzvod. Pogosto je cenejši in ne ustvari stopnjevanega boja med dvema zankama.

Klasičen družbeni primer: zanke »uspeh uspešnim« zgoščajo bogastvo in moč. Progresivni davki, davki na dediščino, splošno javno šolstvo in protimonopolno pravo zmanjšajo njihovo ojačanje.

## Zakaj je na tem mestu seznama

- Krepilne zanke so **vir rasti, eksplozije, erozije in propada**, zato je njihovo ojačanje močan vzvod.
- So nad uravnoteževalnimi zankami, ker močna krepilna zanka sčasoma preplavi vsak popravek.
- A so pod informacijami, pravili in cilji, ki določajo, *katere* zanke sploh obstajajo.

## Primeri

| Področje | Krepilna zanka | Zmanjšanje ojačanja |
|---|---|---|
| **Osebno** | Dolg z obrestnim obrestovanjem | najprej odplačati dolg z visokimi obrestmi; izogibati se novemu |
| **Delo** | Preobremenjenost → napake → še več dela | omejitev nedokončanega dela; ustavitev linije |
| **Družba** | Uspeh uspešnim | progresivni davki in davki na dediščino, javno šolstvo |
| **Okolje** | Rast prebivalstva; erozija, ki hrani še več erozije | izobrazba in priložnosti za ženske (padanje rodnosti); pokrovnost tal |
| **Tehnologija** | Nevihte ponovitev; viralno širjenje dezinformacij | eksponentno odlašanje; trenje pred ponovnim deljenjem |

## V modelih

»Uspeh uspešnim«: enakomerna razdelitev dela nagrad zmanjša ojačanje krepilne zanke in tekmeca se zbližata.

<!-- auto:bot:success:levelling -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Uspeh uspešnim: dva tekmeca, ena nagrada"
  x-axis "leta" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 60
  line [55, 54.7, 54.5, 54.3, 54.1, 53.9, 53.7, 53.5, 53.3, 53.2, 53, 52.8, 52.7, 52.6, 52.4, 52.3, 52.2, 52.1, 52, 51.9, 51.8]
  line [45, 45.3, 45.5, 45.7, 45.9, 46.1, 46.3, 46.5, 46.7, 46.8, 47, 47.2, 47.3, 47.4, 47.6, 47.7, 47.8, 47.9, 48, 48.1, 48.2]
```

*Črte: modra = Viri A · oranžna = Viri B*
<!-- /auto:bot:success:levelling -->

> [!sim] success
> Interaktivno: [Uspeh uspešnim](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/success). Znižaj »prednost« na 1: krepilna zanka neha krepiti razlike.

## Pasti

- **Boj proti močni krepilni zanki le z uravnoteževalnimi zankami**, kar vodi v stopnjevan, drag boj (glej [[study/thinking-in-systems-a-primer/traps/policy-resistance|odpor proti ukrepom]]).
- **Pozaba, da krepilne zanke delujejo tudi v dobro:** tudi učenje, zaupanje, prihranki in ugled se obrestujejo.

## Poglobljeno

**Zakaj je upočasnitev rasti boljša od boja z njenimi posledicami.** Uravnoteževalna zanka popravlja za nazaj, zato jo hitra krepilna zanka pri dolgem zamiku vedno prehiti. Zmanjšanje ojačanja napade vzrok. Zato se je Meadows v *Mejah rasti* osredotočila na upočasnitev eksponentne rasti, ne na tehnološke rešitve za njene posledice. *(ozadje)*

**Epidemije.** Osnovno reprodukcijsko število R₀ je dobesedno ojačanje krepilne zanke. Maske, razdalja in cepljenje ga zmanjšajo; zdravljenje in bolnišnične zmogljivosti so uravnoteževalne zanke. Ko R pade pod 1, se zanka obrne. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/zajedavski-um-kako-nalezljive-ideje-ubijajo|Zajedavski um]] (Saad): ideje, ki se širijo prek krepilnih zank, kot okužbe. [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber in Wengrow): družbe, ki so namerno dušile krepilne zanke kopičenja in statusa.

## Povezave

[Raziskovalec točk vzvoda](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|Uspeh uspešnim]] · [[study/thinking-in-systems-a-primer/traps/escalation|Stopnjevanje]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops|#8 Uravnoteževalne zanke]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|#6 Informacijski tokovi]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points|6. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj Meadows raje zmanjša ojačanje krepilne zanke, kot da bi krepila uravnoteževalne zanke proti njej?
> Zmanjšanje ojačanja napade vzrok in se izogne stopnjevanemu boju; uravnoteževalne zanke popravljajo za nazaj in jih je mogoče preplaviti.

> [!question]- Navedi dva družbena ukrepa, ki zmanjšata ojačanje zanke »uspeh uspešnim«.
> Progresivni davki ali davki na dediščino, splošno javno šolstvo, protimonopolno pravo.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Njeni primeri (mislim: rast prebivalstva in gospodarstva ter ukrepi proti »uspehu uspešnim«). Preveri.
