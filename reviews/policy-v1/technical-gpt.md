# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The bars can contradict the lesson.** “The jars I didn't pick shift the other way to make room.” The *leanings* move in opposite directions, but softmax can make unchosen probabilities rise alongside the chosen one. Using the supplied code at size 3, an empty dip followed by treats from two different jars makes the two untouched bars rise from 4.3% to 8.1%.  
   **Rewrite:** “The other jars’ leanings move the opposite way. Then I turn all four leanings into fresh chances. Watch closely — sometimes more than one bar rises!”

2. **P1 — An expectation is presented as a prediction.** “This line works out her next nudge exactly.” The next choice and reward are random. The calculation averages over possible outcomes, a distinction central to understanding policy gradients.  
   **Rewrite:** “If we could replay the next dip thousands of times from here, how much would the moon jar’s leaning change on average? We can calculate that exactly.”

3. **P1 — The helper guide teaches a false variance guarantee.** “Comparing with her usual (or any number that doesn't depend on which jar she picked) leaves the AVERAGE nudge unchanged and shrinks its swing.” An arbitrary baseline can increase variance enormously. The four-point experiment illustrates precisely that danger. [Chung et al.](https://proceedings.mlr.press/v139/chung21a.html) discuss how baseline choice matters.  
   **Rewrite:** “At the same starting leanings, any comparison fixed before the choice preserves the average update. A well-chosen comparison can reduce the swings. Her usual helps here.”

4. **P1 — Two errors in the gradient explanation.** “The average nudge […] equals the slope of her expected pay” and “α × b × (1 if she picked that jar, else 0, minus its odds)”. The update includes the learning-rate multiplier. The baseline contribution also has the wrong sign. See [Williams, Theorem 1](https://gwern.net/doc/reinforcement-learning/model-free/1992-williams.pdf#page=6).  
   **Rewrite:** “The expected change in each leaning equals α times the corresponding slope. Subtracting baseline b contributes −αb(I − p), where I is 1 if that jar was picked and 0 otherwise. Its expected contribution is zero.”

5. **P1 — The first experiment breaks its own instructions.** “After every dip I nudge my odds.” The guide also says “down if not”. With comparison enabled, the first dip produces no update. Any subsequent reward equal to the baseline also produces no update. A beginner may think Step is broken.  
   **Rewrite:** “My first dip sets my usual. After that, better means up, worse means down, and a tie means no change. My usual comes from earlier dips.”

6. **P2 — The goal needs an observable finish line.** “Your goal: help Siggy turn treats into a habit for the best jar.” The broad aim appears immediately, but the learner’s control and success criterion arrive late. On the phone, even Start falls below the first screen. Move the history paragraph below the bench and put Start directly beneath the goal.  
   **Rewrite:** “Try different nudge sizes to get Siggy’s chance of choosing the best jar to 90% while missing as few treats as possible.”

7. **P2 — Different probabilities need explicit labels.** “25%”, “lean 0.00”, “really 75%”. These three numbers sit together without sufficiently distinguishing their meanings. “Really” suggests the bar is an inaccurate estimate of the jar’s quality.  
   **Rewrite:** “Chance I pick moon: 25%. My leaning: 0.00. Chance of a treat if I pick moon: 75%.”

8. **P2 — The principal performance measure is unexplained.** “Missed treats” and “regret (strictly, pseudo-regret)”. Neither explains how someone can miss 22.8 treats. This undermines the third challenge.  
   **Rewrite:** “Missed treats measure the expected cost of your choices. Picking heart (60%) instead of moon (75%) adds 0.15 missed treats, even if that dip earns a treat.”

9. **P2 — Temporary habits sound permanent.** “I stop trying the others, and I don't find out I was wrong.” Also, “solid if her odds for it reached 90%”. The toy reports 109 wrong habits during runs at size 3, but only 58 at the finish. Crossing a threshold and finishing above it are different events.  
   **Rewrite:** “I may try the other jars so rarely that I stay mistaken for hundreds of dips.” Caption: “Solid means at least 90% on dip 1,000. An earlier habit may have disappeared.”

10. **P2 — The comparison overclaims UCB’s reliability.** “Which never happens to the benefit-of-the-doubt rule”. Two hundred runs cannot establish a universal guarantee. UCB also has no equivalent learned 90% probability bar. “Over a short summer” introduces an unexplained time scale.  
    **Rewrite:** “In these 200 runs, UCB finished favoring moon every time. Over just the first 100 dips, greedy missed 8.7 treats on average and I missed 9.4.”

11. **P2 — The bonus explanation invites the wrong mechanism.** “With her usual, the 4 points change nothing at all.” The pay and usual both change. The Toy 1.5 hint risks attributing cancellation to softmax.  
    **Rewrite:** “Watch her pay and her usual both rise by four. Their difference stays the same, so her leanings and choices stay the same.”

12. **P2 — The convergence claims need boundaries.** “Reaches the best choice eventually” and “past a step size about as big as the gap between the best two choices”. [Mei et al.](https://arxiv.org/pdf/2502.07141#page=6) prove a limiting probability result. [Baudry et al.](https://proceedings.neurips.cc/paper_files/paper/2025/hash/a4e683f0ce6b91e7fbdae9d32642d88f-Abstract-Conference.html) establish the sharp gap threshold for two arms.  
    **Rewrite:** “Against zero, the probability of choosing the best jar approaches 100% in the long run. Separate research on two jars shows why large steps can still be costly. Four-jar results are more complicated.”

13. **P2 — The slider description is mathematically false.** “Each stop roughly doubles or halves the last”. Moving from 1.00 to 1.20 increases the step by only 20%.  
    **Rewrite:** “Choose from 16 nudge sizes. The gaps between settings generally get wider toward the right.”

14. **P3 — The family game needs a scoring rule.** “The closer guess picks the next nudge size.” Which prediction wins if one person gets the jar right and the other gets the timing right?  
    **Rewrite:** “Guess the first jar to reach 90% and the dip when it happens. Correct jar wins. If you both get it right, closest dip wins. You can also guess ‘no habit by 1,000’.”