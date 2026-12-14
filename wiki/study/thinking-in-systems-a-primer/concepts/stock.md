---
type: "concept"
title: "Zaloga"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["zaloge-in-tokovi", "osnove"]
updated: "2026-12-14"
---
# Zaloga

> [!abstract] Definicija
> **Zaloga** (*stock*) je nakopičena količina: koliko nečesa je v sistemu v danem trenutku, nekaj, kar bi lahko videl, preštel ali izmeril, če bi zamrznil čas.

## Preprosto povedano

Voda v kadi, denar na bančnem računu, knjige na polici, zaupanje med dvema sodelavcema, ogljik v ozračju. Vse to so zaloge. Zaloga ni dogodek. Je *raven*. Je tisto, kar je tam ta trenutek, nabrano iz vsega, kar je prej priteklo noter in odteklo ven.

Zaloga se lahko spremeni le na en način: prek svojih [[study/thinking-in-systems-a-primer/concepts/flow|tokov]]. Dotoki jo polnijo, odtoki praznijo. Zato Meadows zalogo opiše kot neke vrste spomin: njena trenutna raven je zapis vseh preteklih razlik med dotokom in odtokom.

Zaloge se običajno spreminjajo **počasi**, tudi ko se tokovi spreminjajo hitro. Polna kad se ne izprazni v trenutku, ko izvlečeš čep, gozd pa ne zraste v eni sezoni. Ta počasnost je problem, ker zaloge ne moreš popraviti čez noč. Je pa tudi darilo, ker zaloge delujejo kot [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|blažilniki]], ki dotoku in odtoku za nekaj časa dovolijo različne hitrosti.

## Zakaj je pomembno

- **Zaloge določajo tempo sprememb.** Ker se premikajo počasi, imajo sistemi vztrajnost. Pričakovanje takojšnjih rezultatov od ukrepa, ki mora spremeniti zalogo (znanje, kakovost prsti, javni dolg, ugled), vodi v frustracijo in v pretirano popravljanje.
- **Vzvoda sta dva, ne eden.** Zalogo lahko povečaš s povečanjem dotoka *ali* z zmanjšanjem odtoka. Ljudje se osredotočamo na dotoke: zaslužiti več, odkriti več nafte, zaposliti več. Zamašiti odtok je pogosto ceneje: porabiti manj, rabiti energijo učinkoviteje, obdržati ljudi, ki jih imaš.
- **Večina odločitev v sistemu se sprejme z gledanjem zalog.** Ljudje in organizacije ukrepajo, da zaloge ohranijo tam, kjer jih želijo. Tako nastanejo [[study/thinking-in-systems-a-primer/concepts/feedback-loop|povratne zanke]].

## Diagram

Diagram zalog in tokov: škatla je zaloga, puščice so tokovi, oblački ☁ pa so viri in ponori zunaj meje sistema.

```mermaid
flowchart LR
  src(("☁")) -- "dotok (pipa)" --> W["Voda v kadi<br/>(zaloga)"]
  W -- "odtok (odtok kadi)" --> snk(("☁"))
```

## Vedenje skozi čas

Kad s 50 L vode, ki odteka s 5 L/min. Po 5 minutah odpremo pipo na 5 L/min. Od takrat je dotok enak odtoku, zato raven neha padati in ostane pri 25 L. To je [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium|dinamično ravnovesje]]: voda se ves čas premika, zaloga pa se ne spreminja.

<!-- auto:bot:bathtub:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Kad: ena zaloga, dva tokova"
  x-axis "minute" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "Voda v kadi (L)" 0 --> 50
  line [50, 45, 40, 35, 30, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25]
```

*Črte: modra = Voda v kadi (L)*
<!-- /auto:bot:bathtub:baseline -->

Ista kad, a s pipo, odprto na 7 L/min. Dotok je zdaj večji od odtoka, zato zaloga narašča v ravni črti, s hitrostjo, enako razliki (2 L/min).

<!-- auto:bot:bathtub:fill -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f"}}}}%%
xychart-beta
  title "Kad: ena zaloga, dva tokova"
  x-axis "minute" [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  y-axis "Voda v kadi (L)" 0 --> 60
  line [50, 45, 40, 35, 30, 25, 27, 29, 31, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55]
```

