---
type: "trap"
title: "Odpor proti ukrepom"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "sl"
confidence: "high"
tags: ["sistemska-past", "cilji", "popravki-ki-ne-delujejo"]
updated: "2026-12-14"
---
# Odpor proti ukrepom

> [!abstract] Definicija
> Ko več akterjev želi, da bi bila ista zaloga na **različni ravni**, vsak poganja uravnoteževalno zanko, ki vleče proti njegovemu cilju. Pritisk enega akterja naleti na močnejše pritiske drugih. Rezultat je sistem, zataknjen blizu tam, kjer je bil, z vse večjim trudom na vseh straneh: **odpor proti ukrepom** (*policy resistance*), popravki, ki ne delujejo.

## Preprosto povedano

Pomisli na zalogo, ki je pomembna več stranem: ponudba drog na ulici, cena kruha, število zaposlenih v podjetju, otrokova ura spanja. Vlada želi manj drog; uporabniki želijo dovolj; preprodajalci želijo prodajati; policija želi aretacije. Vsak akter opazuje zalogo, jo primerja s svojim ciljem in ukrepa glede na vrzel.

Ko vlada zaostri ukrepe, ponudba pade, cena zraste, preprodaja postane donosnejša, pridejo novi preprodajalci, uporabniki več kradejo, da plačajo, in zaloga se vrne. Vsak akter dela bolj, nič se ni spremenilo razen stroškov. Meadows temu reče **odpor proti ukrepom**: zdi se, da se sistem upira ukrepu, v resnici pa nazaj vlečejo uravnoteževalne zanke drugih akterjev.

Močneje kot vleče ena stran, močneje vlečejo druge. Trud se stopnjuje, zaloga pa se komaj premakne. Če nato najmočnejša stran nenadoma popusti, lahko zaloga močno zaniha v drugo smer.

## Zakaj je pomembno

- Pojasni, zakaj ukrepi tipa **»bolj se potrudi«** tako pogosto spodletijo: vojna proti drogam, nadzor cen, številne prepovedi, toga pravila v podjetjih.
- Razkrije **skriti strošek**: zataknjen sistem z velikim trudom na vseh straneh ni nevtralen; je drag in izčrpavajoč.
- Pokaže, da je vzvod v **ciljih** akterjev, ne v moči kateregakoli posameznega pritiska.

## Izhod (Meadows)

1. **Popusti.** Nehaj pritiskati. Trud drugih akterjev, ki je bil deloma odziv na tvojega, se prav tako sprosti. Zaloga se morda premakne manj, kot se je bilo bati, in vsi prihranijo energijo. Nato se pogovorite o ciljih vseh.
2. **Poišči nadrejene cilje.** Poišči cilj, ki si ga lahko delijo vsi akterji, da vlečejo v isto smer. Meadows primerja dva odziva na padajočo rodnost: romunsko prepoved splava in kontracepcije leta 1967, ki je rojstva za kratek čas močno dvignila (groba stopnja rodnosti se je v enem letu približno podvojila), nato pa so jo izničili nezakoniti splavi, zapuščeni otroci in sirotišnice; in Švedsko v tridesetih letih 20. stoletja, ki je za cilj postavila *vsak otrok zaželen in dobro oskrbovan* ter podprla družine, cilj, ki so ga ljudje lahko sprejeli. *(⚠️ preveri podrobnosti)*

## Diagram

Dve uravnoteževalni zanki okoli ene zaloge, s cilji, ki ne morejo biti hkrati izpolnjeni.

```mermaid
flowchart LR
  S["Stanje sistema<br/>(npr. ponudba drog)"] -->|"+"| G1["Vrzel za akterja 1<br/>(ponudba − cilj₁)"]
  G1 -->|"+"| A1["Trud akterja 1<br/>(pregon)"]
  A1 -->|"− · B1"| S
  S -->|"−"| G2["Vrzel za akterja 2<br/>(cilj₂ − ponudba)"]
  G2 -->|"+"| A2["Trud akterja 2<br/>(dobava, tihotapljenje)"]
  A2 -->|"+ · B2"| S
  linkStyle 2 stroke:#2f6f8f,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
```

*Branje:* vsaka zanka ima en »−«, zato sta obe uravnoteževalni, a uravnotežujeta proti **različnima ciljema**. Kar doseže ena, druga izniči.

## Vedenje skozi čas

Značilen vzorec (tu brez simulacije): zaloga ostaja približno ravna, trud vsakega akterja pa korak za korakom raste. Ko en akter nenadoma odneha, zaloga skoči proti cilju drugega akterja, zaradi česar se popuščanje pogosto zdi strašljivo.

