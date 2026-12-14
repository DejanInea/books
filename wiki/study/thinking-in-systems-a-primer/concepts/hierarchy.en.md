---
type: "concept"
title: "Hierarchy"
book: "thinking-in-systems-a-primer"
chapter: 3
lang: "en"
confidence: "high"
tags: ["hierarchy", "subsystems", "why-systems-work"]
updated: "2026-12-14"
---
# Hierarchy

> [!abstract] Definition
> **Hierarchy** is the arrangement of systems within systems: cells in organs in bodies, teams in departments in companies, villages in regions in countries. Each subsystem largely regulates itself, while a higher level coordinates them. In Meadows' view, **hierarchies evolve from the bottom up, and their original purpose is to serve the subsystems**.

## In plain language

Your liver doesn't ask your brain how to process a molecule; it does that itself. Your brain coordinates the organs on a larger scale (when to eat, when to rest). That division of labour is a hierarchy: each level handles what it can, and passes up only what it must.

Meadows stresses three things about it:
1. **It saves information.** Because the links *inside* a subsystem are much denser and faster than the links *between* subsystems, each part can be understood and run largely on its own. The whole doesn't need to track every detail.
2. **It makes complexity possible.** Complex systems evolve far faster if they're built from stable intermediate pieces. If an interruption occurs, you lose only the piece you were working on, not the whole.
3. **It exists for the parts.** The top of a hierarchy arose to help the lower levels do their jobs better (coordination, shared resources, conflict resolution). It's not the other way round.

Hierarchies malfunction in two opposite ways. **Suboptimization**: a subsystem's goal dominates the whole's (a department hitting its target by hurting the company, a cell multiplying without limit, which is cancer). **Too much central control**: the top tries to steer everything and suppresses the parts' self-regulation (a micromanaging boss, a planned economy setting the price of every item). Balance is needed: enough central coordination to serve the whole, enough autonomy to keep each part healthy.

## Why it matters

- **Most organisational problems are hierarchy problems.** Silos (suboptimization) and micromanagement (central control) are the two failure modes Meadows describes.
- **It guides where to intervene.** Many problems are better solved at a lower level, by people with the best information, than at the top.
- **It explains why complex systems are understandable at all.** Near-decomposability lets us study a heart without studying the whole body every time.

## Diagram

Dense links inside subsystems, sparse links between them; the top level coordinates and serves.

```mermaid
flowchart TB
  TOP["Coordinating level<br/>(serves the subsystems)"]
  subgraph A["Subsystem A"]
    a1["a1"] <--> a2["a2"]
    a2 <--> a3["a3"]
    a1 <--> a3
  end
  subgraph B["Subsystem B"]
    b1["b1"] <--> b2["b2"]
    b2 <--> b3["b3"]
    b1 <--> b3
  end
  TOP -. "coordination, resources" .-> A
  TOP -. "coordination, resources" .-> B
  A -. "information up" .-> TOP
  B -. "information up" .-> TOP
  a3 -- "few links between" --- b1
```

## Behavior over time

Hierarchy has no characteristic curve of its own. Its effect shows up in other curves: subsystems that regulate themselves locally (fast, small balancing loops), and an upper level that sets slower, larger goals. When suboptimization creeps in, the whole drifts away from its purpose while each part reports success.

## Examples

| Area | Hierarchy | Suboptimization | Too much central control |
|---|---|---|---|
| **Everyday** | A family | each member optimises their own time, chores pile up | a parent who schedules every minute |
| **Personal / health** | Organs in a body | a tumour: cells pursuing their own growth | (autoimmune overreaction as a loose analogy) |
| **Business / work** | Teams in a company | sales closes deals that support can't deliver | every purchase needs head-office approval |
| **Society** | Municipalities in a state | regions competing for investment with tax cuts | central rules ignoring local conditions |
| **Science** | Disciplines in a university | departments optimising rankings, not knowledge | top-down research targets |
| **Technology** | Microservices in a system | a service optimising its own latency, overloading others | one central orchestrator for every decision |

## Common misunderstandings

- **"Hierarchy = power from the top."** In Meadows' sense, hierarchy is first a structure of nested self-regulating systems; the top exists to serve.
- **"Flat is always better."** Without any coordinating level, subsystems can't resolve conflicts or share resources. The question is balance, not elimination.
- **"Optimizing each part optimizes the whole."** That's the logic of suboptimization. The whole's performance depends on how parts interact.

## Going deeper

**Simon's watchmakers.** Herbert Simon (1962) told of two watchmakers, Hora and Tempus, each building watches of 1,000 parts and interrupted now and then by customers. Tempus assembles each watch in one go; any interruption makes it fall apart. Hora builds stable subassemblies of 10 parts, then 10 subassemblies into larger ones, and so on. With an interruption chance of 1 % per part added, Tempus almost never finishes (0.99¹⁰⁰⁰ ≈ 0.004 %), while Hora loses at most a few parts' work per interruption and finishes thousands of times more watches. Simon's conclusion: complex systems evolve much faster when built from stable intermediate forms, so most complex systems we see are hierarchical. *(background ⚠️ Simon's exact figures differ slightly by version)*

**Near-decomposability.** Simon also observed that in hierarchical systems, interactions within subsystems are fast and strong, while those between subsystems are slow and weak. Over short times you can treat subsystems as independent; over long times only their aggregate behavior matters. That's what makes modular design, organisational units and scientific specialisation possible. *(background)*

**Subsidiarity.** The European principle of subsidiarity (decisions should be taken at the lowest level able to take them effectively) is Meadows' "hierarchy serves the parts" written into law. *(background, Claude's connection)*

**In this library** *(Claude's connections)*: [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott) is a catalogue of too much central control: states imposing legible, uniform plans that destroyed local self-regulation (scientific forestry, collectivised farms, planned cities). [[books/drzava|Država]] (Plato) describes an ideal state with a strict hierarchy of rulers, guardians and producers, justified as serving the good of the whole city; a useful text to read against Meadows' "the top serves the parts". [[books/steve-jobs|Steve Jobs]] (Isaacson) shows a leader who was both: highly centralised on product decisions, yet who cut divisional silos (suboptimization) into one integrated company.

## Connections

[[study/thinking-in-systems-a-primer/concepts/self-organization.en|Self-organization]] · [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] · [[study/thinking-in-systems-a-primer/concepts/purpose.en|Purpose]] (nested purposes) · [[study/thinking-in-systems-a-primer/concepts/boundaries.en|Boundaries]] · [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|Seeking the wrong goal]] · [[study/thinking-in-systems-a-primer/wisdoms/go-for-the-good-of-the-whole.en|Go for the good of the whole]] · [[study/thinking-in-systems-a-primer/chapters/03-why-systems-work-so-well.en|Ch. 3]]

## Recall questions

> [!question]- Why do complex systems tend to be hierarchical?
> They evolve much faster when built from stable subassemblies, and hierarchy reduces the amount of information each part and the whole must handle.

> [!question]- What is suboptimization?
> When a subsystem's goals dominate at the expense of the whole system's goals.

> [!question]- What does "hierarchies evolve from the bottom up" imply for leaders?
> The upper levels exist to help the lower ones function. Leadership that forgets this and serves itself, or controls too much, breaks the hierarchy's purpose.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Whether Meadows retells Simon's watchmakers parable in this chapter, and with which numbers.
> - Her examples of suboptimization and of too much central control (I believe she mentions cancer as suboptimization, and possibly the Soviet economy or a university as central control).
> - The wording of "the original purpose of a hierarchy is always to help its originating subsystems do their jobs better".
