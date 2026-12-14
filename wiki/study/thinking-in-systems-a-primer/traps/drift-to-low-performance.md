---
type: "trap"
title: "Drsenje k slabšim dosežkom"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "cilji", "razkrajanje-ciljev"]
updated: "2026-12-14"
---
# Drsenje k slabšim dosežkom

> [!abstract] Definicija
> Ko **cilj** uravnoteževalne zanke sledi **zaznanemu** dosežku sistema, zaznava pa je pristranska v prid slabih novic, slab dosežek zniža cilj, nižji cilj zmanjša popravljanje in dosežek pade še bolj. **Krepilna zanka razkrajanja ciljev** sistem počasi vleče navzdol, tako počasi, da nihče ne opazi. Imenujemo ga tudi *drsenje k slabšim dosežkom* (*drift to low performance*), *razkrajanje ciljev* (*eroding goals*) ali *kuhana žaba*.

## Preprosto povedano

Ekipa si zada, da bo vsakemu kupcu odgovorila v enem dnevu. Nekatere tedne traja dva dni. »Dva dni sta realna,« reče nekdo, in cilj postane dva dni. Z nižjo letvico je manj pritiska in nekatere tedne so trije. Ljudje si slabe tedne zapomnijo živahneje kot dobre, zato se standard ustali pri tem, kar *običajno gre narobe*. Nekaj let pozneje je ekipa ponosna, da odgovori v tednu dni, in nihče se ne spomni prvotnega cilja.

Dve stvari naredita to past: cilj **ni absoluten**, ampak se prilagaja nedavnim dosežkom, zaznava dosežkov pa je **pesimistična** (slabi primeri tehtajo več). Vsaka prilagoditev je majhna in se zdi razumna. Upad je počasen, zato ni alarma, ni krize, le postopna normalizacija slabšega.

## Zakaj je pomembno

- Je ena najpogostejših in najmanj vidnih pasti v organizacijah, javnih službah, zdravju in osebnih navadah.
- Je nasprotje krize: nič se ne zlomi, zato nič ne sproži popravka.
- Ista struktura deluje **navzgor**, če cilj sledi najboljšim dosežkom. To je priložnost iz naslova Meadowsinega poglavja.

## Izhod (Meadows)

1. **Ohrani absolutne standarde**, ne glede na dosežke.
2. **Naj standarde dvigujejo najboljši dejanski dosežki**, namesto da jih znižujejo najslabši. Tedaj ista krepilna zanka postane **drsenje k boljšim dosežkom**: bolje ko ti gre, višje meriš, bolj se trudiš.

## Diagram

```mermaid
flowchart LR
  P["Dejanski dosežek"] -->|"+"| PP["Zaznani dosežek<br/>(pristranski k slabemu)"]
  PP -->|"+ ‖"| G["Cilj (standard)"]
  G -->|"+"| GAP["Vrzel = cilj − dosežek"]
  GAP -->|"+"| A["Popravljanje"]
  A -->|"+ · R (razkrajanje cilja)"| P
  P -->|"− · B (popravek)"| GAP
  linkStyle 4 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
```

*Branje:* zanka B (dosežek → vrzel → popravljanje → dosežek) ima en »−«: dosežek skuša držati pri cilju. Zanka R (dosežek → zaznava → cilj → vrzel → popravljanje → dosežek) nima nobenega »−«: padec dosežka zniža cilj, kar zmanjša popravljanje, kar pusti dosežku, da pade še bolj.

## Vedenje skozi čas

**Privzeto:** pesimistična zaznava (5 točk pod resničnostjo) in cilj, ki ji sledi. Oboje drsi navzdol skupaj, približno točko na leto: z 80 na 50 v 30 letih.

<!-- auto:bot:drift:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Drsenje k slabšim dosežkom: cilj, ki se razkraja"
  x-axis "leta" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 80
  line [80, 78.5, 77, 75.5, 74, 72.5, 71, 69.5, 68, 66.5, 65, 63.5, 62, 60.5, 59, 57.5, 56, 54.5, 53, 51.5, 50]
  line [80, 78.5, 77, 75.5, 74, 72.5, 71, 69.5, 68, 66.5, 65, 63.5, 62, 60.5, 59, 57.5, 56, 54.5, 53, 51.5, 50]
```

*Črte: modra = Dejanski dosežek · oranžna = Cilj (standard)*
<!-- /auto:bot:drift:baseline -->

**Absolutni standard:** cilj ostane pri 80. Dosežek se ustali tik pod njim in tam ostane.

<!-- auto:bot:drift:absolute -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Drsenje k slabšim dosežkom: cilj, ki se razkraja"
  x-axis "leta" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 80
  line [80, 78.9, 78.4, 78.2, 78.1, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78, 78]
  line [80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
```

*Črte: modra = Dejanski dosežek · oranžna = Cilj (standard)*
<!-- /auto:bot:drift:absolute -->

