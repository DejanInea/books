---
type: "concept"
title: "Zamiki"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "sl"
confidence: "high"
tags: ["zamiki", "nihanje", "povratna-zanka", "zakaj-nas-sistemi-presenecajo"]
updated: "2026-12-14"
---
# Zamiki

> [!abstract] Definicija
> **Zamik** (*delay*) je čas med vzrokom in posledico v sistemu: med spremembo zaloge in trenutkom, ko jo nekdo zazna, med odločitvijo in dejanjem, med dejanjem in rezultatom. Zamiki so v sistemih povsod in močno določajo vedenje. **Zamiki v uravnoteževalnih zankah povzročajo nihanje**, sprememba dolžine zamika pa lahko korenito spremeni vedenje sistema.

## Preprosto povedano

Vsaka povratna zanka teče na informacijah o zalogi, in te informacije so vedno nekoliko stare. Termostat se odzove v nekaj minutah, vodja na poročilo prejšnjega meseca, vlada na lanskoletno statistiko, podnebje pa na izpuste izpred desetletij. Odločitev nato potrebuje čas, da postane dejanje (naročila je treba dostaviti, tovarne zgraditi, ljudi usposobiti), dejanje pa čas, da pokaže rezultat.

Ko mora uravnoteževalna zanka delovati prek zamikov, nenehno popravlja vrzel, ki se je že začela zapirati. Človek pod tušem odpre toplo vodo, ne čuti ničesar, odpre še bolj in se opari, nato pa preveč popravi s hladno. Prodajalec avtomobilov iz Meadowsinega primera ob rasti prodaje naroči več avtov, a avti pridejo pozno, zato naroči še več, nato se utaplja v zalogi in naročila močno zmanjša, in pomanjkanje se vrne. **Sistem ne niha zato, ker bi bil kdo neumen, ampak ker ljudje ravnajo na podlagi starih informacij v zanki z zamikom.**

Meadowsina protiintuitivna ugotovitev iz modela zalog: **hitrejši odziv nihanje poslabša.** Počasnejši odziv ali skrajšanje zamika, ki ga je dejansko mogoče skrajšati, ga duši.

## Zakaj je pomembno

