---
type: "trap"
title: "Success to the successful"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "competition", "inequality", "reinforcing-loop"]
updated: "2026-12-14"
---
# Success to the successful

> [!abstract] Definition
> When the winners of a competition are **rewarded with the means to win again**, a reinforcing loop sets in. If the winners can keep winning, they eventually take everything, and the losers are pushed out. Also called *competitive exclusion*.

## In plain language

Meadows uses the board game Monopoly as her illustration: everyone starts equal, but whoever gets ahead buys property, collects rent from the others, and uses the rent to buy more property. A small early lead, from luck as much as skill, grows into total control. The game always ends with one winner holding everything, and the rules guarantee it.

Real systems work the same way whenever success brings the resources for more success: a bigger company gets cheaper credit and better suppliers; a better-funded school attracts better teachers; a popular post gets shown to more people; a rich family's children get better education and contacts. Two competitors sharing a limited pool each run a reinforcing loop, and the loops are coupled: what one wins, the other loses.

The trap isn't that someone wins; it's that the **structure turns a small, possibly random, advantage into a permanent one** and removes the loser's chance to compete again.

## Why it matters

- It explains much of the persistence and growth of inequality between people, firms, regions and countries.
- It explains monopolies and "winner-take-all" markets, especially in network businesses.
- In ecology, it's the principle of **competitive exclusion**: two species competing for exactly the same niche can't coexist; one takes over.

## The way out (Meadows)

1. **Diversification:** the losers leave the game and start a new one, in a different niche (in ecology, species diversify to avoid competing for the same resource).
2. **Limit the winner's take:** antitrust laws, strictly limited advantage of winners.
3. **Level the playing field:** policies that give the losers the means to compete again: inheritance taxes, public education, support for the poorest, progressive taxation, rules that redistribute part of the winnings. Meadows notes that many societies (and traditional cultures) have such levelling mechanisms built in. *(⚠️ check her examples)*

## Diagram

```mermaid
flowchart LR
  RA["A's resources"] -->|"+"| SA["A's share of the rewards"]
  SA -->|"+ · R1"| RA
  SA -->|"−"| SB["B's share of the rewards"]
  SB -->|"+"| RB["B's resources"]
  RB -->|"− · R2"| SA
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 4 stroke:#c0632d,stroke-width:2px
```

*Reading it:* R1: A's resources → A's share → A's resources, no "−". R2: A's share → B's share (−) → B's resources (+) → A's share (−), two "−", also reinforcing. Both loops push in the same direction: once A is ahead, A gets further ahead **and** B falls further behind.

## Behavior over time

**The bigger one wins more (advantage 2), 55/45 start:** A takes almost everything; B is squeezed out.

<!-- auto:bot:success:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Success to the successful: two competitors, one prize"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 100
  line [55, 56.4, 58.1, 60.2, 62.8, 65.8, 69.2, 72.9, 76.6, 80.3, 83.6, 86.6, 89.2, 91.3, 93.1, 94.5, 95.7, 96.6, 97.3, 97.9, 98.4]
  line [45, 43.6, 41.9, 39.8, 37.2, 34.2, 30.8, 27.1, 23.4, 19.7, 16.4, 13.4, 10.8, 8.69, 6.92, 5.48, 4.33, 3.4, 2.67, 2.09, 1.64]
```

*Lines: blue = A's resources · orange = B's resources*
<!-- /auto:bot:success:baseline -->

**Rewards proportional to size (advantage 1):** the 55/45 split persists, but doesn't grow. The trap needs rewards that grow *faster* than size.

<!-- auto:bot:success:proportional -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Success to the successful: two competitors, one prize"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 60
  line [55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55, 55]
  line [45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45]
```

*Lines: blue = A's resources · orange = B's resources*
<!-- /auto:bot:success:proportional -->

**A levelling mechanism (60 % of rewards split equally):** the competitors converge.

