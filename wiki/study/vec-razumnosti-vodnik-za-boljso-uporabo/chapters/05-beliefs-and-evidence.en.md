---
type: "chapter"
title: "Ch. 5 Beliefs and Evidence (Bayesian Reasoning)"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "en"
confidence: "medium"
tags: ["chapter", "bayes", "base-rates", "evidence"]
updated: "2026-12-15"
---
# Chapter 5: Beliefs and Evidence (Bayesian Reasoning)

## Summary

How much should a piece of evidence change what you believe? **Bayes' rule** gives the answer: the credence in a hypothesis after the evidence depends on its **prior** (how likely it was beforehand), the **likelihood** (how well it predicts the evidence) and how common the evidence is in general. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]]

> [!sim] bayes

Pinker's showcase is **medical diagnosis**: with a rare disease and an imperfect test, most positive results are false alarms, yet most people, including doctors, estimate the probability of disease as roughly the test's sensitivity. This is **base-rate neglect**, driven by **representativeness**: we judge how well the evidence fits the hypothesis and forget how rare the hypothesis is. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]]

The error shrinks dramatically when the same information is given as **natural frequencies** ("10 of 1,000 women have cancer; 9 of them test positive; 89 of the 990 others also test positive"). Pinker sides partly with Gigerenzer here: the mind is better at Bayes than it looks, if information is presented the way we experience it. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies.en|natural frequencies]]

Bayes then becomes a **general model of rational belief**: extraordinary claims (miracles, psychic powers, wild conspiracies) start with tiny priors and need correspondingly strong evidence; a single surprising scientific result should move us less than we think, and replication should move us more. Pinker links this to the **replication crisis** in psychology and medicine. *(⚠️ check how much of this is in Ch. 5)*

Finally, the uncomfortable part: **forbidden base rates**. Statistically, group membership (age, sex, ethnicity, religion) can carry information about individuals, and Bayes says to use all information. But using it can be unfair, self-fulfilling, or morally wrong, and people (sometimes rightly) refuse to. Pinker presents this as a genuine conflict between accuracy and fairness, and argues that such choices should be made openly, as a **policy decision**, not as a denial of statistics. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates.en|forbidden base rates]]

## Key ideas

- **Posterior ∝ likelihood × prior.**
- **Base rates matter**, often more than the evidence; ignoring them is the most consequential probability error.
- **Natural frequencies** make Bayesian reasoning intuitive.
- **Extraordinary claims require extraordinary evidence** is Bayes in a slogan (Hume on miracles, Sagan).
- **Accuracy and fairness can conflict**; decide openly when to forgo base rates.

## What to look for when rereading

- **Pinker's numbers** in the medical example and the doctors' typical answers.
- **His discussion of Hume on miracles** and of the replication crisis.
- **How he handles the moral question** of forbidden base rates: which examples, which conclusion.

## Self-check questions

> [!question]- Why does a positive test for a rare disease often mean the patient is probably healthy?
> Because the many healthy people produce more false positives than the few sick people produce true positives.

> [!question]- What is representativeness, and how does it cause base-rate neglect?
> Judging probability by how well a case matches a category's prototype; we look at fit and ignore how rare the category is.

> [!question]- What makes Bayesian problems easier?
> Natural frequencies: counts of people rather than single-event probabilities.

> [!question]- Explain "extraordinary claims require extraordinary evidence" in Bayesian terms.
> A low prior needs a very high likelihood ratio to produce a high posterior.

> [!question]- What is a "forbidden base rate"?
> A statistically informative group base rate that people refuse to use, for reasons of fairness or morality.

## Connections

- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/wisdoms/stay-humble.en|stay humble]] and [[study/thinking-in-systems-a-primer/wisdoms/expose-mental-models.en|expose your mental models]]: Bayesian updating is the formal version of holding models loosely. *(Claude's connection)*
- [[books/premisli-se-enkrat-zakaj-je-dobro|Premisli še enkrat]] (Grant), [[books/kako-nastajajo-custva-skrivno-zivljenje-mozganov|Kako nastajajo čustva]] (Barrett). *(Claude's connection)*

## Confidence

**Medium.** The core of the chapter is certain; examples and the scope of the moral discussion should be checked.

> [!warning] ⚠️ Check against the book
> - Whether Hume on miracles and the replication crisis are discussed in Ch. 5.
> - Which examples of forbidden base rates Pinker gives.
