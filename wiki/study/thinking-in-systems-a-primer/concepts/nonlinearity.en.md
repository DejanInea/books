---
type: "concept"
title: "Nonlinearity"
book: "thinking-in-systems-a-primer"
chapter: 4
lang: "en"
confidence: "high"
tags: ["nonlinearity", "thresholds", "why-systems-surprise"]
updated: "2026-12-14"
---
# Nonlinearity

> [!abstract] Definition
> A relationship is **nonlinear** when the effect is not proportional to the cause: doubling the push doesn't double the result. It may produce much more, much less, or the opposite. Nonlinearities matter in systems because **they change the relative strengths of feedback loops**, so they can flip a system from one mode of behavior to another.

## In plain language

Our minds like straight lines. If one fertiliser bag adds 10 % to the harvest, two bags should add 20 %. If 1,000 cars an hour flow smoothly on a road, 1,100 should flow almost as smoothly. In reality, the tenth bag adds nothing (or burns the crop), and at some traffic density the road suddenly jams and throughput *falls*.

Meadows' point is that the world is full of these bends, thresholds and saturations, and that they explain many surprises. A small change near a threshold can have huge effects; a big change far from it can have almost none. Crucially, nonlinearities can **shift loop dominance**: as a stock crosses a range where a relationship bends, a loop that was weak becomes strong. Behavior then changes character without any new outside cause.

Her ecological example (as I recall it) is a forest pest that is held in check by predators at low density, but once its numbers exceed what predators can eat, it explodes. The relationship between pest numbers and predation is nonlinear: predation saturates. Spraying insecticide postponed outbreaks but let the forest grow so dense that each outbreak became larger.

## Why it matters

- **"A little more of the same" can be catastrophic.** Near thresholds, small pushes tip systems: an overfished stock, an overloaded server, a burned-out person.
- **Extrapolation fails.** Linear trends break exactly where the nonlinearity bends, often without warning.
- **Policies have different effects at different levels.** A tax, a dose or an incentive that works at one level may do nothing, or harm, at another.

## Diagram

Traffic: as density rises, speed falls slowly at first, then collapses, so throughput (cars per hour) peaks and then drops. The sign of one link flips at capacity, and with it the type of the loop.

```mermaid
flowchart LR
  IN["Cars entering"] -->|"+"| D["Cars on the road<br/>(density)"]
  D -->|"+ below capacity<br/>− above capacity"| T["Throughput<br/>(cars leaving per hour)"]
  T -->|"− · B (becomes R past capacity)"| D
  linkStyle 2 stroke:#2f6f8f,stroke-width:2px
```

*At low density, more cars mean more throughput and the jam clears itself (B dominates). Past capacity, more cars mean less throughput, so the jam feeds itself: the same loop has become reinforcing.*

## Behavior over time

The fishery model contains two nonlinearities: fish regrowth that peaks at medium density, and catch per ship that saturates. A modest change in fleet technology (1.5 → 2.5) moves the system across a threshold, from sustained oscillation to collapse.

<!-- auto:bot:fishery:oscillation -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Renewable resource: fishing fleet + fish"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 90.4, 81.7, 67.1, 44.4, 21.7, 15.9, 28.9, 52.6, 56.3, 41.2, 23.6, 18.9, 30.5, 49.1, 51.1, 37.4, 23.1, 21.3, 33.6, 48.5]
  line [10, 18.1, 31.5, 50.9, 69.8, 67.6, 45.3, 33.5, 37.8, 52.2, 66.7, 64.4, 46.9, 37.4, 41.8, 54.8, 65.9, 60.9, 45.8, 39.4, 45.1]
