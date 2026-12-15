---
type: "concept"
title: "The prisoner's dilemma"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 8
lang: "en"
confidence: "high"
tags: ["concept", "game-theory", "cooperation", "axelrod", "tit-for-tat"]
updated: "2026-12-15"
---
# The prisoner's dilemma

## Definition

Two players choose at the same time: **cooperate** or **defect**. The payoffs are ordered **T > R > P > S** (and usually 2R > T + S):

| | Other cooperates | Other defects |
|---|---|---|
| **You cooperate** | R = 3 (reward for cooperation) | S = 0 (sucker) |
| **You defect** | T = 5 (temptation) | P = 1 (punishment for mutual defection) |

Whatever the other player does, defecting is better for you (5 > 3 and 1 > 0). Defection is therefore the **dominant strategy**, and (defect, defect) the only **Nash equilibrium**. Yet mutual defection (1, 1) is worse for both than cooperation (3, 3). **Each individual's rationality leads to an outcome that is bad for both.**

The name comes from Albert Tucker's story (1950) of two suspects interrogated separately; Flood and Dresher had studied the game at RAND before that. *(background)*

## The repeated dilemma and Tit for Tat

When players meet again and again, the calculation changes: defecting today has a cost tomorrow. In 1980 Robert Axelrod ran two computer tournaments of strategies. Both were won by the simplest, Anatol Rapoport's **Tit for Tat**: cooperate in the first round, then copy your opponent's previous move. Axelrod summed up the traits of successful strategies *(background)*:
- **nice**: never defects first;
- **retaliatory**: punishes defection at once;
- **forgiving**: cooperates again once the opponent does;
- **clear**: the opponent quickly understands what it is dealing with.

Surprisingly, Tit for Tat **never beats any opponent** in a single match (it can only draw or lose by one round), yet it collects the most points overall because it builds mutual benefit with other cooperators.

> [!sim] dilemma

## Noise changes the story

In the real world, moves are mis-executed or misread. Between two Tit for Tat players, a single mistake triggers a long chain of alternating retaliation. In the tool, with 5 % noise, two such players score 2.37 points per round, while two **generous** ones (forgiving a third of defections) score 2.86. Nowak and Sigmund showed that in a noisy world Generous Tit for Tat and **Pavlov** (repeat your move if the outcome was good, switch otherwise) win out evolutionarily. *(background)* In the tool, with 5 % noise, Generous Tit for Tat holds 76 % of the population after 150 generations.

## When cooperation breaks down

- **A known end**: if both know round 10 is the last, defecting in round 10 is rational, hence in round 9 too, and so back to round 1 (backward induction). In experiments people nevertheless cooperate until near the end.
- **A short "shadow of the future"**: whoever doesn't expect to meet again has no reason to cooperate (tourists, anonymous online interactions).
- **Many players**: in group dilemmas punishment is diffuse and the defector hard to find. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/public-goods.en|public goods]]

## Real-world cases *(background)*

- **The First World War trench truces** ("live and let live"): opposing units long spared each other, until headquarters began rotating units regularly and ordering raids (Axelrod 1984).
- **Arms races**, price wars, doping in sport.
- **Reciprocal altruism** in animals (Trivers 1971): vampire bats share blood with those that shared with them.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/game-theory.en|game theory]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/public-goods.en|public goods and the tragedy of the commons]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/chicken-and-coordination.en|chicken and coordination]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/traps/escalation.en|escalation]]: the chain of retaliation under noise is a reinforcing loop that only forgiveness ("one side gives way") breaks, as in Meadows's trap. *(Claude's connection)*
- [[books/das-in-dobis-kako-z-dajanjem|Give and Take]] (Grant): successful "givers" are really Generous Tit for Tat, not unconditional cooperators. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/08-self-and-others.en|Ch. 8]]

## Recall questions

> [!question]- What is the order of payoffs in the prisoner's dilemma?
> T > R > P > S (temptation > reward > punishment > sucker).

> [!question]- What is the Tit for Tat strategy?
> Cooperate in the first round, then copy the opponent's previous move.

> [!question]- Which four traits of successful strategies did Axelrod list?
> Nice, retaliatory, forgiving, clear.

> [!question]- Why does Tit for Tat struggle in a noisy world?
> A single mistake sets off a chain of alternating retaliation; generous strategies do better.

> [!question]- Why does cooperation collapse when the last round is known?
> Backward induction: defecting is rational in the last round, hence in the one before, and so on to the first.

## Confidence

**High** for the theory and Axelrod's findings; check whether Pinker mentions the tournaments.

> [!warning] ⚠️ Check against the book
> - Whether Pinker describes Axelrod's tournaments and Tit for Tat.
