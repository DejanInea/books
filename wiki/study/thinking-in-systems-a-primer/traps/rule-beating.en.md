---
type: "trap"
title: "Rule beating"
book: "thinking-in-systems-a-primer"
chapter: 5
lang: "en"
confidence: "high"
tags: ["system-trap", "rules", "incentives"]
updated: "2026-12-14"
---
# Rule beating

> [!abstract] Definition
> **Rule beating** is evasive action that obeys the **letter** of a rule while defeating its **spirit**. It becomes a trap when it distorts the system into unnatural behavior that would be absurd without the rule, and when the response is more and tighter rules, which invite more evasion.

## In plain language

A department that doesn't spend its whole budget by December gets less next year. So in December it buys things it doesn't need. The rule was meant to stop waste; it produces waste. A school measured by test pass rates teaches to the test or quietly discourages weak students from sitting it. A rule that protects endangered species on private land leads some landowners to clear habitat *before* the species is found there. Meadows cites cases like these. *(⚠️ check which)*

Nobody breaks the rule. Everybody does exactly what it rewards. The system's behavior is bent around the rule, and the purpose the rule was supposed to serve suffers.

The usual response is to close the loophole with another rule, which creates a new loophole, and the rulebook grows while the purpose recedes. That spiral is the trap.

## Why it matters

- It's a signal, not just a nuisance: rule beating shows that the rule's design is in conflict with the incentives of the people it governs.
- It wastes the energy of both the rule-makers and the rule-beaters.
- It connects to [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|policy resistance]] (the people subject to the rule have different goals) and to [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|seeking the wrong goal]] (the rule rewards a proxy, not the purpose).

## The way out (Meadows)

**Treat rule beating as useful feedback.** Design or redesign rules so that the creativity of the people subject to them is directed **toward the purpose** of the rule, not toward evading it. Explain the purpose, involve those affected in making the rules, and make following the spirit the easiest path.

## Diagram

```mermaid
flowchart LR
  R["Rules and their strictness"] -->|"+"| P["Pressure on those governed"]
  P -->|"+"| E["Evasion<br/>(meets letter, not spirit)"]
  E -->|"−"| G["Real purpose achieved"]
  G -->|"−"| T["Calls for tighter rules"]
  T -->|"+ · R (rule spiral)"| R
  linkStyle 4 stroke:#c0632d,stroke-width:2px
```

*Reading it:* two "−" links, so the loop is reinforcing. More rules → more evasion → less purpose → calls for more rules.

## Examples

| Area | Rule | How it's beaten | Distortion |
|---|---|---|---|
| **Everyday** | "No dessert unless you eat your vegetables" | the smallest acceptable bite | fights over the letter, no healthy eating |
| **Personal / health** | A daily step goal | shaking the phone, pacing at midnight | the number, not fitness |
| **Business / work** | Use-it-or-lose-it budgets | December spending spree | waste |
| **Environment** | Protection of species found on private land | clearing habitat early | less habitat |
| **Society** | Speed limits enforced at fixed cameras | braking only at cameras | speeding elsewhere |
| **Technology** | "Code coverage must be 80 %" | tests that run code but check nothing | high coverage, no quality |

## Common misunderstandings

- **"The rule-beaters are the problem."** They're responding rationally to the rule; the rule is the problem.
- **"A better-written rule will close the loophole."** Every rule has a letter that can be met without the spirit. Rules work best when the people affected share the purpose.
- **"Fewer rules is always better."** Some rules are essential (see the [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|commons]]); the point is to design them so that evading them isn't the easiest route.

## Going deeper

**Campbell's law.** Social scientist Donald Campbell (1976): the more any quantitative social indicator is used for decision-making, the more it is subject to corruption pressures and the more it distorts the processes it is meant to monitor. A close cousin of Goodhart's law. *(background)*

**The cobra effect.** A frequently told story about colonial Delhi: a bounty on dead cobras led people to breed cobras; when the bounty was cancelled, the bred cobras were released. The historical evidence is thin, but it's the standard illustration of a rule producing the opposite of its purpose. *(background)*

**Principle-based vs. rule-based regulation.** Financial regulators have argued for decades whether detailed rules (easy to check, easy to game) or broad principles (harder to game, harder to enforce) work better: rule beating is the central argument for principles. *(background)*

**In this library** *(Claude's connections)*: [[books/zivalska-farma|Živalska farma]] (Orwell): the commandments are rewritten one word at a time ("…with sheets", "…without cause") until the letter serves the pigs and the spirit is gone. [[books/seeing-like-a-state-how-certain|Seeing Like a State]] (Scott): legibility-driven rules and how people work around them ("work to rule" as a form of protest shows how much systems rely on people *not* following the letter). [[books/the-laws-of-human-nature|The Laws of Human Nature]] (Greene): the hidden motives behind outward compliance.

## Connections

[[study/thinking-in-systems-a-primer/traps/policy-resistance.en|Policy resistance]] · [[study/thinking-in-systems-a-primer/traps/seeking-the-wrong-goal.en|Seeking the wrong goal]] · [[study/thinking-in-systems-a-primer/concepts/purpose.en|Purpose]] · [[study/thinking-in-systems-a-primer/leverage/lp-05-rules.en|#5 rules]] · [[study/thinking-in-systems-a-primer/chapters/05-system-traps-and-opportunities.en|Ch. 5]]

## Recall questions

> [!question]- What is rule beating?
> Behavior that obeys the letter of a rule while defeating its purpose.

> [!question]- Why does tightening the rule usually not work?
> Each new rule has its own letter that can be met without the spirit; the loop of evasion and tightening is reinforcing.

> [!question]- What is Meadows' way out?
> Treat rule beating as feedback and redesign the rules so people's creativity serves the rule's purpose.

## Confidence

**High** for the concept and way out. **Medium** for the examples Meadows uses.

> [!warning] ⚠️ Check against the book
> - Which examples Meadows gives (I believe: year-end budget spending, and the US Endangered Species Act and landowners). Check.