*Črte: modra = Voda v kadi (L)*
<!-- /auto:bot:bathtub:fill -->

> [!sim] bathtub
> Interaktivna simulacija: [Kad](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/bathtub). Premikaj drsnika dotoka in odtoka in opazuj, kdaj raven raste, pada ali miruje.

## Primeri

| Področje | Zaloga | Dotok | Odtok |
|---|---|---|---|
| **Vsakdan** | Napolnjenost baterije telefona | polnjenje | aplikacije, zaslon, radio |
| **Osebno / navade** | Varčevalni račun | prihodki, ki jih odložiš | poraba, dvigi |
| **Osebno / zdravje** | Telesna maščoba | zaužita energija nad potrebami | porabljena energija nad vnosom |
| **Posel / delo** | Odprti zahtevki za podporo (zaostanek) | novi zahtevki | rešeni zahtevki |
| **Posel / delo** | Zaposleni | zaposlovanje | odpovedi, upokojitve |
| **Okolje / družba** | CO₂ v ozračju | izpusti | vezava v oceanih in rastlinah |
| **Tehnologija** | Tehnični dolg v kodi | bližnjice | preoblikovanje (*refactoring*) |

Primer CO₂ pokaže običajno past. Tudi če letni izpusti (dotok) *nehajo rasti*, zaloga še naprej *narašča*, dokler je dotok večji od odtoka. Za stabilizacijo zaloge mora dotok pasti vse do ravni odtoka.

## Pogosti nesporazumi

- **Zamenjava zaloge s tokom.** Proračunski *primanjkljaj* je tok, *dolg* je zaloga. Izpusti so tok, koncentracija je zaloga. »Primanjkljaj se zmanjšuje« ne pomeni »dolg se zmanjšuje«.
- **»Če dotok pada, pada tudi zaloga.«** Ne nujno. Zaloga pada le, ko je odtok večji od dotoka.
- **Pričakovanje takojšnjega odziva.** Zaloge spremembe vpijajo postopoma. Gledati zalogo, ki se še ni premaknila, in pritiskati močneje, je klasična pot v prenihaj (*overshoot*).
- **Štetje le fizičnih stvari.** Tudi samozavest, znanje, dobra volja in frustracija se vedejo kot zaloge.

## Poglobljeno

**Matematika je ena vrstica.** Zaloga je integral svojega neto toka: S(t) = S(0) + ∫ (dotok − odtok) dt, ali kot hitrost dS/dt = dotok − odtok. Vse drugo v knjigi (zanke, zamiki, nihanje) nastane, ko tokovi postanejo odvisni od zalog. Hiter preizkus proti zamenjavi zaloge in toka so **enote**: zaloga se meri v *stvareh* (litri, ljudje, tone), tok v *stvareh na enoto časa* (L/min, zaposlitve/leto). Če argument sešteva količino v tonah s količino v tonah/leto, je zamenjal oboje. *(ozadje)*

**Čas zadrževanja: kako dolgo stvari ostanejo.** V ustaljenem stanju je povprečni čas, ki ga enota preživi v zalogi, enak *zaloga ÷ pretok*. V operacijskih raziskavah je to Littlov zakon. Zaloge spremeni v čakalne čase, ki jih občutiš:
- 200 odprtih zahtevkov, 40 rešenih na dan → nov zahtevek čaka približno **5 dni**.
- 50 zaposlenih, 10 jih odide na leto → povprečna doba zaposlitve približno **5 let**.
- Za skrajšanje čakanja moraš zmanjšati zalogo (omejiti delo v teku) ali povečati pretok. Samo dodajanje zmogljivosti dotoka ne naredi ničesar. *(ozadje)*

**Ljudje smo v tem slabi, tudi strokovnjaki.** V znanih poskusih Johna Stermana in Linde Booth Sweeney so visoko izobražene udeležence (podiplomske študente MIT) spraševali o »kadi« CO₂. Mnogi so sklepali, da bi stabilizacija izpustov stabilizirala koncentracije, kar je zgoraj opisana zamenjava dotoka z zalogo. Meadowsino vztrajanje pri kadi je popravek razširjene intuicije, ne otroški primer. *(ozadje ⚠️ študija je resnična; podrobnosti preveri, če jo navajaš)*

