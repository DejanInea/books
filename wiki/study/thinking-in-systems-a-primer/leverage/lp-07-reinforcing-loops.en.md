---
type: "leverage-point"
title: "7. Reinforcing feedback loops"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "feedbacks", "reinforcing-loop"]
updated: "2026-12-14"
---
# 7. Reinforcing feedback loops: the strength of the gain of driving loops

> [!abstract] What it is
> The **gain** of a system's reinforcing loops: how strongly growth feeds more growth (or decline more decline). A reinforcing loop left unchecked will eventually destroy its system. **Slowing down** a reinforcing loop is usually more effective than strengthening the balancing loops that fight it.

## In plain language

Reinforcing loops are the engines of a system: population growth, compound interest, epidemics, word of mouth, the rich getting richer, panic selling. They give systems their power to grow, and their power to run away. Because every physical system has limits, an unchecked reinforcing loop eventually hits them, usually with overshoot.

There are two ways to keep it in check: strengthen the balancing loops (more police, more regulation, more treatment), or reduce the **gain** of the reinforcing loop itself (slower growth, lower interest, fewer contacts). Meadows argues the second is usually the better lever. It's often cheaper, and it doesn't create an escalating fight between two loops.

The classic social example: "success to the successful" loops concentrate wealth and power. Progressive taxes, inheritance taxes, universal public education and antitrust law reduce their gain.

## Why it sits here on the list

- Reinforcing loops are the **source of growth, explosion, erosion and collapse**, so their gain is a powerful lever.
- It's above balancing loops because a strong reinforcing loop overwhelms any correction eventually.
- But it's below information, rules and goals, which determine *which* loops exist in the first place.

## Examples

| Area | Reinforcing loop | Reducing its gain |
|---|---|---|
| **Personal** | Debt with compound interest | paying down high-interest debt first; avoiding new debt |
| **Work** | Overwork → mistakes → more work | limiting work in progress; stopping the line |
| **Society** | Success to the successful | progressive and inheritance taxes, public education |
| **Environment** | Population growth; erosion feeding more erosion | education and opportunities for women (falling birth rates); ground cover |
| **Technology** | Retry storms; viral spread of misinformation | exponential backoff; friction before resharing |

## In the models

"Success to the successful": sharing part of the rewards equally reduces the gain of the reinforcing loop, and the competitors converge.

<!-- auto:bot:success:levelling -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Success to the successful: two competitors, one prize"
  x-axis "years" [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30, 32.5, 35, 37.5, 40, 42.5, 45, 47.5, 50]
  y-axis "" 0 --> 60
  line [55, 54.7, 54.5, 54.3, 54.1, 53.9, 53.7, 53.5, 53.3, 53.2, 53, 52.8, 52.7, 52.6, 52.4, 52.3, 52.2, 52.1, 52, 51.9, 51.8]
  line [45, 45.3, 45.5, 45.7, 45.9, 46.1, 46.3, 46.5, 46.7, 46.8, 47, 47.2, 47.3, 47.4, 47.6, 47.7, 47.8, 47.9, 48, 48.1, 48.2]
```

*Lines: blue = A's resources · orange = B's resources*
<!-- /auto:bot:success:levelling -->

> [!sim] success
> Interactive: [Success to the successful](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/sim/success). Lower the "advantage" to 1: the reinforcing loop stops amplifying differences.

## Pitfalls

- **Fighting a strong reinforcing loop only with balancing loops**, which leads to an escalating, expensive struggle (see [[study/thinking-in-systems-a-primer/traps/policy-resistance.en|policy resistance]]).
- **Forgetting that reinforcing loops also work for good:** learning, trust, savings and reputation compound too.

## Going deeper

**Why slowing growth beats fighting its effects.** A balancing loop corrects after the fact, so a fast reinforcing loop always outruns it if the delay is long. Reducing the gain attacks the cause. This is why Meadows, in *Limits to Growth*, focused on slowing exponential growth rather than on technological fixes for its consequences. *(background)*

**Epidemics.** The basic reproduction number R₀ is literally the gain of a reinforcing loop. Masks, distancing and vaccination reduce it; treatment and hospital capacity are the balancing loops. Getting R below 1 turns the loop around. *(background)*

**In this library** *(Claude's connections)*: [[books/zajedavski-um-kako-nalezljive-ideje-ubijajo|Zajedavski um]] (Saad): ideas that spread through reinforcing loops, like infections. [[books/pricetek-vsega-nova-zgodovina-clovestva|Pričetek vsega]] (Graeber and Wengrow): societies that deliberately damped the reinforcing loops of accumulation and status.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|Reinforcing loop]] · [[study/thinking-in-systems-a-primer/traps/success-to-the-successful.en|Success to the successful]] · [[study/thinking-in-systems-a-primer/traps/escalation.en|Escalation]] · [[study/thinking-in-systems-a-primer/leverage/lp-08-balancing-loops.en|#8 Balancing loops]] · [[study/thinking-in-systems-a-primer/leverage/lp-06-information-flows.en|#6 Information flows]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- Why does Meadows prefer reducing a reinforcing loop's gain to strengthening balancing loops against it?
> Reducing the gain attacks the cause and avoids an escalating struggle; balancing loops correct after the fact and can be overwhelmed.

> [!question]- Give two social policies that reduce the gain of "success to the successful".
> Progressive or inheritance taxes, universal public education, antitrust law.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Her examples (I believe: population and economic growth, and policies against "success to the successful"). Check.
