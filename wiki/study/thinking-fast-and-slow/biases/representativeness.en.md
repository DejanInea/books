---
type: "bias"
title: "Representativeness and base-rate neglect"
book: "thinking-fast-and-slow"
chapter: 14
lang: "en"
confidence: "high"
tags: ["bias", "representativeness", "base-rates", "stereotypes", "bayes"]
updated: "2026-12-23"
---
# Representativeness and base-rate neglect

## Definition

**The representativeness heuristic:** we judge the probability that a case belongs to a category by how **similar** it is to a typical member (the stereotype) of that category ([[study/thinking-fast-and-slow/chapters/14-tom-w.en|ch. 14]]). In doing so we neglect the **base rate**, i.e. how large the category is, and the **quality of the evidence**.

## Tom W. in three tasks

| Task | Question | What the answers rely on |
|---|---|---|
| Base rates | What share of students is in each field? | knowledge of field sizes |
| Similarity | How similar is Tom to the typical student in the field? | the stereotype |
| Prediction | How likely is Tom to be studying this field? | **almost the same as similarity** |

The match between the third and second tasks reveals **substitution**: the question about probability is replaced by the easier question about similarity (→ [[study/thinking-fast-and-slow/concepts/substitution.en|substitution]]).

## When representativeness works and when it doesn't

Stereotypes are often **partly accurate**: people who act friendly usually are friendly; tall, thin athletes do play basketball more often. Problems arise when:
1. the base rate is very low or very high (few computer science students, many people without a degree on the subway),
2. the evidence is unreliable (Tom's description from projective tests).

## Bayesian discipline

1. **Start at the base rate.** What share of the population is in the category?
2. **Question the evidence.** How diagnostic is the description? If it's weak, move only a little away from the base rate.

Bayes' rule: posterior odds = prior odds × likelihood ratio. → [[study/thinking-fast-and-slow/studies/cab-problem.en|the cab problem]]

**Help for sound reasoning.** When participants were told to "think like a statistician," or when they frowned (System 2 effort), they took base rates into account more (⚠️ check the details of the frowning experiment in the book).

## Analysis

**Gigerenzer's critique.** Gerd Gigerenzer argues that base-rate neglect largely disappears when data are given as **natural frequencies** ("of 1,000 people …") instead of probabilities. This doesn't refute Kahneman's results, but it shows that the error is partly due to the format of the data. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/natural-frequencies.en|natural frequencies]] *(background)*

**Forbidden base rates.** Pinker points to the moral side: base rates about groups of people can statistically improve predictions, but we don't use them for ethical reasons. → [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/forbidden-base-rates.en|forbidden base rates]] *(Claude's connection)*

## Self-test questions

> [!question]- What does the match between similarity rankings and probability rankings for Tom W. show?
> That people replace the question about probability with a question about similarity and ignore base rates.

> [!question]- Which two steps make up Kahneman's Bayesian discipline?
> Anchor the judgment in the base rate and question the diagnosticity of the evidence.

> [!question]- When is representativeness most misleading?
> When the base rate is very low or very high and when the evidence is unreliable.

## Links

- **In this book:** [[study/thinking-fast-and-slow/biases/linda.en|the Linda problem]], [[study/thinking-fast-and-slow/studies/cab-problem.en|the cab problem]], [[study/thinking-fast-and-slow/biases/wysiati.en|WYSIATI]].
- **Guides:** [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en|Base-rate neglect]], [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes' rule]] (Pinker).

## Reliability

**High.** Base-rate neglect is well established; its extent depends on the format of the data.
