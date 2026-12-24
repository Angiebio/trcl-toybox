# technical · GPT via codex exec (model from ~/.codex/config.toml)

**Goal:** Choose how to measure age and a fixed step size that gets Siggy from the paw print to her cushion in three steps or fewer. A newcomer sees the target early enough on both desktop and phone, although the connection to fitting a line comes too late.

1. **P1 — Changing rulers can visibly contradict the central lesson.**  
   “Change the ruler and watch: the line doesn't move.”  
   In `toy.js`, `reruler()` converts `state.start` and restarts the walk. After reaching the best line, flipping a switch therefore returns the chart to the flat 450 g starting guess. The mathematics preserves predictions, but the interaction can appear to disprove it.  
   **Fix:** Convert the current position (`state.walk.at`) when switching rulers. Alternatively, explicitly reset first and say, “Before walking, flip the switches. The hill changes shape while your starting prediction stays put.”

2. **P1 — The speed limit conflates convergence with staying onscreen.**  
   “Find the speed limit on each hill: the biggest step size that doesn't fly off.”  
   The theoretical boundary is \(2/\lambda_{\max}\). At equality, the steepest component generally oscillates indefinitely. The first hill’s boundary is 0.0139716, so the displayed 0.014 is already unstable. Conversely, on the round hill, starting at (300, 210) with 0.8 sends Siggy offscreen while reducing her typical miss from 454 g to 275 g.  
   **Rewrite:** “Below this limit, repeated steps settle toward the bottom. On this hill, 0.013 works but 0.014 is already too big.” Distinguish leaving the map from divergence in the code and status messages.

3. **P1 — The round bowl still permits overshooting.**  
   “No zigzags, no crawling along a crack.”  
   “STEP SIZE · how far each step goes”  
   The learning rate multiplies the gradient. It doesn't specify a fixed travel distance. On this bowl, each step multiplies displacement from the minimum by \(1-2\eta\). At 0.8, Siggy repeatedly crosses the bottom. At 1, she would bounce indefinitely on an unrestricted map.  
   **Rewrite:** “Downhill always points straight toward the cushion. A big enough step can carry me past it! Try 0.2 and 0.8. Which makes me switch sides?” Label the slider “How strongly I follow the slope.”

4. **P1 — The LeCun quotation loses an essential qualification.**  
   “LeCun and colleagues describe exactly this case.”  
   “can only all decrease or all increase together”  
   The [original passage, §4.3](https://lucidar.me/en/neural-networks/files/1998-efficient-backprop.pdf#page=8), concerns one input pattern. This toy averages gradients across all 36 weigh-ins. Even with positive ages, the two updates can have opposite signs. They do on step five of the default walk.  
   **Rewrite:** “For one weigh-in, positive age makes both adjustments point the same way. Across many weigh-ins, adjustments can differ. Measuring age from birth still ties the two knobs together.”

5. **P2 — The opening assumes learners already understand the map.**  
   “Same kittens, same lines, same cushion as before.”  
   Toy 2.3 is marked “coming.” A newcomer may reasonably think the horizontal axis is age and Siggy is walking along a growth chart. The tour never establishes what the hill measures.  
   **Rewrite:** “We’re guessing how much four kittens weigh as they grow. Every spot on this map is one possible growth line. Higher ground means bigger mistakes. Follow a purple curve and the overall mistake stays the same.” Show the growth chart from step one.

6. **P2 — The challenge presents three unattainable goals.**  
   “goal: 3 or fewer”  
   “we checked every step size.”  
   All four rows display the same target, although the verified minima are 423, 90, 8 and 1. The search covers 24 fixed slider settings from one starting point. Families could spend considerable time trying to complete impossible rows.  
   **Rewrite:** “Can you find the hill where three steps is possible? Compare your records on the others.” Put the goal once above the table. Say “We checked all 24 slider settings.”

7. **P2 — Equal touchiness needs an explanation.**  
   “both knobs became equally touchy”  
   “Nudge gain by 1 and a guess moves up to 1.55 g.”  
   The adjacent readout says base moves guesses by 1 g. The apparent contradiction arises because curvature depends on average squared sensitivity across all observations, while the readout reports the maximum. The science table also gives prediction changes in g/week or g/spread instead of grams.  
   **Rewrite:** “Gain affects some kittens more than others. Across all the weigh-ins, its average squared effect now matches base’s.” Rename the column “Largest prediction change for a one-unit increase in gain (g).”

8. **P2 — Scaling and standardization get blurred.**  
   “Feature scaling turns a long thin valley into a round bowl, and descent gets easy.”  
   “It doesn't change what the best answer is; it changes how easy the walk to it is.”  
   The guide’s summary undermines its own discovery that scaling alone leaves a stretch of 133. The second claim extends a property of this unpenalized least-squares fit too broadly.  
   **Rewrite:** “Here, centering removes the tilt, and scaling balances the curves. Together they make this particular bowl round. Our best-fitting line stays the same. Other models and training rules can behave differently.”

9. **P2 — The convergence formula describes the wrong quantity.**  
   “the gentle direction shrinks by at best (κ − 1) ÷ (κ + 1) per step.”  
   This is the optimal worst-direction contraction factor for fixed-rate gradient descent on a positive-definite quadratic. A larger rate can shrink the gentle component faster while making another component slower. See [Goh’s derivation](https://distill.pub/2017/momentum/).  
   **Rewrite:** “At the best balanced fixed step size, the slowest remaining component of the position error is multiplied by (κ − 1)/(κ + 1) each step.”

10. **P2 — The tracker has an invisible eligibility rule.**  
    “The tracker under the map keeps your best on each hill.”  
    The code requires the learner to have moved the slider. Completing a preset walk from the original paw print can leave the record blank. Tapping also relocates the visible paw marker without making that start eligible.  
    **Rewrite:** “For a scored walk, press Back to the paw print, choose a step size yourself, then press Walk.” Show eligibility beside the controls.

11. **P3 — The first shared activity arrives before its control.**  
    “Playing together? One of you predicts what Siggy will do; the other moves the slider.”  
    The slider remains hidden until step three. On the phone, the introduction already consumes almost the entire first screen.  
    **Rewrite:** “One of you predicts where Siggy will slow down. The other presses Walk. Then swap.” Move the feature-scaling preview below Start.