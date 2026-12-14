---
type: "concept"
title: "Interconnections"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["basics", "information"]
updated: "2026-12-14"
---
# Interconnections

> [!abstract] Definition
> **Interconnections** are the relationships that hold a system's elements together: physical flows (water, money, goods) and, very often, **flows of information** that inform decisions and actions.

## In plain language

In a tree, water and nutrients flow from roots to leaves, and chemical signals tell the leaves when to close their pores in a drought. In a company, money and goods flow, but so do reports, orders, prices, gossip and incentives. Interconnections are harder to see than elements, because many of them are **signals** rather than things.

Meadows' point: **change the interconnections and the system changes dramatically, even with the same elements.** Keep the same players but change the rules (let them use their hands, and football becomes rugby) and you have a different game. Keep the same students and teachers but grade on collaboration instead of rank, and you have a different school.

Information interconnections deserve special attention. Many systems run on a signal about a stock: a price, a balance, a thermometer reading, an inbox count. If that signal is late, distorted or missing, the system misbehaves even when every element is competent.

## Why it matters

It shifts the search for change from "who" to "how things are wired". It also previews two of the strongest leverage points: [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 information flows]] (who knows what, when) and [[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5 rules]] (incentives, constraints, punishments).

## Diagram

A household energy example: adding one information interconnection (a visible meter) closes a loop that wasn't there.

```mermaid
flowchart LR
  U["Electricity use"] -->|"+"| B["Monthly bill"]
  B -. "arrives weeks later ‖" .-> D["Household decisions"]
  U -->|"+ (new: live meter in the hallway)"| M["Visible meter reading"]
  M -->|"−"| D
  D -->|"−"| U
```

*Without the meter, the only signal is the delayed bill. With it, a fast balancing loop forms.*

## Behavior over time

Interconnections have no pattern of their own. They *determine* the pattern. Adding a fast information link to a system usually turns slow, overshooting adjustments into smoother goal-seeking (compare the thermostat with and without delay in [[study/thinking-in-systems-a-primer/zoo/inventory-with-delays.en|inventory with delays]]).

## Examples

| Area | Interconnection | Effect when it changes |
|---|---|---|
| **Everyday** | Group-chat read receipts | Turning them on creates pressure to answer fast, and the whole chat changes rhythm |
| **Personal / habits** | A step counter on your wrist | A new information link from behavior to awareness → more walking (for a while) |
| **Business / work** | Who sees the sales dashboard | If only managers see it, the team can't self-correct. Make it shared and behavior shifts |
| **Environment / society** | Labelling of energy use on appliances | Buyers get a signal they never had, and the market shifts toward efficiency |
| **Technology** | An API rate limit | A rule-interconnection that changes how every client behaves |

## Common misunderstandings

- **"Interconnections are the org chart."** The org chart shows formal reporting. The real interconnections include informal information, incentives and physical flows, and they often differ from the chart.
- **"More connections are always better."** Too many connections can make a system fragile (cascading failures) or noisy. The question is whether the *right* signals reach the *right* decisions in time.
- **"Information is neutral."** Which information flows, and to whom, is a design choice with power attached.

## Going deeper

**Signals and delays.** Most interconnections in social systems are information about stocks, and information is always about the *past*. A thermostat reads the room as it was a moment ago, sales figures describe last month, and climate data describes years of accumulation. That gap between the stock and the signal is the seed of every oscillation in Ch. 2. *(Claude's synthesis of Ch. 1–2)*

**Information asymmetry.** Economists formalised the costs of missing interconnections. Akerlof's "market for lemons" (1970) showed how a market can unravel when buyers can't observe quality. That is a system broken by a missing information link. *(background)*

**In this library** *(Claude's connections)*: [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt) is largely about a change of interconnections. The elements (children, parents, schools) stayed the same, but the information channels between children shifted to phones and social media, and the system's behavior (anxiety, depression rates) changed. [[books/zajedavski-um-kako-nalezljive-ideje-ubijajo|Zajedavski um]] (Saad) can be read as a study of which ideas travel along academic interconnections.

## Connections

[[study/thinking-in-systems-a-primer/concepts/system.en|System]] · [[study/thinking-in-systems-a-primer/concepts/elements.en|Elements]] · [[study/thinking-in-systems-a-primer/concepts/purpose.en|Purpose]] · [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|Feedback loop]] · [[study/thinking-in-systems-a-primer/concepts/delays.en|Delays]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 information flows]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5 rules]] · [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1]]

## Recall questions

> [!question]- Name the two broad kinds of interconnections.
> Physical flows (matter, energy, money) and information flows (signals that feed decisions).

> [!question]- Why does changing the rules of a game change it more than changing its players?
> The rules are interconnections. They determine how the elements interact and what they aim at, so they generate the behavior.

> [!question]- A city installs public displays showing current air pollution. Which system part changed, and what might happen?
> An information interconnection was added. It can close a feedback loop: people and politicians react to a visible signal, and behavior may shift.

## Confidence

**High** for the concept. The household meter example is mine.

> [!warning] ⚠️ Check against the book
> - Meadows uses a story about electricity meters placed in the front hall versus the basement, with consumption differing by about a third. I believe it appears in Ch. 6 under information flows (Dutch houses), but check where, and the exact figure.
