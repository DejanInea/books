---
type: "leverage-point"
title: "8. Uravnoteževalne zanke"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["tocka-vzvoda", "povratne-zanke", "uravnotezevalna-zanka"]
updated: "2026-12-14"
---
# 8. Uravnoteževalne zanke: moč povratnih zank glede na vplive, ki jih poskušajo popraviti

> [!abstract] Kaj je
> **Moč samopopravljalnih zank sistema** (*balancing feedback loops*): kako hitro in kako močno lahko zazna odklon in ga potisne nazaj, **v primerjavi z velikostjo motenj**, s katerimi se sooča. Okrepitev uravnoteževalne zanke ali ohranjanje zanke, ki se le redko uporablja, lahko drži sistem v varnih mejah.

## Preprosto povedano

Vsak sistem, ki ostaja zdrav, ima uravnoteževalne zanke, ki tiho delajo: uravnavanje telesne temperature, tržna cena, ki zraste, ko blaga primanjkuje, volitve, ki odstranijo slabo vlado, časopis, ki razkrije korupcijo, gasilci, ki čakajo v domu. Njihova moč se mora ujemati z velikostjo sil, s katerimi se spopadajo. Termostat s šibko pečjo pozimi ne more ogreti prepišne hiše.

Meadowsina najostrejša poanta: **zanke za nujne primere** so večino časa videti nekoristne, zato jih najprej ukinejo. Gasilci večino dni »ne delajo nič«; poplavna ravnica »zapravlja« zemljo; svobodni tisk »le dela težave«. Odstrani jih in sistem deluje dobro, do dneva, ko ne.

Še en pomemben primer: ko človeški vpliv na sistem raste (več onesnaženja, več izkoriščanja, bolj zgoščena moč), morajo rasti tudi uravnoteževalne zanke, ki so ga držale v mejah, sicer jih ta preplavi.

## Zakaj je na tem mestu seznama

- Deluje na **same zanke**, ne na številke, blažilnike ali napeljavo.
- Močne uravnoteževalne zanke držijo sisteme v varnih mejah ne glede na parametre.
- A sistem lahko držijo le pri njegovem trenutnem cilju, zato so cilji (#3) in pravila (#5) višje.

## Primeri

| Področje | Uravnoteževalna zanka | Kako jo okrepiti |
|---|---|---|
| **Osebno** | Opaziti utrujenost in počivati | redni pregledi počutja; prijatelj, ki ti pove, ko pretiravaš |
| **Delo** | Retrospektive, nadzor kakovosti | poskrbeti, da njihove ugotovitve dejansko spremenijo delo |
| **Družba** | Svobodni tisk, sodišča, volitve, žvižgači | zakoni o zaščiti; dostop do informacij javnega značaja |
| **Okolje** | Okoljski davki, ki rastejo s škodo | cene, ki vključujejo resnične stroške |
| **Tehnologija** | Varovalke, omejevanje zahtev, povrnitev | samodejne in preizkušene, ne ročne in pozabljene |

## V modelih

Termostat: boljša izolacija naredi uravnoteževalno zanko peči močno **glede na** puščanje toplote, proti kateremu se bori, zato soba doseže skoraj natanko želeno temperaturo in tam ostane.

<!-- auto:bot:thermostat:insulated -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Termostat: dve tekmujoči uravnoteževalni zanki"
  x-axis "ure" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 20
  line [10, 14.1, 16, 16.8, 17.3, 17.4, 17.5, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6, 17.6]
  line [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18]
```

*Črte: modra = Temperatura sobe (°C) · oranžna = Nastavitev termostata (°C)*
<!-- /auto:bot:thermostat:insulated -->

> [!sim] thermostat
> Interaktivno: [Termostat](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/thermostat). Znižaj zunanjo temperaturo: v neki točki je zanka peči za motnjo prešibka.

## Pasti

- **Ukinjanje »neuporabljenih« zmogljivosti za nujne primere**, da bi prihranili.
- **Dopustiti, da motnja preraste popravek.** Cenovni signal trga deluje, dokler zunanji stroški (neplačani stroški) niso večji od plačanih.

## Poglobljeno

**Nujna raznolikost.** Zakon W. Rossa Ashbyja (1956): regulator mora imeti vsaj toliko raznolikosti kot motnje, ki jih mora vsrkati. To je kibernetska različica Meadowsine »moči glede na vplive«. *(ozadje)*

**Demokracija kot uravnoteževalna zanka.** Meadows našteje ustanove, kot so svobodni tisk, zakoni o dostopu do informacij, zaščita žvižgačev in reforma financiranja volilnih kampanj, kot uravnoteževalne zanke, ki brzdajo moč. *(⚠️ preveri njen točen seznam)*

**V tej knjižnici** *(Claudove povezave)*: [[books/1984|1984]] (Orwell) je svet, v katerem so odstranjene vse uravnoteževalne zanke nad močjo (tisk, sodišča, celo spomin). [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Barrett): alostaza možganov kot napovedna uravnoteževalna zanka, ki motnje predvidi, namesto da bi se le odzivala.

## Povezave

[Raziskovalec točk vzvoda](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/balancing-loop|Uravnoteževalna zanka]] · [[study/thinking-in-systems-a-primer/zoo/thermostat|Termostat]] · [[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops|#7 Krepilne zanke]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points|6. pogl.]]

## Vprašanja za priklic

> [!question]- Zakaj Meadows pravi »glede na vplive, ki jih poskušajo popraviti«?
> Uravnoteževalna zanka je ustrezna le, če je tako močna kot motnja; ko vplivi rastejo, mora rasti tudi zanka.

> [!question]- Zakaj so zanke za nujne primere še posebej ogrožene?
> Večino časa so videti nekoristne, zato jih ukinejo, da bi prihranili, do nujnega primera.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Njeni primeri (mislim: telesni sistemi za nujne primere, zasilno hlajenje jedrske elektrarne in demokratične ustanove). Preveri.
