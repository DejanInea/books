---
type: "concept"
title: "Audience first: the arithmetic"
book: "how-to-transform-your-ideas-into"
chapter: 4
lang: "en"
confidence: "low"
tags: ["concept", "audience", "stocks-and-flows", "churn", "simulation"]
updated: "2026-12-23"
---
# Audience first: the arithmetic

> [!warning] ⚠️ Check against the book
> - The model is my illustration of the chapter's advice, not the author's; the rates are invented but plausible for a small software product.

## The model

Two **stocks** (*zaloga*): the **audience** (followers, newsletter, waitlist) and **paying customers**.

| Flow | Rule |
|---|---|
| into the audience | content and marketing (from the start month on) + referrals from customers |
| out of the audience | 3 % a month lose interest; after launch (month 6) a share become customers each month |
| out of customers | churn, the share who cancel each month |

Two **feedback loops** (*povratna zanka*): referrals make a **reinforcing loop (R)**, more customers → more followers → more customers; churn makes a **balancing loop (B)**, more customers → more cancellations. Without referrals, customers settle where new customers = cancellations, i.e. at conversions ÷ churn.

> [!sim] saas

## Three runs

**Late start (default):** you start building an audience only at launch (month 6). After a year about 44 paying customers, after two years about 300.

<!-- auto:bot:saas:late -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Audience first: from followers to paying customers"
  x-axis "months" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 2000
  line [0, 0, 0, 0, 0, 0, 116, 225, 328, 426, 521, 613, 702, 791, 878, 965, 1051, 1138, 1226, 1314, 1404]
  line [0, 0, 0, 0, 0, 0, 2.04, 7.88, 17.1, 29.3, 44.1, 61.4, 80.8, 102, 125, 150, 177, 205, 234, 265, 297]
```

*Lines: blue = Audience (followers) · orange = Paying customers*
<!-- /auto:bot:saas:late -->

**Audience first (start at month 0):** launch day comes with about 550 followers; three months after launch there are 54 customers instead of 12, and after two years about 450 instead of 300. The six months of head start never close.

<!-- auto:bot:saas:early -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Audience first: from followers to paying customers"
  x-axis "months" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 2000
  line [0, 118, 232, 341, 447, 549, 629, 709, 788, 867, 947, 1027, 1109, 1192, 1275, 1361, 1448, 1537, 1628, 1721, 1816]
  line [0, 0, 0, 0, 0, 0, 20.6, 42.8, 66.4, 91.5, 118, 145, 174, 204, 236, 268, 301, 336, 372, 409, 447]
```

*Lines: blue = Audience (followers) · orange = Paying customers*
<!-- /auto:bot:saas:early -->

**Audience first but a leaky bucket (churn 15 %):** about 250 customers after two years, fewer than the late start with normal churn. Without retention the audience you built drains away.

<!-- auto:bot:saas:leaky -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Audience first: from followers to paying customers"
  x-axis "months" [0, 1.2, 2.4, 3.6, 4.8, 6, 7.2, 8.4, 9.6, 10.8, 12, 13.2, 14.4, 15.6, 16.8, 18, 19.2, 20.4, 21.6, 22.8, 24]
  y-axis "" 0 --> 2000
  line [0, 118, 232, 341, 447, 549, 629, 708, 786, 862, 937, 1011, 1084, 1155, 1226, 1295, 1362, 1429, 1494, 1559, 1622]
  line [0, 0, 0, 0, 0, 0, 19.5, 38.3, 56.7, 74.5, 91.9, 109, 126, 142, 158, 173, 189, 204, 218, 233, 247]
```

*Lines: blue = Audience (followers) · orange = Paying customers*
<!-- /auto:bot:saas:leaky -->

## What the model shows

1. **Time is the input you can't buy back.** An audience is a stock; stocks need time to fill (*delay*, *zamik*). Six months of head start remain six months.
2. **Retention beats acquisition.** Churn sets the ceiling; this is why the book's chapter on metrics matters more than its chapter on launch. → [[study/how-to-transform-your-ideas-into/concepts/metrics-that-matter.en|metrics that matter]]
3. **Referrals are the only loop that compounds.** Content adds a constant inflow; customers who bring others add a growing one.

## Analysis

This is Meadows' bathtub in startup form: the audience fills through content and drains through lost interest and conversion, and customers drain through churn ([[study/thinking-in-systems-a-primer/index.en|Thinking in Systems]]). *(Claude's connection)* A real audience is rarely this clean: a viral post adds a step, and an audience of the wrong segment converts at almost zero. *(Claude's assessment)*

> [!question]- In the model, what limits the number of paying customers when there are no referrals?
> The balancing loop of churn: customers settle where new customers equal cancellations (conversions ÷ churn).

> [!question]- Which loop in the model is reinforcing, and which is balancing?
> Reinforcing: referrals (customers bring followers who become customers). Balancing: churn (more customers, more cancellations).

> [!question]- Why does a six-month head start in building an audience never close in the model?
> The audience is a stock that fills over time; the early start keeps the extra followers it gathered, and they keep converting.