```

*Lines: blue = Fish (% of capacity) · orange = Ships*
<!-- /auto:bot:fishery:oscillation -->

<!-- auto:bot:fishery:collapse -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Renewable resource: fishing fleet + fish"
  x-axis "years" [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100]
  y-axis "" 0 --> 100
  line [100, 87.3, 69.1, 27.5, 0.04, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [10, 22.4, 47, 79.3, 39.9, 11.4, 3.23, 0.92, 0.26, 0.07, 0.02, 0.01, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

*Lines: blue = Fish (% of capacity) · orange = Ships*
<!-- /auto:bot:fishery:collapse -->

> [!sim] fishery
> Interactive: [Fishery](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/fishery). Find the technology setting where oscillation turns into collapse: the change in input is small, the change in outcome is total.

## Examples

| Area | Nonlinear relationship | Surprise |
|---|---|---|
| **Everyday** | Sleep vs. performance | one short night barely matters, a week of them is disastrous |
| **Personal / health** | Dose vs. effect (medicines, alcohol, caffeine) | benefits at low doses, harm at high ones |
| **Business / work** | Team size vs. output | adding people to a late project makes it later (Brooks' law) |
| **Environment** | Nutrients vs. lake clarity | a clear lake flips to murky after a threshold and doesn't flip back easily |
| **Society** | Adopters vs. a norm's spread | nothing happens for a long time, then a tipping point |
| **Technology** | Server load vs. response time | flat until ~70–80 % utilisation, then explodes (queueing) |

## Common misunderstandings

- **"Small causes have small effects."** Near a threshold, small causes can have enormous effects.
- **"If more helped, even more will help more."** Most benefits saturate; many reverse.
- **"Thresholds are rare."** In biology, ecology and infrastructure they're the rule.
- **"Nonlinearity means chaos."** It means behavior changes character across ranges; it's often quite predictable once the shape is known.

## Going deeper

**Hysteresis.** Many nonlinear systems don't return the way they came. A lake that turned murky after nutrient loading may stay murky even after loading falls back below the old threshold; the system has two stable states, and which one it's in depends on history. Recovery needs a much bigger push than the one that caused the flip. *(background)*

**Queueing nonlinearity.** In a simple queue, average waiting time scales roughly as utilisation ÷ (1 − utilisation): at 50 % load it's 1 unit, at 90 % it's 9, at 95 % it's 19. That's why systems run "efficiently" near full capacity become slow and fragile. *(background)*

**Brooks' law** (*The Mythical Man-Month*, 1975): adding people to a late software project makes it later. Communication paths grow roughly with the square of team size, and new people need training from the busiest experts. It's a nonlinearity plus a delay. *(background)*

**In this library** *(Claude's connections)*: [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt) describes a sharp break in adolescent mental-health trends around 2012–2015, a tipping-point pattern consistent with a nonlinear threshold in smartphone and social-media adoption. [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopaminska omama]] (Lembke) describes dose–response nonlinearity in pleasure and pain: more of a stimulus eventually yields less pleasure. [[books/odresitev-revolucionarno-znanstveno-dokazano-zdravljenje-kronicne|Odrešitev]] (Gordon & Ziv) treats chronic pain as a system stuck in a second stable state, a kind of hysteresis.

## Connections

[[study/thinking-in-systems-a-primer/zoo/shifting-dominance.en|Shifting dominance]] · [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] · [[study/thinking-in-systems-a-primer/zoo/renewable-resource.en|Renewable resource]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|Tragedy of the commons]] · [[study/thinking-in-systems-a-primer/concepts/layers-of-limits.en|Layers of limits]] · [[study/thinking-in-systems-a-primer/chapters/04-why-systems-surprise-us.en|Ch. 4]]

## Recall questions

> [!question]- Why do nonlinearities make systems surprising?
> They change the relative strengths of feedback loops as the system moves, so behavior can switch modes without any new external cause.

> [!question]- What is hysteresis?
> When a system that crossed a threshold doesn't return to its old state simply by reversing the cause; it needs a much larger push back.

> [!question]- Give an example where more of something produces less of the desired result.
> More cars on a congested road reduce throughput; more people on a late project slow it further; higher doses of a drug cause harm.

## Confidence

**High** for the concept; **medium** for Meadows' own examples.

> [!warning] ⚠️ Check against the book
> - Meadows' examples in "Linear Minds in a Nonlinear World": I believe the spruce budworm in eastern Canadian forests, soil erosion and crop yields, and possibly traffic. Check which and how she describes them.
> - The wording of her statement that nonlinearities change the relative strengths of feedback loops.
