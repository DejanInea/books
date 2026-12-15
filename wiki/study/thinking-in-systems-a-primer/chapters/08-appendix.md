---
type: "chapter"
title: "Dodatek"
book: "thinking-in-systems-a-primer"
chapter: 8
lang: "sl"
confidence: "medium"
tags: ["poglavje", "zaključni-del", "dodatek", "enačbe"]
updated: "2026-12-15"
---
# Dodatek

## Povzetek

Dodatek je knjiga, stisnjena v referenčne sezname. Novih idej nima; zbere besednjak in pravila iz sedmih poglavij, da jih najdeš brez ponovnega branja. Ima šest delov *(⚠️ vrstni red in točne naslove preveri v knjigi)*:

| Del dodatka | Kaj vsebuje | Kje je v tem vodiču |
|---|---|---|
| Sistemske definicije: slovarček (*Systems definitions: a glossary*) | kratke definicije osrednjih izrazov | [[study/thinking-in-systems-a-primer/glossary\|Slovarček]] (z angleško-slovensko tabelo izrazov) |
| Povzetek sistemskih načel (*Summary of systems principles*) | načela v eni vrstici, po poglavjih | razdelek spodaj in [[study/thinking-in-systems-a-primer/cheat-sheet\|plonk listek]] |
| Kako se izogniti sistemskim pastem (*Springing the system traps*) | vsaka past z izhodom | [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities\|5. pogl.]] in strani pasti |
| Kje poseči v sistem (*Places to intervene in a system*) | dvanajst točk vzvoda po vrsti | [[study/thinking-in-systems-a-primer/chapters/06-leverage-points\|6. pogl.]] in raziskovalec točk vzvoda |
| Smernice za življenje v svetu sistemov (*Guidelines for living in a world of systems*) | petnajst modrosti | [[study/thinking-in-systems-a-primer/chapters/07-living-in-a-world-of-systems\|7. pogl.]] |
| Enačbe modelov (*Model equations*) | enačbe za modele iz 2. poglavja | razdelek spodaj in simulacije na tej strani |

## Povzetek sistemskih načel (z našimi besedami)

To so načela, ki bi jih po branju knjige moral znati povedati na pamet. Razvrščena so po poglavjih in vsako kaže na stran, ki ga razloži. *(⚠️ seznam v knjigi je daljši in drugače ubeseden; to je strnjena parafraza)*

**1. pogl. Osnove**
- Sistem je več kot vsota delov; njegov **namen** razbereš iz vedenja, ne iz izrečenih ciljev. → [[study/thinking-in-systems-a-primer/concepts/purpose|namen]]
- Povezave in namen štejejo več kot elementi; zamenjaš lahko vse igralce, igra pa ostane. → [[study/thinking-in-systems-a-primer/concepts/interconnections|povezave]]
- Zaloga se spreminja le prek tokov; če je dotok večji od odtoka, zaloga raste, ne glede na to, kako velik je kateri od njiju. → [[study/thinking-in-systems-a-primer/concepts/stock|zaloga]], [[study/thinking-in-systems-a-primer/concepts/flow|tok]]
- Zaloge se spreminjajo počasi, zato delujejo kot blažilniki in dovolijo, da tokovi niso usklajeni. → [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|zaloge kot blažilniki]]
- Uravnoteževalne zanke zasledujejo cilje; krepilne zanke ojačujejo in povzročajo eksponentno rast ali zlom. → [[study/thinking-in-systems-a-primer/concepts/balancing-loop|uravnoteževalna]], [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|krepilna]]
- Informacija v povratni zanki lahko vpliva le na prihodnje vedenje; tok se ne more v trenutku odzvati na spremembo, ki jo je sam povzročil. → [[study/thinking-in-systems-a-primer/concepts/feedback-loop|povratna zanka]]

