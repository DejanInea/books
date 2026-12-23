---
type: "concept"
title: "Metrics that matter: funnel, retention, churn"
book: "how-to-transform-your-ideas-into"
chapter: 12
lang: "en"
confidence: "low"
tags: ["concept", "metrics", "churn", "LTV", "CAC", "cohorts"]
updated: "2026-12-23"
---
# Metrics that matter: funnel, retention, churn

> [!warning] ⚠️ Check against the book
> - The definitions and rules of thumb are standard SaaS practice *(background)*; the worked numbers are mine, using the $27 BizeeBee price.

## The pirate funnel (AARRR) *(background)*

| Stage | Question | Example metric (studio software) |
|---|---|---|
| **Acquisition** | do they find us? | visitors from the teachers' community |
| **Activation** | do they get the value once? | studios that send their first automatic reminder in week one |
| **Retention** | do they come back? | studios still active after 3 months |
| **Referral** | do they tell others? | studios that refer another |
| **Revenue** | do they pay? | paying studios, monthly recurring revenue (MRR) |

## Three formulas

- **Monthly recurring revenue (MRR)** = paying customers × price. 100 studios × $27 = **$2,700**.
- **Lifetime value (LTV)** ≈ monthly revenue per customer ÷ monthly churn. At $27 and 5 % churn: 27 ÷ 0.05 = **$540**; at 15 % churn only **$180**.
- **Acquisition cost (CAC)** = what you spent on sales and marketing ÷ new customers. A common rule: LTV should be at least **3 × CAC**, and CAC should be earned back within a year.

## Why churn matters most

With churn *c*, the average customer stays 1/*c* months: 20 months at 5 %, under 7 months at 15 %. The same churn caps the number of customers in the [[study/how-to-transform-your-ideas-into/concepts/audience-first.en|audience-first model]] at new customers ÷ churn: it is the balancing loop (B) that every marketing effort pushes against.

## Cohorts

Track customers by the month they joined: a **cohort** curve that flattens (some customers stay for good) means product–market fit is near; one that falls to zero means it isn't, whatever the total says. *(background)*

## Analysis

Total customers is a stock and looks good as long as inflow exceeds outflow; cohorts and churn look at the outflow directly. In Meadows' terms: we tend to watch the **stock** and overlook the **flows** that change it ([[study/thinking-in-systems-a-primer/index.en|Thinking in Systems]]). *(Claude's connection)*

> [!question]- At $27 a month and 5 % monthly churn, what is the approximate lifetime value of a customer?
> About $540 (27 ÷ 0.05).

> [!question]- What does a cohort retention curve that flattens tell you?
> Some customers stay for good: a sign that product–market fit is near.

> [!question]- What is the common rule of thumb for LTV and CAC?
> LTV at least three times CAC, with CAC earned back within about a year.
