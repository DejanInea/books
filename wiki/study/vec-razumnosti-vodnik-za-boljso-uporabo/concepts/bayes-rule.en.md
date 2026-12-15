---
type: "concept"
title: "Bayes' rule"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "en"
confidence: "high"
tags: ["concept", "bayes", "probability", "evidence", "base-rate"]
updated: "2026-12-15"
---
# Bayes' rule

## Definition

**Bayes' rule** says how much to believe a hypothesis *H* after seeing data *D*:

**P(H | D) = P(D | H) · P(H) / P(D)**

- **P(H)**, the *prior*: how likely the hypothesis was before the data (often the **base rate**).
- **P(D | H)**, the *likelihood*: how likely the data would be if the hypothesis were true.
- **P(D)**, the *marginal*: how likely the data are overall, true hypothesis or not: P(D | H)·P(H) + P(D | not H)·P(not H).
- **P(H | D)**, the *posterior*: what you should believe after the data.

## In plain language

Your belief after the evidence should depend on three things: how plausible the idea was to begin with, how well it explains the evidence, and how common the evidence is anyway. A positive test means little if the disease is rare and false positives are common, because most positives then come from the many healthy people.

## In the book

Pinker's central example is a version of the classic **mammography problem** *(⚠️ check his exact numbers)*: 1 % of women screened have breast cancer; the test catches 90 % of them; 9 % of healthy women also test positive. A woman tests positive. What is the chance she has cancer? Most people, including most doctors in David Eddy's and Gerd Gigerenzer's studies, say around 80–90 %. The right answer is about **9 %**.

Try it:

> [!sim] bayes

Think of 1,000 women: 10 have cancer, 9 of them test positive; of the 990 healthy, about 89 also test positive. Of 98 positives, only 9 are ill. Put this way (**natural frequencies**), the answer becomes almost obvious. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies.en|natural frequencies]]

## The math, a second way: odds

Bayes' rule is simplest in odds form: **posterior odds = prior odds × likelihood ratio**.
- Prior odds of cancer: 1 : 99.
- Likelihood ratio of a positive test: 90 % / 9 % = 10.
- Posterior odds: 10 : 99, i.e. 10 / 109 ≈ 9 %.

A second independent positive test multiplies by 10 again: 100 : 99, a bit over 50 %. This is what the "Test the positives again" button in the tool shows. *(background)*

## Why intuition fails

- **Base-rate neglect:** we focus on how well the test fits the hypothesis (90 %) and ignore how rare the hypothesis is. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]]
- **Confusing P(D | H) with P(H | D):** "the test is 90 % accurate" is read as "positive means 90 % ill". Lawyers call it the **prosecutor's fallacy**. *(background)*
- **Single-event probabilities** are an unnatural format; frequencies are natural (see [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/ecological-rationality.en|ecological rationality]]).

## Beyond medicine

Pinker uses Bayes as a model of **all belief revision**: extraordinary claims (psychics, miracles, conspiracies) start with tiny priors, so they need extraordinary evidence. Scientific replication works as repeated testing: each independent confirmation multiplies the odds. And Bayes explains why reasonable people with different priors can see the same evidence and still disagree, though they should converge as evidence accumulates. *(⚠️ check which applications Pinker discusses)*

## Common misunderstandings

- **"Bayes means beliefs are subjective, so anything goes."** Priors can differ, but the update rule is strict, and with enough evidence posteriors converge.
- **"A test with 90 % sensitivity is right 90 % of the time."** Only if the base rate happens to make it so; accuracy depends on prevalence.
- **"Base rates are prejudice."** Sometimes using them is forbidden for moral reasons, which is a different question from whether they are informative. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates.en|forbidden base rates]]

## Going deeper

- **Bayesian brain.** Predictive-processing theories model perception as Bayesian inference: the brain combines prior expectations with sensory evidence. Barrett's *How Emotions Are Made* builds on this. *(background)*
- **Bayesian vs. frequentist statistics:** Ch. 7 (significance testing) shows the other school, and why a *p*-value is not the probability that the hypothesis is true. *(background)*

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies.en|Natural frequencies]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability.en|conditional probability]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/statistical-significance.en|statistical significance]].
- *Thinking in Systems*: a Bayesian update is a [[study/thinking-in-systems-a-primer/concepts/balancing-loop.en|balancing loop]] between belief and evidence; [[study/thinking-in-systems-a-primer/wisdoms/stay-humble.en|stay humble, stay a learner]] is the same attitude. *(Claude's connection)*
- [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Barrett): the predicting brain. [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant): updating instead of defending. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/05-beliefs-and-evidence.en|Ch. 5]].

## Recall questions

> [!question]- Name the four terms of Bayes' rule.
> Prior P(H), likelihood P(D|H), marginal probability of the data P(D), and posterior P(H|D).

> [!question]- With 1 % prevalence, 90 % sensitivity and 9 % false positives, what is the chance of disease after a positive test?
> About 9 %: of 1,000 people, 9 true positives against about 89 false positives.

> [!question]- State Bayes' rule in odds form.
> Posterior odds = prior odds × likelihood ratio, where the likelihood ratio is P(D|H) / P(D|not H).

> [!question]- Why do extraordinary claims require extraordinary evidence, in Bayesian terms?
> Their prior is tiny, so only evidence with a very large likelihood ratio (very unlikely if the claim is false) can raise the posterior meaningfully.

> [!question]- What is the prosecutor's fallacy?
> Confusing the probability of the evidence given innocence with the probability of innocence given the evidence.

## Confidence

**High** for the rule and the math; check Pinker's exact version of the mammography example and his further applications.

> [!warning] ⚠️ Check against the book
> - The numbers Pinker uses in the mammography problem.
> - Which applications of Bayes (paranormal claims, replication, medicine) he discusses.
