# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Step 4 contradicts the table.** “Here only the mix of sick and healthy cats changes, so caught and cleared stay put.” Those are counts in the table. Caught falls from 390 to 39 and cleared rises from 440 to 836. The percentages stay constant because the simulation preserves the score distribution within each group.  
   **Rewrite:** “Watch the counts change. We still catch 78% of the sick cats and clear 88% of the healthy cats. Why are there now more false alarms than genuine catches?”

2. **P1 — Ranking and decision thresholds are conflated.** “Not one cat changes place in line, so every cutoff flags exactly the same cats, and the curve and its area don't budge.” The code fixes a position between score levels. A fixed numerical threshold behaves differently. At the clinic, a threshold of 0.90 flags 230 cats before the update and 390 afterward.  
   **Rewrite:** “Everyone stays in the same order. Our slider keeps the dividing line between the same groups, so the decisions stay put. Keep the score threshold at 0.90 instead, and more cats get flagged.”

3. **P1 — The displayed cutoff gives the wrong rule.** “Cutoff: flags scores of 0.67 and up” The lowest flagged score is exactly ⅔, which is below 0.67. Applying the displayed rule literally gives 350 catches and 40 false alarms instead of 390 and 60.  
   **Rewrite:** “Lowest score flagged: ⅔ (about 0.67).” Apply the same distinction throughout the tour and formulas.

4. **P1 — The ROC caption misstates the probability.** “Area 0.885: a random sick cat outscores a random healthy one 88.5% of the time.” The supplied distribution gives 86.64% outright wins and 3.76% ties. The code correctly awards half a point per tie, but the caption omits that distinction.  
   **Rewrite:** “The sick cat scores higher in 86.6% of pairs. Giving ties half credit brings its ranking score to 88.5%.”

5. **P2 — Calibration appears guaranteed by tuning.** “The test was tuned here at my clinic, so every bin sits on the diagonal” and “Does 0.9 mean 9 in 10?” Perfect agreement is built into the synthetic data. No cat actually scores 0.90, and agreement within a bin can conceal differences between individual scores.  
   **Rewrite:** “We built the scores to match this clinic exactly. In the highest group, the average prediction is 91.3%, and 210 of 230 cats are sick. Does that agreement survive the trip to the show? With real tests, we'd check fresh cases.”

6. **P2 — ‘Cleared’ changes meaning.** “Cleared cats truly healthy” The table calls only the 440 true negatives “cleared,” while this measure uses all 550 negative results. The Bayes explanation also calls both predictive values revised probabilities of disease, although NPV measures health.  
   **Rewrite:** “Of the 550 cats testing negative, 440 are healthy (80%). The remaining 110 still have wilt (20%).” Reserve “correctly cleared” for true negatives.

7. **P2 — The goal arrives early, the experiment late.** “Underneath are the measures clinicians use to judge a test and machine learners use to judge a classifier” Newcomers see the goal early enough on both screens — move the cutoff and compare how often flagged cats are sick in two places — but a vocabulary inventory consumes much of the phone screen, and the comparison waits until step 4.  
   **Rewrite:** “Before you start, guess together. Will a positive result mean the same thing at both places?” Move the terminology below Start and bring the comparison forward.

8. **P2 — Case 1 has two possible objectives.** “Catch at least 9 in 10 sick cats with as few false alarms as possible.” Learners can reduce the absolute number of false alarms simply by moving to a population with fewer healthy cats. At 90% sensitivity, the show produces 285 false alarms and the 95%-sick ward produces 15.  
   **Rewrite:** “Stay at your chosen place. Catch at least 9 in 10 sick cats while flagging the smallest possible share of healthy cats.”

9. **P2 — The optimization claims overlook ties.** “The cutoff that maximizes J makes the fewest mistakes only when the two groups are the same size.” The guide contradicts the simulation. The page's “from 40% to 55%” also excludes a tie at 60%.  
   **Rewrite:** “The two objectives are equivalent at 50% prevalence. They can also select the same cutoff elsewhere. Here, 0.60 minimizes mistakes from 40% through 60%, sharing first place at both endpoints.”

10. **P2 — The update needn't worsen calibration everywhere.** “The ROC curve and the area don't move while calibration gets worse.” At the show, the average absolute gap between predicted and observed bin proportions, weighted by bin size, actually falls from 22.4 to 15.8 percentage points.  
    **Rewrite:** “At the clinic the update spoils perfect calibration. At the show, some predictions improve and others worsen. Which ones?”

11. **P2 — The formulas omit empty groups.** “PPV = caught ÷ (caught + false alarms)” Case 3 deliberately makes this 0 ÷ 0. Flagging everyone similarly leaves NPV undefined.  
    **Rewrite:** “No positive results? PPV is undefined because there's nobody to count. The same applies to NPV when nobody tests negative.” Show this explanation at the slider extremes.

12. **P2 — The helper gives a misleading hint.** “Case 2 needs a place where the condition is uncommon, but not too rare” At the 50% clinic, flagging everyone produces exactly 50% PPV.  
    **Rewrite:** “Try changing how common wilt is while keeping your cutoff still. Which direction brings the share of genuine positives closer to half?”

13. **P2 — The research example misattributes percentages.** “Gerd Gigerenzer and Ulrich Hoffrage gave students the same screening problem two ways.” The reported 16% and 46% are aggregate results across 15 problems in the standard formats, according to [their original study, Figure 3](https://pages.ucsd.edu/~scoulson/203/GG_How_1995.pdf#page=18).  
    **Rewrite:** “Across 15 problems, students used Bayesian reasoning in 16% of answers with standard probabilities and 46% with standard frequencies. Here's one screening example.”

14. **P3 — The calibration prompt assumes chart literacy.** “Look under the chart.” Two charts sit together, with tiny labels and the answer below the screenshot's visible edge.  
    **Rewrite:** “Look at Fig. 3. Below the diagonal means fewer cats are sick than predicted.” Put the live count beside this prompt.

15. **P3 — The tornado story reverses events.** “Then a critic pointed out” Gilbert published his criticism in September 1884, before Peirce's November paper, according to [the historical chronology](https://www.spaceweather.gov/sites/default/files/images/u30/Murphy%2C%20A.H.%2C%201996%20-%20The%20Finely%20Affair.pdf#page=3).  
    **Rewrite:** “G. K. Gilbert showed that always forecasting ‘no tornado’ would score 98.2%. Two months later, Peirce proposed a different way to judge forecasting skill.”