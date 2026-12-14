---
type: "leverage-point"
title: "11. Buffers"
book: "thinking-in-systems-a-primer"
chapter: 6
lang: "en"
confidence: "high"
tags: ["leverage-point", "parameters", "stocks"]
updated: "2026-12-14"
---
# 11. Buffers: the sizes of stabilising stocks relative to their flows

> [!abstract] What it is
> A **buffer** is a stock that's large compared with the flows in and out of it, so it absorbs fluctuations: a lake compared with a river, a savings account compared with monthly spending, an inventory compared with daily sales. Changing the size of buffers can stabilise or destabilise a system, but buffers are usually physical and hard to change.

## In plain language

A big bank account lets you ride out a lost job; a small one turns the same event into a crisis. A large warehouse lets a shop survive a late delivery; a just-in-time chain stops when one truck is late. A big lake keeps a river flowing through a drought. The bigger the buffer relative to the flows, the more stable the system.

So why isn't this a strong leverage point? Because big buffers are **expensive** (money, space, materials sitting idle) and **slow to build or change**. And a buffer that's too big makes a system inflexible and slow to react: stock that sits unused costs money and can hide problems.

## Why it sits here on the list

- Buffers are real **stabilisers**, so they rank above plain numbers.
- But they're usually **physical stocks** (reservoirs, inventories, reserves), changed only slowly and at a cost.
- There's a trade-off between **stability and efficiency**: lean systems run cheaply until they break.

## Examples

| Area | Buffer | Too small | Too big |
|---|---|---|---|
| **Personal** | Emergency fund; sleep reserve | every surprise is a crisis | money that could be working sits idle |
| **Work** | Slack time in a schedule | every delay cascades | Parkinson's law: work expands to fill time |
| **Society** | Grain reserves; hospital bed capacity | shortages at the first shock | expensive in normal times |
| **Environment** | Lakes, aquifers, soil organic matter | droughts hit immediately | (rarely too big) |
| **Technology** | Queues, spare servers, connection pools | outages under load spikes | wasted capacity, hidden latency |

## Pitfalls

- **Optimising buffers away.** "Just-in-time" and "lean" remove buffers for efficiency, and the system becomes fragile. The pandemic supply shocks of 2020–21 are a widely discussed example. *(background)*
- **Buffers as an excuse.** A big buffer can hide a structural problem (a leaky pipe filling a big tank still leaks).

## Going deeper

**Resilience vs. efficiency.** Buffers are one of the main sources of [[study/thinking-in-systems-a-primer/concepts/resilience.en|resilience]]. Ecologists and engineers describe the same trade-off: redundancy and reserves look wasteful in normal times and prove essential in abnormal ones. *(background)*

**Buffers and delays together.** In the inventory model, a buffer (the stock of cars) works together with delays: a bigger buffer gives more time to respond, which lets the dealer react more gently and dampens oscillation. *(background)*

**In this library** *(Claude's connections)*: [[books/the-vital-question-energy-evolution-and|The Vital Question]] (Lane): cells keep chemical gradients and ATP pools as buffers against fluctuations in energy supply. [[books/tesnobna-generacija-kako-velika-preusmeritev-otrostva|Tesnobna generacija]] (Haidt): unstructured play and independence as a psychological buffer, built in childhood, against later stress.

## Connections

[Leverage points explorer](https://dejaninea.github.io/books/study.html#/b/thinking-in-systems-a-primer/leverage) · [[study/thinking-in-systems-a-primer/concepts/stocks-as-buffers.en|Stocks as buffers]] · [[study/thinking-in-systems-a-primer/concepts/resilience.en|Resilience]] · [[study/thinking-in-systems-a-primer/leverage/lp-12-numbers.en|#12 Numbers]] · [[study/thinking-in-systems-a-primer/leverage/lp-10-stock-and-flow-structures.en|#10 Stock-and-flow structures]] · [[study/thinking-in-systems-a-primer/chapters/06-leverage-points.en|Ch. 6]]

## Recall questions

> [!question]- What makes a stock a buffer?
> Being large relative to its flows, so it absorbs fluctuations.

> [!question]- Why is changing buffers only moderate leverage?
> Buffers are usually physical, slow and expensive to change, and too big a buffer makes a system inflexible.

## Confidence

**High.**

> [!warning] ⚠️ Check against the book
> - Meadows' examples (I believe: a lake vs. a river, and just-in-time inventories). Check.
