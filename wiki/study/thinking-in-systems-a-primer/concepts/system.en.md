---
type: "concept"
title: "System"
book: "thinking-in-systems-a-primer"
chapter: 1
lang: "en"
confidence: "high"
tags: ["basics"]
updated: "2026-12-14"
---
# System

> [!abstract] Definition
> A **system** is a set of elements, interconnected in a way that is coherently organised to achieve something. It has three kinds of parts: **elements**, **interconnections** and a **purpose (function)**.

## In plain language

A pile of sand isn't a system. Add or remove a handful and it's still a pile, and nothing inside it is organised toward anything. A football team, a tree, a company, your digestive system and a city *are* systems. Their parts are linked, the links make the whole behave in ways no part does alone, and the whole keeps producing something: wins, growth, profit, nourishment, a place to live.

The practical test Meadows suggests is roughly this. Can you identify parts? Do they affect each other? Does the whole produce an effect different from the parts on their own? Does that effect persist in various circumstances? If yes, you're looking at a system, and its behavior will come largely from **how it is put together**.

Systems can be **self-maintaining**: they adapt, repair themselves, evolve and resist outside pressure. That's why they are so useful and so frustrating. The same organisation that lets a forest recover from a fire lets a bureaucracy survive a reform.

## Why it matters

Calling something a system changes your questions. "Who is to blame?" becomes "what structure produces this?" "What event caused it?" becomes "what pattern is this one example of?" It also warns you that pushing on a system produces responses from the system, often ones you didn't intend.

## Diagram

The three parts and their relative weight in determining behavior.

```mermaid
flowchart LR
  E["Elements<br/>(players, cells, staff)"] -- "linked by" --> I["Interconnections<br/>(rules, flows, information)"]
  I -- "organised toward" --> P["Purpose / function<br/>(what it actually does)"]
  P -. "shapes" .-> I
  I -. "selects, constrains" .-> E
```

*Influence on behavior: elements (least) < interconnections < purpose (most).*

## Behavior over time

There is no single pattern for "a system". The point of the book is that each structure has its own typical pattern. See [[study/thinking-in-systems-a-primer/concepts/behavior-over-time-graph.en|behavior-over-time graph]] for the main shapes.

## Examples

| Area | System | Elements | Interconnections | Purpose (from behavior) |
|---|---|---|---|---|
| **Everyday** | Your household | people, rooms, money, schedules | chores, conversations, shared budget | keeping everyone fed, housed, sane |
| **Business / work** | A support team | agents, tickets, tools | routing rules, SLAs, escalation paths | resolving tickets *fast* (if speed is what's measured) |
| **Personal / health** | Your body's temperature regulation | skin, blood vessels, sweat glands, hypothalamus | nerve signals, blood flow | holding ~37 °C |
| **Environment** | A forest | trees, fungi, animals, soil | nutrient cycles, shade, seed dispersal | sustaining itself, recycling, growing |
| **Technology** | A recommender system | users, items, model | clicks → training → rankings → clicks | maximising engagement, whatever the stated goal |

## Common misunderstandings

- **"Everything is a system, so the word means nothing."** Not everything is. A heap, a random collection, a list of unrelated facts isn't. The word earns its keep when interconnections produce behavior the parts don't.
- **"Systems have designers who chose the purpose."** Most purposes emerge. Nobody designed traffic jams or the purpose of a market.
- **"To understand a system, study its parts thoroughly."** Necessary but not sufficient. The most important properties live in the relationships.
- **"The system is the government / the company / 'them'."** You are inside most of the systems you complain about, as an element whose behavior is shaped by them and who helps shape them.

## Going deeper

**Emergence.** The property Meadows points at with "more than the sum of its parts" is usually called *emergence*: wetness from water molecules, traffic jams from drivers, consciousness from neurons. Systems thinking doesn't explain emergence. It gives a vocabulary (stocks, flows, feedback) for one large class of it: behavior that unfolds over time. *(background)*

**Where Meadows sits.** General systems theory (von Bertalanffy) emphasised open systems and wholeness. Cybernetics (Wiener, Ashby) emphasised feedback and control. System dynamics (Forrester, Meadows' teacher) emphasised stocks, flows and simulation over time. *Thinking in Systems* is firmly system dynamics, with cybernetic ideas such as Ashby's requisite variety appearing in the chapters on resilience and self-organisation. *(background)*

**Boundaries are chosen.** Whether "the system" is your team, your company or your industry depends on the question you're asking. Ch. 4 returns to this: there are no natural boundaries, only useful ones. → [[study/thinking-in-systems-a-primer/concepts/boundaries.en|boundaries]]

**In this library** *(Claude's connections)*: [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber & Wengrow) argues that early human societies deliberately switched between social systems seasonally. People were choosing interconnections and purposes, not just inheriting them. [[books/livewired-the-inside-story-of-the|Livewired]] (Eagleman) treats the brain as a system that continuously rewires its interconnections to fit its inputs.

## Connections

- Its parts: [[study/thinking-in-systems-a-primer/concepts/elements.en|elements]], [[study/thinking-in-systems-a-primer/concepts/interconnections.en|interconnections]], [[study/thinking-in-systems-a-primer/concepts/purpose.en|purpose]].
- How it runs: [[study/thinking-in-systems-a-primer/concepts/stock.en|stocks]], [[study/thinking-in-systems-a-primer/concepts/flow.en|flows]], [[study/thinking-in-systems-a-primer/concepts/feedback-loop.en|feedback loops]].
- Why it works so well: [[study/thinking-in-systems-a-primer/concepts/resilience.en|resilience]], [[study/thinking-in-systems-a-primer/concepts/self-organization.en|self-organization]], [[study/thinking-in-systems-a-primer/concepts/hierarchy.en|hierarchy]].
- Chapter: [[study/thinking-in-systems-a-primer/chapters/01-the-basics.en|Ch. 1 The Basics]].

## Recall questions

> [!question]- What three kinds of parts does every system have?
> Elements, interconnections, and a purpose (for human systems) or function (for non-human ones).

> [!question]- What distinguishes a system from a mere collection?
> Its parts are interconnected so that the whole produces a characteristic behavior that persists and that none of the parts produces alone.

> [!question]- Why are systems often hard to change, even when everyone inside wants change?
> They are self-maintaining. Feedback loops restore their behavior, and the structure keeps producing the same outcomes whoever fills the roles.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' exact definition. I'm fairly sure it is close to "an interconnected set of elements that is coherently organized in a way that achieves something", but check the wording before quoting.
> - Her list of questions for deciding whether something is a system.
