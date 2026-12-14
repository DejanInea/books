---
type: "trap"
title: "Tragedija skupnega"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "skupni-vir"]
updated: "2026-12-14"
---
# Tragedija skupnega

> [!abstract] Definicija
> Ko je vir skupen, vsak uporabnik dobi **celotno korist** od tega, da vzame malo več, nosi pa le **majhen delež stroška** obrabe vira. Zato raba narašča, dokler vir ni degradiran ali uničen. (*Tragedy of the commons*.)

## Preprosto povedano

Predstavljaj si pašnik, odprt za vse pastirje v vasi. Ena krava več da *tebi* vse mleko in ves dobiček. Dodatno pašo, ki jo povzroči, si delijo *vsi*. Za vsakega pastirja je dodatna krava videti dober posel. Ko vsak pastir sprejme isto smiselno odločitev, je pašnik prepasen, trava propade in trpijo vse črede.

Struktura ima tri dele:
1. **Skupni vir.** Lahko je vir, kot so trava, ribe ali podtalnica. Lahko je tudi ponor, kot sta ozračje ali reka, ki sprejema odpadke.
2. **Uporabniki, ki rastejo.** Vsak uporabnik poganja [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|krepilno zanko]]: več rabe prinese več dohodka, ta pa več zmogljivosti za rabo.
3. **Šibak, pozen signal od vira.** [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]], ki bi morala rabo upočasniti, teče prek stanja vira. Je razredčena, ker vsak uporabnik čuti le 1/N škode, in pogosto [[study/thinking-in-systems-a-primer/concepts/delays|zakasnjena]], ker se upadanje pokaže šele, ko je škoda že narejena.

Tragedija ni v tem, da so ljudje zlobni. Je v tem, da [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|omejena racionalnost]] popolnoma deluje na ravni vsakega uporabnika in odpove na ravni celote.

## Zakaj je pomembno

Mnogi najpomembnejši viri so skupni: ribolovna območja, gozdovi, podnebje, čist zrak, mestne ceste v prometni konici, skupni čas ekipe, pozornost vzdrževalcev odprte kode. Če vidiš strukturo, nehaš kriviti posameznike in začneš popravljati **povratno zvezo**.

## Izhod (Meadows)

Iz pasti se izviješ tako, da **obnoviš ali okrepiš manjkajočo povratno zvezo** od stanja vira do odločitev vsakega uporabnika. Meadows navede tri poti:

1. **Izobraževati in spodbujati.** Uporabnikom pomagaj videti posledice in apeliraj na zmernost in skupno dobro. Pomaga, a sama je krhka, ker tisti, ki se zadržijo, izgubijo proti tistim, ki se ne.
2. **Privatizirati skupno.** Razdeli ga, da vsak uporabnik nosi posledice lastne rabe. Ni mogoče razdeliti vsakega vira: ozračja ali selitvene ribje populacije ne moreš razdeliti.
3. **Regulirati skupno.** Pravila o dostopu in rabi, dogovorjena in uveljavljena. Meadows se opre na Hardinovo reklo »vzajemna prisila, vzajemno dogovorjena« (*mutual coercion, mutually agreed upon*): omejitve, ki jih ljudje sprejmejo *zato*, ker veljajo za vse.

> [!note] Povezava v tej knjižnici
> Knjiga [[books/governing-the-commons-the-evolution-of|Governing the Commons]] avtorice [[authors/elinor-ostrom|Elinor Ostrom]] (na tvojem seznamu za branje) dokumentira še eno pot. Skupnosti pogosto same dobro upravljajo skupne vire, z lokalno sprejetimi pravili, nadzorom in stopnjevanimi sankcijami, brez privatizacije ali državnega nadzora od zgoraj. Lahko jo bereš kot podroben opis, kako pravila »vzajemno dogovorjeno« delujejo v praksi. *(ozadje, Claudova povezava)*

## Diagram

