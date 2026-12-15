---
type: "concept"
title: "Signal detection theory"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 7
lang: "en"
confidence: "high"
tags: ["concept", "signal-detection", "decision-making", "medicine", "law"]
updated: "2026-12-15"
---
# Signal detection theory

## Definition

**Signal detection theory** (SDT) describes yes/no decisions based on noisy evidence. The evidence (e.g. how suspicious a shadow on an X-ray looks) is distributed differently when there is no signal (**noise**) and when there is one (**signal + noise**); the two distributions overlap. The decision-maker picks a **criterion** and says "yes" above it.

| | You say "yes" | You say "no" |
|---|---|---|
| **Signal present** | hit | miss |
| **Signal absent** | false alarm | correct rejection |

## Two quantities

- **Sensitivity** *d′* = the distance between the two distributions' means, in standard deviations. In practice *d′ = z(hit rate) − z(false-alarm rate)*. *d′ = 0* means guessing; *d′ = 3* is a very good detector.
- **Criterion** *c* (where the cut-off sits) or *β* (the likelihood ratio at the cut-off). A liberal criterion gives many hits and many false alarms; a conservative one, few of both.

Move the criterion and watch hits and false alarms change together; change *d′* and the ROC curve bows outwards.

> [!sim] signal

## The optimal criterion *(background)*

Say "yes" when the likelihood ratio of the evidence exceeds

**β* = [P(noise) / P(signal)] × [cost of a false alarm / cost of a miss]**

(more precisely, the second bracket holds the benefit of a correct rejection plus the cost of a false alarm, over the benefit of a hit plus the cost of a miss). With equal-variance normal distributions, the optimal cut-off is *c* = ln β* / d′ + d′ / 2. Consequences:
- **A rare signal** pushes the criterion up. In cancer screening with 1 % prevalence the optimal criterion is high even if a miss costs 20 times more than a false alarm (in the tool: β* ≈ 5, *c* ≈ 1.8).
- **A costly miss** pushes it down. A smoke alarm should go off at a burnt pancake.
- **A costly wrongful conviction** (Blackstone, 10 : 1) pushes it very high. With weak evidence (*d′* = 1.5) the optimal criterion convicts only 22 % of the guilty, but also only 1 % of the innocent.

## The ROC curve

The **ROC** (receiver operating characteristic) curve plots the hit rate against the false-alarm rate for every possible criterion. The diagonal is guessing; the more the curve bows towards the top left, the higher *d′*. The area under the curve (AUC) is the probability that a random signal gets a higher score than a random noise case; it is used to rate diagnostic tests and machine-learning classifiers. *(background)*

## Applications

- **Medicine**: radiologists differ both in *d′* and in criterion; a second opinion or AI can raise *d′*.
- **Police lineups**: sequential lineups were long praised as more accurate, but ROC analyses showed that witnesses mostly just become more cautious (a higher criterion), not more accurate (Wixted et al.). *(background)*
- **Law**: "beyond reasonable doubt" is a high criterion, "preponderance of the evidence" (civil cases) a low one. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/07-hits-and-false-alarms.en|Ch. 7]]
- **Security**: with one threat in 10,000, even at *d′ = 3* only about one alarm in 700 is real.

## Common misunderstandings

- **"A more accurate test means fewer false alarms."** Not necessarily; it may just be more conservative and miss more.
- **"Percentage correct measures quality."** No; with rare signals "always say no" scores 99 % correct.
- **"The criterion is a technical question."** It depends on the costs of errors, and so on values.

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]] (the likelihood ratio), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]] (the same framework), [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility.en|expected utility]].
- [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|How Emotions Are Made]] (Barrett): the brain as a predictor that constantly sets criteria for noisy bodily signals. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/07-hits-and-false-alarms.en|Ch. 7]]

## Recall questions

> [!question]- What does d′ measure?
> How well the evidence separates signal from noise: the distance between the distributions in standard deviations.

> [!question]- How do you compute d′ from rates?
> d′ = z(hit rate) − z(false-alarm rate).

> [!question]- Why does a rare signal push the optimal criterion up?
> Because there is far more noise, so a low criterion would produce a flood of false alarms.

> [!question]- What does the ROC curve show?
> The hit rate against the false-alarm rate for every criterion at a given sensitivity.

> [!question]- Why is percentage correct a poor measure of a detector?
> It depends on the base rate and the criterion; with rare signals "always say no" already scores high.

## Confidence

**High** for the theory; check which examples Pinker uses.

> [!warning] ⚠️ Check against the book
> - Pinker's examples (radiology, eyewitnesses, juries, radar) and whether he uses the term d′.
