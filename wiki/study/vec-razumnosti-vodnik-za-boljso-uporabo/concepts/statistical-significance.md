---
type: "concept"
title: "Statistična značilnost"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 7
lang: "sl"
confidence: "medium"
tags: ["pojem", "statistika", "p-vrednost", "kriza-ponovljivosti"]
updated: "2026-12-15"
---
# Statistična značilnost

## Definicija

Rezultat je **statistično značilen** (*statistically significant*), ko je **p-vrednost** manjša od vnaprej izbrane meje *α* (običajno 0,05). **p-vrednost** je verjetnost, da bi dobili tako skrajne ali še bolj skrajne podatke, *če bi bila ničelna domneva resnična* (npr. »zdravilo nima učinka«).

V simbolih: *p = P(tako skrajni podatki | H₀)*. **Ni** pa *P(H₀ | podatki)*.

## Isti okvir kot zaznavanje signala

Neyman in Pearson sta testiranje zasnovala kot pravilo odločanja z dvema vrstama napak:

| | Zavrneš H₀ (»učinek je«) | Ne zavrneš H₀ |
|---|---|---|
| **Učinek je** | zadetek (moč, 1 − β) | napaka II. vrste (β) |
| **Učinka ni** | napaka I. vrste (α) | pravilna zavrnitev |

*α* je dovoljen delež lažnih alarmov, **moč** je delež zadetkov. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection|zaznavanje signala]]

## Zakaj značilen rezultat pogosto ni resničen

Ker test ne pozna **osnovne verjetnosti**, da je preizkušena domneva resnična. Če preizkusimo veliko domnev, od katerih je resnična le desetina, je delež resničnih med »značilnimi« izidi:

| Delež resničnih domnev | Moč | Delež resničnih med značilnimi (α = 0,05) |
|---|---|---|
| 50 % | 80 % | 94 % |
| 10 % | 80 % | 64 % |
| 10 % | 35 % | 44 % |
| 1 % | 80 % | 14 % |

To je jedro Ioannidisovega članka *Zakaj je večina objavljenih ugotovitev napačnih* (2005). Moč okoli 35 % ni redkost v psihologiji z majhnimi vzorci. *(ozadje)* → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect|zanemarjanje osnovne verjetnosti]]

Še ostrejše: tudi pri apriorni verjetnosti 50 % rezultat s *p* = 0,05 pusti ničelni domnevi **vsaj okoli 29 %** posteriorne verjetnosti (Sellke, Bayarri in Berger 2001; meja −e·p·ln p). Pri *p* = 0,005 pade ta meja na približno 7 %. Zato so nekateri predlagali strožjo mejo 0,005. *(ozadje)*

## Kako se značilnost zlorablja

- **p-hekanje** (*p-hacking*): preizkušaš veliko analiz, podskupin, izidov in poročaš o tisti, ki »uspe«. Pri 20 neodvisnih testih brez učinka je verjetnost vsaj enega značilnega izida 64 %. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter|teksaški ostrostrelec]]
- **Pristranskost objavljanja**: v revijah pristanejo značilni izidi, neznačilni v predalu.
- **Značilno ≠ pomembno**: pri ogromnem vzorcu je značilen tudi zanemarljiv učinek. Vedno vprašaj po **velikosti učinka** in intervalu zaupanja.
- **Neznačilno ≠ učinka ni**: pri majhni moči je zgrešitev verjetna.

## Kriza ponovljivosti

Poskus ponovitve 100 psiholoških študij (Open Science Collaboration 2015) je značilen izid dobil le v približno 36 % primerov. Odzivi: **predregistracija** analiz, večji vzorci, objavljanje podatkov, **registrirana poročila** (revija sprejme članek pred izidom). *(ozadje; ⚠️ preveri, kako to poveže Pinker)*

## Pogoste napake v razumevanju

- **»p = 0,05 pomeni 5 % verjetnost, da je rezultat naključje.«** Ne; to je verjetnost podatkov ob predpostavki naključja.
- **»p = 0,05 pomeni 95 % verjetnost, da se rezultat ponovi.«** Ne; verjetnost ponovitve je pogosto okoli 50 % ali manj.
- **»Neznačilen rezultat dokazuje, da učinka ni.«** Ne; odsotnost dokaza ni dokaz odsotnosti, posebej pri majhni moči.

## Povezave

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule|Bayesovo pravilo]] (kar p-vrednost ne da), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection|zaznavanje signala]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter|teksaški ostrostrelec]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness|naključnost]].
- [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): »razmišljaj kot znanstvenik« predpostavlja, da so znanstvene ugotovitve zanesljive, kriza ponovljivosti pa pokaže, kje niso. *(Claudova povezava)*
- Poglavje: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/07-hits-and-false-alarms|7. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj je p-vrednost?
> Verjetnost tako skrajnih ali še bolj skrajnih podatkov ob predpostavki, da je ničelna domneva resnična.

> [!question]- Kaj sta napaki I. in II. vrste v jeziku zaznavanja signala?
> I. vrsta = lažni alarm (α); II. vrsta = zgrešitev (β); moč = delež zadetkov.

> [!question]- Če je resnična le desetina preizkušenih domnev in je moč 80 %, kolikšen delež značilnih izidov je resničen?
> Približno 64 %.

> [!question]- Kaj je p-hekanje?
> Preizkušanje mnogih analiz in poročanje le o tistih, ki dajo p < 0,05.

> [!question]- Zakaj »značilno« ne pomeni »pomembno«?
> Ker je pri velikem vzorcu značilen tudi zanemarljivo majhen učinek; šteje velikost učinka.

## Zanesljivost

**Srednja.** Statistika je standardna; kje in kako jo Pinker obravnava, preveri.

> [!warning] ⚠️ Preveri v knjigi
> - Ali je statistična značilnost v 7. poglavju ali v 9. (korelacija in vzročnost).
> - Kako Pinker poveže napačno razlago p-vrednosti s krizo ponovljivosti.
