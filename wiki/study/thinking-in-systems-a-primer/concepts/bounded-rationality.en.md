---
type: "concept"
title: "Bounded rationality"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "en"
confidence: "high"
tags: ["bounded-rationality", "information", "decisions", "why-systems-surprise"]
updated: "2026-12-14"
---
# Bounded rationality

> [!abstract] Definition
> **Bounded rationality** (Herbert Simon's term) means that people make reasonable decisions **based on the information they have**, and that information is incomplete, delayed and local. Each actor in a system can behave sensibly from where they stand, and the system as a whole can still produce results that nobody wants. Meadows' conclusion: **change the structure and the information flows**, not the people.

## In plain language

Imagine a fisherman deciding whether to buy another boat. He sees his own catch, his own loan, his own family's needs. He doesn't see the total fish stock, the other fleets' investment plans, or the regeneration rate of the fishery. With what he knows, buying the boat is rational. Every fisherman makes the same rational decision, and the fishery collapses.

Simon showed that real decision-makers don't optimise: they **satisfice**, looking for an option that's good enough among the few they notice, using rules of thumb, with limited attention and limited time. Meadows adds the systems part: **where someone stands in the system determines what information they get**, and therefore what's rational for them. Put different people in the same place and they'll mostly behave the same way.

This is why blaming individuals rarely fixes a system. Replace a manager, a minister, a fisherman, and the successor, facing the same incentives and the same information, makes very similar choices. The leverage is in redesigning what people see and what they're rewarded for.

## Why it matters

- **It explains "irrational" collective outcomes** (the commons, arms races, bank runs, traffic jams) without assuming anyone is stupid or evil.
- **It shifts the question** from "who is to blame?" to "what information and incentives does this position give?"
- **It points to leverage:** better, faster, more complete information flows ([[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6]]) and better rules ([[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5]]).

## Diagram

The commons as bounded rationality: each herder sees the private gain immediately, while the shared loss reaches them weakly and late.

```mermaid
flowchart LR
  H["My herd"] -->|"+"| MY["My income<br/>(seen clearly, now)"]
  MY -->|"+ · R (my incentive)"| H
  H -->|"+"| TOT["Total grazing"]
  TOT -->|"−"| GR["Grass"]
  GR -->|"+ ‖ (shared, diluted 1/N)"| MY2["My yield per animal"]
  MY2 -->|"+ · B (weak, late)"| H
  linkStyle 1 stroke:#c0632d,stroke-width:2px
  linkStyle 5 stroke:#2f6f8f,stroke-width:2px
```

*Reading it:* the R loop (my herd → my income → my herd) is strong and immediate. The B loop (my herd → total grazing → grass → my yield → my herd) has one "−", so it's balancing, but it's shared among all herders and delayed, so each of them hardly feels it.

## Behavior over time

**Ten herders:** each sees only a tenth of the damage they cause. The herd overshoots and the pasture collapses.

<!-- auto:bot:commons:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedy of the commons: a shared pasture"
  x-axis "years" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 200
  line [100, 95.4, 89.4, 77.6, 52.2, 2.75, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [10, 20.5, 41.4, 81, 147, 199, 112, 61.2, 33.5, 18.3, 10, 5.48, 3, 1.64, 0.9, 0.49, 0.27, 0.15, 0.08, 0.04, 0.02]
```

*Lines: blue = Grass (% of capacity) · orange = Cattle (head)*
<!-- /auto:bot:commons:baseline -->

**One owner:** same pasture, same animals, but the decision-maker feels the whole loss. The herd settles below the carrying capacity. Same people, different information flow, different system.

<!-- auto:bot:commons:private -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedy of the commons: a shared pasture"
  x-axis "years" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 100
  line [100, 95.5, 90.7, 83.9, 76.2, 70.1, 67.6, 68.4, 70.4, 71.8, 72.2, 71.8, 71.3, 70.9, 70.9, 71, 71.2, 71.2, 71.2, 71.2, 71.2]
  line [10, 19.5, 34.2, 51.8, 65.2, 68.3, 63.8, 58.6, 55.9, 55.9, 57.3, 58.6, 59.3, 59.2, 58.8, 58.4, 58.3, 58.4, 58.5, 58.6, 58.6]
```

*Lines: blue = Grass (% of capacity) · orange = Cattle (head)*
<!-- /auto:bot:commons:private -->

> [!sim] commons
> Interactive: [Tragedy of the commons](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/commons). Change the number of herders and watch how the strength of the feedback each of them feels changes.

## Examples

| Area | What the actor sees | What they don't see | Result |
|---|---|---|---|
| **Everyday** | My commute is faster by car | everyone else concludes the same | traffic jams |
| **Personal / health** | This one dessert, this one evening on the phone | the cumulative pattern | habits nobody chose |
| **Business / work** | My department's targets | the costs pushed onto other departments | suboptimisation |
| **Environment** | My catch, my loan | total stock, regeneration | collapse of the fishery |
| **Society** | Depositors see a rumour | the bank is solvent if nobody runs | a bank run |
| **Technology** | My service retries on error | thousands of clients retry at once | retry storm, outage |

## Common misunderstandings

- **"Bounded rationality means people are irrational."** No: they're rational within the bounds of their information and position.
- **"Just educate people."** Knowledge helps less than redesigning the feedback: people respond to what they see *now* and what they're rewarded for.
- **"With perfect information, everything would be fine."** Information isn't enough if incentives point the other way. Information flows and rules have to work together.
- **"Then nobody is responsible."** Meadows doesn't excuse anyone; she says that responsibility includes designing the system so that sensible local choices add up.

## Going deeper

**Simon vs. economics.** Herbert Simon (Nobel prize in economics, 1978) argued against the "economic man" who knows everything and optimises perfectly. His alternative: decision-makers satisfice under limits of knowledge, computation and time. Meadows uses this to criticise the invisible-hand assumption that individual optimising automatically produces the common good. *(background)*

**Heuristics and biases.** Kahneman and Tversky later documented specific systematic deviations (anchoring, availability, loss aversion). Gerd Gigerenzer replies that simple heuristics often work well in the environments they evolved for: bounded rationality isn't just a flaw, it's an adaptation. The two camps disagree on how much to trust intuition, but both support Meadows' point that the information environment shapes the decision. *(background)*

**Meadows' "invisible foot".** Meadows' word play (close to): the invisible hand of individual self-interest can become an *invisible foot* that kicks the common good. *(⚠️ check whether this expression is in the book or in another of her texts)*

**In this library** *(Claude's connections)*: [[books/vec-razumnosti-vodnik-za-boljso-uporabo|Več razumnosti]] (Pinker): a whole book about rationality with tools (probability, Bayes, game theory) for widening the bounds, and an explanation of why rational individuals produce irrational collectives ("tragedy of the rationality commons"). [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): the scientist's mindset as a way to update a limited mental model. [[books/sest-klobukov-razmisljanja|Šest klobukov razmišljanja]] (de Bono): a deliberate tool for looking from several positions, to see what one position hides. [[books/governing-the-commons-the-evolution-of|Governing the Commons]] (Ostrom) shows real communities changing their information flows and rules so that local rationality adds up.

## Connections

[[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|Tragedy of the commons]] · [[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/concepts/boundaries.en|Boundaries]] · [[study/thinking-in-systems-a-primer/concepts/events-behavior-structure.en|Events, behavior, structure]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 information flows]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us.en|Ch. 4]]

## Recall questions

> [!question]- What does "satisficing" mean?
> Choosing the first option that's good enough among the ones you notice, instead of searching for the optimum.

> [!question]- Why does replacing a person rarely change the behavior of the system?
> The successor gets the same information and incentives from the same position and makes similar decisions.

> [!question]- In the commons model, what changes between the "10 herders" and "1 owner" scenarios?
> Only how strongly the decision-maker feels the shared loss (the information flow), and that alone turns collapse into a stable herd.

> [!question]- What two leverage points does bounded rationality point to?
> Information flows (#6) and rules or incentives (#5).

## Confidence

**High** for the concept and Simon's origin. **Medium** for details of how Meadows presents it (examples, order).

> [!warning] ⚠️ Check against the book
> - Which examples Meadows uses in this section (I believe the fishermen, and a businessman deciding on an investment).
> - Whether the "invisible foot" wording is hers in this book.
