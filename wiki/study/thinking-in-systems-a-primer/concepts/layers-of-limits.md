---
type: "concept"
title: "Plasti omejitev"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "sl"
confidence: "high"
tags: ["omejitve", "rast", "zakaj-nas-sistemi-presenecajo"]
updated: "2026-12-14"
---
# Plasti omejitev

> [!abstract] Definicija
> Vsak rastoč sistem z več vložki je obdan s **plastmi omejitev** (*layers of limits*). V vsakem trenutku rast omejuje **en sam najbolj omejujoč dejavnik** (Liebigov zakon minimuma), in ko rast to omejitev uspešno odpravi, **prevzame naslednja**. Meje rasti bodo vedno obstajale: lahko si jih postavimo sami, ali pa jih bo postavil sistem.

## Preprosto povedano

Agrokemik Justus von Liebig je opazil, da dodajanje več obilnega hranila posevku ne pomaga, če manjka drugo hranilo. Če pšenici manjka fosforja, ji ves dušik sveta ne bo pomagal. Rast določa najredkejši nujni vložek. Priljubljena podoba je sod iz dog različnih višin: vodo drži le do najnižje doge.

Meadows to razširi s posevkov na vsak rastoč sistem. Zagonsko podjetje najprej omejuje denar, nato ljudje, nato velikost trga, nato zmogljivost vodenja. Mesto raste, dokler ne zmanjka vode; zgradi vodovod, raste znova, dokler ga ne zaduši promet; zgradi ceste, raste, dokler stroški stanovanj ljudi ne preženejo. **Vsak uspeh premakne mejo.** Zato rast tako pogosto zastane na nepričakovanih mestih in zato odprava enega ozkega grla le razkrije naslednje.

Globlja lekcija govori o izbiri. Rastoč fizični sistem bo sčasoma naletel na mejo, ki je ne more odpraviti. Vprašanje je, ali svojo mejo izbereš sam (in ostaneš znotraj nje z rezervo), ali počakaš, da jo vsili sistem, običajno tisto, na katero si bil najmanj pripravljen, pogosto s prenihajem.

## Zakaj je pomembno

- **Ozka grla se premikajo.** Trud, vložen v dejavnik, ki ne omejuje, je izgubljen. Poišči današnjo mejo in predvidi jutrišnjo.
- **Rast razkrije meje hitreje, kot pričakujemo.** Pri eksponentni rasti vsaka nova meja pride prej kot prejšnja.
- **»Brez meja« ni nikoli res.** Namerno izbrane meje (največja velikost ekipe, zgornja meja proračuna, trajnostni ulov) so običajno manj boleče od tega, da jih odkrijemo.

## Diagram

Ena zanka rasti, več uravnoteževalnih zank, ki čakajo. V vsakem trenutku je dejavna le najmočnejša meja.

```mermaid
flowchart LR
  G["Obseg dejavnosti"] -->|"+"| GR["Rast"]
  GR -->|"+ · R"| G
  G -->|"+"| L1["Pritisk na mejo 1<br/>(kapital)"]
  G -->|"+"| L2["Pritisk na mejo 2<br/>(ljudje)"]
  G -->|"+"| L3["Pritisk na mejo 3<br/>(trg, vir)"]
  L1 -->|"− · B1"| GR
  L2 -->|"− · B2"| GR
  L3 -->|"− · B3"| GR
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
  linkStyle 6 stroke:#2f6f8f,stroke-width:2px
  linkStyle 7 stroke:#2f6f8f,stroke-width:2px
```

## Vedenje skozi čas

**Upoštevana meja:** rast se upogne v S-krivuljo, ko uravnoteževalna zanka gladko prevzame.

<!-- auto:bot:population:transition -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Prebivalstvo: krepilna in uravnoteževalna zanka"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "Prebivalstvo (milijarde)" 0 --> 20
  line [7, 7.41, 7.8, 8.17, 8.51, 8.82, 9.11, 9.37, 9.6, 9.81, 9.99, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8, 10.8, 10.9, 10.9]
```

*Črte: modra = Prebivalstvo (milijarde)*
<!-- /auto:bot:population:transition -->

**Meja, ki se razkraja:** ko je meja zaloga, ki jo rast sama izčrpava (nafta, prst, ribe), je rezultat rast, vrh in upad.

<!-- auto:bot:nonrenewable:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Neobnovljiv vir: kapital naftnega podjetja + nafta"
  x-axis "leta" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 60
  line [5, 8.07, 12.8, 19.5, 27.8, 35.1, 35.9, 26.8, 14.5, 6.92, 3.47, 1.88, 1.09, 0.67, 0.43, 0.29, 0.2, 0.14, 0.1, 0.08, 0.06]
  line [5, 8.19, 13.2, 20.9, 31.5, 44.4, 55.6, 58.6, 51.2, 40, 31.1, 24.2, 18.9, 14.7, 11.4, 8.91, 6.93, 5.4, 4.2, 3.27, 2.55]
```