## Primeri

| Področje | Zaloga | Akterji z različnimi cilji | Kaj se zgodi |
|---|---|---|---|
| **Vsakdan** | Otrokova ura spanja | starš proti otroku | več pogajanj, ista ura |
| **Osebno / zdravje** | Telesna teža | stroga dieta proti lakoti in presnovi | jo-jo učinek |
| **Posel / delo** | Število zaposlenih v oddelku | zamrznitev zaposlovanja proti potrebam vodij | pogodbeniki, preimenovana delovna mesta |
| **Okolje** | Ulov rib | kvote proti zmogljivosti flote | neprijavljen ulov, zavržki |
| **Družba** | Ponudba drog | policija proti preprodajalcem in uporabnikom | višje cene, več kriminala, ponudba podobna |
| **Tehnologija** | Programi, ki jih namestijo zaposleni | zaklepanje IT proti ljudem, ki potrebujejo orodja | »senčni IT« |

## Pogosti nesporazumi

- **»Potrebujejo samo strožje izvajanje.«** To poveča nasprotni trud drugih; rezultat je stopnjevanje, ne sprememba.
- **»Popustiti pomeni obupati.«** Je taktika: odstrani razlog za nasprotni pritisk drugih, da se lahko začne pogovor o ciljih.
- **»Odpor proti ukrepom pomeni, da so ljudje slabi.«** Vsak akter zasleduje cilj, ki je z njegovega položaja razumen (glej [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|omejeno racionalnost]]).

## Poglobljeno

**Forresterjev izvirni uvid.** Jay Forrester, Meadowsin učitelj, je v sedemdesetih trdil, da so kompleksni družbeni sistemi »protiintuitivni«: ukrepi pogosto spodletijo ali se obrnejo proti nam, ker se sistem prilagodi okoli njih. Odpor proti ukrepom je splošno ime za to. *(ozadje)*

**Nenamerne posledice, prohibicija.** Ameriška prepoved alkohola (1920–33) je šolski primer: poraba je sprva padla, nato so zrasli organizirani kriminal, tihotapljenje in nevaren doma kuhan alkohol, izvajanje se je stopnjevalo, dokler ukrepa niso opustili. *(ozadje)*

**Romunski primer** (Odlok 770, 1966). Rojstva so se leta 1967 približno podvojila, nato v naslednjih letih upadla, ko so ljudje našli poti okoli prepovedi; smrti mater zaradi nezakonitih splavov so močno narasle, mnogo otrok pa je končalo v državnih sirotišnicah. *(ozadje; točne številke ⚠️)*

**V tej knjižnici** *(Claudove povezave)*: [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott): visokomodernistični načrti spodletijo, ker jih lokalni akterji z lastnimi cilji in znanjem tiho zaobidejo. [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke): telesna uravnoteževalna zanka, ki se upre vsakemu odmerku, je odpor proti ukrepom znotraj ene osebe. [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): pritiskanje na ljudi z argumenti jih pogosto utrdi; poslušanje (popuščanje) spremeni več mnenj.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality|Omejena racionalnost]] · [[study/thinking-in-systems-a-primer/traps/escalation|Stopnjevanje]] · [[study/thinking-in-systems-a-primer/traps/rule-beating|Izigravanje pravil]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals|#3 cilji]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities|5. pogl.]]

## Vprašanja za priklic

> [!question]- Kakšna je struktura odpora proti ukrepom?
> Več uravnoteževalnih zank okoli iste zaloge, vsaka vleče proti drugemu cilju.

> [!question]- Zakaj večji trud enega akterja redko pomaga?
> Vrzeli drugih se povečajo, zato močneje vlečejo nazaj; trud se stopnjuje, zaloga se komaj premakne.

> [!question]- Katera sta Meadowsina izhoda?
> Popusti (nehaj pritiskati, da se lahko sprostijo tudi drugi) in poišči nadrejeni cilj, ki si ga delijo vsi akterji.

## Zanesljivost

**Visoka** za strukturo in izhode. **Srednja** za podrobnosti romunskega in švedskega primera.

> [!warning] ⚠️ Preveri v knjigi
> - Romunski odlok je iz leta 1966, uporabljen od 1967. Preveri, kako Meadows opiše velikost in trajanje porasta rojstev.
> - Preveri, ali je švedski primer v tem razdelku in kako opiše njegov cilj.
