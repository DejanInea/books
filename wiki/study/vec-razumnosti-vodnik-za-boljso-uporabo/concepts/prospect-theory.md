---
type: "concept"
title: "Teorija obetov"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["pojem", "kahneman-tversky", "nenaklonjenost-izgubi", "odločanje", "tveganje"]
updated: "2026-12-15"
---
# Teorija obetov

## Definicija

**Teorija obetov** (*prospect theory*; Kahneman in Tversky 1979, kumulativna različica 1992) opisuje, kako se ljudje *dejansko* odločajo pri tveganju. Od pričakovane koristi se razlikuje v štirih točkah:

1. **Referenčna točka.** Vrednotimo **spremembe** (dobičke in izgube) glede na izhodišče, ne končnega stanja.
2. **Nenaklonjenost izgubi** (*loss aversion*). Izguba boli približno **dvakrat** bolj, kot razveseli enak dobiček (λ ≈ 2,25).
3. **Padajoča občutljivost.** Funkcija vrednosti je konkavna za dobičke in **konveksna za izgube**: razlika med 100 in 200 € se zdi večja kot med 1.100 in 1.200 €, pri dobičkih in pri izgubah.
4. **Uteževanje verjetnosti.** Majhne verjetnosti **precenjujemo**, srednje in velike podcenjujemo; gotovost ima posebno težo.

V orodju: *v(x) = x^0,88* za dobičke, *v(x) = −2,25 · (−x)^0,88* za izgube; uteži *w(p) = pᵞ / (pᵞ + (1 − p)ᵞ)^(1/γ)* z γ = 0,61 za dobičke in 0,69 za izgube. Pri p = 0,1 % je utež 1,45 %, torej skoraj 15-krat več od verjetnosti.

> [!sim] risk

## Štirikratni vzorec

Teorija napove, kdaj bomo tveganju naklonjeni in kdaj ne. Številke so gotovinski ekvivalenti iz orodja (privzeti parametri):

| | Dobički | Izgube |
|---|---|---|
| **Velika verjetnost** | **nenaklonjenost tveganju**: ⅓ za rešenih 600 je vredna kot 174 gotovih (raje 200 zagotovo) | **iskanje tveganja**: ⅔ za 600 mrtvih je občutiti kot 313 gotovih (raje stava kot 400 zagotovo) |
| **Majhna verjetnost** | **iskanje tveganja**: 0,1 % za 10.000 € je vredno kot 81 € (srečka namesto 10 €) | **nenaklonjenost tveganju**: 0,1 % za izgubo 10.000 € boli kot −44 € (raje zavarovanje za 10 €) |

Met kovanca +150 / −100 ima pozitivno pričakovano vrednost (+25 €), a je po teoriji obetov vreden približno −15 €; večina ga zavrne. Brez nenaklonjenosti izgubi (λ = 1) ga teorija obetov sprejme.

## Kaj razloži *(ozadje)*

- **Učinek obdarovanja** (*endowment effect*): ko skodelico dobiš, zanjo zahtevaš približno dvakrat več, kot bi bil zanjo pripravljen plačati (Kahneman, Knetsch in Thaler 1990).
- **Pristranskost statusa quo**: sprememba pomeni nekaj izgub in nekaj dobičkov, izgube pa tehtajo več.
- **Učinek dispozicije**: vlagatelji predolgo držijo delnice v izgubi in prehitro prodajo dobičkonosne.
- **Uokvirjanje**: premik referenčne točke spremeni isti izid iz dobička v izgubo. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/framing-effect|učinek uokvirjanja]]

## Kritike in razprave

- **Kje je referenčna točka?** Status quo, pričakovanje, cilj? Teorija je tu ohlapna, kar ji omogoča, da pojasni preveč. Kőszegi in Rabin (2006) sta predlagala, da je referenčna točka **pričakovanje**.
- **Ali je nenaklonjenost izgubi tako splošna?** Gal in Rucker (2018) trdita, da je pri majhnih zneskih in brez čustvenega vložka pogosto ni; razprava je odprta. *(ozadje)*
- **Opis, ne norma.** Teorija obetov ne pravi, da je tako odločanje pametno; ravno nasprotno, pokaže, kje lahko isti človek z različnimi okviri sprejme neskladne odločitve.
- **Pinkerjev pogled**: nekaj tega je lahko prilagojeno svetu prednikov (izguba hrane je lahko pomenila smrt, dodaten obrok pa le malo boljše življenje). *(⚠️ preveri, ali Pinker ponudi to evolucijsko razlago)*

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility|pričakovana korist]] (normativna teorija), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/diminishing-marginal-utility|padajoča mejna korist]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/sunk-cost-fallacy|zmota utopljenih stroškov]] (izogibanje priznanju izgube), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic|hevristika razpoložljivosti]] (precenjevanje redkih, živih dogodkov).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance|drsenje k slabši uspešnosti]]: referenčna točka, ki se premika s preteklimi izidi, je ista mehanika, s katero cilj zdrsne navzdol. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/06-risk-and-reward|6. pogl.]]

## Vprašanja za priklic

> [!question]- Naštej štiri sestavine teorije obetov.
> Referenčna točka (vrednotimo spremembe), nenaklonjenost izgubi, padajoča občutljivost (konkavno za dobičke, konveksno za izgube), uteževanje verjetnosti (precenjevanje majhnih).

> [!question]- Kaj je štirikratni vzorec?
> Pri veliki verjetnosti smo nenaklonjeni tveganju za dobičke in naklonjeni za izgube; pri majhni verjetnosti obratno (srečke in zavarovanje).

> [!question]- Kolikšen je tipični koeficient nenaklonjenosti izgubi?
> Približno 2 (Tversky in Kahneman: 2,25).

> [!question]- Kaj je učinek obdarovanja?
> Za stvar, ki jo imamo, zahtevamo več, kot bi zanjo plačali, ker je oddaja izguba.

> [!question]- Zakaj ljudje zavrnejo met kovanca +150 / −100, čeprav ima pozitivno pričakovano vrednost?
> Zaradi nenaklonjenosti izgubi: izguba 100 tehta več kot dobiček 150.

## Zanesljivost

**Visoka** za teorijo in parametre; Pinkerjevo razlago preveri.

> [!warning] ⚠️ Preveri v knjigi
> - Ali Pinker teorijo obetov predstavi s tem imenom in z njenimi parametri.
> - Ali ponudi evolucijsko razlago nenaklonjenosti izgubi.
