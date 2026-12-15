---
type: "concept"
title: "Naravne frekvence"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["pojem", "gigerenzer", "sporočanje-tveganja", "bayes"]
updated: "2026-12-15"
---
# Naravne frekvence

## Opredelitev

**Naravne frekvence** (*natural frequencies*) verjetnostne informacije predstavijo kot **števila iz ene referenčne populacije**, v vrstnem redu, kot bi jih doživeli: »Od 1.000 žensk jih ima 10 raka dojke. Od teh 10 jih ima 9 pozitiven test. Od 990 brez raka jih ima pozitiven test tudi 89.« Primerjaj ista dejstva kot **pogojne verjetnosti**: »razširjenost 1 %, občutljivost 90 %, delež lažno pozitivnih 9 %«.

## Zakaj delujejo

S frekvencami se Bayesovo pravilo skrči na štetje: pozitivnih = 9 + 89 = 98; delež z rakom = 9 / 98 ≈ 9 %. Osnovna verjetnost je vgrajena v števila, zato je ni mogoče zanemariti. Z odstotki moraš v glavi množiti in normalizirati, osnovna verjetnost pa zlahka izpade.

V poskusih Gigerenzerja in Hoffragea (1995) se je delež pravilnih bayesovskih odgovorov dvignil s približno 16 % pri verjetnostih na okoli 46 % pri naravnih frekvencah; v poznejših raziskavah z zdravniki s približno 20 % na približno 80 %. *(ozadje)*

Preizkusi z orodjem:

> [!sim] bayes

## V knjigi

Pinker naravne frekvence uporabi kot dokaz, da um **pri bayesovskem sklepanju ni brezupen**: razvili smo se za sledenje dogodkom, ne abstraktnim verjetnostim posameznih dogodkov, kar je primer [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/ecological-rationality|ekološke racionalnosti]]. Izpelje tudi praktični nauk: zdravniki, sodišča in novinarji naj tveganje sporočajo s frekvencami. *(⚠️ preveri številke, ki jih navaja Pinker)*

## Praktična raba

- **Zdravstveno tveganje**: »Od 1.000 ljudi, ki jemljejo to zdravilo, jih bo imelo 3 stranski učinek, brez njega 1« je boljše od »zdravilo potroji tveganje«.
- **Relativno proti absolutnemu tveganju**: »50-odstotno povečanje« z 2 na 3 od 10.000 je en dodaten primer na 10.000; frekvenčni zapis to razkrije.
- **Mreže ikon** (mreže ljudi, kot v orodju) so slikovna različica.

## Pogosti nesporazumi

- **»Frekvence in verjetnosti so matematično različne.«** So enakovredne; razlika je psihološka.
- **»Pomaga kakršnokoli štetje.«** Biti morajo *naravne*, iz ene populacije, razdeljene po vrsti. Normalizirane frekvence (»9 od 10 bolnih in 9 od 100 zdravih«) težavo vrnejo.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect|zanemarjanje osnovne verjetnosti]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy|zmota konjunkcije]] (tudi njo frekvence zmanjšajo).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows|informacijski tokovi]]: ista informacija v boljši obliki spremeni vedenje. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/05-beliefs-and-evidence|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj so naravne frekvence?
> Števila iz ene referenčne populacije, razdeljena v vrstnem redu izkušnje (npr. 10 od 1.000 je bolnih; 9 od teh 10 ima pozitiven test; 89 od 990 zdravih ima pozitiven test).

> [!question]- Zakaj olajšajo bayesovske probleme?
> Osnovna verjetnost je vgrajena v števila, zato je odgovor preprosto razmerje števil.

> [!question]- Zakaj je »zdravilo podvoji tveganje« lahko zavajajoče?
> To je relativno tveganje; če gre absolutno tveganje z 1 na 2 od 10.000, je dejanska sprememba drobna.

## Zanesljivost

**Visoka** za raziskave; preveri Pinkerjeve številke.

> [!warning] ⚠️ Preveri v knjigi
> - Odstotke iz poskusov z verjetnostmi in frekvencami, ki jih navaja Pinker.
