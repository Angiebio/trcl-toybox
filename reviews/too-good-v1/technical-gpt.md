# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The toy teaches learners to tune on test data.** “the test data (held out)” and “Find the wiggle where the hidden line in Fig. 2 is lowest.” Once learners use those scores to choose a wiggle, the hollow dots serve as validation data. The winning score can be optimistic. The guide promises a reckoning with this problem that never appears in Step 8. [Hastie et al., §7.2](https://course.ccs.neu.edu/ds4420sp20/readings/ESLII.pdf#page=241).  
   **Rewrite:** “The hollow dots helped you choose a wiggle. We call them validation data. To give your choice a fair final test, you'd need another set of checks nobody used to choose it.”

2. **P1 — The ‘exact’ calculation describes a different world.** “kept between 0 and 10.” “Fig. 3 is worked out exactly, not estimated.” Clamping Gaussian observations changes their mean and variance. I reproduce the reported wiggle-11 variance of 76.92 using unclipped noise and 480 evenly spaced time-bin midpoints. Clamping gives approximately 76.20 on that grid. The claimed noise floor also needs qualification.  
   **Rewrite:** “Fig. 3 uses a simplified version of Siggy's world, where checks can fall outside 0–10. In that version, the real rhythm's long-run root mean squared miss is 1 point. Individual days can score lower.” Alternatively, calculate the actual bounded distribution's moments.

3. **P1 — Perfect training fit becomes a definition of failure.** “a perfect practice score is not a good model” and “You caught a model memorizing.” A model can learn both signal and noise. Interpolation alone doesn't establish overfitting, including in [modern neural networks](https://arxiv.org/abs/1812.11118). The optional caveat comes too late.  
   **Rewrite:** “Perfect practice doesn't tell us how well a model predicts. Today, going from wiggle 6 to 11 improved practice but made hidden miss jump from 1.40 to 5.37. That's evidence of overfitting.”

4. **P1 — Bias and variance are misdefined in the main lesson.** “A stiff curve is wrong the same way every day: that's bias.” “Fig. 3 adds them up.” Even a stiff fit changes daily. Bias concerns the average prediction. The additive identity concerns expected squared error, whereas the preceding charts show RMSE.  
   **Rewrite:** “Pick noon. Compare the average prediction across days with the real rhythm. Their difference is bias. How much the predictions scatter around their average measures variance. Fig. 3 adds squared bias, variance and the checks' own noise, all in squared points.”

5. **P2 — The goal needs a measurable finish.** “Your goal: pick how wiggly Siggy's curve should be, so it guesses the hollow hidden dots well, not just the filled ones it practiced on.” The learner must choose a curve that predicts withheld checks accurately, and newcomers see that goal before Start on both screens, but the winning criterion arrives much later.  
   **Rewrite:** “Move the wiggle slider to get the hidden miss as low as you can. Get within 10% of today's best score to earn Sweet spot.”

6. **P2 — The score needs an intuitive explanation before play.** “The typical miss averages them all (the square root of the average squared miss)” invites an ordinary-average interpretation. The phone introduction also introduces three technical terms before learners encounter a score.  
   **Rewrite:** “If the curve guesses 7 and Siggy scores 4, the miss is 3 points. Each score combines those misses, counting big mistakes extra. Lower is better.” Introduce the technical names after the experiment.

7. **P2 — The midnight explanation overlooks extrapolation.** “It's why the wild curves here misbehave most near midnight.” Runge's phenomenon is related, but these hours are unevenly spaced and noisy. The 11:45 pm hidden check is beyond the last practice check at 11:30 pm. That single check accounts for about 59% of the wiggle-11 prediction variance across hidden hours in the unclipped model.  
   **Rewrite:** “Near the ends, small changes can swing the curve enormously. At 11:45 pm it's even guessing beyond the last practice check. Those off-paper guesses still count in full.”

8. **P2 — The tour promises smoother score changes than learners see.** “The practice miss only ever goes down” and “The hidden miss falls as the curve learns my two humps, bottoms out, then climbs”. Practice can tie. Day 1's hidden miss rises from 2.43 to 2.45, then later falls from 1.57 to 1.56.  
   **Rewrite:** “Practice miss can fall or stay level. Hidden miss zigzags, with a broad low spot today. Does another day give the same winner?”

9. **P2 — One challenge could consume the entire seminar.** “Find a day (New day) where a wiggle of 11 does better on the hidden dots than a wiggle of 6.” In an independent simulation using the stated hours and clamped Gaussian noise, this happened on just 1,493 of 200,000 days.  
   **Rewrite:** “Try ten days. How often does 11 beat 6? Compare your result with the group's.” Offer a button to jump to a verified exception.

10. **P2 — The field-note rules obscure progress.** “five days stiff next to five days wild.” The screenshot simultaneously says “Too stiff” and “0 of 4”. Learners can reasonably think the counter is broken or expect two charts side by side.  
    **Rewrite:** “Tour examples don't earn notes. Set wiggle 1 yourself, add five days, then slide to 10. Watch those same days get new curves.”

11. **P2 — The displayed weights differ from the code's weights.** “ŷ = b + w₁u + w₂u² + … + w_d u^d” versus `const level = mean(dots.map((d) => d.y));`. The code centers and scales each power. Its returned weights belong to transformed terms, and `level` generally differs from the displayed polynomial's intercept.  
    **Rewrite:** “The code recenters and rescales each power before fitting. Its starting level is the average practice height. Expanding the terms gives the equation above with converted coefficients.”

12. **P3 — Two mathematical qualifications are missing.** “A wiggle of d can turn around at most d − 1 times.” This gives minus one turn at zero. “With N practice dots, a polynomial of degree N − 1 can pass through all of them” requires distinct input times.  
    **Rewrite:** “Wiggle 0 is flat. For wiggle 1 and above, the most turns possible is one fewer than the wiggle. N different practice times allow a curve of degree at most N − 1 to hit every check.”

13. **P3 — The history drawer compresses away Fermi's actual objection.** “Fermi asked one question: how many arbitrary parameters had they used?” [Dyson's account](https://www.nature.com/articles/427297a) describes an earlier substantive exchange about the theory's physical and mathematical foundations. It doesn't establish that Dyson tuned those parameters on Fermi's measurements.  
    **Rewrite:** “Fermi questioned the reasoning behind the calculations. When Dyson pointed to the agreement with measurements, Fermi asked how many arbitrary parameters the team had used.”