---
type: "concept"
title: "Luck and risk"
book: "psihologija-denarja-brezcasni-nauki-o-premozenju"
chapter: 2
lang: "en"
confidence: "medium"
tags: ["concept", "luck", "risk", "tool"]
updated: "2026-12-23"
---
# Luck and risk

## Definition

**Luck** is when the outcome is better than the decision deserved; **risk** is when it's worse. Housel treats them as two faces of the same force: both follow from the fact that billions of other people and events we don't control affect the outcome ([[study/psihologija-denarja-brezcasni-nauki-o-premozenju/chapters/02-luck-risk.en|ch. 2]]). In his 2018 essay he calls this the **earned success and deserved failure fallacy** ([collabfund.com, 2018](https://collabfund.com/blog/the-psychology-of-money/)).

## Tool: 1,000 investors with the same skill

> [!sim] luck

The tool simulates 1,000 investors who make **exactly the same decision** every year (same average return, same risk); only the random returns differ. One of them has **extra skill** (by default +3 % a year).

**Defaults (7 % return, volatility 20 %, 20 years, seed 1):** the best investor turns 1 € into about **28 €**, the median investor into **2.7 €**, and the skilled investor (**4.8 €**) ranks only **241st**. Skill worth 3 % a year is real, and still invisible in one 20-year record.

**Try this:**
- Lower volatility to **5 %**: the skilled investor climbs to **4th**. When noise is low, outcomes reveal skill.
- Raise the years to **40**: the skilled investor climbs to **29th**, but the best result (**337 €**) is still pure luck.

## What the tool shows (and what it doesn't)

| It shows | It doesn't show |
|---|---|
| The best results in a noisy environment are mostly luck | That skill doesn't matter (it shows up in the long run) |
| Revealing skill takes many years or little noise | Real return distributions (fat tails) |
| "Best investor" rankings are mostly rankings of luck | That all successful people are merely lucky |

*(Claude's assessment)*

## Analysis

**How long until skill shows?** A rough estimate: with 20 % volatility and a 3 % yearly edge you need about (20/3)² ≈ 44 years for the edge to reach one standard error; for statistical confidence (two errors), more than a century *(Claude's assessment; the standard error of the mean return is σ/√T)*. So one investor's record is almost useless as evidence of skill. Kahneman reaches the same conclusion about stock pickers in the [[study/thinking-fast-and-slow/biases/illusion-of-validity.en|illusion of validity]].

**Risk isn't just volatility.** Housel later shows (chapters 5 and 13) that the most important risk is **ruin** (being forced out of the game), not fluctuation. The [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/survival.en|survival]] tool shows this with leverage. *(Claude's connection)*

**Asymmetric attribution.** People credit their own successes to themselves and their failures to circumstances, and do the reverse for others (the fundamental attribution error *(background)*). Housel recommends symmetry: when judging others, forgive their failures; when judging yourself, don't take all the credit for success. *(Claude's assessment)*

## Self-test questions

> [!question]- What is the earned success and deserved failure fallacy?
> The belief that successful people earned their success through decisions and unsuccessful people earned their failure through mistakes, ignoring the role of luck and risk.

> [!question]- What does the 1,000-investor tool show with the default settings?
> That an investor with a real 3 % yearly edge ranks only 241st after 20 years, while the best results go to investors with no edge: in a noisy environment outcomes reveal mostly luck.

> [!question]- When do outcomes reveal skill better?
> When noise (volatility) is low or the period (number of decisions) is very long.

## Links

- **In this book:** [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/studies/gates-and-evans.en|Gates and Evans]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/tails.en|tail events]], [[study/psihologija-denarja-brezcasni-nauki-o-premozenju/concepts/survival.en|survival]].
- **Guides:** [[study/thinking-fast-and-slow/biases/illusion-of-validity.en|Illusion of validity]], [[study/thinking-fast-and-slow/concepts/regression-to-the-mean.en|Regression to the mean]] (Kahneman), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/randomness.en|Randomness]] (Pinker).

## Reliability

**Medium.** The concept comes from the book and the essay; the tool and the calculation are Claude's illustration.
