---
type: "concept"
title: "The experiencing and the remembering self"
book: "thinking-fast-and-slow"
chapter: 35
lang: "en"
confidence: "high"
tags: ["concept", "two-selves", "peak-end", "duration-neglect", "memory"]
updated: "2026-12-23"
---
# The experiencing and the remembering self

## Definition

| | Experiencing self | Remembering self |
|---|---|---|
| Question | "Does it hurt now?" | "How was it?" |
| What counts | every moment, summed over time | the peak, the end, significant changes |
| Duration | counts fully | barely counts |
| Who decides | no | **yes** |
| Measurement | experience sampling, DRM | rating questions, memories |

([[study/thinking-fast-and-slow/chapters/35-two-selves.en|ch. 35]] and [[study/thinking-fast-and-slow/chapters/36-life-story.en|ch. 36]])

## A model: the pain you experience and the pain you remember

The simulation is an illustration (after Redelmeier and Kahneman, 1996): pain rises to a peak at 60% of the main procedure, then falls to the pain at the end; an optional **tail** adds minutes of fading pain.

- **Total experienced pain** = the area under the curve (pain × minutes).
- **Remembered pain** = (worst pain + pain at the end) / 2; duration isn't included.

**Patient A (default: 8 minutes, ends near the peak):** total pain **43.2**, remembered **7.5**.

<!-- auto:bot:peakend:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Two selves: what you experience and what you remember"
  x-axis "minutes" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 8
  line [0, 2.5, 5, 7.5, 7.63, 7.16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  line [0, 2.5, 5, 7.5, 7.81, 7.58, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51, 7.51]
```

*Lines: blue = Pain right now (experiencing self) · orange = Remembered pain (peak-end)*
<!-- /auto:bot:peakend:baseline -->

**Patient B (the same 8 minutes + 10 minutes of fading pain):** total pain **83.2** (almost double), but remembered **4.5**. The remembering self would choose the longer, worse experience.

<!-- auto:bot:peakend:tail -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Two selves: what you experience and what you remember"
  x-axis "minutes" [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5, 18, 19.5, 21, 22.5, 24, 25.5, 27, 28.5, 30]
  y-axis "" 0 --> 8
  line [0, 2.5, 5, 7.5, 7.63, 7.16, 6.4, 5.5, 4.6, 3.7, 2.8, 1.9, 1, 0, 0, 0, 0, 0, 0, 0, 0]
  line [0, 2.5, 5, 7.5, 7.81, 7.58, 7.2, 6.75, 6.3, 5.85, 5.4, 4.95, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51, 4.51]
```

*Lines: blue = Pain right now (experiencing self) · orange = Remembered pain (peak-end)*
<!-- /auto:bot:peakend:tail -->

**Other settings:** doubling the length (16 minutes) doubles total pain to **86.4**, while remembered pain stays at **7.5** (duration neglect). Lower pain at the end (2) reduces the total only to **35.2**, but the remembered pain to **5**.

> [!sim] peakend

## Where it shows up

| Example | Experiencing self | Remembering self |
|---|---|---|
| colonoscopy (A vs. B) | B suffered more | B remembers less pain |
| cold hand (60 s vs. 90 s) | the longer is worse | the longer is chosen for repetition |
| symphony with a screech at the end | 40 minutes of enjoyment | "ruined experience" |
| Jen's life (30 or 35 years) | 5 extra pleasant years | a worse rating of the life |
| vacations | days of experiences | photos and stories |

## Practical consequences

1. **Endings count:** for talks, meetings, services and vacations, make sure of a good ending.
2. **When deciding about experiences,** ask which self you're asking: "how will I remember it?" or "how will I spend the time?"
3. **Pain that ends more gently** is smaller in memory; this can help with medical procedures (an ethical question).

## Analysis

**Limits of the rule.** The peak-end rule predicts ratings of short, uniform episodes well (pain, films), less well of long and varied ones (whole vacations, jobs). *(background)*

**Not a choice of one self.** Kahneman doesn't claim the experiencing self is the "real" one; people value memories and stories. The question is how to balance them in personal decisions and public policy. *(Claude's assessment)*

## Self-test questions

> [!question]- In the model, how do patient B's total and remembered pain compare with A's?
> The total is almost double (83.2 vs. 43.2), but the remembered pain is lower (4.5 vs. 7.5).

> [!question]- Which self makes the decisions?
> The remembering self; so we choose by memories, not by experiences.

> [!question]- What happens to remembered pain in the model if we double the duration?
> It stays the same (7.5), because duration doesn't enter memory.

## Links

- **In this book:** [[study/thinking-fast-and-slow/concepts/experienced-well-being.en|experienced well-being]], [[study/thinking-fast-and-slow/biases/focusing-illusion.en|the focusing illusion]].
- **Guides:** [[study/think-faster-talk-smarter/index.en|Think Faster, Talk Smarter]] (the end of a talk).

## Reliability

**High** for the phenomenon; the model is an illustration.
