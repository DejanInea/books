---
type: "concept"
title: "Generous tit for tat"
book: "das-in-dobis-kako-z-dajanjem"
chapter: 7
lang: "en"
confidence: "high"
tags: ["concept", "game-theory", "forgiveness", "tool"]
updated: "2026-12-23"
---
# Generous tit for tat

## Definition

**Generous tit for tat** is a strategy for repeated relationships ([[study/das-in-dobis-kako-z-dajanjem/chapters/07-chump-change.en|ch. 7]]):
1. **start by cooperating** (trusting);
2. when the other cooperates, cooperate;
3. when they exploit you, **usually respond in kind** (don't cooperate),
4. but **forgive occasionally**: cooperate anyway after about one in three defections.

Grant's phrasing: "never forget a good turn, but occasionally forgive a bad one" (*source: a reader's note quoting the book*). For a giver this means: generous to everyone, adaptable toward takers, but not vengeful.

## Origins *(background)*

- **Robert Axelrod** (1980–84) ran tournaments of strategies in the repeated [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prisoners-dilemma.en|prisoner's dilemma]]. The simple **tit for tat** (Anatol Rapoport) won: nice, retaliatory, forgiving, clear.
- **Martin Nowak and Karl Sigmund** (1992, *Nature*) showed that in a world with **mistakes** (a move flips by accident), tit for tat falls into endless chains of retaliation. In evolutionary dynamics the **generous** variant wins, forgiving about **a third** of defections.

## Tournament: who survives over generations?

> [!sim] tft

Five strategies play a repeated prisoner's dilemma (both cooperate: 3 and 3; both defect: 1 and 1; cooperator vs defector: 0 and 5) with a chance of mistakes. After each generation, strategies that earn more grow their share (replicator dynamics, Claude's implementation).

**Default (5 % mistakes, forgive 35 % of defections, 20 % takers, 100 rounds per encounter):** takers grow at first by exploiting the selfless givers and peak at about **23 %** in **generation 5**; by **generation 38** they're gone. After 100 generations generous tit for tat holds about **69 %**, selfless givers **20 %**, plain tit for tat **11 %**, and grudgers disappear.

**Try this:**
- **No mistakes (0):** the reciprocating strategies tie (generous, plain and grudger at 25–28 % each), and takers disappear. Generosity pays **because the world is noisy**.
- **Forgiveness 1** (forgive everything): the generous player becomes a selfless giver, and plain tit for tat takes over (**86 %**). Generous doesn't mean unconditional.
- **Half takers at the start:** within five generations they climb to almost **60 %**, then fall below **10 %** by generation **19**; the generous strategy ends at **84 %**.
- **5 rounds per encounter:** the future matters less, forgiveness doesn't pay, and plain tit for tat wins (**85 %**).

## What the tournament shows (and what it doesn't)

| It shows | It doesn't show |
|---|---|
| In a noisy world, occasional forgiveness is an advantage, not a weakness | Reputation: players don't know each other before meeting (that's sincerity screening) |
| Selfless givers enable the takers' early rise | That real-life shares would be this clean |
| The length of a relationship ("the shadow of the future") decides whether cooperation pays | Communication: in real life we can explain a mistake |

*(Claude's assessment)*

## Analysis

**Why forgive.** Real relationships contain many "mistakes": a missed message, a bad day, a misunderstanding. A strict matcher (tit for tat) answers each with retaliation and the relationship gets caught in a chain. The generous player breaks the chain. That's a strategic reason to forgive, not just a moral one. *(Claude's assessment)*

**Selfless givers as food for takers.** The tournament shows an uncomfortable truth from chapter 1: when a population has many unconditional givers, takers thrive. Selflessness isn't only a personal risk; it feeds the takers in the group. *(Claude's connection)*

## Self-test questions

> [!question]- How does generous tit for tat work?
> Start by cooperating, cooperate when the other cooperates, usually answer a defection with a defection, but forgive about a third of defections and cooperate anyway.

> [!question]- Why does generous tit for tat beat plain tit for tat when mistakes happen?
> Because plain tit for tat falls into an endless chain of retaliation after a mistake, while the generous version occasionally breaks the chain and restores cooperation.

> [!question]- What happens if the generous player forgives every defection?
> They become a selfless giver whom takers exploit; plain tit for tat takes over.

> [!question]- Who showed that the generous variant wins in a world with mistakes?
> Martin Nowak and Karl Sigmund (1992).

## Links

- **In this book:** [[study/das-in-dobis-kako-z-dajanjem/concepts/sincerity-screening.en|sincerity screening]], [[study/das-in-dobis-kako-z-dajanjem/concepts/reciprocity-styles.en|three styles]], [[study/das-in-dobis-kako-z-dajanjem/concepts/success-ladder.en|success ladder]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prisoners-dilemma.en|Prisoner's dilemma]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/game-theory.en|Game theory]] (Pinker).

## Reliability

**High** for the strategy and the game theory (well researched); Grant's phrasing is confirmed only by a reader's note; the tournament is Claude's implementation.
