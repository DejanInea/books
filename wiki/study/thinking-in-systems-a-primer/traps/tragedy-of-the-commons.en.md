---
type: "trap"
title: "Tragedy of the commons"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "shared-resource"]
updated: "2026-12-14"
---
# Tragedy of the commons

> [!abstract] Definition
> When a resource is shared, each user gets the **whole benefit** of taking a bit more but bears only a **small share of the cost** of wearing the resource down. So use keeps growing until the resource is degraded or destroyed.

## In plain language

Picture a pasture open to every herder in the village. Adding one more cow gives *you* all the milk and all the profit. The extra grazing it causes is shared by *everyone*. For each herder, adding a cow looks like a good deal. When every herder makes the same sensible decision, the pasture is overgrazed, the grass fails, and every herd suffers.

The structure has three parts:
1. **A shared resource.** It can be a source, such as grass, fish or groundwater. It can also be a sink, such as the atmosphere or a river that absorbs waste.
2. **Users who grow.** Each user runs a [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing loop]]: more use brings more income, which brings more capacity for use.
3. **A weak, late signal from the resource.** The [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|balancing loop]] that should slow use down runs through the state of the resource. It is diluted, because each user feels only 1/N of the damage, and often [[study/thinking-in-systems-a-primer/concepts/delays.en|delayed]], because the decline shows only after the damage is done.

The tragedy isn't that people are wicked. It's that [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|bounded rationality]] works perfectly at the level of each user and fails at the level of the whole.

## Why it matters

Many of the most important resources are commons: fisheries, forests, the climate, clean air, a city's roads at rush hour, a team's shared time, the attention of open-source maintainers. If you see the structure, you stop blaming individuals and start fixing the **feedback**.

## The way out (Meadows)

The trap is escaped by **restoring or strengthening the missing feedback** from the resource's condition to each user's decisions. Meadows names three routes:

1. **Educate and exhort.** Help users see the consequences, and appeal to restraint and the common good. It helps, but on its own it is fragile, because those who hold back lose out to those who don't.
2. **Privatize the commons.** Divide it, so each user bears the consequences of their own use. Not every resource can be divided: you can't split the atmosphere or a migrating fish stock.
3. **Regulate the commons.** Rules on access and use, agreed to and enforced. Meadows draws on Garrett Hardin's phrase "mutual coercion, mutually agreed upon": limits people accept *because* they apply to everyone.

> [!note] A link inside this library
> [[authors/elinor-ostrom|Elinor Ostrom]]'s [[books/governing-the-commons-the-evolution-of|Governing the Commons]] (on your to-read list) documents a further path. Communities often govern shared resources well by themselves, through locally made rules, monitoring and graduated sanctions, without either privatisation or top-down state control. You can read it as a detailed account of how "mutually agreed upon" rules work in practice. *(background, Claude's connection)*

## Diagram

Causal loop diagram. Each loop is named on the arrow that closes it (R = reinforcing, B = balancing). **+** means the two move in the same direction, **−** means opposite directions, and ‖ marks a delay.

```mermaid
flowchart TB
  H["Herd size"] -->|"+"| I["Income per herder"]
  I -->|"+"| A["Cows added"]
  A -->|"+ · R1"| H
  H -->|"+"| G["Total grazing"]
  G -->|"− ‖"| R["Grass on the pasture"]
  R -->|"+"| F["Forage per cow"]
  F -->|"+ (felt as 1/N) · B1"| I
  linkStyle 2 stroke:#c0632d,stroke-width:2px
  linkStyle 6 stroke:#2f6f8f,stroke-width:2px
```

- **R1, growth:** herd → income → cows added → herd.
- **B1, the commons limit:** herd → grazing → grass ‖ → forage per cow → income. It is delayed (grass declines slowly, then suddenly) and diluted (each herder feels only 1/N of the loss).

## Behavior over time

**No rule, 10 herders.** The herd grows exponentially while the grass looks fine, overshoots far beyond what the pasture can feed, and the grass collapses. Below a critical level the eroded pasture can't regrow, so the herd collapses after it: *overshoot and collapse*.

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

**A quota of 45 head ("mutual coercion, mutually agreed upon").** Same pasture, same herders. The herd grows to the limit and stays there, and the grass settles at a healthy level.

