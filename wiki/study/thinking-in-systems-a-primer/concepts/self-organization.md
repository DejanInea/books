---
type: "concept"
title: "Samoorganizacija"
book: "thinking-in-systems-a-primer"
chapter: 3
lang: "sl"
confidence: "high"
tags: ["samoorganizacija", "emergenca", "zakaj-sistemi-delujejo"]
updated: "2026-12-14"
---
# Samoorganizacija

> [!abstract] Definicija
> **Samoorganizacija** (*self-organization*) je zmožnost sistema, da lastno strukturo naredi bolj kompleksno: da se uči, razvejuje, ustvarja nove elemente, povezave in zanke ter se razvija, ne da bi ga od zunaj urejal načrtovalec. Pogosto nastane iz **nekaj preprostih pravil**, ki se uporabljajo znova in znova.

## Preprosto povedano

Snežinka ni načrtovana. Molekule vode med zmrzovanjem sledijo preprostim fizikalnim pravilom in pojavijo se šesterosimetrični, neskončno raznoliki kristali. Oplojeno jajčece postane telo s stotinami vrst celic. Nekaj ljudi, ki trgujejo, postane trg s cenami, specialisti in ustanovami. Jezik, znanost, mesta in internet so vsi zrasli tako: končnega načrta ni narisal nihče.

Meadows o samoorganizaciji izpostavi dvoje. Prvič, **njeni viri so pogosto presenetljivo preprosti**: peščica pravil (v fraktalu, v genih organizma, v pravilih lastnine in menjave na trgu) lahko ustvari ogromno raznolikost. Drugič, **ustvarja raznolikost in nepredvidljivost**. Vnaprej ne moreš vedeti, kaj bo samoorganizirajoči se sistem ustvaril. Prav zato ogroža ljudi in organizacije, ki cenijo nadzor.

Zato samoorganizacijo pogosto zatiramo v imenu kratkoročne produktivnosti in stabilnosti: standardni postopki, enotni posevki, obvezne predloge, osrednje odobritve. Vsak naredi sistem bolj predvidljiv zdaj in manj sposoben prilagajanja pozneje. Spodbujanje zahteva **svobodo, eksperimentiranje in nekaj strpnosti do nereda**.

## Zakaj je pomembno