**Sodi se po najboljših rezultatih:** zaznava je zdaj nad dejanskim dosežkom. Ista struktura drsi **navzgor**.

<!-- auto:bot:drift:best -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Drsenje k slabšim dosežkom: cilj, ki se razkraja"
  x-axis "leta" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 100
  line [80, 79.3, 79.5, 80, 80.6, 81.2, 81.8, 82.5, 83.1, 83.7, 84.4, 85, 85.7, 86.3, 87, 87.6, 88.2, 88.9, 89.5, 90.2, 90.8]
  line [80, 81.2, 82, 82.7, 83.4, 84, 84.7, 85.3, 86, 86.6, 87.2, 87.9, 88.5, 89.2, 89.8, 90.5, 91.1, 91.7, 92.4, 93, 93.7]
```

*Črte: modra = Dejanski dosežek · oranžna = Cilj (standard)*
<!-- /auto:bot:drift:best -->

> [!sim] drift
> Interaktivno: [Drsenje k slabšim dosežkom](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/drift). Poskusi pesimizem 0 ob vključenem razkrajanju: drsenje se upočasni, a ne ustavi.

*Opomba k modelu: številke (ocene od 100, pesimizem 5 točk, naravni upad 1 točka na leto) so ponazoritvene, ne iz knjige.*

## Primeri

| Področje | Prvotni cilj | Kam zdrsne |
|---|---|---|
| **Vsakdan** | Urejen dom | »saj je v redu, tu se živi« |
| **Osebno / zdravje** | 8 ur spanja, redna vadba | »6 je dovolj«, »začnem naslednji mesec« |
| **Posel / delo** | Odgovor isti dan; brez znanih napak ob izdaji | teden dni; seznam 300 »znanih težav« |
| **Okolje** | Čista reka | »vedno je bila motna« (premikajoča se izhodišča) |
| **Družba** | Točni vlaki, čakalne dobe pod mesecem | »tako pač je« |
| **Tehnologija** | Hitro nalaganje strani, testi vedno zeleni | nezanesljivi testi se ignorirajo, počasne strani sprejmejo |

## Pogosti nesporazumi

- **»Prilagajanje ciljev resničnosti je le realizem.«** Včasih, a ko se cilj premika le **navzdol** in sledi pesimistični sliki, je to past.
- **»Opazili bi, če bi šlo na slabše.«** Ne, ko se dogaja počasi: primerjava je vedno z bližnjo preteklostjo, ki je bila prav tako slabša kot prej.
- **»Popravimo s krizno kampanjo.«** Kampanja za kratek čas dvigne dosežke; brez popravka cilja se drsenje nadaljuje.

## Poglobljeno

**Premikajoča se izhodišča (*shifting baselines*).** Ribiški znanstvenik Daniel Pauly (1995) je opisal, kako vsaka generacija znanstvenikov za izhodišče vzame zalogo rib *ob začetku svoje kariere*, zato je upad med generacijami neviden. To je drsenje k slabšim dosežkom v tem, kako dojemamo naravo. *(ozadje)*

**Normalizacija odklonov.** Študija Diane Vaughan o nesreči Challengerja je pokazala, kako je NASA vedno znova sprejela majhno erozijo tesnil kot »v okviru izkušenj«, tako da je sprejemljivi standard drsel, dokler ni katastrofalno odpovedal. *(ozadje)*

**Asimetrija zaznave.** Ključna podrobnost pri Meadows je, da je zaznava pristranska k negativnemu. Psihologija to podpira: slabi dogodki tehtajo več kot dobri enake velikosti (»slabo je močnejše od dobrega«, Baumeister in sod., 2001). Prav ta pristranskost spremeni cilj, ki sledi dosežku, v cilj, ki pada. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond): »plazeča normalnost« in »pokrajinska amnezija«, ista past v merilu celih družb. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant) in [[books/limitless-mind-learn-lead-and-live|Limitless Mind]] (Boaler): kako pričakovanja, ki jih postavijo drugi (ali mi sami), postanejo strop; dvig standarda je izhod. [[books/the-infinite-game|The Infinite Game]] (Sinek): »pravičen cilj« kot absolutni standard, ki se ne razkraja s četrtletnimi rezultati.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|Zasledovanje napačnega cilja]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3 cilji]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kateri dve lastnosti spremenita uravnoteževalno zanko v drsenje k slabšim dosežkom?
> Cilj sledi zaznanemu dosežku, zaznava pa je pristranska k negativnemu.

> [!question]- Zakaj nihče ne opazi drsenja?
> Je počasno, vsaka primerjava pa je z bližnjo preteklostjo, ki je prav tako zdrsnila.

> [!question]- Kako lahko ista struktura postane priložnost?
> Naj standard sledi najboljšim dosežkom namesto najslabšim: drsenje gre navzgor.

## Zanesljivost

**Visoka** za strukturo in izhode.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri tukaj (mislim, da tržni delež podjetja in stanje bolnišnice ali šole). Preveri.
