---
type: "concept"
title: "The Wason selection task"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 3
lang: "en"
confidence: "high"
tags: ["concept", "logic", "confirmation", "cheater-detection"]
updated: "2026-12-15"
---
# The Wason selection task

## Definition

A reasoning test devised by Peter Wason (1966). Four cards each have a letter on one side and a number on the other. Rule: **"If a card has a vowel on one side, it has an even number on the other."** You see **E, K, 4, 7**. Which cards must you turn over to find out whether the rule is broken?

The answer is **E and 7** (P and not-Q). Typically only around 10 % of people get it right; most choose E alone, or E and 4. *(background)*

## Try it

> [!sim] wason

## Why the right answer is right

A conditional "if P then Q" is broken only by a card with **P and not-Q**. So you must check every card that could be that combination:
- **E** (P): might have an odd number behind it → check.
- **7** (not-Q): might have a vowel behind it → check.
- **K** (not-P): the rule says nothing about consonants → irrelevant.
- **4** (Q): whatever is behind it, the rule can't be broken (the rule isn't "only vowels have even numbers") → irrelevant.

People turn the 4 because they look for **confirming** cases, and skip the 7 because they don't think to look for **disconfirming** ones: modus tollens is the hard step. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/formal-logic.en|formal logic]]

## The content effect

Change the content and the task becomes easy. Rule: **"If someone is drinking beer, they must be over 18."** Cards: *beer*, *cola*, *25*, *16*. Most people correctly check the beer drinker and the 16-year-old: the same P and not-Q. Leda Cosmides and John Tooby argued that humans have a specialised **cheater-detection** capacity for social contracts; others explain it by familiarity or by the deontic ("must") nature of the rule. *(background)*

## In the book

Pinker uses the task to show that logical competence is there but **tied to content**, an instance of [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/ecological-rationality.en|ecological rationality]]. He links the classic failure to the general tendency to seek confirmation rather than refutation, which is also why science needs institutions that force us to test predictions that could fail. *(⚠️ check whether Pinker discusses the cheater-detection explanation, and how he evaluates it)*

## Common misunderstandings

- **"The 4 should be checked to be thorough."** Checking it can't reveal a violation; it wastes effort and shows the confirmation habit.
- **"People who fail can't do logic."** The same people solve the social version.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/formal-logic.en|Formal logic]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/belief-bias.en|belief bias]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/myside-bias.en|myside bias]].
- Karl Popper's **falsificationism** is the scientific version of turning the 7: test what could prove you wrong. *(background)*
- [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): looking for evidence against your own view. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/03-logic-and-critical-thinking.en|Ch. 3]].

## Recall questions

> [!question]- Which cards must you turn for "if vowel then even" with E, K, 4, 7, and why?
> E and 7: only a card with a vowel and an odd number breaks the rule, and only these two could be such a card.

> [!question]- Why is turning the 4 a mistake?
> Nothing behind it can break the rule; choosing it reflects a search for confirmation.

> [!question]- What is the content effect?
> The same logical task becomes easy when framed as a social rule about permissions (e.g. drinking age).

> [!question]- What explanation did Cosmides and Tooby give?
> An evolved mechanism for detecting cheaters on social contracts.

## Confidence

**High** for the task and research; check Pinker's interpretation.

> [!warning] ⚠️ Check against the book
> - Whether Pinker presents the cheater-detection account and how he evaluates it.