Diagram vzročnih zank. Vsaka zanka je poimenovana na puščici, ki jo sklene (R = krepilna, B = uravnoteževalna). **+** pomeni, da se gibljeta v isto smer, **−** v nasprotno, ‖ pa označuje zamik.

```mermaid
flowchart TB
  H["Velikost črede"] -->|"+"| I["Dohodek na pastirja"]
  I -->|"+"| A["Dodane krave"]
  A -->|"+ · R1"| H
  H -->|"+"| G["Skupna paša"]
  G -->|"− ‖"| R["Trava na pašniku"]
  R -->|"+"| F["Krma na kravo"]
  F -->|"+ (čuti se kot 1/N) · B1"| I
  linkStyle 2 stroke:#c0632d,stroke-width:2px
  linkStyle 6 stroke:#2f6f8f,stroke-width:2px
```

- **R1, rast:** čreda → dohodek → dodane krave → čreda.
- **B1, meja skupnega:** čreda → paša → trava ‖ → krma na kravo → dohodek. Je zakasnjena (trava upada počasi, nato nenadoma) in razredčena (vsak pastir čuti le 1/N izgube).

## Vedenje skozi čas

**Brez pravila, 10 pastirjev.** Čreda raste eksponentno, dokler je trava videti v redu, daleč preseže, kar pašnik lahko prehrani, in trava se zruši. Pod kritično ravnjo erodirani pašnik ne more več zrasti, zato se za njim zruši tudi čreda: *preseganje meja in zlom*.

