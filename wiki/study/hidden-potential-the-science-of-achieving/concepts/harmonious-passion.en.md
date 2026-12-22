---
type: "concept"
title: "Harmonious and obsessive passion"
book: "hidden-potential-the-science-of-achieving"
chapter: 4
lang: "en"
confidence: "medium"
tags: ["concept", "passion", "burnout", "motivation", "simulation"]
updated: "2026-12-22"
---
# Harmonious and obsessive passion

## Definition

**Passion** is a strong inclination toward an activity we devote time to and experience as part of ourselves. The psychologist **Robert Vallerand** distinguishes two forms *(background)*, and Grant uses them to explain why practice can turn into a grind ([[study/hidden-potential-the-science-of-achieving/chapters/04-daily-grind.en|ch. 4]]):

| | **Obsessive** passion | **Harmonious** passion |
|---|---|---|
| Inner voice | "I should" | "I want to" |
| Source | Pressure, guilt, self-worth depends on success | Free choice, the activity fits with other parts of life |
| When it's time to stop | You can't; rest brings guilt | You can; rest is part of practice |
| Consequence | Burnout, boreout, injuries | Sustainability, flow, well-being |

**Boreout** is Grant's term for exhaustion that comes not from overload but from **monotony**: the same drill, day after day (*source: summaries*).

## Simulation: hours, fatigue and skill

> [!sim] passion

The model is illustrative, not empirical. More hours of practice a day create fatigue that grows **faster than linearly** (with the square of hours); rest and play reduce it. **Effective practice** is hours × (1 − fatigue), and skill grows in proportion to effective practice and the remaining gap to the ceiling.

**Default (obsessive: 10 hours, no rest, no play):** after 30 days fatigue is at 78 %, then approaches 100 %, and skill stalls at about 59.

<!-- auto:bot:passion:baseline -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Obsessive or harmonious practice: hours, fatigue, skill"
  x-axis "days" [0, 9, 18, 27, 36, 45, 54, 63, 72, 81, 90, 99, 108, 117, 126, 135, 144, 153, 162, 171, 180]
  y-axis "" 0 --> 100
  line [10, 32.6, 44, 50.2, 53.8, 55.9, 57.2, 58, 58.5, 58.9, 59.1, 59.2, 59.3, 59.3, 59.4, 59.4, 59.4, 59.4, 59.4, 59.4, 59.4]
  line [0, 36.3, 59.4, 74.2, 83.5, 89.5, 93.3, 95.7, 97.3, 98.3, 98.9, 99.3, 99.6, 99.7, 99.8, 99.9, 99.9, 100, 100, 100, 100]
```

*Lines: blue = Skill · orange = Fatigue / burnout (%)*
<!-- /auto:bot:passion:baseline -->

**Harmonious (4 hours, one rest day a week):** skill grows more slowly at first, overtakes obsessive practice around day 59 and reaches about 91 by day 180.

<!-- auto:bot:passion:harmonious -->
```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2f6f8f, #c0632d"}}}}%%
xychart-beta
  title "Obsessive or harmonious practice: hours, fatigue, skill"
  x-axis "days" [0, 9, 18, 27, 36, 45, 54, 63, 72, 81, 90, 99, 108, 117, 126, 135, 144, 153, 162, 171, 180]
  y-axis "" 0 --> 100
  line [10, 20.3, 29.1, 36.9, 43.7, 49.7, 55.1, 59.9, 64.1, 67.9, 71.3, 74.4, 77.1, 79.5, 81.7, 83.6, 85.4, 86.9, 88.3, 89.5, 90.6]
  line [0, 3.41, 5.59, 6.97, 7.86, 8.42, 8.78, 9, 9.15, 9.24, 9.3, 9.34, 9.36, 9.38, 9.39, 9.39, 9.4, 9.4, 9.4, 9.4, 9.4]
```

*Lines: blue = Skill · orange = Fatigue / burnout (%)*
<!-- /auto:bot:passion:harmonious -->

**Try this:** keep 10 hours but set play to 1. Fatigue levels off at about 60 % and skill reaches almost 97. In the model, play doesn't shorten the hours; it changes how much the hours cost. That's exactly Grant's claim about deliberate play. → [[study/hidden-potential-the-science-of-achieving/concepts/deliberate-play.en|deliberate play]]

## Analysis

**What the research says.** *(background)* Vallerand et al. (2003) developed the "dualistic model of passion". A meta-analysis by Curran et al. (2015) showed harmonious passion is linked to less burnout and obsessive passion to more. For performance the difference is less clear: obsessively passionate people often achieve a lot too, but at a higher cost. So Grant's claim holds best for **sustainability**, less for short-term results.

**A systems reading.** Obsessive practice is a **reinforcing loop with hidden balancing**: more hours → more fatigue → lower effectiveness → a feeling of falling behind → even more hours. The delay between practice and fatigue hides the problem until it's too late. *(Claude's connection)* → [[study/thinking-in-systems-a-primer/concepts/reinforcing-loop.en|reinforcing loop]] (TiS)

**How to switch from "should" to "want to".** *(Claude's arrangement of the chapter)*
1. **Schedule rest** as part of practice, not as a reward for practice.
2. **Change the form of practice** (deliberate play, new challenges), not only the amount.
3. **Connect practice to purpose:** why do you care about this?
4. **Separate self-worth from results:** a bad practice day isn't a bad day for you.

## Self-check questions

> [!question]- What is boreout?
> Exhaustion that comes not from overload but from monotony: the same drill day after day.

> [!question]- Why does harmonious practice at 4 hours a day overtake obsessive practice at 10 hours in the model?
> Because fatigue grows faster than linearly with hours: at 10 hours almost all hours become ineffective, while at 4 hours with rest they stay effective.

> [!question]- For which outcome is the difference between harmonious and obsessive passion clearest?
> Burnout and well-being (sustainability); for short-term performance it is less clear.

## Connections

- [[study/hidden-potential-the-science-of-achieving/chapters/04-daily-grind.en|Ch. 4]] · [[study/hidden-potential-the-science-of-achieving/concepts/deliberate-play.en|Deliberate play]] · [[study/hidden-potential-the-science-of-achieving/studies/deliberate-practice-debate.en|The deliberate-practice debate]]
- [[books/zanos-psihologija-optimalnega-izkustva|Flow]] (the autotelic activity as the peak of harmonious passion); [[books/dopaminska-omama-kako-najti-ravnovesje-v|Dopamine Nation]] (compulsion versus enjoyment). *(Claude's connection)*

## Confidence

**Medium.** The distinction between passions and boreout come from summaries of the book; Vallerand's model and the meta-analysis are background; the simulation is illustrative.