**V zalogah živita tudi »spomin« in vztrajnost sistema.** Zato imajo sistemi, ki jih Meadows imenuje odporne, običajno velike, dobro upravljane zaloge (rezerve, prihranke, biotsko raznovrstnost, znanje). In zato se sistemi, uglašeni za učinkovitost, z vitkimi zalogami in brez rezerve, vedejo dobro, dokler se nenadoma ne (glej [[study/thinking-in-systems-a-primer/concepts/resilience|odpornost]] in [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers|#11 blažilniki]]).

**V drugih knjigah tvoje knjižnice** *(Claudove povezave)*:
- [[books/lifespan-why-we-ageand-why-we|Lifespan]] (Sinclair) obravnava staranje kot poškodbe, ki se kopičijo hitreje, kot jih popravila odstranijo: zaloga, katere odtok (popravila) zaostaja.
- [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): toleranca in »dolg bolečine« se nabirata in izginjata kot zaloge. Zato okrevanje traja tedne, ne dni.
- [[books/kako-deluje-spomin|Kako deluje spomin]] (Ranganath): tisto, česar se spomniš, je zaloga, ki se nenehno prepisuje. Priklic je tok, ki spreminja zalogo.

## Povezave

- Spreminjajo jo le [[study/thinking-in-systems-a-primer/concepts/flow|tokovi]]. Miruje v [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium|dinamičnem ravnovesju]].
- Dotoku in odtoku dovoli, da nista usklajena: [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|zaloge kot blažilniki]], [[study/thinking-in-systems-a-primer/concepts/delays|zamiki]].
- Ravni zalog so tisto, kar nadzorujejo [[study/thinking-in-systems-a-primer/concepts/feedback-loop|povratne zanke]]: [[study/thinking-in-systems-a-primer/concepts/balancing-loop|uravnoteževalne]] in [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|krepilne]].
- Sistemi z dvema zalogama: [[study/thinking-in-systems-a-primer/zoo/nonrenewable-resource|neobnovljiv vir]], [[study/thinking-in-systems-a-primer/zoo/renewable-resource|obnovljiv vir]].
- Kot točke vzvoda: [[study/thinking-in-systems-a-primer/leverage/lp-11-buffers|#11 blažilniki]], [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures|#10 struktura zalog in tokov]].
- Poglavje: [[study/thinking-in-systems-a-primer/chapters/01-the-basics|1. pogl. Osnove]].

## Vprašanja za priklic

> [!question]- Katera sta edina dva načina za povečanje zaloge?
> Povečaš dotok ali zmanjšaš odtok. Na raven delujeta enako. Odtok je pogosto cenejši vzvod.

> [!question]- Letni izpusti so že pet let enaki. Je CO₂ v ozračju stabilen?
> Ne. Dokler so izpusti (dotok) večji od naravne vezave (odtok), zaloga še naprej narašča, tudi pri ravnem dotoku.

> [!question]- Zakaj zaloge sistemu dajejo vztrajnost?
> Zaloga se lahko spreminja le tako hitro, kot dopušča razlika med njenimi tokovi, zato ne more skočiti. Katerokoli raven doseže, se prenese naprej in sprememba traja.

## Zanesljivost

**Visoka.** To je osrednji besednjak 1. poglavja in je v knjigi jasno izrečen.

> [!warning] ⚠️ Preveri v knjigi
> - 1. poglavje uporablja primer s kadjo (»Bathtubs 101«). Preveri točne številke (mislim, da polna kad, ki odteka 5 minut, nato odprta pipa z enako hitrostjo). Knjiga morda uporablja galone; 50 L in 5 L/min sta tu ponazoritvena.
> - Ideja »zaloga kot spomin na zgodovino spreminjajočih se tokov« je parafrazirana. Če jo želiš citirati, preveri točno besedilo.
> - Poanta, da je zmanjšanje odtoka lahko enako pomembno kot povečanje dotoka: preveri, ali jo Meadows ponazori z nafto (učinkovitost proti novim odkritjem) ali z drugim primerom.
