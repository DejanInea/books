---
type: "leverage-point"
title: "6. Informacijski tokovi"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["tocka-vzvoda", "zasnova", "informacije"]
updated: "2026-12-14"
---
# 6. Informacijski tokovi: struktura tega, kdo ima in kdo nima dostopa do informacij

> [!abstract] Kaj je
> Dodajanje, odstranjevanje ali preusmerjanje **informacijskega toka** (*information flows*): dostava povratne informacije na mesto, kamor prej ni tekla. Meadows **manjkajoče informacijske tokove** označi za enega najpogostejših vzrokov slabega delovanja sistemov, njihovo dodajanje pa je pogosto poceni in močno. To ni sprememba parametra ali močnejša zanka: je **nova zanka**.

## Preprosto povedano

Meadows pripoveduje zgodbo o nizozemskem stanovanjskem naselju, *(⚠️ preveri)* kjer so v enakih hišah števec elektrike namestili bodisi v klet bodisi v vhodno vežo. V hišah, kjer je bil števec viden vsak dan, je bila poraba elektrike za približno tretjino manjša. Isti ljudje, iste cene, iste hiše: edina razlika je bila, da je informacija o porabi zdaj tekla k ljudem, ki so o njej odločali.

Še en njen primer *(⚠️ preveri)*: ameriški register izpustov strupenih snovi (*Toxic Release Inventory*, 1986) je podjetja zavezal, da objavijo, katere strupene kemikalije izpuščajo. Nobenih novih omejitev, nobenih glob, le javna informacija. V nekaj letih so prijavljeni izpusti močno upadli, ker podjetja niso želela biti na vrhu lokalnega seznama.

Številni problemi vztrajajo, ker ljudje, ki sprejmejo odločitev, ne čutijo njenih posledic: tovarna gorvodno ne pije vode dolvodno; vodja ne vidi zahtevkov podpore; volivec ne vidi računa za prihodnje generacije. Zapri to vrzel in vedenje se spremeni, ne da bi kogarkoli prisilili.

## Zakaj je na tem mestu seznama

- Nov informacijski tok **ustvari novo povratno zanko**, zato je nad spreminjanjem moči obstoječih.
- Običajno je **poceni** v primerjavi z gradnjo fizične strukture.
- A kdo nadzoruje informacije, je samo po sebi vprašanje moči in pravil (#5), in ljudje se mu pogosto upirajo prav iz tega razloga.

## Primeri

| Področje | Manjkajoča informacija | Nov tok |
|---|---|---|
| **Osebno** | Koliko v resnici porabiš ali spiš | sprotno spremljanje, vidno tam, kjer odločaš |
| **Delo** | Razvijalci ne vidijo stroškov svojih napak | zahtevki podpore, usmerjeni k ekipi, ki je napisala kodo |
| **Družba** | Kdo onesnažuje in koliko | javni registri onesnaževanja; prehranske in energijske oznake |
| **Okolje** | Pastir ne čuti propadanja pašnika | spremljanje in deljenje stanja skupnega dobrega |
| **Tehnologija** | Ekipe ne vidijo svojih stroškov oblaka | nadzorne plošče stroškov po ekipah |

## V modelih

Skupni pašnik: ko en lastnik nosi celotno izgubo (informacija o škodi v celoti doseže odločevalca), se čreda ustali pod nosilnostjo. Isti pašnik, iste krave.

<!-- auto:bot:commons:private -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedija skupnega: skupni pašnik"
  x-axis "leta" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 100
  line [100, 95.5, 90.7, 83.9, 76.2, 70.1, 67.6, 68.4, 70.4, 71.8, 72.2, 71.8, 71.3, 70.9, 70.9, 71, 71.2, 71.2, 71.2, 71.2, 71.2]
  line [10, 19.5, 34.2, 51.8, 65.2, 68.3, 63.8, 58.6, 55.9, 55.9, 57.3, 58.6, 59.3, 59.2, 58.8, 58.4, 58.3, 58.4, 58.5, 58.6, 58.6]
```

*Črte: modra = Trava (% zmogljivosti) · oranžna = Govedo (glav)*
<!-- /auto:bot:commons:private -->

> [!sim] commons
> Interaktivno: [Tragedija skupnega](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/commons). Spreminjaj število pastirjev: to je v resnici moč informacijskega toka o skupni škodi.

## Pasti

- **Informacija brez odločevalca.** Podatki, ki gredo v poročilo, na podlagi katerega nihče ne ukrepa, niso povratna zanka.
- **Napačna informacija.** Nov tok o napačnem kazalniku okrepi [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal|zasledovanje napačnega cilja]].
- **Odpor tistih, ki jim koristi nepreglednost.** Meadows ugotavlja, da se ljudje pogosto upirajo objavljanju informacij; ta odpor je znak vzvoda.

## Poglobljeno

**Da se posledice začutijo.** Pogosto navajan predlog je, da mora biti zajem vode za mesto dolvodno od njegovega lastnega iztoka odpadne vode, tako da mesto pije, kar izpušča. Meadows uporabi tovrstne primere, da pokaže, kako preusmeritev toka ustvari povratno zanko. *(⚠️ preveri, ali je v knjigi)*

**Spodbude in družbene norme.** Vedenjske raziskave primerjalnih poročil o porabi energije (na primer Opowerjeva poročila, ki tvojo porabo pokažejo ob porabi sosedov) so ugotovile dosledne prihranke nekaj odstotkov: manj, kot bi nakazovala zgodba o nizozemskih števcih, a veliko v milijonih domov. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/governing-the-commons-the-evolution-of|Governing the Commons]] (Ostrom): spremljanje s strani samih uporabnikov kot eno od načel zasnove skupnega dobrega, ki traja. [[books/vec-razumnosti-vodnik-za-boljso-uporabo|Več razumnosti]] (Pinker): boljša informacija sama ni dovolj, ko spodbude kažejo drugam, kar je meja te točke vzvoda.

## Povezave

[Raziskovalec točk vzvoda](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|Omejena racionalnost]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons|Tragedija skupnega]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 Krepilne zanke]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules|#5 Pravila]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points|6. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj je dodajanje informacijskega toka večji vzvod kot krepitev zanke?
> Ustvari novo povratno zanko tam, kjer je ni bilo, običajno z nizkimi stroški.

> [!question]- Kaj se je zgodilo v nizozemskih hišah iz Meadowsine zgodbe?
> Hiše s števcem elektrike v vhodni veži so porabile približno tretjino manj elektrike kot enake hiše s števcem v kleti.

## Zanesljivost

**Visoka** za pojem; **srednja** za podrobnosti nizozemskega primera (pogosto se pripoveduje, a ga je težko izslediti do izvirnega vira).

> [!warning] ⚠️ Preveri v knjigi
> - Zgodba o nizozemskih števcih in podatek o »tretjini«.
> - Primer registra izpustov strupenih snovi in kako velik upad navede.
