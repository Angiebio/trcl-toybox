# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The demonstration contradicts the narration.** “Every leap lands higher than the last, and I go flying off the map!” At the displayed setting of 0.18, the supplied equations give typical misses of approximately 370 → 355 → 432 → 584 g. The improving base initially outweighs the worsening gain. At 0.16, the first *two* moves improve the fit.  
   **Rewrite** — “Watch closely! My first leap actually helps. But each bounce across the valley gets bigger. Soon my guesses get worse and worse.”

2. **P1 — The learning rate is confused with distance and direction.** “STEP SIZE · how far each step goes” and “Each step is the slope times my step size.” The slider controls a multiplier. The second sentence also loses the minus sign if slope means the gradient, as the glossary says.  
   **Goal assessment:** Newcomers see the goal before Start on both desktop and phone — choose a learning rate that gets Siggy from the paw print to her cushion in ten moves or fewer.  
   **Rewrite** — “Choose one setting for the walk. Siggy moves opposite the uphill slope. With the same setting, steeper ground means longer strides.”

3. **P1 — Three different meanings of overshooting are conflated.** “Siggy starts overshooting the valley floor above 1 ÷ 13.33 ≈ 0.075.” “Does it land past the bottom?” At 0.08, the first move crosses the best weekly gain of 81.3 g, yet falls short of the minimum in Fig. 3, which occurs near 0.094. Neither event necessarily means the loss increased.  
   **Rewrite** — “Above 0.075, I cross the valley’s center line on each move. This side view asks a different question. Did I go past the lowest point along this particular arrow? Did I still land lower than I started?”

4. **P2 — The code commentary teaches the wrong effect of age.** “guessed grams = base + gain × age” and “nudging gain moves older ones more.” The code requires centered age. Increasing gain by one lowers the prediction at four weeks by 4 g and raises it at twelve weeks by 4 g. The eight-week prediction stays unchanged.  
   **Rewrite** — “Here `age` means weeks minus 8. Changing gain pivots the line around week 8. Predictions farther from week 8 move more, in opposite directions on either side.”

5. **P2 — The stability rule needs qualifications.** “Constant-step gradient descent converges if and only if η < 2/λmax = 0.15” and “Anything above 0.15 flies off.” The guarantee requires a positive rate and concerns convergence from arbitrary starts. In free play, starting at base 650 and gain 80 with 0.18 reaches the cushion in three moves. Reaching the cushion and converging indefinitely are different tests. [Goh’s derivation](https://distill.pub/2017/momentum/) explains the distinction between directions.  
   **Rewrite** — “On this hill, every starting point approaches the best line if 0 < η < 0.15. From the paw print, every slider setting above 0.15 eventually sends Siggy off the map.”

6. **P2 — The guide’s fly-off count conflicts with the plotted boundary.** “0.16 | flies off the map after 12 steps.” The update gives a gain of approximately −203 at move 10 and 404 at move 11. Both are outside the displayed −200 to 400 range. The supplied code omits the exit test.  
   **Rewrite** — “At 0.16, Siggy’s position first crosses the map boundary on move 10.” If the game waits for the entire kitten to disappear, explain that distinction and verify the trigger.

7. **P2 — The map asks beginners to interpret two kinds of height.** “up is how much it says we gain each week. Low ground means small misses.” A learner could reasonably head toward the bottom of the screen. The slope of the growth line and the slope of the loss surface also need separating.  
   **Rewrite** — “Imagine looking straight down at a hill. Moving up the map changes the guessed weekly gain. The purple loops connect guesses that miss equally badly. Siggy follows the hill’s slope, even when her growth line is flat.”

8. **P2 — The score and finish condition need an earlier explanation.** “her cushion (typical miss 60 g or less)” is buried in a tiny caption. Learners may infer every prediction must be within 60 g. At 0.005, moves 203 and 204 score approximately 60.11 and 59.86 g respectively, both rounding to 60 g.  
   **Rewrite** — “Your score combines all 36 misses, giving bigger mistakes extra weight. Reach 60 g or less to win. Even the best line scores about 46 g.” Show decimals near the threshold and an explicit inside/outside indicator.

9. **P2 — The neural-network connection overgeneralizes.** “gradient descent, the way neural networks learn” and “they tune it on every model.” This toy fits a line using all observations. Learners also need to distinguish computing gradients from applying them. [Goodfellow et al., §6.5](https://www.deeplearningbook.org/contents/mlp.html) makes that distinction explicit.  
   **Rewrite** — “We’re fitting a straight line. Neural networks often use the same downhill idea. Backpropagation calculates the slopes, and an optimizer uses them to adjust the model. Here you control one setting, the learning rate.”

10. **P2 — The challenge has competing counters and hidden eligibility rules.** “Step 6 of 8” appears alongside “Step 0.” “And fill in my field notes on the way” suggests one walk can earn everything, although two outcomes are mutually exclusive.  
    **Rewrite** — Label the counters “Tour 6 of 8” and “Moves this walk.” Say “First beat ten moves. Then collect four notes across different walks. For each attempt, return to the paw print, choose a setting yourself and press Walk.”

11. **P2 — The instructions point to things learners cannot see.** “These dots are my littermates and me” and “watch the cross-section, Fig. 3.” The first screenshot shows contours instead of weigh-ins. Even the mid-tour desktop screenshot cuts off the growth chart before the cross-section appears.  
    **Rewrite** — “Each mark on the growth chart below is one kitten’s weigh-in. Tap the map and watch the orange line change.” Bring the relevant chart beside each instruction, especially on phones.

12. **P3 — The historical quotation could reinforce a zero-error myth.** “it will suffice to make the function decrease indefinitely, until it vanishes.” [Lemaréchal’s account](https://www2.math.ethz.ch/EMIS/journals/DMJDMV/vol-ismp/40_lemarechal-claude.pdf) explains why that outcome is uncertain.  
    **Rewrite** — “Cauchy hoped to solve equations whose errors could all vanish together. Our kittens weigh different amounts at the same age, so even the best straight line has some error left.”