---
type: "concept"
title: "Forbidden base rates"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: 5
lang: "en"
confidence: "medium"
tags: ["concept", "base-rates", "fairness", "profiling", "ethics"]
updated: "2026-12-15"
---
# Forbidden base rates

## Definition

A **forbidden base rate** is a statistical regularity about a group (by sex, age, ethnicity, religion, neighbourhood…) that is **informative** in the Bayesian sense but that people refuse, or are forbidden, to use when judging an individual. The term comes from Philip Tetlock's work on "forbidden base rates" and taboo cognition. *(background)*

## In plain language

Insurers charge young men more for car insurance because, as a group, they crash more. That's using a base rate, and most people accept it. Using ethnicity or religion as a base rate in policing, hiring or lending is something most people reject, even when told it might improve prediction. Bayes says "use all relevant information"; morality and law sometimes say "not this information".

## In the book

Pinker treats this as a real conflict between two legitimate values, **accuracy** and **fairness**, rather than as a case where one side is simply irrational. *(⚠️ check his examples and conclusion)* Reasons to forgo a base rate include:
- **Individual desert**: people should be judged by what they do, not by what others like them do.
- **Self-fulfilling prophecies**: treating a group as risky can create the risk (fewer loans → less wealth → more defaults).
- **Feedback distortion**: if police search one group more, they find more offences in it, which "confirms" the base rate. *(Claude's connection: a reinforcing loop)*
- **Base rates are often unreliable** or reflect past discrimination.
- **The individual evidence is usually much stronger** than the group base rate, so the accuracy cost of ignoring it is small.

His recommendation, as we read it: make the trade-off **explicitly, as a policy choice**, and don't pretend that the base rates don't exist, because denial undermines trust in science and leaves the topic to people with worse motives.

## Common misunderstandings

- **"Refusing to use a base rate is always irrational."** It is a deliberate trade-off of some accuracy for other values (see [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/rational-ignorance.en|rational taboos]]).
- **"Group statistics describe every member."** A base rate shifts a prior; individual evidence usually dominates it.
- **"Algorithms are neutral."** Predictive models trained on biased data reproduce forbidden base rates silently; fairness in machine learning is this problem in code. *(background)*

## Connections

- [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|base-rate neglect]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/rational-ignorance.en|rational taboos]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/family-resemblance.en|stereotypes as prototypes]].
- *Thinking in Systems*: [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|success to the successful]]: using past outcomes to allocate future chances entrenches the gap. *(Claude's connection)*
- Chapter: [[study/vec-razumnosti-vodnik-za-boljso-uporabo/chapters/05-beliefs-and-evidence.en|Ch. 5]].

## Recall questions

> [!question]- What is a forbidden base rate?
> A statistically informative group base rate that people refuse or are not allowed to use in judging individuals.

> [!question]- Give two reasons that can justify not using a base rate.
> Individuals should be judged on their own actions; using it can create a self-fulfilling prophecy or a feedback loop that confirms the bias.

> [!question]- Why is the accuracy cost of ignoring group base rates often small?
> Because individual evidence is usually far more informative than group membership.

> [!question]- What does Pinker recommend instead of denying base rates?
> Acknowledge them and decide openly, as a policy choice, when fairness should override accuracy.

## Confidence

**Medium.** The concept and the general argument are clear; Pinker's examples and exact conclusion should be checked.

> [!warning] ⚠️ Check against the book
> - Pinker's examples (insurance, profiling, others) and his exact recommendation.