<!-- auto:bot:commons:regulated -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedy of the commons: a shared pasture"
  x-axis "years" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 100
  line [100, 95.4, 89.4, 83.4, 81.3, 80.5, 80.2, 80.1, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
  line [10, 20.5, 41.4, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45]
```

*Lines: blue = Grass (% of capacity) · orange = Cattle (head)*
<!-- /auto:bot:commons:regulated -->

> [!sim] commons
> Interactive simulation: [Tragedy of the commons](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/commons). Try 1 herder (privatised), then 20 herders, then add a quota.

*Model note: the critical grass level below which the pasture can't regrow is a modelling assumption that makes the collapse irreversible. It is not a number from the book.*

## Examples

| Area | Shared resource | Why each user over-uses |
|---|---|---|
| **Everyday** | The office kitchen or shared fridge | Leaving your dish costs you nothing; the mess is everyone's |
| **Business / work** | A cloud budget shared by several teams | Each team gets the speed of extra servers; the bill is pooled |
| **Business / work** | Colleagues' time and attention (meetings, @everyone pings) | Inviting one more person is free for the organiser |
| **Environment / society** | Ocean fisheries (e.g. the collapse of the Newfoundland cod fishery in the early 1990s) | Each boat keeps its whole catch; the shrinking stock is shared *(background)* |
| **Environment / society** | The atmosphere as a sink for CO₂ | Emitters get the benefit; the warming is global |
| **Technology** | Open-source maintainers' time | Users take freely; few give back in fixes or funding |
| **Society** | Antibiotic effectiveness | Each prescription helps one patient; resistance is shared by all |

## Common misunderstandings

- **"The users are greedy or stupid."** Each of them is acting rationally given what they can see. Change the structure and information, not just the people.
- **"Telling people to be responsible is enough."** Appeals help, but they reward free riders unless the feedback becomes real.
- **"Privatisation is the only fix."** It's one of three routes, and many commons can't be divided. Rules agreed and enforced by users or the state are often the practical answer (see Ostrom above).
- **"It's only about natural resources."** Sinks (pollution) and intangible commons (attention, trust, a shared codebase) follow the same structure.
- **"We'll notice in time."** The balancing signal is delayed and the collapse can be nonlinear. By the time it is obvious, the resource may be below the point of recovery.

## Going deeper

**The arithmetic of the trap.** With N users, one more cow gives its owner a gain of about +1 and causes a loss of grass worth *d*, shared by all. The owner's net is roughly 1 − d/N. Even when the cow is a bad idea for the village (d > 1), it stays a good idea for the herder as long as d < N. Game theorists call this an N-person prisoner's dilemma: the individually best move and the collectively best move point in opposite directions. Meadows' three ways out all change one term of that sum. Education changes how herders *value* d. Privatisation makes N = 1. Regulation removes the choice. *(background)*

**Hardin, and why historians object.** The pasture story comes from Garrett Hardin's 1968 essay in *Science*. Historians and economists have pointed out that the English village commons Hardin pictured was usually *not* a free-for-all. Access was limited to recognised villagers and governed by customary rules (stinting, seasonal limits, village courts). What Hardin described is better called an **open-access** resource. Hardin himself later said he should have written "the tragedy of the *unmanaged* commons." *(background)*

**Ostrom's answer: neither market nor state.** Elinor Ostrom (Nobel Prize in economics, 2009) studied long-lived commons such as Swiss alpine pastures, Japanese village forests, Spanish irrigation *huertas* and Philippine *zanjeras*. She drew out recurring "design principles" of communities that manage a commons for centuries: *(background, from Governing the Commons)*
1. clearly defined boundaries (who may use it, and what the resource is);
2. rules that fit local conditions;
3. users take part in making and changing the rules;
4. monitoring by users or people accountable to them;
5. graduated sanctions (small first offences, rising penalties);
6. cheap, local ways to settle conflicts;
7. outside authorities recognise the community's right to organise;
8. for large systems, nested layers of governance.

Read in Meadows' terms, almost every principle **builds a fast, strong balancing loop** from the resource's condition back to each user. Monitoring is the information flow, sanctions are the response, and boundaries stop N from growing without limit.

**When the "solution" breaks a working commons.** [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott, on your to-read list) shows states replacing complex local customary rules with simple, legible property schemes. That sometimes destroyed exactly the feedback Ostrom describes. In [[books/the-great-transformation-the-political-and|The Great Transformation]], Polanyi treats land as a "fictitious commodity" whose full marketisation undermines society. Together they are a useful caution against treating privatisation as the automatic fix. *(Claude's connections)*

**A sink is a commons too, and harder.** For sinks (air, rivers, the atmosphere) the damage often falls on people *other* than the users, sometimes in other countries or generations. Then even N = 1 doesn't close the loop, because the polluter never feels the cost at all. That is why sink commons usually need explicit rules or prices (emission caps, carbon pricing), not only education. *(background)*

## Connections

- Built from [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing]] and [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|balancing]] loops, made worse by [[study/thinking-in-systems-a-primer/concepts/delays.en|delays]] and [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|bounded rationality]].
- The same dynamics as the [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en|renewable resource (fishery)]] in the systems zoo.
- Related traps: [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|policy resistance]], [[study/thinking-in-systems-a-primer/traps/escalation.en|escalation]], [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|success to the successful]].
- Leverage: [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 information flows]] (make the damage visible to each user), [[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5 rules]] (quotas, access rights).
- Chapter: [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5 System Traps… and Opportunities]].

## Recall questions

> [!question]- What makes a commons a trap rather than just a shared resource?
> The feedback from the resource's condition to each user's decision is too weak (diluted to 1/N) or too slow. Each user's growth loop then dominates until the resource is damaged.

> [!question]- Name Meadows' three ways out.
> Educate and exhort; privatize so that each user bears their own consequences; regulate with "mutual coercion, mutually agreed upon".

> [!question]- Which leverage point does an app that shows each household its water use next to the neighbourhood average use?
> #6 information flows. It puts the missing feedback in front of the person who decides.

## Confidence

**High** for the structure and the three ways out, which are central to Ch. 5's summary of the trap. **Medium** for which specific examples Meadows herself uses.

> [!warning] ⚠️ Check against the book
> - Check which examples Meadows gives in this section. I believe she mentions grazing land (via Hardin) and pollution of shared sinks; there may also be an example involving visitors to a national park or similar.
> - The three ways out are paraphrased. Check the exact wording of each in the trap's summary box.
> - "Mutual coercion, mutually agreed upon" is Hardin's phrase (1968). Confirm it is quoted in this chapter.
