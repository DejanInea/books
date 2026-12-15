---
type: "concept"
title: "Formal logic: validity and soundness"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 3
lang: "en"
confidence: "high"
tags: ["concept", "logic", "validity", "conditionals"]
updated: "2026-12-15"
---
# Formal logic: validity and soundness

## Definition

**Formal logic** studies which conclusions follow from premises **by virtue of their form alone**. An argument is **valid** if its conclusion must be true whenever its premises are true; it is **sound** if it is valid *and* its premises actually are true.

## In plain language

"All fish can fly. A trout is a fish. So a trout can fly." is valid (the form is perfect) but unsound (the first premise is false). "Some politicians lie. Some liars are rich. So some politicians are rich." may have a true conclusion, but it is invalid: it doesn't follow. Logic checks the pipes, not the water.

## The four conditional forms

For a rule **"if P then Q"**:

| Form | Pattern | Valid? | Example |
|---|---|---|---|
| **Modus ponens** | P, so Q | ✓ | It rains, so the street is wet. |
| **Modus tollens** | not Q, so not P | ✓ | The street is dry, so it didn't rain. |
| Affirming the consequent | Q, so P | ✗ | The street is wet, so it rained. (A sprinkler?) |
| Denying the antecedent | not P, so not Q | ✗ | It didn't rain, so the street is dry. (A sprinkler?) |

The two invalid forms feel natural because in everyday speech "if" often means "if and only if" ("if you mow the lawn, I'll pay you" implies no pay otherwise). Logic's "if" is weaker. *(background)*

## In the book

Pinker presents logic as the first normative tool: it lets you check an argument without having to know whether its content is true, which makes it a defence against persuasion by plausibility. He also introduces the logical connectives (*and*, *or*, *not*), the difference between inclusive and exclusive "or", and the way people misread "some" and "all". *(⚠️ check how much formal notation Pinker uses)*

## Why intuition stumbles

- **Plausibility overrides form** → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/belief-bias.en|belief bias]].
- **We look for confirmation, not refutation** → the [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/wason-selection-task.en|Wason task]]; modus tollens is the form people find hardest.
- **Conversational implicature**: language carries more than logic (Grice). "Some students passed" suggests "not all", though logically "some" allows "all". *(background)*

## Common misunderstandings

- **"Logical means true."** A valid argument with a false premise can prove anything.
- **"An invalid argument has a false conclusion."** No: the conclusion may be true; the argument just doesn't establish it.
- **"Logic is all of rationality."** It handles certainty; most real reasoning is about probabilities (Chs. 4–5).

## Going deeper

- **Propositional vs. predicate logic**: the first deals with whole statements (P, Q), the second with "all" and "some" (quantifiers), Aristotle's syllogisms being a fragment of it. *(background)*
- **Gödel's incompleteness** limits formal systems from the inside; Pinker's point is more modest: logic is necessary but not sufficient for good reasoning. *(background)*

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/wason-selection-task.en|Wason task]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/belief-bias.en|belief bias]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/informal-fallacies.en|informal fallacies]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/family-resemblance.en|family resemblance]].
- *Thinking in Systems*: causal loop diagrams use "+" and "−" links, a logic of directions of change rather than truth; polarity is checked by counting, just like a proof. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/03-logic-and-critical-thinking.en|Ch. 3]].

## Recall questions

> [!question]- Define a valid and a sound argument.
> Valid: if the premises are true, the conclusion must be true. Sound: valid, and the premises are in fact true.

> [!question]- Name the two valid and the two invalid conditional forms.
> Valid: modus ponens (P → Q) and modus tollens (not Q → not P). Invalid: affirming the consequent (Q → P) and denying the antecedent (not P → not Q).

> [!question]- Why do the invalid forms feel natural?
> Everyday "if" often means "if and only if", for which they would be valid.

> [!question]- Can an invalid argument have a true conclusion?
> Yes; invalidity only means the premises don't guarantee it.

## Confidence

**High** for logic; medium for the details of Pinker's presentation.

> [!warning] ⚠️ Check against the book
> - How much formal notation and which examples Pinker uses.
