# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Training can stop at the wrong answer.**  
   “Train me until I settle on Pearson's line.”  
   I ran the supplied code with just two points, (0.5, 0.25) and (0.5, 0.75). Every gradient is zero at initialization. The purple line stays horizontal, 90° from the perfect vertical fit, while the loss stops changing. The stopping rule cannot certify success. Detect this case by comparing against the optimal loss and offer a different initialization.  
   **Rewrite:** “Settled means my guesses have stopped improving. Sometimes I get stuck. Compare my result with Pearson's.”

2. **P1 — The best line isn't always unique.**  
   “A linear squeezer trained on squared misses has Pearson's line as its one best answer.”  
   An exactly round cloud, which learners are explicitly invited to make, has equally good lines in every direction through its center. The code picks one arbitrarily. The guide's “Unique as a map” also fails for collinear training data because behavior away from that line remains unconstrained.  
   **Rewrite:** “When one direction has the most spread, the best rebuilds are the perpendicular projections onto that line. If every direction ties, many lines work equally well.”

3. **P1 — The tour can contradict the experiment on screen.**  
   “The box doesn't: it's big but light, far from my line, so its gap is long.”  
   The Step 6 screenshot still shows zero training steps and a ring around the dog. Learners can reach the conclusion without performing the experiment. Initially the dog misses by 0.40, the mouse by 0.38 and the box by 0.28. After training, the box misses by 0.38.  
   **Rewrite:** Make Step 5 conditional on training. “Press Play and watch the ring. Who loses it? Who gets it? Did every thing's miss shrink?”

4. **P1 — A ranking becomes an outlier verdict.**  
   “the odd one | the biggest miss | an outlier, by reconstruction error”  
   Every collection has a largest miss, even when nothing is unusual. An extreme point along the learned line can also reconstruct beautifully. The [1995 gearbox study](https://ijcai.org/proceedings/1995/0068.pdf) trained on normal examples and separately established an alarm threshold. This toy trains on everything and ranks those same examples.  
   **Rewrite:** “The biggest miss is our first candidate to investigate. There may be several unusual things, or none.”

5. **P2 — The goal is visible early, but the prediction is spoiled.**  
   “Your goal: squeeze each thing's two numbers into one, rebuild them, and use the misses to find the odd one out.”  
   The learner should train a one-number model and use its reconstruction misses to identify an unusual object, and newcomers see that goal early enough on both desktop and phone. But the opening illustration says “box?” and Step 1 directs attention straight to it.  
   **Rewrite:** “Which thing will be hardest to rebuild after training? Make your guesses before pressing Play.” Hide the box hint until both players have guessed.

6. **P2 — One hidden number doesn't necessarily produce a line.**  
   “So every rebuilt thing lands somewhere on one line, the purple one”  
   The preceding sentence gives the bottleneck as the reason. The straight line comes from this decoder's particular formula. Also, during training an orange gap needn't be the shortest distance to the line.  
   **Rewrite:** “My rebuilder starts at one spot and moves in a fixed direction. The number tells it how far to go. That's why my guesses form a line. Training tries to put each guess as close as possible to its thing.”

7. **P2 — Explain what supplies the training answer.**  
   “an autoencoder has no answers to learn, only the points”  
   Learners could infer that training has no target. Each original input supplies its own target. The diagram's “big + heavy” also suggests literal addition.  
   **Rewrite:** “Nobody labels these things. I use each thing's original size and weight as the answer to check my rebuild against.” Label the diagram “size, weight → one number → estimated size, weight.”

8. **P2 — Separate masking from swamping.**  
   “Then they rebuild nicely and ordinary things look odd instead. Statisticians call that masking.”  
   Hiding unusual observations is masking. Making ordinary observations appear unusual is [swamping](https://wis.kuleuven.be/statdatascience/robust/papers/publications-2018/rousseeuwhubert-anomalydetection-wires-dmkd-2018.pdf). A single influential point can also swing a fit substantially.  
   **Rewrite:** “Here the box barely tilts my line. A crowd can pull it over and hide its own unusualness. That's masking. When ordinary things start looking odd, that's swamping.”

9. **P2 — The step counter promises downhill movement.**  
   “steps downhill”  
   Even at 0.3, retaining just the original points (0.82, 0.81) and (0.90, 0.90) makes the loss rise from 0.001815 after four steps to 0.001870 after five. A finite gradient step can overshoot.  
   **Rewrite:** “Training steps” and “Each step aims to reduce the average squared miss. Sometimes a step goes too far.”

10. **P2 — The two angle comparisons are easy to confuse.**  
    “at least 45° from where it settles on the starting things”  
    The visible readout measures distance from the *current* Pearson line. A successful swing can leave that readout near zero. Learners lack a direct way to measure progress toward 45°.  
    **Rewrite:** Show two live readings, “Angle from today's best line” and “Turn from the original trained line — target 45°.”

11. **P2 — The offsets explanation overstates what's required.**  
    “The network needs its offsets (c and a)”  
    The decoder offset alone suffices. The encoder offset can be absorbed into it because the combined offset is \(a+dc\). Strictly, these maps are affine.  
    **Rewrite:** “An offset lets the line slide away from the origin. Here the rebuilder's offset alone would do. Networks with these straight-line rules are conventionally called linear autoencoders.”

12. **P2 — Explain the measurement scales before discussing fairness.**  
    “one that treats both numbers fairly”  
    Squared distances depend on units. Changing kilograms to grams can radically change a fitted line. The guide's 0–1 scales need to reach the learner.  
    **Rewrite:** “Here size and weight both use a 0-to-1 scale. A miss of 0.1 counts equally on either axis. Choosing those scales matters.”

13. **P3 — Correct the historical timeline.**  
    “It's the line Siggy's squeezer found by trial and error, long before anyone proved that a network like hers would land there.”  
    This puts Siggy before the mathematical results and again implies guaranteed convergence.  
    **Rewrite:** “Pearson described the line in 1901. Decades later, [Bourlard and Kamp](https://pubmed.ncbi.nlm.nih.gov/3196773/) and [Baldi and Hornik](https://doi.org/10.1016/0893-6080(89)90014-2) explained why it gives the best fit for networks like Siggy's.”