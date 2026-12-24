# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Separate probabilities, predictions and decisions.** “They only mean that if a model was trained and checked to make them so.” Softmax produces a valid probability distribution. Calibration concerns agreement with observed outcomes. Siggy’s “her pick” marker uses a separate rule, and doubling scores demonstrates sensitivity to scale without testing calibration.  
   **Rewrite:** “The laser gets 64%. If we drew randomly using these shares, it would win about 64 times in 100. Our toy always marks the highest score. To know how often a real kitten would choose the laser, we’d need to watch kittens.”

2. **P1 — The guided experiment contradicts the display.** “The shares always add up to exactly 1.” At the prescribed temperature of 0.3, the supplied code gives displayed shares of 0.03, 0.00, 0.96 and 0.00. They total 0.99, and two appear to violate the promise that every toy gets something. The rounding explanation comes too late.  
   **Rewrite beside the bar:** “The full shares total 1. We round each number, so you might see 0.00 for a tiny share or a total a little above or below 1.”

3. **P1 — The two-option formula omits temperature.** “The share of the first is σ(z₁ − z₂).” This holds only at \(T=1\), although the surrounding section describes arbitrary temperatures. With scores 1 and 0 at \(T=0.5\), the correct share is 0.88 instead of 0.73. The guide repeats the error.  
   **Rewrite:** “With two options, the first share is \(\sigma((z_1-z_2)/T)\). At temperature 1, that’s the sigmoid of the score difference.”

4. **P1 — Cooling cannot break a tie.** “As T shrinks toward 0, the favorite's share heads toward 1.” This fails in the very situation learners must create for Torn. Two equal leaders approach half each. Four equal scores stay at a quarter each.  
   **Rewrite:** “As temperature approaches zero from above, the highest-scoring toys share almost everything equally. A single leader approaches 1.” Correct the guide and Step 4 too.

5. **P2 — The goal is visible early, but the scoring rules are hidden.** “Your goal: find all four of Siggy's moods by turning her toy scores into shares.” The learner should adjust scores and temperature to create four target share patterns, and newcomers see that goal before Start on both desktop and phone. However, the guide alone explains that early discoveries earn no credit and each step resets the controls.  
   **Rewrite:** “Practise with me for five steps. Each starts fresh. In Step 6 or free play, collect all four moods.”

6. **P2 — The temperature labels promise outcomes the slider cannot guarantee.** “hot: dithery” and “Turn it up and I dither”. With the starting scores, Step 4’s temperature of 4 gives the leader 0.35. Even the maximum of 5 gives 0.33, missing the 0.30 target.  
   **Rewrite:** “Cooler makes the shares more uneven. Warmer brings them closer together. Can you get Dithery with temperature alone from these starting scores?” Label the ends “sharper” and “more even.”

7. **P2 — Explain where scores come from.** “How much each one excites me is its score.” This suggests an absolute measurement of excitement, making negative scores and shift invariance unnecessarily mysterious. Learners also need a bridge to actual network outputs.  
   **Rewrite:** “A network works out a score for each possible answer. Here you supply those scores yourself. Higher means more favored. Even zero can win if every other score is negative.”

8. **P2 — The challenge directs learners toward ineffective controls.** “Use the scores, the temperature and the +1 and −1 buttons.” The last two controls cannot change any share or create a new mood through a changed distribution. They can also move sliders toward their limits.  
   **Rewrite:** “Change individual scores or temperature to find the moods. Remember the secret about moving every score together? Predict what those buttons will do now.”

9. **P2 — Calibration is presented as a guarantee.** “Pick one temperature that makes the shares match how often the network is right on held-back examples.” [Guo et al.](https://proceedings.mlr.press/v70/guo17a/guo17a.pdf) optimized validation negative log-likelihood. A single temperature may improve calibration without achieving it across confidence levels. Likewise, the rain example checks only one level.  
   **Rewrite:** “They chose one temperature using examples set aside after training. This often brought confidence closer to observed accuracy. Check whether forecasts come true about as often as promised at each confidence level.”

10. **P2 — The opening picture describes something learners cannot yet see.** “Each one glows with its share of her attention, and the bar below shares out one whole between them.” In the first screenshot neither shares nor split bar appear. The draggable controls are also below the visible area.  
    **Rewrite for Step 1:** “These are my four scores. Find the purple yarn slider below and drag it until yarn becomes my favorite.” Introduce the existing caption when the shares appear.

11. **P2 — The physics analogy loses a crucial minus sign.** “Dividing each state's energy by a number he called the modulus”. [Gibbs’s canonical distribution](https://www.gutenberg.org/files/50992/50992-pdf.pdf) uses negative energy in the exponent. Applying the toy’s positive-score rule directly to energy reverses the preference.  
    **Rewrite:** “In physics, lower energy gets a higher score. The formula uses \(e^{-E/(kT)}\). Warming makes higher-energy states more competitive.”

12. **P3 — Make Torn’s target achievable as written.** “Two toys tie for favorite, with between 0.45 and 0.55 each.” Equal leaders cannot exceed 0.50 each.  
    **Rewrite:** “Give two toys the same highest score and get each displayed share between 0.45 and 0.50.”

13. **P3 — Correct the helper’s description.** “Three toys, one kitten”. This contradicts the interface and can mislead an assistant explaining equal shares.  
    **Rewrite:** “Four toys, one kitten. A fifth option, the cardboard box, appears after all four moods are found.”

14. **P3 — Qualify the JavaScript guarantee.** “Scores can be any numbers, even negative.” The mathematical statement exceeds the implementation’s numerical range. For example, `softmax([0, -1000])` returns `[1, 0]` through floating-point underflow. The toy’s permitted range avoids this.  
    **Rewrite:** “Within this toy’s score and temperature ranges, every computed share stays positive. Extremely large gaps can round tiny values all the way to zero in JavaScript.”