*Črte: modra = Črpanje (enot/leto) · oranžna = Kapital (vrtine)*
<!-- /auto:bot:nonrenewable:baseline -->

> [!sim] population
> Interaktivno: [Prebivalstvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population). Drsnik »prehoda« je nadomestek za katerokoli mejo, ki se krepi, ko prebivalstvo raste.

## Primeri

| Področje | Prva meja | Naslednja meja, ko je prva odpravljena |
|---|---|---|
| **Vsakdan** | Premalo prostora na polici za knjige | premalo časa, da bi jih prebral |
| **Osebno / zdravje** | Kondicijo omejuje vzdržljivost | nato okrevanje in spanje, nato sklepi |
| **Posel / delo** | Zagonsko podjetje omejuje financiranje | nato zaposlovanje, nato velikost trga, nato usklajevanje |
| **Okolje** | Posevek omejuje dušik | nato fosfor, nato voda |
| **Družba** | Mesto omejuje oskrba z vodo | nato promet, nato stanovanja |
| **Tehnologija** | Aplikacijo omejuje procesor | nato baza podatkov, nato omrežje, nato zmožnost ekipe, da jo spreminja |

## Pogosti nesporazumi

- **»Več vložkov = več rasti.«** Pomaga le več *omejujočega* vložka.
- **»Odpravi ozko grlo in rast je neomejena.«** Vedno sledi druga meja.
- **»Meje so neuspehi.«** Izbrana meja je oblikovalska odločitev, ki sistem ščiti.

## Poglobljeno

**Teorija omejitev.** Eliyahu Goldratt je v knjigi *The Goal* (1984) Liebigov zakon spremenil v metodo vodenja: poišči omejitev, izkoristi jo, vse drugo ji podredi, povečaj jo in, ko se premakne, začni znova. To so plasti omejitev za tovarne. *(ozadje)*

**Meje rasti.** Meadowsin model World3 je model plasti omejitev v svetovnem merilu: ko tehnologija odpravi eno mejo (recimo hrano), se rast nadaljuje, dokler ne zagrabi druga (onesnaženje, viri). V tekih modela je odprava več mej večinoma le odložila preseganje meja, ne preprečila, razen če se je upočasnila rast sama. *(ozadje)*

**Samopostavljene meje.** Meadowsina formulacija (približno): *meje rasti bodo vedno obstajale; lahko si jih postavimo sami, in če si jih ne, jih bo postavil sistem.* To poglavje poveže z vrednotami 7. poglavja. *(⚠️ preveri besedilo)*

**V tej knjižnici** *(Claudove povezave)*: [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane) trdi, da bakterije milijarde let omejuje energija na gen, meja, ki so ji kompleksne celice ušle le enkrat, prek mitohondrijev, kar je nato razkrilo nove meje. [[books/power-sex-suicide-mitochondria-and-the|Power, Sex, Suicide]] (Lane) raziskuje isto temo. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond) je poln družb, ki so odpravile eno mejo (hrano z namakanjem) in naletele na naslednjo (zasoljevanje, krčenje gozdov).

## Povezave

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|Premikanje prevlade zank]] · [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource|Neobnovljiv vir]] · [[study/thinking-in-systems-a-primer/concepts/nonlinearity|Nelinearnost]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 krepilne zanke]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us|4. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj pravi Liebigov zakon minimuma?
> Rast omejuje najredkejši nujni vložek; dodajanje več obilnega nima učinka.

> [!question]- Zakaj odprava ozkega grla pogosto razočara?
> Rast nato naleti na naslednjo mejo, pogosto prej, kot smo pričakovali, zlasti pri eksponentni rasti.

> [!question]- Kakšna je alternativa mejam, ki jih vsili sistem?
> Namerna izbira meja, z rezervo, preden jih sistem vsili s prenihajem.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri v razdelku »Layers of Limits«: mislim, da začne z Liebigom in posevki, nato rastoče podjetje ali mesto. Preveri.
> - Točno besedilo trditve o »samopostavljenih ali sistemsko vsiljenih mejah«.
