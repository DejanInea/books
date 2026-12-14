---
type: "trap"
title: "Seeking the wrong goal"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "goals", "indicators", "goodhart"]
updated: "2026-12-14"
---
# Seeking the wrong goal

> [!abstract] Definition
> System behavior is particularly sensitive to the **goals** of its feedback loops. If the goal is defined inaccurately or incompletely, if it measures **effort instead of result**, or a **proxy instead of the real thing**, the system will obediently work to produce a result that isn't what anyone actually wanted.

## In plain language

A balancing loop is a faithful servant: it closes the gap between where the system is and where its goal says it should be. It doesn't ask whether the goal is wise. So when we set a goal that's easy to measure but not quite what we want, the system optimises the measure and lets the real aim go.

Meadows' main example is **GDP**: it measures the flow of money through the economy, not well-being. It counts car accidents, medical bills and cleaning up pollution as growth, and doesn't count unpaid care, health, leisure or the depletion of natural capital. A country that steers by GDP will get more GDP, which is not the same as a better life. Similar: a school measured by test scores gets test scores; a health system rewarded per procedure gets procedures; a national defence measured by spending gets spending.

The difference from [[study/thinking-in-systems-a-primer/traps/rule-beating.en|rule beating]]: here nobody is evading anything. The system does exactly what it was told. The fault is in what it was told.

## Why it matters

- Indicators that become goals shape everything downstream: budgets, careers, attention.
- The trap is invisible from inside: the indicator keeps improving, so everything looks fine.
- Goals are high on Meadows' list of leverage points ([[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3]]); changing them changes the whole system.

## The way out (Meadows)

**Specify indicators and goals that reflect the real welfare of the system.** Be especially careful not to confuse **effort with result**, or the system will produce effort, not result. Measure what you actually want, even if it's harder to measure, and keep the real purpose in view.

## Diagram

```mermaid
flowchart LR
  T["Target for the indicator"] -->|"+"| GAP["Gap = target − indicator"]
  GAP -->|"+"| A["Effort aimed at the indicator"]
  A -->|"+"| I["Indicator<br/>(GDP, test scores, procedures)"]
  I -->|"− · B"| GAP
  A -.->|"weak, or even −"| W["What we actually want<br/>(well-being, learning, health)"]
  linkStyle 3 stroke:#2f6f8f,stroke-width:2px
```

*Reading it:* the balancing loop works perfectly, but around the indicator. The link from the effort to the real aim is weak, uncertain or even negative, and nothing in the loop checks it.

## Examples

| Area | Goal used | What we actually wanted |
|---|---|---|
| **Everyday** | Number of books read this year | understanding, enjoyment |
| **Personal / health** | Weight on the scale | health and fitness |
| **Business / work** | Lines of code, hours logged, tickets closed | working software, value to customers |
| **Environment** | Trees planted | a living forest |
| **Society** | GDP growth | well-being |
| **Technology** | Engagement (time on app) | users who are better off |

## Common misunderstandings

- **"So we should stop measuring."** No: measure better. Without measurement the loop has no information at all.
- **"Use more indicators."** It helps, as long as they're about the result; a dashboard of effort metrics is still effort.
- **"The people optimising the metric are cynical."** Usually they're doing what the system asks and rewards.

## Going deeper

**Goodhart's law.** Charles Goodhart (1975), about monetary targets; popular phrasing (Marilyn Strathern): *when a measure becomes a target, it ceases to be a good measure.* *(background)*

**Beyond GDP.** Simon Kuznets, who designed national income accounting, warned in 1934 that the welfare of a nation can scarcely be inferred from a measure of national income. Alternatives include the Human Development Index, the Genuine Progress Indicator, Bhutan's Gross National Happiness and the OECD Better Life Index. Kate Raworth's "Doughnut" puts social floors and ecological ceilings in place of a single growth goal. *(background)*

**Effort vs. result in management.** The distinction Meadows draws is close to the classic outputs vs. outcomes distinction in public management and to "vanity metrics" in start-ups. *(background)*

**In this library** *(Claude's connections)*: [[books/the-infinite-game|The Infinite Game]] (Sinek): companies playing a finite game for quarterly metrics instead of an infinite game for a "just cause", the wrong goal at the top of a system. [[books/zacni-z-zakaj-kako-nas-veliki|Začni z zakaj]] (Sinek): "why" as the real goal, from which "what" and "how" follow. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): platforms optimised for engagement deliver engagement, at the cost of users' well-being.

## Connections

[[study/thinking-in-systems-a-primer/concepts/purpose.en|Purpose]] · [[study/thinking-in-systems-a-primer/traps/drift-to-low-performance.en|Drift to low performance]] · [[study/thinking-in-systems-a-primer/traps/rule-beating.en|Rule beating]] · [[study/thinking-in-systems-a-primer/leverage/lp-03-goals.en|#3 goals]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5]]

## Recall questions

> [!question]- How does seeking the wrong goal differ from rule beating?
> In rule beating people evade the rule's purpose; in seeking the wrong goal the system faithfully achieves a goal that was badly specified.

> [!question]- What is Meadows' main example?
> GDP as a goal for national well-being.

> [!question]- What confusion does Meadows warn against in particular?
> Confusing effort with result.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Whether Meadows uses examples besides GDP here (I believe she mentions school test scores and national security measured by military spending). Check.
