---
type: "leverage-point"
title: "11. Blažilniki"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "sl"
confidence: "high"
tags: ["tocka-vzvoda", "parametri", "zaloge"]
updated: "2026-12-14"
---
# 11. Blažilniki: velikost stabilizirajočih zalog glede na njihove tokove

> [!abstract] Kaj je
> **Blažilnik** (*buffer*) je zaloga, ki je velika v primerjavi s tokovi vanjo in iz nje, zato vsrka nihanja: jezero v primerjavi z reko, varčevalni račun v primerjavi z mesečno porabo, zaloga v skladišču v primerjavi z dnevno prodajo. Sprememba velikosti blažilnikov lahko sistem stabilizira ali destabilizira, a blažilniki so običajno fizični in jih je težko spremeniti.

## Preprosto povedano

Velik bančni račun ti pomaga prebroditi izgubo službe; majhen isti dogodek spremeni v krizo. Veliko skladišče trgovini omogoči, da preživi zamujeno dobavo; veriga »ravno ob pravem času« se ustavi, ko zamudi en tovornjak. Veliko jezero ohranja reko tekočo skozi sušo. Večji ko je blažilnik glede na tokove, stabilnejši je sistem.

Zakaj torej to ni močna točka vzvoda? Ker so veliki blažilniki **dragi** (denar, prostor, material, ki leži neuporabljen) in **počasni za gradnjo ali spremembo**. Prevelik blažilnik pa sistem naredi tog in počasen v odzivu: zaloga, ki leži, stane in lahko skriva težave.

## Zakaj je na tem mestu seznama

- Blažilniki so resnični **stabilizatorji**, zato so nad golimi številkami.
- A običajno so **fizične zaloge** (zbiralniki, zaloge, rezerve), ki se spreminjajo le počasi in s stroški.
- Obstaja kompromis med **stabilnostjo in učinkovitostjo**: vitki sistemi delujejo poceni, dokler se ne zlomijo.

## Primeri

| Področje | Blažilnik | Premajhen | Prevelik |
|---|---|---|---|
| **Osebno** | Rezerva za nujne primere; zaloga spanja | vsako presenečenje je kriza | denar, ki bi lahko delal, leži |
| **Delo** | Časovna rezerva v urniku | vsaka zamuda se razširi | Parkinsonov zakon: delo se razširi na ves čas |
| **Družba** | Žitne rezerve; zmogljivost bolnišničnih postelj | pomanjkanje ob prvem šoku | drago v normalnih časih |
| **Okolje** | Jezera, vodonosniki, organska snov v prsti | suše udarijo takoj | (redko prevelik) |
| **Tehnologija** | Čakalne vrste, rezervni strežniki, bazeni povezav | izpadi ob konicah obremenitve | zapravljena zmogljivost, skrita zakasnitev |

## Pasti

- **Optimizacija, ki odstrani blažilnike.** »Ravno ob pravem času« in »vitkost« odstranita blažilnike zaradi učinkovitosti, sistem pa postane krhek. Šoki v dobavnih verigah med pandemijo 2020–21 so pogosto obravnavan primer. *(ozadje)*
- **Blažilniki kot izgovor.** Velik blažilnik lahko skrije strukturni problem (puščajoča cev, ki polni velik rezervoar, še vedno pušča).

## Poglobljeno

**Odpornost proti učinkovitosti.** Blažilniki so eden glavnih virov [[study/thinking-in-systems-a-primer/concepts/resilience|odpornosti]]. Ekologi in inženirji opisujejo isti kompromis: redundanca in rezerve so v normalnih časih videti potratne, v nenormalnih pa se izkažejo za nujne. *(ozadje)*

**Blažilniki in zamiki skupaj.** V modelu zalog blažilnik (zaloga avtomobilov) deluje skupaj z zamiki: večji blažilnik da več časa za odziv, kar prodajalcu omogoči blažji odziv in duši nihanje. *(ozadje)*

**V tej knjižnici** *(Claudove povezave)*: [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane): celice vzdržujejo kemične gradiente in zaloge ATP kot blažilnike proti nihanjem v oskrbi z energijo. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): nestrukturirana igra in samostojnost kot psihološki blažilnik, zgrajen v otroštvu, proti poznejšemu stresu.

## Povezave

[Raziskovalec točk vzvoda](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers|Zaloge kot blažilniki]] · [[study/thinking-in-systems-a-primer/concepts/resilience|Odpornost]] · [[study/thinking-in-systems-a-primer/leverage/lp-12-numbers|#12 Številke]] · [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures|#10 Struktura zalog in tokov]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points|6. pogl.]]

## Vprašanja za priklic

> [!question]- Kaj naredi zalogo za blažilnik?
> Da je velika glede na svoje tokove, zato vsrka nihanja.

> [!question]- Zakaj je sprememba blažilnikov le zmeren vzvod?
> Blažilniki so običajno fizični, počasni in dragi za spreminjanje, prevelik blažilnik pa sistem naredi togega.

## Zanesljivost

**Visoka.**

> [!warning] ⚠️ Preveri v knjigi
> - Meadowsini primeri (mislim: jezero proti reki in zaloge »ravno ob pravem času«). Preveri.