- **Večina nihanj je strukturnih.** Poslovni cikli, prašičji cikel, cene surovin, valovi zaposlovanja in odpuščanja, razcveti in poki na nepremičninskem trgu: veliko tega izvira iz zamikov v uravnoteževalnih zankah, ne iz zunanjih šokov.
- **Zamiki določajo, kaj je mogoče.** Če so zamiki v sistemu dolgi, ga ne moreš krmariti s kratkoročnim odzivanjem; načrtovati moraš vnaprej.
- **Dolžina zamika je točka vzvoda** ([[study/thinking-in-systems-a-primer/leverage/lp-09-delays|#9]]), a pogosto taka, ki jo je težko spremeniti. Fizičnih zamikov (gradnja elektrarne, rast gozda) se ne da odpraviti s pogajanji.

## Diagram

Uravnoteževalna zanka prodajalca z dvema zamikoma: zamikom zaznave (povprečenje prodaje) in zamikom dobave.

```mermaid
flowchart LR
  INV["Zaloga na parkirišču"] -->|"−"| GAP["Vrzel = cilj − zaloga<br/>(zaznana ‖)"]
  GAP -->|"+"| ORD["Naročila v tovarni"]
  ORD -->|"+ ‖ zamik dobave"| DEL["Dobave"]
  DEL -->|"+ · B (z zamiki)"| INV
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

*Branje:* več zaloge pomeni manjšo vrzel, torej manj naročil in **kasneje** manj dobav. Ena povezava »−« naredi zanko uravnoteževalno, a vsak ‖ popravek zakasni, zato ta prestreli.

## Vedenje skozi čas

**Osnova:** 10-odstotni skok povpraševanja na 25. dan povzroči, da zaloga dolgo niha, preden se umiri.

<!-- auto:bot:inventory:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zaloga z zamiki: prodajalec avtomobilov"
  x-axis "dnevi" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 193, 206, 227, 228, 216, 214, 221, 225, 220, 217, 219, 222, 221, 219, 219]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Črte: modra = Avtomobili na dvorišču · oranžna = Želena zaloga (10 dni prodaje)*
<!-- /auto:bot:inventory:baseline -->

**Hitrejši odziv (odziv 1,5 dneva namesto 3):** prodajalec vrzel zapira bolj agresivno, nihanje pa postane **večje**, ne manjše.

<!-- auto:bot:inventory:faster -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Zaloga z zamiki: prodajalec avtomobilov"
  x-axis "dnevi" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 300
  line [200, 200, 200, 200, 200, 200, 195, 223, 234, 201, 213, 249, 209, 190, 254, 241, 174, 225, 279, 213, 172]
  line [200, 200, 200, 200, 200, 200, 213, 217, 219, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220, 220]
```

*Črte: modra = Avtomobili na dvorišču · oranžna = Želena zaloga (10 dni prodaje)*
<!-- /auto:bot:inventory:faster -->

**Počasnejši odziv (odziv 7 dni):** nihaji so precej manjši. Potrpežljivost duši nihanje.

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
> Interaktivno: [Zaloga z zamiki](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/inventory). Poskusi skrajšati vsakega od treh zamikov posebej: zaznavo, odziv in dobavo. Nimajo enakega učinka.

## Primeri

| Področje | Zamik | Značilen rezultat |
|---|---|---|
| **Vsakdan** | Tuš: voda potrebuje sekunde, da pride do tebe | opeklina in zmrzovanje |
| **Osebno / zdravje** | Hranjenje: občutek sitosti zaostaja 15–20 minut *(ozadje)* | prenajedanje |
| **Posel / delo** | Zaposlovanje: meseci od potrebe do produktivnega zaposlenega | zaposlovanje, ko je razcveta konec, odpuščanje, ko se vrne |
| **Okolje** | CO₂ in toplota oceanov: desetletja med izpusti in segrevanjem | prepozno ukrepanje, segrevanje »že na poti« |
| **Družba** | Izobraževanje: 15–20 let od politike do delovne sile | pomanjkanje in presežki inženirjev, zdravnikov, učiteljev |
| **Tehnologija** | Nadzor, ki povpreči 5 minut, plus samodejno skaliranje | strežniki dodani po konici, odstranjeni med naslednjo |

## Pogosti nesporazumi

- **»Hitrejši odziv je vedno boljši.«** Ne v zanki z zamikom, ki ga ne moreš skrajšati: agresiven odziv nihanje okrepi. Skrajšaj sam zamik ali se odzovi blažje.
- **»Nihanje pomeni, da je nekdo naredil napako.«** Običajno je kriva struktura. Zamenjaj ljudi in cikel se nadaljuje.
- **»Zamiki so samo nadležno čakanje.«** So strukturni parametri: določajo periodo in amplitudo nihanj sistema.
- **»Odpravi vse zamike.«** Nekateri zamiki stabilizirajo (zaloge kot blažilniki so v nekem smislu zamiki). Prekratek zamik zaznave pa pomeni, da se odzivaš na šum.

## Poglobljeno

**Matematika nihanja.** Uravnoteževalna zanka prvega reda brez zamika se cilju približuje gladko (eksponentno upadanje). Dodaj zamik in zanka postane sistem višjega reda: če je popravek močan v primerjavi z zamikom, rešitve postanejo nihajoče. V teoriji vodenja je to fazni zamik: ko odziv zaostaja za pol cikla, negativna povratna zanka deluje kot pozitivna. Naš model zalog uporablja zamik dobave tretjega reda, ki naredi dolgo, postopoma pojemajoče nihanje realistično. *(ozadje)*

**Igra piva (*Beer Game*).** MIT-jeva igra dobavne verige (Sterman) zanesljivo ustvari »učinek biča« (*bullwhip effect*): že z nekaj tedni zamika med štirimi stopnjami majhne spremembe povpraševanja kupcev postanejo ogromni nihaji v tovarni, igralci pa krivijo drug drugega, nikoli strukture. *(ozadje)*

**Dve vrsti zamika.** Informacijski zamiki (zaznava, poročanje) in materialni zamiki (dobava, gradnja) se v modelu vedejo različno. Informacijske zamike je pogosto mogoče poceni skrajšati, materialnih običajno ne. Meadows ugotavlja, da je pri zamikih pogosto bolje posredovati tako, da *upočasniš rast*, kot pa da poskušaš pospešiti odziv. *(⚠️ preveri točen okvir)*

**V tej knjižnici** *(Claudove povezave)*: [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): ravnovesje užitka in bolečine je uravnoteževalna zanka z zamikom; zakasnela stran »bolečine« pojasni, zakaj hrepenenje traja dlje od užitka. [[books/propad-civilizacij-kako-druzbe-izberejo-pot|Propad civilizacij]] (Diamond): »plazeča normalnost«, ko počasna sprememba uide zaznavi, je zamik zaznave v merilu družb. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): večletni zamik med razširitvijo pametnih telefonov in izmerjenimi učinki na duševno zdravje mladostnikov je upočasnil odziv.

## Povezave

[[study/thinking-in-systems-a-primer/zoo/inventory-with-delays|Zaloga z zamiki]] · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|Zaloge kot blažilniki]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|Omejena racionalnost]] · [[study/thinking-in-systems-a-primer/leverage/lp-09-delays|#9 zamiki]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us|4. pogl.]]

## Vprašanja za priklic

> [!question]- Kakšno je značilno vedenje uravnoteževalne zanke z znatnim zamikom?
> Nihanje: prestrelitev in podstrelitev okoli cilja.

> [!question]- Kaj se v modelu prodajalca avtomobilov zgodi, ko se prodajalec odzove hitreje?
> Nihanje se poveča. Počasnejši odziv ga duši.

> [!question]- Naštej tri vrste zamika v značilni povratni zanki.
> Zaznava (informacija o zalogi), odziv (odločitev → dejanje), dobava (dejanje → učinek na zalogo).

> [!question]- Zakaj je dolžina zamika v praksi šibka točka vzvoda?
> Pogosto je fizična in je ni mogoče spremeniti, čeprav bi imela sprememba velik učinek.

## Zanesljivost

**Visoka.** Osrednji trditvi (zamiki v uravnoteževalnih zankah povzročajo nihanje; hitrejši odziv ga v modelu prodajalca poslabša) sta v knjigi ključni.

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsine točne vrednosti parametrov za prodajalca (zaznava 5 dni, odziv 3, dobava 5): to je moja rekonstrukcija, model tukaj pa je umerjen tako, da daje podobno vedenje.
> - Ali nasvet »upočasni rast« poda v tem razdelku ali v poglavju o točkah vzvoda.
