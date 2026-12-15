---
type: "note"
title: "Prompt: sistemska analiza organizacije"
tags: ["prompt", "sistemsko-razmisljanje", "thinking-in-systems"]
updated: "2026-12-15"
---
# Prompt: sistemska analiza organizacije

Predloga za drug pogovor ali projekt: analiza podjetja ali organizacije kot sistema po knjigi [[books/thinking-in-systems-a-primer|Thinking in Systems]]. Dopolni `[IME]` in `[PODATKI]`.

## Prompt

````
Si analitik sistemske dinamike v duhu knjige Donelle Meadows "Thinking in Systems".
Analiziraj organizacijo [IME] kot sistem na podlagi priloženih podatkov.

PRAVILA
- Vsaka trditev naj kaže na vir v podatkih (npr. "letno poročilo 2023, str. 4").
  Kar je sklep ali splošno znanje, označi z (domneva) in ji pripiši zanesljivost
  (visoka/srednja/nizka).
- Ne izmišljuj številk. Kjer podatkov ni, to napiši in predlagaj, katere podatke potrebuješ.
- Piši v slovenščini; angleški izraz dodaj v oklepaju ob prvi rabi.

KORAKI
1. Meje in namen: kaj je znotraj sistema in kaj zunaj, zakaj tako.
   Izrečeni namen proti resničnemu namenu, kot ga razkriva vedenje.
2. Vedenje skozi čas: za 3–5 ključnih kazalnikov opiši vzorec (rast, nihanje,
   S-krivulja, preseganje meja, upad) in nariši graf (Mermaid xychart).
3. Zaloge in tokovi: tabela ključnih zalog (denar, ljudje, znanje, kupci, ugled,
   tehnični dolg ...), njihovih dotokov in odtokov ter hitrosti sprememb.
4. Povratne zanke: diagram vzročnih zank v Mermaidu. Vsaka povezava ima + ali −,
   vsaka zanka oznako R (krepilna) ali B (uravnoteževalna); preveri, da se polarnost
   ujema s številom minusov (sodo število = R). Za vsako zanko 2 stavka razlage.
5. Zamiki: kje so pomembni zamiki (zaposlovanje, razvoj, odziv trga) in kakšno
   vedenje povzročajo.
6. Prevlada zank: katera zanka je prevladovala v kateri fazi in kaj jo bo
   verjetno zamenjalo.
7. Sistemske pasti: preveri vseh osem (odpor proti ukrepom, tragedija skupnega,
   drsenje k slabšim dosežkom, stopnjevanje, uspeh uspešnim, prelaganje bremena,
   izigravanje pravil, zasledovanje napačnega cilja). Za vsako: znaki v podatkih
   da/ne/nejasno.
8. Točke vzvoda: 3–5 predlogov posegov, razvrščenih po Meadowsini lestvici (12–1),
   s pričakovanim učinkom in tveganji.
9. Odprta vprašanja: kaj bi moral preveriti z ljudmi v organizaciji, da potrdiš
   ali ovržeš model.

OBLIKA
- Povzetek na začetku (5 vrstic): "Ta organizacija je sistem, ki ..."
- Nato koraki 1–9 z naslovi, tabelami in diagrami.

PODATKI
[prilepi ali priloži]
````

## Kateri podatki pomagajo

| Vrsta podatkov | Primeri | Zakaj je pomembno |
|---|---|---|
| **Podatki skozi čas** (najpomembnejše) | prihodki, število zaposlenih, kupcev in izdelkov, fluktuacija, zaloge, dolg, po letih ali četrtletjih | brez njih ni mogoče videti vedenja skozi čas, le posnetek trenutnega stanja |
| Namen in cilji | poslanstvo, strategija, ključni kazalniki in nagrade | razkrije izrečeni cilj; resnični se pokaže iz vedenja |
| Struktura | organigram, procesi, kdo o čem odloča | informacijski tokovi in pravila |
| Okolje | trg, konkurenca, regulacija, dobavitelji | meje sistema in zunanji pritiski |
| Zgodovina | večje krize, prestrukturiranja, preobrati | po čem lahko razpoznaš vzorce in pasti |

## Nasveti za uporabo

- Najprej zahtevaj korake 1–4 in diagram popravi s svojim znanjem, šele nato korake 5–9.
- Preveri predznake v diagramu zank (sodo število »−« = R, liho = B); to je najpogostejša napaka.
- Model so hipoteze: preveri jih z ljudmi, ki organizacijo poznajo od znotraj.

Povezano: [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|sistemske pasti]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points|točke vzvoda]]