<!-- auto:bot:commons:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedija skupnega: skupni pašnik"
  x-axis "leta" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 200
  line [100, 95.4, 89.4, 77.6, 52.2, 2.75, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [10, 20.5, 41.4, 81, 147, 199, 112, 61.2, 33.5, 18.3, 10, 5.48, 3, 1.64, 0.9, 0.49, 0.27, 0.15, 0.08, 0.04, 0.02]
```

*Črte: modra = Trava (% zmogljivosti) · oranžna = Govedo (glav)*
<!-- /auto:bot:commons:baseline -->

**Kvota 45 glav (»vzajemna prisila, vzajemno dogovorjena«).** Isti pašnik, isti pastirji. Čreda zraste do meje in tam ostane, trava pa se ustali na zdravi ravni.

<!-- auto:bot:commons:regulated -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedija skupnega: skupni pašnik"
  x-axis "leta" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 100
  line [100, 95.4, 89.4, 83.4, 81.3, 80.5, 80.2, 80.1, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
  line [10, 20.5, 41.4, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45]
```

*Črte: modra = Trava (% zmogljivosti) · oranžna = Govedo (glav)*
<!-- /auto:bot:commons:regulated -->

> [!sim] commons
> Interaktivna simulacija: [Tragedija skupnega](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/commons). Poskusi z 1 pastirjem (privatizirano), nato z 20 pastirji, nato dodaj kvoto.

*Opomba o modelu: kritična raven trave, pod katero pašnik ne more več zrasti, je predpostavka modela, ki naredi zlom nepovraten. Ni številka iz knjige.*

## Primeri

| Področje | Skupni vir | Zakaj ga vsak uporabnik prekomerno rabi |
|---|---|---|
| **Vsakdan** | Pisarniška kuhinja ali skupni hladilnik | Pustiti svojo posodo te nič ne stane; nered je od vseh |
| **Posel / delo** | Proračun za oblak, ki si ga deli več ekip | Vsaka ekipa dobi hitrost dodatnih strežnikov; račun je skupen |
| **Posel / delo** | Čas in pozornost sodelavcev (sestanki, obvestila @vsi) | Povabiti še eno osebo je za organizatorja brezplačno |
| **Okolje / družba** | Oceanski ribolov (npr. zlom ribolova trske ob Novi Fundlandiji v zgodnjih 1990-ih) | Vsaka ladja obdrži ves ulov; krčenje populacije je skupno *(ozadje)* |
| **Okolje / družba** | Ozračje kot ponor za CO₂ | Onesnaževalci dobijo korist; segrevanje je globalno |
| **Tehnologija** | Čas vzdrževalcev odprte kode | Uporabniki jemljejo prosto; malokdo vrne s popravki ali denarjem |
| **Družba** | Učinkovitost antibiotikov | Vsak recept pomaga enemu bolniku; odpornost si delijo vsi |

## Pogosti nesporazumi

- **»Uporabniki so pohlepni ali neumni.«** Vsak deluje racionalno glede na to, kar vidi. Spremeni strukturo in informacije, ne le ljudi.
- **»Dovolj je, da ljudem rečemo, naj bodo odgovorni.«** Pozivi pomagajo, a nagrajujejo zastonjkarje, dokler povratna zveza ne postane resnična.
- **»Privatizacija je edina rešitev.«** Je ena od treh poti in mnogih skupnih virov ni mogoče razdeliti. Pravila, ki jih dogovorijo in uveljavljajo uporabniki ali država, so pogosto praktičen odgovor (glej Ostrom zgoraj).
- **»Gre le za naravne vire.«** Ponori (onesnaženje) in neoprijemljivi skupni viri (pozornost, zaupanje, skupna koda) sledijo isti strukturi.
- **»Pravočasno bomo opazili.«** Uravnoteževalni signal je zakasnjen in zlom je lahko nelinearen. Ko je očiten, je vir morda že pod točko obnove.

## Poglobljeno

**Aritmetika pasti.** Pri N uporabnikih ena krava več lastniku prinese dobiček približno +1 in povzroči izgubo trave v vrednosti *d*, ki si jo delijo vsi. Lastnikov neto je približno 1 − d/N. Tudi ko je krava za vas slaba ideja (d > 1), ostane dobra ideja za pastirja, dokler je d < N. Teoretiki iger temu pravijo zapornikova dilema N oseb: posamično najboljša in skupno najboljša poteza kažeta v nasprotni smeri. Vse tri Meadowsine poti spremenijo en člen te vsote. Izobraževanje spremeni, kako pastirji *vrednotijo* d. Privatizacija naredi N = 1. Regulacija odstrani izbiro. *(ozadje)*

**Hardin in zakaj zgodovinarji ugovarjajo.** Zgodba o pašniku izvira iz eseja Garretta Hardina v reviji *Science* (1968). Zgodovinarji in ekonomisti so opozorili, da angleški vaški pašnik, ki si ga je predstavljal Hardin, običajno *ni* bil prost za vse. Dostop je bil omejen na priznane vaščane in urejen z običajnimi pravili (omejitve števila glav, sezonske omejitve, vaška sodišča). Kar je opisal Hardin, bi bolje imenovali vir z **odprtim dostopom** (*open access*). Hardin je pozneje sam rekel, da bi moral napisati »tragedija *neupravljanega* skupnega«. *(ozadje)*

**Odgovor Ostromove: ne trg ne država.** Elinor Ostrom (Nobelova nagrada za ekonomijo 2009) je preučevala dolgožive skupne vire, kot so švicarski alpski pašniki, japonski vaški gozdovi, španske namakalne *huerte* in filipinske *zanjere*. Izluščila je ponavljajoča se »oblikovalska načela« skupnosti, ki skupni vir upravljajo stoletja: *(ozadje, iz Governing the Commons)*
1. jasno določene meje (kdo ga sme rabiti in kaj je vir);
2. pravila, prilagojena lokalnim razmeram;
3. uporabniki sodelujejo pri sprejemanju in spreminjanju pravil;
4. nadzor, ki ga izvajajo uporabniki ali ljudje, ki so jim odgovorni;
5. stopnjevane sankcije (majhne za prve kršitve, naraščajoče kazni);
6. poceni, lokalni načini reševanja sporov;
7. zunanje oblasti priznavajo pravico skupnosti, da se organizira;
8. pri velikih sistemih gnezdene ravni upravljanja.

V Meadowsinih izrazih skoraj vsako načelo **zgradi hitro, močno uravnoteževalno zanko** od stanja vira nazaj do vsakega uporabnika. Nadzor je informacijski tok, sankcije so odziv, meje pa preprečijo, da bi N neomejeno rasel.

**Ko »rešitev« pokvari delujoče skupno.** [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott, na tvojem seznamu za branje) kaže, kako so države zapletena lokalna običajna pravila nadomestile s preprostimi, berljivimi lastninskimi shemami. To je včasih uničilo prav povratno zvezo, ki jo opisuje Ostrom. Polanyi v [[books/the-great-transformation-the-political-and|The Great Transformation]] zemljo obravnava kot »fiktivno blago«, katerega popolna tržnost spodkopava družbo. Skupaj sta koristno svarilo pred tem, da bi privatizacijo imeli za samodejno rešitev. *(Claudove povezave)*

**Tudi ponor je skupen vir, in težji.** Pri ponorih (zrak, reke, ozračje) škoda pogosto zadene *druge* ljudi kot uporabnike, včasih v drugih državah ali generacijah. Takrat niti N = 1 ne sklene zanke, ker onesnaževalec stroška sploh nikoli ne občuti. Zato skupni ponori običajno potrebujejo izrecna pravila ali cene (omejitve izpustov, ogljične cene), ne le izobraževanja. *(ozadje)*

## Povezave

- Zgrajena iz [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|krepilnih]] in [[study/thinking-in-systems-a-primer/concepts/balancing-loop|uravnoteževalnih]] zank, poslabšajo pa jo [[study/thinking-in-systems-a-primer/concepts/delays|zamiki]] in [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|omejena racionalnost]].
- Enaka dinamika kot [[study/thinking-in-systems-a-primer/zoo/renewable-resource|obnovljiv vir (ribištvo)]] v sistemskem živalskem vrtu.
- Sorodne pasti: [[study/thinking-in-systems-a-primer/traps/policy-resistance|odpor proti ukrepom]], [[study/thinking-in-systems-a-primer/traps/escalation|stopnjevanje]], [[study/thinking-in-systems-a-primer/traps/success-to-the-successful|uspeh uspešnim]].
- Vzvod: [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|#6 informacijski tokovi]] (škodo naredi vidno vsakemu uporabniku), [[study/thinking-in-systems-a-primer/leverage/lp-05-rules|#5 pravila]] (kvote, pravice dostopa).
- Poglavje: [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl. Sistemske pasti … in priložnosti]].

