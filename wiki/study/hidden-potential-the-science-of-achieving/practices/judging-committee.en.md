---
type: "practice"
title: "Judging committee"
book: "hidden-potential-the-science-of-achieving"
chapter: 3
lang: "en"
confidence: "medium"
tags: ["practice", "tool", "perfectionism", "advice"]
updated: "2026-12-22"
---
# Judging committee

## The idea

A perfectionist doesn't know when to stop. Grant proposes an **outside stopping rule**: show your work to a committee of **5–7 people**, a mix of **insiders** (who know the field) and **outsiders** (who see it with fresh eyes). Each rates it **from 0 to 10** and says **what would bring it closer to a 10**. You decide an **aspirational score** (e.g. 9) and an **acceptable score** (e.g. 8) in advance ([[study/hidden-potential-the-science-of-achieving/chapters/03-imperfectionists.en|ch. 3]]).

Why a score **and** advice: the number tells you **where** you are; the advice tells you **how to move on**. The question "how closer to a 10" is a form of [[study/hidden-potential-the-science-of-achieving/practices/advice-not-feedback.en|asking for advice]] and gets past politeness.

## Tool

> [!sim] committee

The tool computes the mean and the lowest score, tells you whether you've hit the stopping rule (by default: nobody below acceptable **and** at least half at aspirational), warns if you have no outsiders or the committee is too small or too large, sorts advice from the lowest score up (that's where there's most to gain) and drafts the request message.

## The stopping rule *(Claude's formalisation)*

Let the aspirational score be **A** and the acceptable one **B**:
- **done** when the lowest score is ≥ B and at least half the scores are ≥ A;
- **acceptable, could be better** when the lowest score is ≥ B but fewer than half reach the aspirational score;
- **more work** when someone is below B; start with their advice.

Grant talks about aspirational and acceptable scores; the exact rule (minimum and half) is Claude's choice for the tool; adjust it.

## Pitfalls *(Claude's assessment)*

- **A committee of friends only** → inflated scores. Hence outsiders and the request for advice.
- **Endless reviewing:** the committee is a stopping rule, not a new source of polishing. Once you reach the bar, ship.
- **The mean hides spread:** scores of 10, 10, 4 average 8, but one person sees a serious problem. That's why the tool also looks at the minimum.
- **Don't take every piece of advice:** filter like a [[study/hidden-potential-the-science-of-achieving/concepts/human-sponge.en|sponge]].

## Self-check questions

> [!question]- Why does the committee also need outsiders?
> Because insiders share the same assumptions; outsiders see with fresh eyes and are less polite about house habits.

> [!question]- Why isn't it enough to look only at the mean score?
> Because the mean hides spread: one very low score can point to a serious problem others don't see.

> [!question]- What do you add to a 0–10 score to get useful information?
> The question of what would bring the work closer to a 10 (forward-looking advice).

## Connections

- [[study/hidden-potential-the-science-of-achieving/chapters/03-imperfectionists.en|Ch. 3]] · [[study/hidden-potential-the-science-of-achieving/concepts/imperfectionism.en|Imperfectionism]] · [[study/hidden-potential-the-science-of-achieving/practices/advice-not-feedback.en|Ask for advice]]
- [[study/hidden-potential-the-science-of-achieving/practices/brainwriting.en|Brainwriting]] (ch. 8): there too, everyone rates alone first, and only then the group. *(Claude's connection)*

## Confidence

**Medium.** The committee, the 0–10 scale and the two thresholds come from summaries; the stopping rule and pitfalls are Claude's extension.

> [!warning] ⚠️ Check against the book
> - Whether Grant recommends exactly 5–7 members and scores of 9 and 8, or whether these are just examples.
