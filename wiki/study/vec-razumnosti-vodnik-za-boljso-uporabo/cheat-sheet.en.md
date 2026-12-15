---
type: "cheat-sheet"
title: "Cheat sheet"
book: "vec-razumnosti-vodnik-za-boljso-uporabo"
chapter: null
lang: "en"
confidence: "high"
tags: ["cheat-sheet", "summary"]
updated: "2026-12-15"
---
# Cheat sheet: *Rationality* on one page

> [!abstract] The whole book in one sentence
> We have good intuitions for the world we evolved in, but abstract, statistical and politically charged decisions need normative tools (logic, probability, decision and game theory, causal inference) and institutions that reward truth.

## 1. Seven tools in seven lines

- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/formal-logic.en|Logic]]**: validity is a matter of form, not of how plausible the conclusion is. If P → Q and not Q, then not P.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability.en|Probability]]**: P(A | B) ≠ P(B | A). Links between A and B aren't a coincidence if you look for them after the fact.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en|Bayes]]**: posterior odds = prior odds × likelihood ratio. Start from the base rate.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/expected-utility.en|Decision]]**: weigh utility by probability; check whether the frame or the reference point is moving you.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection.en|Signal detection]]**: sensitivity (d′) and criterion (c) are separate; set the criterion by the base rate and the costs of errors.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/game-theory.en|Game theory]]**: the best move depends on others; repetition, reputation and institutions turn a dilemma into cooperation.
- **[[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/causation.en|Causation]]**: correlation + confounder ruled out + correct direction + (ideally) randomisation.

## 2. Error → fix

| Error | You spot it by … | Fix |
|---|---|---|
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/base-rate-neglect.en\|base-rate neglect]] | "the test is 90 % accurate, so I'm ill" | natural frequencies: out of 1,000 people … |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/availability-heuristic.en\|availability]] | fear of flying after a crash | look for numbers, not stories |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/conjunction-fallacy.en\|conjunction fallacy]] | the more detailed story seems likelier | P(A and B) ≤ P(A); count |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/gamblers-fallacy.en\|gambler's fallacy]] | "it's due now …" | independent events have no memory |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/texas-sharpshooter.en\|Texas sharpshooter]] | a pattern found after the fact | predict first, then check |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/belief-bias.en\|belief bias]] | "the conclusion is true, so the argument is good" | replace the content with symbols |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/informal-fallacies.en\|informal fallacies]] | ad hominem, straw man | answer the strongest version |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/framing-effect.en\|framing]] | "save 200" versus "400 die" | reframe and compare |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/sunk-cost-fallacy.en\|sunk costs]] | "I've already put in too much" | decide only on future costs and benefits |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/regression-fallacy.en\|regression fallacy]] | improvement after an extreme result | a control group drawn from the same extremes |
| [[study/vec-razumnosti-vodnik-za-boljso-uporabo/biases/myside-bias.en\|myside bias]] | you judge evidence harder because you dislike it | the switch-sides test; argue the opposing view |

## 3. Eight tools on the website

| Tool | What it shows | Where |
|---|---|---|
| `bayes` | how the base rate decides the posterior | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/bayes-rule.en\|Bayes's rule]] |
| `montyhall` | why switching doors doubles your chance (and with 10 doors) | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/conditional-probability.en\|conditional probability]] |
| `wason` | that we seek confirmation, not falsification | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/wason-selection-task.en\|Wason task]] |
| `risk` | expected value, utility and prospect theory on the same lotteries | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prospect-theory.en\|prospect theory]] |
| `signal` | how the base rate and costs of errors shift the optimal criterion | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/signal-detection.en\|signal detection]] |
| `dilemma` | tournament and evolution of strategies; when tit for tat wins | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/prisoners-dilemma.en\|prisoner's dilemma]] |
| `regression` | regression to the mean without any cause | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/regression-to-the-mean.en\|regression to the mean]] |
| `confounder` | naive, adjusted and randomised estimates of an effect | [[study/vec-razumnosti-vodnik-za-boljso-uporabo/concepts/confounding.en\|confounding]] |

## 4. Numbers worth remembering

- **Mammography** (approx.): of 1,000 women, 10 have cancer; the test catches 9, with ~89 false positives → a positive result means only ~9 %. *(background)*
- **Prospect theory**: losses hurt ~2.25 times as much (λ); small probabilities are overweighted.
- **20 tests at p < 0.05** with no effect: 1 − 0.95²⁰ ≈ **64 %** chance of at least one "significant" result.
- **Regression**: with correlation r, the expected next score is r times as far from the mean as the first.

## 5. Ten questions for any claim

1. What's the **base rate**?
2. How likely is this evidence **if the claim is false**?
3. Was the pattern **predicted in advance** or found after the fact?
4. Is this an **extreme** result that will regress?
5. What **third factor** could cause both?
6. What does each kind of error **cost** (false alarm, miss)?
7. Is the **frame** (gain/loss) or what's already spent moving me?
8. What would I think if the same evidence supported **the other side**?
9. Is this belief in the **reality zone** or the **mythology zone**?
10. Which **institution** (science, a court, fact-checkers) has already checked it?

## Confidence

**High** for the tools and rules (standard theory); the numbers are illustrative.