## Vprašanja za priklic

> [!question]- Kaj naredi skupni vir za past in ne le za skupni vir?
> Povratna zveza od stanja vira do odločitve vsakega uporabnika je prešibka (razredčena na 1/N) ali prepočasna. Zato prevladuje rastna zanka vsakega uporabnika, dokler vir ni poškodovan.

> [!question]- Naštej Meadowsine tri izhode.
> Izobraževati in spodbujati; privatizirati, da vsak uporabnik nosi lastne posledice; regulirati z »vzajemno prisilo, vzajemno dogovorjeno«.

> [!question]- Katero točko vzvoda uporabi aplikacija, ki vsakemu gospodinjstvu pokaže porabo vode ob povprečju soseske?
> #6 informacijski tokovi. Manjkajočo povratno zvezo postavi pred osebo, ki odloča.

## Zanesljivost

**Visoka** za strukturo in tri izhode, ki so osrednji del povzetka pasti v 5. poglavju. **Srednja** za to, katere konkretne primere uporabi Meadows sama.

> [!warning] ⚠️ Preveri v knjigi
> - Preveri, katere primere Meadows navede v tem razdelku. Mislim, da omeni pašnike (prek Hardina) in onesnaževanje skupnih ponorov; morda je tudi primer z obiskovalci narodnega parka ali podoben.
> - Trije izhodi so parafrazirani. Preveri točno besedilo vsakega v okvirju s povzetkom pasti.
> - »Mutual coercion, mutually agreed upon« je Hardinovo reklo (1968). Potrdi, da je v tem poglavju citirano.
