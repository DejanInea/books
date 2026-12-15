---
type: "chapter"
title: "Ch. 7 Hits and False Alarms (Signal Detection and Statistical Decision Theory)"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 7
lang: "en"
confidence: "medium"
tags: ["chapter", "signal-detection", "statistics", "decision-making", "law"]
updated: "2026-12-15"
---
# Chapter 7: Hits and False Alarms (Signal Detection and Statistical Decision Theory)

## Summary

Many decisions share the same shape: the evidence is **noisy**, yet we must answer "yes" or "no". Is the shadow on the X-ray a tumour? Is the defendant guilty? Is the blip on the radar a plane? Is the effect in the experiment real? Pinker applies **signal detection theory** to all of them. The theory grew out of radar in the Second World War and psychophysics in the 1950s. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection.en|signal detection theory]]

> [!sim] signal

The key idea is that every such decision involves **two separate quantities**:
- **Sensitivity** (*d′*): how well the evidence separates signal from noise. It depends on the quality of the evidence, instruments, expertise.
- **Criterion** (*β* or *c*): how much evidence we require before saying "yes". This is a **choice**, not a fact.

The four outcomes (hit, miss, false alarm, correct rejection) are unavoidable. At a given sensitivity, moving the criterion **trades one error for the other**: fewer misses means more false alarms, and vice versa. Only **greater sensitivity**, meaning better evidence, can reduce both at once.

Where to put the criterion is **a question of values**, not statistics: it depends on how common the signal is (the base rate) and how costly each error is. Pinker's main example is **the law**. Blackstone's principle ("better that ten guilty persons escape than that one innocent suffer") is a statement about the ratio of error costs, and "beyond reasonable doubt" is a criterion set high. When a society changes a standard of proof (for example, to a "preponderance of the evidence" in university disciplinary hearings), it isn't deciding about truth but about how many innocent people it is willing to convict in order to catch more of the guilty. *(⚠️ check which legal cases Pinker cites)*

The second part of the chapter shows that **significance testing** is the same framework: the null hypothesis is "noise", the significance level *α* (usually 5 %) is the permitted false-alarm rate, and the test's power is the hit rate. Pinker warns about a common error: **a p-value is not the probability that the null hypothesis is true**. It is the probability of data this extreme *if* it were true. This mix-up, together with low power, neglected base rates and "fishing" for significant results, is part of the explanation for the **replication crisis**. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]]

## Key ideas

- **Two numbers, not one**: sensitivity (quality of evidence) and criterion (readiness to say "yes").
- **The trade-off is unavoidable**: at a given sensitivity, fewer misses cost more false alarms.
- **The optimal criterion** depends on the base rate and the costs of errors; it is a moral, not merely technical, decision.
- **With rare signals most alarms are false**, even with a very good detector (screening, security).
- **p < 0.05 is not "95 % likely to be true"**; without the prior probability we can't know that.

## Numbers from the tool

| Case | Setting | Result |
|---|---|---|
| Cancer screening | d′ = 2, base rate 1 %, a miss 20 times costlier | at criterion 1: 84 % hits, 16 % false alarms; of the positives only 5 % are ill |
| Jury (Blackstone) | d′ = 1.5, half the defendants guilty, a false conviction 10 times worse | the optimal criterion convicts 22 % of the guilty and 1 % of the innocent |
| Airport security | d′ = 3, one threat in 10,000 | per 100,000 passengers 9 hits and 6,680 false alarms: an alarm is real 0.14 % of the time |

## What to look for when rereading

- Which examples Pinker uses to introduce the theory (radiology, eyewitnesses, radar).
- How he treats **standards of proof** and the controversy over university disciplinary hearings.
- How he explains the **misreading of p-values** and the link to the replication crisis.

## Self-check questions

> [!question]- Which two quantities does signal detection theory separate?
> Sensitivity (how well the evidence separates signal from noise) and criterion (how much evidence we require for "yes").

> [!question]- What happens when you lower the criterion at the same sensitivity?
> More hits and fewer misses, but also more false alarms.

> [!question]- What does the optimal criterion depend on?
> The base rate of the signal and the ratio of the costs of a miss and a false alarm.

> [!question]- What does Blackstone's principle say in signal-detection language?
> That a false alarm (convicting an innocent person) is 10 times costlier than a miss, so the criterion must be high.

> [!question]- What is a p-value NOT?
> The probability that the null hypothesis is true (or that the result is due to chance).

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]] (why most alarms are false), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en|Texas sharpshooter]] (many tests, some false alarms), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility.en|expected utility]] (probability × cost).
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/wisdoms/honor-information.en|honor information]]: greater sensitivity (better information) is the only way to improve both kinds of error at once. *(Claude's connection)*

## Confidence

**Medium.** The theory is standard; Pinker's examples, especially the legal ones, need checking.

> [!warning] ⚠️ Check against the book
> - Which legal cases and standards of proof Pinker discusses (Blackstone, university hearings).
> - Whether statistical significance is treated in this chapter or in Ch. 9.
