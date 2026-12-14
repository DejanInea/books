---
type: "trap"
title: "Escalation"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "competition", "reinforcing-loop"]
updated: "2026-12-14"
---
# Escalation

> [!abstract] Definition
> When the state of one stock is set by trying to **surpass** the state of another stock, and vice versa, the two balancing loops join into one **reinforcing loop**. The result is exponential growth on both sides: an arms race, a price war, a shouting match, a bidding war. It goes on until one side collapses or something breaks.

## In plain language

Each side, taken alone, runs a perfectly sensible balancing loop: "I want to be a bit ahead of them. They've got more, so I'll add some." If only one side thinks like this, it settles a bit ahead of the other. If **both** do, every step one takes widens the other's gap, which triggers its step, which widens the first side's gap again. Two balancing loops, each aiming at a moving target set by the other, make one reinforcing loop.

The growth is exponential, so it accelerates, and it's very hard to stop from inside, because each side sees only the other's escalation and its own reasonable response. "We're just defending ourselves" is true on both sides.

## Why it matters

- Arms races, price wars, negative political campaigns, advertising wars, credential inflation, and the escalation of personal conflicts all share this structure.
- Escalation burns resources on both sides without changing their relative positions.
- It's a trap because it ends badly: in exhaustion, in one side's collapse, or in an accident.

## The way out (Meadows)

1. **Refuse to compete:** unilateral disarmament. One side deliberately aims lower than the other. Hard to do, but the reinforcing loop then turns downward and the race winds down from both sides.
2. **Negotiate a new system** with balancing loops that limit escalation: arms control treaties, agreed spending caps, rules of fair play.

## Diagram

```mermaid
flowchart LR
  A["Side A's stock<br/>(weapons, ad spend, price cuts)"] -->|"+"| TB["B's target<br/>(A × (1 + margin))"]
  TB -->|"+"| BB["B adds"]
  BB -->|"+"| B["Side B's stock"]
  B -->|"+"| TA["A's target<br/>(B × (1 + margin))"]
  TA -->|"+"| AB["A adds"]
  AB -->|"+ · R (escalation)"| A
  linkStyle 5 stroke:#c0632d,stroke-width:2px
```

*Reading it:* no "−" anywhere in the big loop, so it's reinforcing. Each side also has its own small balancing loop (the more A has, the smaller A's gap), but the target keeps moving away.

## Behavior over time

**Both want to be 10 % ahead:** exponential growth on both sides, from 100 to about 700 in 40 years. Their relative positions hardly change.

<!-- auto:bot:escalation:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Escalation: two sides trying to stay ahead"
  x-axis "years" [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40]
  y-axis "" 0 --> 800
  line [100, 106, 116, 128, 142, 157, 173, 191, 211, 233, 258, 285, 315, 348, 385, 425, 470, 519, 573, 634, 700]
  line [90, 104, 116, 128, 142, 157, 173, 191, 211, 233, 258, 285, 315, 348, 385, 425, 470, 519, 573, 634, 700]
```

*Lines: blue = Side A · orange = Side B*
<!-- /auto:bot:escalation:baseline -->

**Unilateral restraint (B aims 20 % *below* A):** the loop runs backward and both sides wind down.

<!-- auto:bot:escalation:unilateral -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Escalation: two sides trying to stay ahead"
  x-axis "years" [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40]
  y-axis "" 0 --> 100
  line [100, 96.2, 90.7, 85.3, 80.2, 75.4, 70.9, 66.6, 62.6, 58.8, 55.3, 52, 48.9, 45.9, 43.2, 40.6, 38.1, 35.8, 33.7, 31.7, 29.8]
  line [90, 82.7, 77.5, 72.8, 68.4, 64.3, 60.4, 56.8, 53.4, 50.2, 47.2, 44.3, 41.7, 39.2, 36.8, 34.6, 32.5, 30.6, 28.7, 27, 25.4]
```

*Lines: blue = Side A · orange = Side B*
<!-- /auto:bot:escalation:unilateral -->

**An agreement to parity (both margins 0):** the race stops where it is.

<!-- auto:bot:escalation:parity -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Escalation: two sides trying to stay ahead"
  x-axis "years" [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40]
  y-axis "" 0 --> 100
  line [100, 95.6, 95.1, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95]
  line [90, 94.4, 94.9, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95, 95]
```

*Lines: blue = Side A · orange = Side B*
<!-- /auto:bot:escalation:parity -->

> [!sim] escalation
> Interactive: [Escalation](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/escalation). Note how the speed of reaction changes only the pace, not the direction.

*Model note: each side adjusts toward the other's level × (1 + margin) over 2 years. The growth rate follows from the margins: with ±10 % it's about 5 % a year.*

## Examples

| Area | The two stocks | What escalates |
|---|---|---|
| **Everyday** | Two neighbours' music volume | louder and louder |
| **Personal / health** | An argument | harsher words on both sides |
| **Business / work** | Two firms' ad budgets or prices | spending up or prices down until margins vanish |
| **Environment** | Pesticides vs. pest resistance | stronger chemicals, more resistant pests |
| **Society** | Military arsenals; negative campaigning | arms race; ever nastier ads |
| **Technology** | Spam vs. filters; attacks vs. defences | an endless arms race |

## Common misunderstandings

- **"We have to keep up or we'll lose."** Sometimes true locally, but the race itself is the loss: both sides pay more for the same relative position.
- **"The other side started it."** In a reinforcing loop there's no meaningful first cause; both are keeping it going.
- **"Unilateral restraint is naive."** It's risky, but in the model it's the move that reverses the loop. Negotiated limits are the safer variant.

## Going deeper

**Richardson's arms-race model.** Lewis Fry Richardson (1930s) wrote the first mathematical model of arms races: each side's arms grow in proportion to the other's, minus a "fatigue" term for its own costs. If the reaction terms are stronger than the fatigue terms, the race grows without limit. Our model is a simple version of it. *(background)*

**The Red Queen.** In evolution, predators and prey, or parasites and hosts, escalate in the same way ("it takes all the running you can do to keep in the same place"). Pesticide and antibiotic resistance are human-made versions. *(background)*

**Tit-for-tat and de-escalation.** Charles Osgood's GRIT strategy (1962) proposed small, announced, unilateral concessions, continued if reciprocated, as a way out of the Cold War spiral: a practical form of Meadows' first way out. *(background)*

**In this library** *(Claude's connections)*: [[books/life-3-0-being-human-in|Life 3.0]] (Tegmark) treats an AI capability race between companies or states as an escalation trap and argues for agreements (Meadows' second way out). [[books/1984|1984]] (Orwell) imagines permanent, managed war as a stable state of escalation. [[books/the-laws-of-human-nature|The Laws of Human Nature]] (Greene): envy and grandiosity as the psychological fuel of personal escalation.

## Connections

[[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|Policy resistance]] · [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|Success to the successful]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 reinforcing loops]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5]]

## Recall questions

> [!question]- How do two balancing loops make a reinforcing loop?
> Each side's goal is set by the other's stock (plus a margin), so every correction by one side raises the other's goal.

> [!question]- Name Meadows' two ways out.
> Unilateral disarmament (refuse to compete) and negotiating a system with balancing loops that limit escalation.

> [!question]- In the model, what changes when both sides react faster?
> Only the pace of the race; its direction stays the same.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' examples: I believe the US–Soviet arms race and loud neighbours or advertising. Check.
