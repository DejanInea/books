---
type: "chapter"
title: "1. pogl. Osnove"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "sl"
confidence: "high"
tags: ["poglavje", "prvi-del"]
updated: "2026-12-14"
---
# 1. poglavje: Osnove

## Povzetek

Prvo poglavje zgradi ves besednjak, ki ga uporablja preostanek knjige, približno v tem vrstnem redu:

1. **Kaj je sistem.** [[study/thinking-in-systems-a-primer/concepts/system|Sistem]] je množica [[study/thinking-in-systems-a-primer/concepts/elements|elementov]], povezanih s [[study/thinking-in-systems-a-primer/concepts/interconnections|povezavami]], organiziranih tako, da dosegajo [[study/thinking-in-systems-a-primer/concepts/purpose|namen ali funkcijo]]. Sistem je več kot vsota delov. Lahko se prilagaja, se popravlja, zasleduje cilje in vztraja.
2. **Kateri deli so najpomembnejši.** Protiintuitivno so elementi najmanj pomembni: zamenjaj vse igralce in ekipa je še vedno ista ekipa. Povezave (pravila igre) so pomembnejše. Namen je najpomembnejši in najtežje viden, ker ga sklepaš iz vedenja, ne iz tega, kar ljudje govorijo.
3. **Kadi.** [[study/thinking-in-systems-a-primer/concepts/stock|Zaloga]] (*stock*) je temelj. Spreminja se le prek [[study/thinking-in-systems-a-primer/concepts/flow|tokov]] (*flows*), lahko je v [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium|dinamičnem ravnovesju]] in se spreminja počasi. Zato deluje kot [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|blažilnik]], ki omogoča, da sta dotok in odtok med seboj neodvisna. [[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph|Grafi vedenja skozi čas]] so predstavljeni kot glavni način, da vidimo, kaj sistem počne.
4. **Povratna zveza.** Ko raven zaloge vpliva na njene lastne tokove, dobimo [[study/thinking-in-systems-a-primer/concepts/feedback-loop|povratno zanko]] (*feedback loop*): mehanizem, s katerim sistemi »vodijo sami sebe«.
5. **Dve vrsti zank.** [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalne zanke]] (*balancing loops*) zasledujejo cilj in se upirajo spremembam (skodelica kave, ki se ohlaja na sobno temperaturo). [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilne zanke]] (*reinforcing loops*) ojačujejo spremembo v katerokoli smer (obresti na prihranke, rast prebivalstva) in ustvarjajo eksponentno rast ali zlom.

## Ključne ideje

- Vedenja sistema ni mogoče napovedati samo iz elementov. Potrebuješ povezave in namen.
- **Namen sklepamo iz vedenja, ne iz retorike ali izrečenih ciljev.**
- Vsaka sprememba zaloge gre skozi njene tokove. Ljudje opazimo zaloge bolj kot tokove in dotoke bolj kot odtoke.
- Zaloge ustvarjajo vztrajnost in zamike, dajejo pa tudi stabilnost in neodvisnost med procesi.
- Povratna zanka je sklenjena veriga: zaloga → odločitev ali pravilo → tok → ista zaloga.
- Uravnoteževalne zanke zasledujejo cilj in stabilizirajo. Krepilne zanke se same množijo in destabilizirajo. Obe sta povsod in obe sta potrebni.
- Čas podvojitve krepilne zanke ≈ 70 ÷ stopnja rasti v % (**pravilo 70**).

## Pojmi