**2. pogl. Živalski vrt**
- Zaloga, ki jo vodita dve tekmujoči uravnoteževalni zanki, se ustali tam, kjer sta v ravnovesju, ne pri cilju ene od njiju. → [[study/thinking-in-systems-a-primer/zoo/thermostat|termostat]]
- Katera zanka prevladuje, se lahko s časom spremeni in s tem spremeni vedenje. → [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|premikanje prevlade zank]]
- Zamiki v uravnoteževalnih zankah povzročajo nihanje; hitrejši odziv ga pogosto poslabša. → [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|zaloga v trgovini]]
- Rast na neobnovljivem viru se konča z vrhom in upadom; na obnovljivem se lahko ustali, niha ali zlomi. → [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource|neobnovljiv vir]], [[study/thinking-in-systems-a-primer/zoo/renewable-resource|obnovljiv vir]]

**3. pogl. Zakaj sistemi tako dobro delujejo**
- Odpornost, samoorganizacija in hierarhija omogočajo, da sistemi preživijo; vse tri zlahka izgubimo, ko optimiziramo za kaj drugega. → [[study/thinking-in-systems-a-primer/concepts/resilience|odpornost]], [[study/thinking-in-systems-a-primer/concepts/self-organization|samoorganizacija]], [[study/thinking-in-systems-a-primer/concepts/hierarchy|hierarhija]]

**4. pogl. Zakaj nas sistemi presenečajo**
- Dogodki so površina; vedenje skozi čas in struktura jih pojasnita. → [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure|dogodki, vedenje, struktura]]
- Nelinearni odnosi spreminjajo, katera zanka prevladuje. → [[study/thinking-in-systems-a-primer/concepts/nonlinearity|nelinearnost]]
- Pravih meja ni; nariši jih glede na vprašanje, ki ga zastavljaš. → [[study/thinking-in-systems-a-primer/concepts/boundaries|meje sistema]]
- Rast vedno omejuje najbolj omejujoči dejavnik, rast pa omejitev premakne drugam. → [[study/thinking-in-systems-a-primer/concepts/layers-of-limits|plasti omejitev]]
- Zamiki so povsod in določajo, kako hitro se sistem lahko odzove. → [[study/thinking-in-systems-a-primer/concepts/delays|zamiki]]
- Ljudje ravnajo razumno glede na informacije, ki jih imajo, in prav zato celota pogosto deluje slabo. → [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|omejena racionalnost]]

**5.–7. pogl.** so že seznami: osem pasti, dvanajst točk vzvoda in petnajst modrosti. Glej strani poglavij v zgornji tabeli.

## Enačbe modelov

Dodatek v knjigi navaja enačbe za modele iz 2. poglavja, da jih bralci lahko sestavijo v simulacijskem programu *(⚠️ zapis v knjigi preveri)*. Simulacije na tej strani so **naše lastne** različice, narejene tako, da kažejo enako vedenje; niso prepis enačb iz knjige. Tako vsaka izračuna en časovni korak (`dt`), kot je določeno v `app/public/study/models.js`.

| Model | Zaloge | Tokovi (na časovno enoto) |
|---|---|---|
| [[study/thinking-in-systems-a-primer/concepts/stock\|Kad]] | voda *W* | dotok (stalen po trenutku vklopa), odtok (stalen, a ne more izpustiti več, kot je vode) |
| [[study/thinking-in-systems-a-primer/zoo/thermostat\|Termostat]] | temperatura sobe *T* | gretje = min(5, ojačitev · (nastavitev − *T*)), nikoli negativno; izguba = puščanje · (*T* − zunaj) |
| [[study/thinking-in-systems-a-primer/zoo/population-and-capital\|Prebivalstvo]] | prebivalstvo *P* | rojstva = *b* · *P*, pri čemer stopnja rodnosti *b* pada, ko *P* raste (demografski prehod); smrti = *d* · *P* |
| [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays\|Zaloga v trgovini]] | zaloga, zaznana prodaja, tri stopnje dobave | naročila = zaznana prodaja + (želena − dejanska zaloga) / čas odziva; dobave zapustijo tretjo stopnjo po zamiku dobave |
| [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource\|Nafta in kapital]] | nafta, kapital | črpanje = kapital · izkoristek, ki pada, ko nafte zmanjkuje; naložbe = delež reinvestiranja · dobiček; amortizacija = kapital / 20 |
| [[study/thinking-in-systems-a-primer/zoo/renewable-resource\|Ribe in ladje]] | ribe, ladje | obnova = logistična, s pragom zloma pri majhni zalogi; ulov = ladje · ulov na ladjo; ladje rastejo z dobičkom in se upokojijo v 20 letih |

