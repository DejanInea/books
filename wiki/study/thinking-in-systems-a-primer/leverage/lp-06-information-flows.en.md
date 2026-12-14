---
type: "leverage-point"
title: "6. Information flows"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "design", "information"]
updated: "2026-12-14"
---
# 6. Information flows: the structure of who does and does not have access to information

> [!abstract] What it is
> Adding, removing or redirecting an **information flow**: delivering feedback to a place where it wasn't going before. Meadows calls **missing information flows** one of the most common causes of system malfunction, and adding them is often cheap and powerful. It's not a parameter change or a stronger loop: it's a **new loop**.

## In plain language

Meadows tells a story of a Dutch housing estate, *(⚠️ check)* where identical houses had been built with the electricity meter either in the basement or in the front hall. In the houses where the meter was visible every day, electricity use was about a third lower. Same people, same prices, same houses: the only difference was that the information about consumption was now flowing to the people who decided on it.

Another example she gives *(⚠️ check)*: the US Toxic Release Inventory (1986) made companies publish what toxic chemicals they released. No new limits, no fines, just public information. Within a few years reported emissions fell sharply, because companies didn't want to top the local list.

Many problems persist because the people who make a decision don't feel its consequences: a factory upstream doesn't drink the water downstream; a manager doesn't see the support tickets; a voter doesn't see the bill for future generations. Close that gap and behavior changes without anyone being forced.

## Why it sits here on the list

- A new information flow **creates a new feedback loop**, which ranks it above changing the strength of existing ones.
- It's usually **cheap** compared with building physical structure.
- But who controls information is itself a matter of power and rules (#5), and people often resist it for exactly that reason.

## Examples

| Area | Missing information | New flow |
|---|---|---|
| **Personal** | How much you actually spend or sleep | real-time tracking, visible where you decide |
| **Work** | Developers don't see the cost of their bugs | support tickets routed to the team that wrote the code |
| **Society** | Who pollutes and how much | public pollution registers; nutrition and energy labels |
| **Environment** | Each herder doesn't feel the pasture's decline | monitoring and sharing the state of the commons |
| **Technology** | Teams don't see their cloud costs | per-team cost dashboards |

## In the models

The commons: when one owner bears the whole loss (the information about the damage reaches the decision-maker in full), the herd settles below capacity. Same pasture, same cows.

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
> Interactive: [Tragedy of the commons](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/commons). Change the number of herders: it's really the strength of the information flow about the shared damage.

## Pitfalls

- **Information without a decision-maker.** Data that goes to a report nobody acts on isn't a feedback loop.
- **The wrong information.** A new flow about the wrong indicator strengthens [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|seeking the wrong goal]].
- **Resistance from those who benefit from opacity.** Meadows notes that people often resist making information public; that resistance is a sign of leverage.

## Going deeper

**Making consequences felt.** A frequently cited suggestion is to require a town's water intake to be downstream of its own wastewater outlet, so the town drinks what it discharges. Meadows uses this kind of example to show how rerouting a flow creates feedback. *(⚠️ check whether it's in the book)*

**Nudges and social norms.** Behavioral research on comparative energy reports (for example, Opower's home energy reports, which show your use next to your neighbours') found consistent savings of a few percent: smaller than the Dutch meter story suggests, but large across millions of homes. *(background)*

**In this library** *(Claude's connections)*: [[books/governing-the-commons-the-evolution-of|Governing the Commons]] (Ostrom): monitoring by the users themselves as one of the design principles of commons that last. [[books/vec-razumnosti-vodnik-za-boljso-uporabo|Več razumnosti]] (Pinker): better information alone isn't enough when incentives point elsewhere, a limit to this leverage point.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|Bounded rationality]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|Tragedy of the commons]] · [[study/thinking-in-systems-a-primer/leverage/lp-07-reinforcing-loops.en|#7 Reinforcing loops]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5 Rules]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- Why is adding an information flow higher leverage than strengthening a loop?
> It creates a new feedback loop where none existed, usually at low cost.

> [!question]- What happened in the Dutch houses in Meadows' story?
> Houses with the electricity meter in the front hall used about a third less electricity than identical houses with it in the basement.

## Confidence

**High** for the concept; **medium** for the details of the Dutch example (it's widely retold but hard to trace to a primary source).

> [!warning] ⚠️ Check against the book
> - The Dutch meters story and the "one third" figure.
> - The Toxic Release Inventory example and how large a drop she reports.
