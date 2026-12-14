---
type: "leverage-point"
title: "5. Rules"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "design", "rules", "power"]
updated: "2026-12-14"
---
# 5. Rules: incentives, punishments, constraints

> [!abstract] What it is
> The **rules** of a system define its scope, its boundaries and its degrees of freedom: laws, contracts, incentives, punishments, constitutions, property rights, the terms of a game. Rules shape all the behavior below them. Meadows' advice: to understand the deepest malfunctions of a system, **look at the rules and at who has power over them**.

## In plain language

Change the rules of a game and you change the game. Make students grade each other instead of the teacher grading them and the classroom changes. Tie bonuses to team results instead of individual targets and cooperation appears. Give fishers secure, tradeable quotas instead of an open race to fish and the race stops. Rules are powerful because they decide what each player is rewarded or punished for, and the players then do the rest.

That's also why **power over rules** is so contested. Whoever writes the rules decides which loops exist, who gets information, who bears costs. Meadows' warning: be suspicious when the rules are being written by those who benefit from them, a common source of [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|success to the successful]].

## Why it sits here on the list

- Rules **create and remove** feedback loops and information flows, so they rank above them.
- But rules are made by the system to serve its goals: they rank below self-organization (the power to change rules) and goals.

## Examples

| Area | Rule | Its effect |
|---|---|---|
| **Personal** | "No phones at the table" | changes family conversation more than any number of reminders |
| **Work** | How bonuses are calculated; who can approve what | shapes cooperation, risk-taking, speed |
| **Society** | Constitutions, property rights, voting rules | who has power and how it can be checked |
| **Environment** | Quotas, protected areas, polluter-pays | turns a commons from open access to managed |
| **Technology** | Mandatory code review; access policies | defines what gets in and who can change what |

## In the models

The commons: a quota of 45 head, a rule agreed by all, keeps the pasture healthy without changing anyone's motives.

<!-- auto:bot:commons:regulated -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Tragedy of the commons: a shared pasture"
  x-axis "years" [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]
  y-axis "" 0 --> 100
  line [100, 95.4, 89.4, 83.4, 81.3, 80.5, 80.2, 80.1, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80]
  line [10, 20.5, 41.4, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45]
```

*Lines: blue = Grass (% of capacity) · orange = Cattle (head)*
<!-- /auto:bot:commons:regulated -->

> [!sim] commons
> Interactive: [Tragedy of the commons](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/commons). Try a quota of 90: a rule that's too loose is no rule.

## Pitfalls

- **Rules that invite [[study/thinking-in-systems-a-primer/traps/rule-beating.en|rule beating]]:** letter without spirit.
- **Rules made by the winners for the winners.** Meadows' example, I believe, is the rules of world trade, written largely by and for large corporations. *(⚠️ check)*
- **Rules without enforcement** don't create a loop at all.

## Going deeper

**Institutions as the rules of the game.** Economist Douglass North (Nobel prize 1993) defined institutions as "the rules of the game in a society". His work on how rules evolve, and on who has power to change them, is the economic version of this leverage point. *(background)*

**Ostrom's design principles** (see the [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|commons]]) are a detailed recipe for rules that work: made by the users, monitored, with graduated sanctions. *(background)*

**In this library** *(Claude's connections)*: [[books/zivalska-farma|Živalska farma]] (Orwell): the history of a revolution told through its seven commandments and how they're quietly rewritten by those in power. [[books/drzava|Država]] (Plato, on your list): an early, systematic attempt to design the rules of a whole society from its goal (justice) downward, and a cautionary example of what happens when rules are set by a few.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/traps/rule-beating.en|Rule beating]] · [[study/thinking-in-systems-a-primer/traps/tragedy-of-the-commons.en|Tragedy of the commons]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 Information flows]] · [[study/thinking-in-systems-a-primer/leverage/lp-04-self-organization.en|#4 Self-organization]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- Where should you look first to understand a system's deepest malfunctions, according to Meadows?
> At its rules, and at who has power over them.

> [!question]- Why do rules rank above information flows and loops?
> Rules decide which loops and information flows exist in the first place.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Her examples of rules (I believe a university without exams, and the WTO's trade rules). Check.
