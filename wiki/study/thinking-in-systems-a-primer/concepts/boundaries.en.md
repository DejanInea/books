---
type: "concept"
title: "Boundaries"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "en"
confidence: "high"
tags: ["boundaries", "mental-models", "why-systems-surprise"]
updated: "2026-12-14"
---
# Boundaries

> [!abstract] Definition
> A **system boundary** is the line we draw around what we include in a model or an analysis. Meadows insists that **there are no separate systems**: the world is a continuum, and every boundary is drawn by us, for a purpose. The right boundary depends on the question, and the wrong one is a major source of surprise.

## In plain language

Every stock-and-flow diagram has clouds at its edges: water comes from "somewhere" and drains to "somewhere". The clouds mark where we stopped paying attention. They don't mark where the world stops. The water from the drain goes to a sewage plant, then a river, then the sea, then the clouds, then the rain that fills the reservoir that feeds your faucet.

Drawing a boundary is unavoidable; nobody can think about everything at once. The trouble comes when we **forget the boundary was our choice** and treat what's outside as if it didn't exist. Then the parts we left out come back as surprises: the pollution that returns in the drinking water, the traffic that a new road attracts, the competitors' reaction to our price cut.

Meadows' guidance is to draw boundaries **for the question at hand**, not by habit, discipline or political border. Too narrow, and you miss the loops that bite back. Too wide, and the model becomes so big that nobody can understand it. And redraw it when the question changes.

## Why it matters

- **Problems often live across boundaries.** Air pollution crosses national borders, river management crosses municipalities, health crosses medicine, food and housing. Institutions organised by boundary can't see these problems whole.
- **Externalities are boundary choices.** A cost "outside" a firm's accounts is still inside the world.
- **Disciplinary boundaries hide feedback.** An economist's model may treat the environment as a cloud; an ecologist's may treat the economy as one.

## Diagram

The clouds of Ch. 1 opened up: each "outside" is another system that feeds back.

```mermaid
flowchart LR
  C1(("☁ 'source'")) --> W["Water in the tub"]
  W --> C2(("☁ 'sink'"))
  C2 -. "actually: sewage plant" .-> SP["Sewage plant"]
  SP -. "treated water" .-> R["River"]
  R -. "evaporation, rain" .-> RS["Reservoir"]
  RS -. "actually: the 'source'" .-> C1
```

*What is in the boundary depends on the question: for "how full is my tub?" the clouds are fine; for "is our water supply safe?" they are not.*

## Behavior over time

Boundaries don't have a curve of their own, but a boundary drawn too narrowly produces a characteristic surprise: a policy that works at first and then fails as the excluded part of the system responds (see [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|policy resistance]] and [[study/thinking-in-systems-a-primer/traps/shifting-the-burden.en|shifting the burden]]).

## Examples

| Area | Boundary too narrow | What comes back |
|---|---|---|
| **Everyday** | "My house is clean" (rubbish taken out) | landfill, collection costs, microplastics in food |
| **Personal / health** | Treating a symptom (pain) | the cause (posture, stress) continues |
| **Business / work** | A department's budget | costs pushed onto other departments or customers |
| **Environment** | A new highway to cure congestion | induced demand: more driving, new congestion within years |
| **Society** | A country's emissions | production moved abroad; imported emissions |
| **Technology** | One service's performance | the load it pushes onto shared databases |

## Common misunderstandings

- **"The right boundary is the organisational or national one."** It's the one that includes the important feedback for the question.
- **"Wider is always better."** A boundary that includes everything makes a model useless. The skill is choosing what to leave out on purpose.
- **"Externalities are outside the system."** They're outside the *model*, never outside the world.

## Going deeper

**Induced demand.** Transport research consistently finds that adding road capacity in congested areas generates new traffic, close to proportionally, within some years (Duranton and Turner called it the "fundamental law of road congestion", 2011). A road project with the boundary drawn at "current traffic" misses the feedback from travel time to travel decisions. *(background)*

**Critical systems heuristics.** Werner Ulrich argued that drawing a boundary is also a moral and political act: who is included as a stakeholder, whose costs count. Meadows' "expand the boundary of caring" (Ch. 7) points the same way. *(background)*

**Planetary boundaries.** Rockström and colleagues (2009) proposed planetary boundaries (climate, biodiversity, nitrogen, etc.) within which humanity can operate safely. It's a deliberate attempt to draw the boundary of the economy wide enough to include the Earth system. *(background)*

**In this library** *(Claude's connections)*: [[books/the-great-transformation-the-political-and|The Great Transformation]] (Polanyi) argues that the market economy was "disembedded" from society: treating land, labour and money as commodities draws the economic boundary in a way that excludes the social fabric, which then reacts. [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott) shows states drawing boundaries around what they can measure and missing everything else. [[books/sest-klobukov-razmisljanja|Šest klobukov razmišljanja]] (de Bono) is in part a method for deliberately widening the boundary of a discussion.

## Connections

[[study/thinking-in-systems-a-primer/concepts/system.en|System]] · [[study/thinking-in-systems-a-primer/concepts/stock.en|Stock]] (clouds) · [[study/thinking-in-systems-a-primer/concepts/hierarchy.en|Hierarchy]] · [[study/thinking-in-systems-a-primer/concepts/bounded-rationality.en|Bounded rationality]] · [[study/thinking-in-systems-a-primer/wisdoms/defy-the-disciplines.en|Defy the disciplines]] · [[study/thinking-in-systems-a-primer/wisdoms/expand-the-boundary-of-caring.en|Expand the boundary of caring]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us.en|Ch. 4]]

## Recall questions

> [!question]- What do the clouds in a stock-and-flow diagram represent?
> The boundary of the model: sources and sinks we chose not to examine. They aren't the edge of the real system.

> [!question]- How should you choose a system boundary?
> By the question: include the parts whose feedback matters for it, regardless of disciplinary or political lines, and leave out the rest on purpose.

> [!question]- Why does building more roads often fail to cure congestion?
> The boundary was drawn around current traffic. Shorter travel times attract more trips, which fill the new capacity: a feedback outside the original boundary.

## Confidence

**High** for the concept; **medium** for Meadows' examples.

> [!warning] ⚠️ Check against the book
> - Meadows' examples in "Nonexistent Boundaries": I believe she discusses the clouds in diagrams, sewage and rivers, and possibly highway planning. Check.
> - The wording of "there are no separate systems; the world is a continuum".