<!-- auto:bot:success:levelling -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Success to the successful: two competitors, one prize"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 60
  line [55, 54.7, 54.5, 54.3, 54.1, 53.9, 53.7, 53.5, 53.3, 53.2, 53, 52.8, 52.7, 52.6, 52.4, 52.3, 52.2, 52.1, 52, 51.9, 51.8]
  line [45, 45.3, 45.5, 45.7, 45.9, 46.1, 46.3, 46.5, 46.7, 46.8, 47, 47.2, 47.3, 47.4, 47.6, 47.7, 47.8, 47.9, 48, 48.1, 48.2]
```

*Lines: blue = A's resources · orange = B's resources*
<!-- /auto:bot:success:levelling -->

> [!sim] success
> Interactive: [Success to the successful](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/success). Try a head start of only 51 %: the outcome is the same, just slower.

*Model note: each year a fixed reward (10) is split in proportion to resources raised to the power of "advantage"; resources depreciate 10 % a year. The levelling scenario needs more than half of the rewards shared equally to overcome advantage 2: below that, the winner still wins, though by less.*

## Examples

| Area | Competitors | What success buys |
|---|---|---|
| **Everyday** | Two cafés on a street | the busier one looks better, attracts more customers |
| **Personal / health** | Children in a class | early readers get more praise and practice, read more |
| **Business / work** | Firms in a network market | more users make the product more valuable, which brings more users |
| **Environment** | Species in the same niche | the faster-growing one takes the resource |
| **Society** | Rich and poor families | wealth buys education, contacts, capital |
| **Technology** | Content on a platform | popular posts get recommended, become more popular |

## Common misunderstandings

- **"The winners deserve it; they were better."** Sometimes, but in the model a 51/49 start, pure luck, gives the same result. The structure amplifies any initial difference.
- **"Free competition prevents monopoly."** Unrestricted competition with this structure *produces* monopoly; that's why markets need rules.
- **"Levelling kills the incentive."** Partial levelling keeps competition going (the losers can still play); what it removes is permanent exclusion.

## Going deeper

**The Matthew effect.** The sociologist Robert K. Merton (1968) named the effect after the Gospel ("to every one that hath shall be given"): well-known scientists get more credit for the same work than unknown ones. It has been found in citations, funding, school reading skills (Stanovich), and income. *(background)*

**Increasing returns and lock-in.** The economist W. Brian Arthur showed how markets with increasing returns (network effects, learning curves) lock in a winner that isn't necessarily the best technology, determined by early, small, often random events. *(background)*

**Preferential attachment.** In network science (Barabási–Albert, 1999), new nodes link preferentially to already well-connected ones. The result is "scale-free" networks with a few huge hubs: success to the successful as a law of network growth. *(background)*

**In this library** *(Claude's connections)*: [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber and Wengrow): many past societies deliberately maintained levelling mechanisms and moved between egalitarian and hierarchical arrangements; inequality is a structure, not destiny. [[books/the-great-transformation-the-political-and|The Great Transformation]] (Polanyi): the self-regulating market and society's protective counter-movement, a levelling loop. [[books/hidden-potential-the-science-of-achieving|Hidden Potential]] (Grant): how systems that give second chances (Finnish schools, for example) keep late bloomers in the game. [[books/steve-jobs|Steve Jobs]] (Isaacson): the iPod–iTunes–iPhone ecosystem as a deliberately built success-to-the-successful loop.

## Connections

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/traps/escalation.en|Escalation]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|Tragedy of the commons]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 reinforcing loops]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5 rules]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5]]

## Recall questions

> [!question]- What makes success self-reinforcing?
> Winning brings resources that increase the chance of winning again, while the loser's resources shrink.

> [!question]- Why does a tiny head start lead to the same outcome?
> The structure amplifies any difference; a smaller difference just takes longer to grow.

> [!question]- Name three of Meadows' ways out.
> Diversification (the loser plays a different game), limiting the winners' take (antitrust), and levelling the playing field (redistribution, public education, inheritance taxes).

## Confidence

**High** for the structure, Monopoly, competitive exclusion and the ways out.

> [!warning] ⚠️ Check against the book
> - Which levelling mechanisms Meadows lists as examples (I believe: inheritance taxes, public education, potlatch-like traditions). Check.