| Pojem | V eni vrstici |
|---|---|
| [[study/thinking-in-systems-a-primer/concepts/system\|Sistem]] | Povezani elementi, smiselno organizirani, ki nekaj dosegajo |
| [[study/thinking-in-systems-a-primer/concepts/elements\|Elementi]] | Vidni deli, in za vedenje najmanj odločilni |
| [[study/thinking-in-systems-a-primer/concepts/interconnections\|Povezave]] | Odnosi, pogosto tokovi informacij, ki držijo elemente skupaj |
| [[study/thinking-in-systems-a-primer/concepts/purpose\|Namen (funkcija)]] | Kar sistem dejansko počne, razbrano iz njegovega vedenja |
| [[study/thinking-in-systems-a-primer/concepts/stock\|Zaloga]] | Nakopičena količina, ki bi jo lahko preštel v danem trenutku |
| [[study/thinking-in-systems-a-primer/concepts/flow\|Tok]] | Hitrost spreminjanja zaloge |
| [[study/thinking-in-systems-a-primer/concepts/dynamic-equilibrium\|Dinamično ravnovesje]] | Dotok = odtok, zato zaloga miruje, medtem ko se stvari premikajo |
| [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers\|Zaloge kot blažilniki]] | Zaloge ločijo tokove in vpijajo pretrese |
| [[study/thinking-in-systems-a-primer/concepts/feedback-loop\|Povratna zanka]] | Zaloga, ki vpliva na lastne tokove |
| [[study/thinking-in-systems-a-primer/concepts/balancing-loop\|Uravnoteževalna zanka]] | Povratna zveza, ki zasleduje cilj in stabilizira (B) |
| [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop\|Krepilna zanka]] | Samoojačujoča povratna zveza (R): rast ali zlom |
| [[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph\|Graf vedenja skozi čas]] | Orodje, s katerim vidimo vzorec sistema |

Simulacije: [Kad](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/bathtub) · [Termostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat) · [Prebivalstvo](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/population)

## Na kaj biti pozoren pri ponovnem branju

- **Vrstni red pomembnosti: elementi < povezave < namen.** Napoveduje točke vzvoda iz 6. poglavja, kjer so parametri (elementi) najnižje, cilji in paradigme pa najvišje. 1. in 6. poglavje beri kot dva konca istega argumenta.
- **Kako pogosto Meadows uporablja vsakdanje predmete** (kad, skodelica kave, varčevalni račun). Vsakdanjost je namerna: ko enkrat vidiš kad, jo vidiš v CO₂, dolgu in zalogah blaga.
- **Informacija kot tok, ki ni snoven.** Povratne zanke v tem poglavju tečejo prek informacij o zalogi (odčitek termostata, stanje na računu). V poznejših poglavjih so manjkajoče ali zakasnjene informacije vir večine težav.
- **»Obe zanki sta dobri.«** Meadows ne predstavi uravnoteževalnih zank kot dobrih in krepilnih kot slabih. Učenje, obrestovanje prihrankov in zaupanje so krepilne zanke, ki si jih želiš.

## Vprašanja za samopreverjanje

> [!question]- Zakaj so elementi za vedenje sistema najmanj pomembni?
> Lahko zamenjaš vse elemente (igralce, zaposlene, celice) in sistem se pogosto vede enako, ker vedenje izvira iz povezav in namena. Spremeni pravila ali cilj in vedenje se spremeni tudi z istimi elementi.

> [!question]- Podjetje pravi, da je njegov namen zadovoljstvo strank, nagrajuje pa le četrtletno prodajo. Kaj je sistemsko gledano njegov namen?
> Četrtletna prodaja. Namen beremo iz vedenja, vedenje pa sledi spodbudam in povratnim zvezam, ne izjavam o poslanstvu.

> [!question]- V kadi želiš več vode. Navedi oba načina in povej, na katerega ljudje običajno pozabijo.
> Povečaš dotok ali zmanjšaš odtok. Na odtok običajno pozabimo.

> [!question]- Skodelica kave se ohlaja, ledena kava se segreva. Katera vrsta zanke je to in kakšen je njen cilj?
> Uravnoteževalna zanka s ciljem sobne temperature. Večja ko je vrzel, hitrejši je tok, ki jo zapira, zato se približevanje upočasnjuje, ko se bliža cilju.

> [!question]- Nekaj raste 7 % na leto. Približno koliko časa potrebuje za podvojitev in zakaj je to pomembno?
> Približno 10 let (70 ÷ 7). Eksponentna rast je sprva videti počasna, nato eksplodira. Vsaka podvojitev doda toliko kot vsa prejšnja rast skupaj.

## Zanesljivost

**Visoka.** To je najbolj eksplicitno in najbolj znano poglavje knjige.

> [!warning] ⚠️ Preveri v knjigi
> - Naslovi razdelkov: mislim, da vključujejo »More Than the Sum of Its Parts«, »Look Beyond the Players to the Rules of the Game«, »Bathtubs 101« ter razdelke o uravnoteževalni in krepilni povratni zvezi.
> - Ali je pravilo 70 uvedeno tu ali v 2. poglavju.
> - Primeri, ki jih Meadows uporabi za elemente/povezave/namen (mislim, da nogometna ekipa, drevo ter univerza ali prebavni sistem).
