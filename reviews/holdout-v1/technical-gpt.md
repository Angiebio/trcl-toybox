# technical · GPT via codex exec (model from ~/.codex/config.toml)

**Goal:** Learners should choose a curve that predicts Siggy’s liveliness from the time of day, test it on untouched data, then discover why choosing by the test score is misleading. The choose-then-test sequence is visible before Start on both desktop and phone, but the prediction task needs explaining earlier.

1. **P1 — The first honest test already reveals competing scores.**  
   “once the envelope is open, its score at every wiggle (gold).”  
   Fig. 2 exposes nine test results while Fig. 3 says “No peeks yet.” This invites learners to reconsider their choice before the deliberate peeking experiment begins.  
   **Rewrite and change behavior:** “You chose wiggle 6. Here’s its score on 20 new checks.” Show only that result until the learner explicitly starts peeking. Preserve the original choice and score.

2. **P1 — The fresh-envelope experiment changes the model.**  
   “After 20 peeks, seal a new envelope and open it at your favorite's wiggle.”  
   A peek fits 30 randomly selected checks. Ordinary envelope scoring uses all 40. Matching the degree does not reproduce the favorite curve, so this experiment confounds changing the test data with changing the predictor.  
   **Rewrite:** “Keep your favorite curve exactly as it is. Test it on 20 fresh checks. How did its score change?” Save the fitted curve and provide that action.

3. **P1 — Peeking is confused with training.**  
   “Every peek let the envelope help choose my curve, so its score turned into more practice, and practice scores flatter.”  
   The envelope never fits the curve’s coefficients. It becomes a validation set through selection. This distinction is the central lesson.  
   **Rewrite:** “My curves still learned from the notebook. But I used the envelope as another quiz to choose a winner. Its winning score can look especially good by luck.”

4. **P1 — The clinical analogy overstates external validation.**  
   “Siggy's envelope is a small, made-up version of that last step.”  
   Both samples come from the same simulated population under identical conditions. This demonstrates independent testing without demonstrating whether predictions travel to another clinical setting. [TRIPOD, Fig. 3](https://www.bmj.com/content/bmj/350/bmj.g7594.full.pdf#page=9) distinguishes these designs.  
   **Rewrite:** “Our envelope tests fresh checks from the same world. An external clinical validation might test the finished model on patients at another hospital.”

5. **P2 — Nobody explains what a miss measures.**  
   “Practice miss” and “typical miss”  
   Learners must minimize numbers before learning their units, direction or meaning. The distinction between a dot and a prediction also needs introducing.  
   **Rewrite before the first slider:** “Each dot shows how lively I was at one hour. The orange curve guesses my liveliness. If it guesses 4 and I scored 6, it missed by 2 points. Smaller misses are better. Big misses count extra.”

6. **P2 — The averaging explanation disagrees with the JavaScript.**  
   “I average the five quizzes.”  
   `crossValidate` pools squared errors and takes one square root. Averaging the five displayed root-mean-square errors generally gives a different answer.  
   **Rewrite:** “I collect all 40 quiz predictions, one for each check, and calculate one overall miss.” In the science notes, specify “Square each miss, average the squares, then take the square root (RMSE).”

7. **P2 — Cross-validation of a setting is confused with assessment of the selection procedure.**  
   “cross-validation estimates how well this way of choosing works on average”  
   Each plotted score evaluates a fixed wiggle fitted on 32 checks. Assessing the entire choosing procedure requires repeating selection inside an outer evaluation, as [Varma and Simon](https://doi.org/10.1186/1471-2105-7-91) explain.  
   **Rewrite:** “Each wiggle gets a practice run on five different groups. The winning score can be optimistic because we used it to choose.”

8. **P2 — An honest score is presented as an unbiased RMSE.**  
   “it's right on average, not every time”  
   Mean squared error is unbiased here for a predetermined curve. Taking the square root introduces a small downward bias. The opening promise “to see how it really does” also invites overconfidence in 20 observations.  
   **Rewrite:** “An untouched envelope gives us an independent estimate. It can still be lucky or unlucky.”

9. **P2 — The selected example obscures how often honest tests flatter.**  
   “it shows the typical case on both counts” and “the averages above are over 200.”  
   Those averages are absent from the rendered page. Agreement between averages does not establish typical individual agreement. The guide supplies aggregate results for 50 peeks, while the example uses 20.  
   **Rewrite:** “We chose this example to make the effect visible. Across 200 worlds, an honest envelope scored below the real miss 105 times. After 50 peeks, that happened 154 times.” Explain that one flattering score alone proves nothing.

10. **P2 — Training error need not strictly decrease.**  
    “the practice miss just keeps falling” and “it always says ‘more’”  
    Nested least-squares models can tie. The supplied scores even display 0.96 at degrees 6, 7 and 8.  
    **Rewrite:** “Giving this curve more freedom can lower its practice miss or leave it unchanged. Practice alone gives us no warning when extra wiggles stop helping on new checks.”

11. **P2 — Three jobs become three permanently separate piles.**  
    “the three piles every careful model-builder keeps” and “the final curve trains on everything.”  
    During cross-validation, notebook checks change roles. “Everything” could also include the envelope.  
    **Rewrite:** “We have three jobs. Fit a curve, choose its wiggle, then judge it. Notebook checks take turns doing the first two jobs. Finally, fit the chosen wiggle on all 40 notebook checks, keeping the envelope sealed.”

12. **P2 — The tour directs attention to controls outside the visible screen.**  
    “Press Peek 10 more twice. In Fig. 3, watch my favorite's envelope score (gold) against its real miss on new checks (green).”  
    The mid-tour screenshot shows Next prominently while both the requested button and Fig. 3 are below the viewport. The tiny chart lettering compounds the problem.  
    **Rewrite and reposition:** “Will both scores improve? Try 10 peeks.” Put the action and two directly labelled scores beside the instruction, with larger chart labels.

13. **P2 — The picture contradicts the liveliness scale.**  
    “liveliness (0 asleep, 10 bouncing)”  
    The screenshot includes a negative observation and a curve below zero. Gaussian noise and unconstrained polynomials permit both. What is less lively than asleep?  
    **Rewrite:** “Made-up activity reading, with 0 meaning very quiet and 10 very lively. Random measurement noise can push readings outside this range.”

14. **P3 — The code excerpt promises a missing calculation.**  
    “score each wiggle, and work out the real miss”  
    The displayed excerpt omits `expectedMiss`. The complete guide also uses a 480-point numerical approximation to the continuous average.  
    **Rewrite:** Include `expectedMiss` and `grid`, then explain, “We approximate the real miss by checking 480 evenly spaced times across the day.”