Zapis pokaže skupni vzorec: **vsak model je »zaloga(t + dt) = zaloga(t) + (dotoki − odtoki) · dt«**, vse zanimivo vedenje pa izhaja iz tega, kako so tokovi odvisni od zalog. To je celotna metoda sistemske dinamike v eni vrstici. *(ozadje)*

> [!tip] Preizkusi
> Izberi en model zgoraj, preberi njegove tokove in napovej, kaj se zgodi, če en parameter podvojiš. Nato odpri simulacijo in preveri. Ko napoved ne drži, poišči zanko, ki si jo spregledal.

## Na kaj biti pozoren pri ponovnem branju

- **Kaj manjka v povzetkih.** Opazi, katere ideje iz poglavij niso prišle v enovrstične povzetke; pogosto so to subtilne (npr. kako zaloga raste, čeprav dotok upada).
- **Izhod ob vsaki pasti.** Dodatek postavi past in izhod drug ob drugega, kar je najuporabnejša oblika 5. poglavja.
- **Enačbe.** Tudi če jih ne poženeš, pokažejo, kako malo odnosov je potrebnih za zapleteno vedenje.

## Vprašanja za samopreverjanje

> [!question]- Katera enačba je pod vsakim modelom v knjigi?
> Zaloga v naslednjem trenutku = zaloga zdaj + (dotoki − odtoki) × časovni korak. Vse ostalo so pravila, kako so tokovi odvisni od zalog.

> [!question]- Brez gledanja naštej osem pasti in za vsako en izhod.
> Odpor proti ukrepom (popusti, poišči skupne cilje); tragedija skupnega (izobraževanje, privatizacija ali urejanje dostopa); drsenje k slabšim dosežkom (standardi naj bodo absolutni, najboljši rezultat naj jih dvigne); stopnjevanje (enostranska razorožitev ali pogajanja); uspeh uspešnim (raznolikost, izenačevanje pogojev); prelaganje bremena (pomagaj graditi lastno zmogljivost sistema, nato se umakni); izigravanje pravil (pravila preoblikuj, da služijo namenu); zasledovanje napačnega cilja (kazalniki, ki odražajo dejansko blaginjo).

> [!question]- Naštej štiri skupine točk vzvoda od najšibkejše do najmočnejše.
> Parametri (12–10), povratne zanke (9–7), zasnova (6–4), namen (3–1), po razvrstitvi Absona in sod. (2017), ne Meadowsove same.

> [!question]- Zakaj simulacije tukaj niso enake enačbam iz knjige?
> So naše lastne različice, narejene tako, da pokažejo isto vedenje (nihanje, preseganje, zlom) s parametri, ki jih lahko spreminjaš; enačbe v knjigi so bile napisane za namizni simulacijski program.

## Poglobljeno

- **Model sestavi sam.** Dovolj je preglednica: en stolpec na zalogo, ena vrstica na časovni korak. Če to narediš enkrat, zaloge in tokovi niso več samo prispodobe. *(ozadje)*
- **Programi.** STELLA/iThink, Vensim in Insight Maker so običajna orodja za modeliranje zalog in tokov; Insight Maker deluje v brskalniku in je brezplačen. *(ozadje)*
- **Stermanov *Business Dynamics*** je strog učbenik, če želiš enačbe za vsak arhetip. *(ozadje)*

## Zanesljivost

**Srednja.** Zgradba dodatka je navedena po spominu, seznam načel je naša strnitev; razdelek o enačbah opisuje modele te strani, ki so preverjeni.

> [!warning] ⚠️ Preveri v knjigi
> - Šest naslovov delov dodatka in njihov vrstni red.
> - Ali enačbe modelov v knjigi uporabljajo zapis v slogu programa STELLA in katere modele zajemajo.
