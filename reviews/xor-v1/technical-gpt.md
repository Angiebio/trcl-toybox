# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The central takeaway is misleading.** “what fixes it isn't more neurons but the bend inside them.” A single tanh helper followed by this sigmoid still produces a straight decision boundary. This architecture needs multiple helpers **and** nonlinear responses. Even “no bend” retains the output sigmoid.  
   **Rewrite:** “Two helpers can solve this together if they bend their answers before combining them. Without that bend, even a hundred helpers can only make one straight cut.”

2. **P1 — The green fences aren't decision boundaries.** “I say ‘fun’ only in the stripe between the two fences.” Replaying seed 7 after 159 updates, the point (0.70, 0.70) lies beyond the vacuum-side green line yet scores 0.554, meaning fun. Helpers produce continuous values, not yes/no votes.  
   **Rewrite:** “Each green line marks where a helper’s answer crosses zero. Together their smooth answers make a roughly stripe-shaped fun region. The purple border tells you exactly where my decision changes.”

3. **P1 — Define the score and the decision.** “her score” and `a above 0.5 means "toy"`. The model predicts Siggy’s preference, not whether something is a toy. The page never clearly explains the shading or threshold. Learners could mistake color intensity for demonstrated reliability.  
   **Rewrite:** “My score runs from 0 to 1. Above 0.5 I predict fun, otherwise not fun. Paler colors mean closer to the cutoff. A strong prediction can still be wrong.” Correct both code comments about labels.

4. **P1 — A timeout does not establish a local minimum.** The glossary equates “stuck” with “a local minimum”. I reproduced the 59/5/0 counts, but two-helper seed 177 still had three mistakes at 6,000 steps and solved the puzzle at 11,850.  
   **Rewrite:** “Stuck means training hasn’t solved it within our time limit. It might be moving very slowly or caught in a dip. Try another start.”

5. **P2 — Two definitions of success.** “train until every point is on its own side” versus “Solved means every point right and log loss under 0.15.” Seed 7 reaches these milestones at steps 115 and 159 respectively. Explain which criterion earns the checkmark.  
   **Rewrite:** “Your challenge is 12 out of 12 right. For our experiment, we also required average log loss below 0.15.”

6. **P2 — The goal arrives early but gives away the discovery.** “first with one straight line (it can't be done), then with a hidden layer that bends.” Newcomers see the sorting goal before Start on both screens, but the full learning goal is to compare one line, nonlinear helpers and straight-through helpers to discover why their abilities differ.  
   **Rewrite:** “Can you sort all 12 things? Try one line, give Siggy two helpers, then take away their bend. What makes the difference?”

7. **P2 — Distinguish Boolean XOR from the plotted data.** “y = x₁ XOR x₂”. The inputs here are continuous measurements. XOR operates on two binary values. A learned stripe needn't reproduce the intended rule everywhere on the map.  
   **Rewrite:** “For the puzzle, think of each feature as low or high. Exactly one high means fun. Our 12 examples sit near those four combinations.”

8. **P2 — The proof skips the numerical conclusion.** “no straight line can split two diagonals, so the best one line could do was 9 of 12.” The four-corner proof alone establishes impossibility, not the precise maximum for twelve scattered points.  
   **Rewrite:** “Group the dots into three sets of four, taking one from each corner. Each set has crossing diagonals, so every line misses at least three dots. Cutting off just the sock group gets nine right.” Show those three sets visually.

9. **P2 — The activation metaphor needs a mechanical explanation.** “Each hidden unit is a line (two pulls and a mood)”. A bias sounds like emotion, and learners never see what gets bent.  
   **Rewrite:** “Each helper multiplies wiggle and noise by its own weights, then adds a starting amount called a bias. Its S-shaped function turns that total into an answer between −1 and 1.” Add a small S-curve beside step 4.

10. **P2 — Explain why fewer mistakes and lower loss can disagree.** “the score of answering one half for everything. A shrug.” At 300 no-bend steps, seed 7 predicts approximately 0.491–0.510 and gets seven right. Loss near ln 2 doesn't establish identical predictions.  
    **Rewrite:** “Training tries to lower the penalty for its scores. It can improve that penalty without getting more dots right. Here almost every score ends up near halfway.”

11. **P2 — Instructions point to unavailable controls.** “the other moves the slider” and “Drag the round knobs to move the line yourself.” There is no slider, and the latter instruction remains visible in step 6 without knobs.  
    **Rewrite:** “One person predicts which dots will change sides. The other drags a knob in One line mode or presses Step in helper mode. Swap roles.” Make instructions mode-specific.

12. **P2 — The 1986 comparison overstates the evidence.** “the pattern, more helpers and fewer dead ends, is the same.” The [original chapter, pp. 331–333](https://stanford.edu/~jlmcc/papers/PDP/Volume%201/Chap8_PDP86.pdf#page=14) reports two failures and separately describes faster learning with additional units. It doesn't establish the same failure-rate trend.  
    **Rewrite:** “They also encountered occasional failures. In our experiment, wider networks missed the deadline less often.”

13. **P2 — The neuroscience timeline erases earlier work.** “For decades XOR-like problems were thought to need several layers of neurons.” [Single-neuron models demonstrated XOR in 1993](https://pubmed.ncbi.nlm.nih.gov/7692981/). The [2020 study](https://doi.org/10.1126/science.aax6239) identified a particular human dendritic response.  
    **Rewrite:** “A simple perceptron can’t solve XOR. Biological neurons have more complicated branches. In 2020, researchers measured an unusual electrical response in human dendrites and showed how a model using it could solve XOR.”

14. **P3 — Avoid an absolute historical shutdown.** “went out of fashion, and out of funding, until the mid-1980s”. [Olazaran’s historical study](https://gwern.net/doc/ai/nn/1996-olazaran.pdf) specifically cautions against exaggerating abandonment.  
    **Rewrite:** “Interest and funding declined sharply in mainstream AI, while researchers in several countries and disciplines continued developing neural networks.”

15. **P3 — Guard against empty training data.** `const k = rate / n` produces invalid weights if every point is erased and `step` runs. The supplied function has no guard.  
    **Rewrite:** Disable training when empty and display “Add a point or restore the starting points to train again.”