- **Je najgloblji vir odpornosti.** Sistem, ki lahko ustvari novo strukturo, se lahko odzove na motnje, ki jih nihče ni predvidel.
- **Pogosto je največji vzvod.** V 6. poglavju je moč dodajati, spreminjati ali razvijati strukturo sistema četrta od dvanajstih ([[study/thinking-in-systems-a-primer/leverage/lp-04-self-organization|#4 samoorganizacija]]): višje sta le cilji in paradigme.
- **Pojasni, zakaj nadzor od zgoraj razočara.** Nadomeščanje samoorganizacije z načrtovanjem deluje le, dokler načrtovalec predvidi vse.

## Diagram

Preprosta pravila → lokalne interakcije → nastali vzorci → nova struktura, ki spremeni interakcije. Zanka, zaradi katere je samoorganizacija kumulativna.

```mermaid
flowchart LR
  R["Preprosta pravila<br/>(geni, norme, zakoni, protokoli)"] --> I["Veliko lokalnih interakcij"]
  I -->|"+"| P["Nastali vzorci"]
  P -->|"+"| N["Nova struktura<br/>(specialisti, ustanove, orodja)"]
  N -->|"+ · R"| I
  V["Raznolikost in<br/>eksperimentiranje"] -->|"+"| N
  S["Selekcija:<br/>kar deluje, ostane"] -->|"+"| N
  linkStyle 3 stroke:#c0632d,stroke-width:2px
```

## Vedenje skozi čas

Samoorganizacija nima ene same krivulje. Tipični podpisi so **rast raznolikosti in kompleksnosti** (več vrst, več specializacij, več izdelkov), pogosto v **sunkih** po motnjah, ki odprejo prostor, in S-krivulje sprejemanja, ko se nova struktura širi in nasiči (glej [[study/thinking-in-systems-a-primer/zoo/shifting-dominance|premikanje prevlade zank]]).

## Primeri

| Področje | Samoorganizirajoči se sistem | Preprosta pravila | Kaj nastane |
|---|---|---|---|
| **Vsakdan** | Steze čez trato (»steze želja«) | hodi po najkrajši udobni poti | mreža, ki dejanski rabi ustreza bolje od načrtovanih poti |
| **Osebno** | Učenje veščine | vaja, povratna informacija, prilagoditev | novi sklopi, bližnjice, intuicija |
| **Posel / delo** | Ekipa brez togih vlog | skupni cilj, odprte informacije | vloge in rutine, ki ustrezajo delu |
| **Okolje** | Ekosistem po motnji | razmnoževanje, tekmovanje, mutacije | sukcesija, raznolikost, nove niše |
| **Družba** | Mesto | lastnina, trgovina, gradbeni predpisi | soseske, specializirane četrti |
| **Tehnologija** | Odprtokodna programska oprema, splet | licenca, odprti protokoli | ekosistemi, ki jih ni načrtoval nihče |

## Pogosti nesporazumi

- **»Samoorganizirano pomeni neorganizirano.«** Samoorganizirani sistemi so zelo urejeni; red jim le ni vsiljen od zunaj.
- **»Samoorganizacija je vedno dobra.«** Rak, organizirani kriminal in mreže dezinformacij se tudi samoorganizirajo. Lastnost je močna, ne krepostna.
- **»Na samoorganizirajoči se sistem ne moreš vplivati.«** Lahko, večinoma s postavljanjem preprostih pravil in pogojev za raznolikost in selekcijo, ne z načrtovanjem izidov.

## Poglobljeno

**Znanost o kompleksnosti.** Od 1980-ih Inštitut Santa Fe in drugi samoorganizacijo preučujejo formalno: celični avtomati (Conwayeva igra življenja, Wolfram), Kauffmanov »red zastonj« v genskih mrežah, Prigoginove disipativne strukture daleč od termodinamskega ravnovesja. Vsem je skupna Meadowsina poanta, da bogata struktura lahko nastane iz preprostih lokalnih pravil in toka energije. *(ozadje)*

**Hayek in trg kot samoorganizacija.** Friedrich Hayek je trge opisal kot »spontani red«: cene prenašajo informacije, ki jih noben načrtovalec ne bi mogel zbrati. To je argument za samoorganizacijo s politične desnice, Meadows pa ga poda z ekološkega zornega kota. Oba svarita pred osrednjim načrtovanjem kompleksnih sistemov, z različnimi sklepi o regulaciji. *(ozadje, Claudova primerjava)*

**Selekcija je druga polovica.** Raznolikost brez selekcije je šum. Samoorganizirajoči se sistemi potrebujejo način, da tisto, kar deluje, ostane: naravno selekcijo, tržno tekmovanje, strokovno recenzijo. Ko je selekcija šibka ali nagrajuje napačno, lahko samoorganizacija zdrsne v škodljivo strukturo. *(Claudova sinteza)*

**V tej knjižnici** *(Claudove povezave)*: [[books/livewired-the-inside-story-of-the|Livewired]] (Eagleman) je v bistvu knjiga o samoorganizirajočem se sistemu: možgani se na novo povežejo, da ustrezajo vhodom, ki jih dobijo. [[books/life-as-no-one-knows-it|Life as No One Knows It]] (Walker) predlaga »teorijo sestavljanja« (*assembly theory*) za merjenje, kako selekcija gradi kompleksne objekte, fiziko samoorganizacije. [[books/izvirnost-kako-nekonformisti-spreminjajo-svet|Izvirnost]] (Grant) trdi, da organizacije potrebujejo nekonformiste, raznolikost, s katero se samoorganizacija hrani. [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber in Wengrow) kaže zgodnje družbe, ki so preizkušale zelo različne družbene ureditve, samoorganizacijo na ravni celih družb.

## Povezave

[[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/concepts/hierarchy|Hierarhija]] · [[study/thinking-in-systems-a-primer/concepts/system|Sistem]] (emergenca) · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop|Krepilna zanka]] · [[study/thinking-in-systems-a-primer/leverage/lp-04-self-organization|#4 samoorganizacija]] · [[study/thinking-in-systems-a-primer/wisdoms/celebrate-complexity|Slavi kompleksnost]] · [[study/thinking-in-systems-a-primer/chapters/03-why-systems-work-so-well|3. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj samoorganizacija potrebuje, da cveti?
> Svobodo za raznolikost in eksperimentiranje, nekaj strpnosti do nereda in način, da tisto, kar deluje, ostane (selekcijo).

> [!question]- Zakaj samoorganizacijo pogosto zatiramo?
> Ustvarja nepredvidljive, raznolike izide, ki so v nasprotju z nadzorom, standardizacijo in kratkoročno produktivnostjo.

> [!question]- Navedi primer preprostih pravil, ki ustvarijo kompleksno strukturo.
> Snežinka (fizika zmrzovanja vode), organizem (genom), mesto (pravila lastnine in trgovine), splet (odprti protokoli).

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri: mislim, da uporabi snežinko, Kochovo snežinko ali druge fraktale in razvoj zarodka; preveri, katere.
> - Njeno točno ubeseditev trditve, da lahko nekaj preprostih organizacijskih načel ustvari divje raznolike strukture.
