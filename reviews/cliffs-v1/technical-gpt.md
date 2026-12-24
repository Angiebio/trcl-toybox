# technical · GPT via codex exec (model from ~/.codex/config.toml)

**Goal:** Choose a learning rate and leash that get Siggy from the paw print to her cushion in eight steps or fewer, then collect the remaining field notes. A newcomer sees the main goal early enough on both desktop and phone.

1. **P1 — The main formula contradicts the central lesson.**  
   “Each step goes straight downhill, and its length is learning rate × steepness.”  
   This remains visible with clipping enabled. The code actually uses the smaller of the steepness and the clipping threshold. The glossary’s unconditional “g ← v·g / ‖g‖” would even enlarge small gradients.  
   **Rewrite:** “Multiply the steepness by the learning rate to get the proposed step. If the leash is on, use the leash number instead whenever the steepness exceeds it.” Add “if ‖g‖ > v” to the glossary.

2. **P1 — Explain what the landscape represents before asking learners to explore it.**  
   “purple rings join spots with the same ouch”  
   “Ouch” is undefined on the page. The guide explains the two weights, but learners could easily think the map axes represent the two sliders. That would fundamentally confuse model parameters with training controls.  
   **Rewrite:** “Each spot represents two numbers a model can learn, called weights. The hill’s height is its error, or ‘ouch.’ Lower is better. Walking changes the weights. Your two sliders control how she walks.”

3. **P1 — Distinguish a downhill direction from a downhill landing.**  
   “Every step is the same rule as before: straight downhill”  
   “each step is still in the gradient direction”  
   The gradient points uphill. The code subtracts it. Even a correctly aimed downhill step can land higher because the slope describes only the immediate neighborhood. This distinction explains why the toy works.  
   **Rewrite:** “The gradient points steepest uphill. I aim the opposite way, using the ground under my paws. Take too big a step and I can sail across the valley and land higher than I started.”

4. **P1 — Separate exploding gradients from their possible consequences.**  
   “a step flung off the map” → “an exploding gradient's update”  
   Leaving an arbitrary plotting window neither establishes exploding gradients nor necessarily means the loss increased. The artificial hill demonstrates what a large gradient can do. It has no backpropagation through layers.  
   **Rewrite:** “In a deep network, gradients can grow enormously as they travel backward through many layers or time steps. Our homemade cliff imitates the resulting steep slope. Flying off our map is one possible consequence of taking too large a step.”

5. **P2 — Restrict the winning claims to the available settings.**  
   “No learning rate does it without a leash.”  
   “the quickest no-leash walk here takes 20 steps”  
   Using the supplied JavaScript and reconstructing the drop one to two units uphill from the cushion center, I reproduced all eight reported no-leash results. An intermediate rate of 0.944 reached home in four steps. The slider excludes it.  
   **Rewrite:** “From this paw print, none of the eight learning rates on our slider wins without a leash. The fastest available no-leash walk takes 20 steps.”

6. **P2 — Correct the helper’s prediction about the plateau.**  
   “A leash shorter than the plateau's steepness (about 1.62) cuts every step on the plateau too.”  
   Steepness varies across the plateau. At rate 0.8 and leash 1, the reconstructed walk clips the first three steps, then leaves two plateau steps untouched.  
   **Rewrite:** “A leash below 1.62 cuts the first step. Watch for places where the ground gets gentle enough that the leash stops shortening steps.”

7. **P2 — Avoid teaching a universal rule about learning rates.**  
   “A fixed learning rate has to be small enough for the steepest ground the walk will ever meet, and then it's too small for everywhere else.”  
   Stability also depends on curvature and where steps land. Even here, 0.05 gets home in 69 steps while 0.1 takes 91. [Zhang et al.](https://arxiv.org/pdf/1905.11881) establish a possible advantage under particular assumptions.  
   **Rewrite:** “A rate that avoids overshooting steep regions can make progress frustratingly slow elsewhere. Try 0.05 and 0.1. Why might the smaller rate finish first?”

8. **P2 — Make the long-leash experiment quantitative.**  
   “A leash that long hardly holds anything.”  
   In the reconstructed 0.8 walk, the fifth step shrinks from about 23 units to 8. That is substantial clipping, yet Siggy still leaves the map. This is an opportunity to distinguish successful clipping from successful training.  
   **Rewrite:** “The leash shortened that enormous step by more than half. Was it enough? Shorten the leash, press Walk again, and compare where I land.”

9. **P2 — Correct the account of componentwise clipping.**  
   “clipping each slope separately (by value), changes the direction a little”  
   The change can be zero or substantial. Clipping (100, 1) to (1, 1) turns the vector by about 44°.  
   **Rewrite:** “Clipping individual numbers can change the direction, sometimes considerably. Our leash scales all the numbers together, preserving their proportions.”

10. **P2 — Explain the limit of the GPT-3 comparison.**  
    “GPT-3 was trained with its slope's length capped at 1.”  
    The reported threshold is correct, but [Brown et al., Appendix B](https://arxiv.org/pdf/2005.14165#page=43) also specify Adam. Its update length need not obey Siggy’s learning-rate-times-leash bound.  
    **Rewrite:** “GPT-3’s trainers also capped the gradient’s length at 1. They then used a different update rule called Adam, which works out the actual step differently.”

11. **P2 — Separate tour progress from walking progress.**  
    “Step 6 of 7” / “Steps walked” / “Step” / “Next”  
    The screenshot simultaneously shows step six and zero steps walked. The distinction is especially difficult when the controls and instructions occupy different screens.  
    **Rewrite:** “Tour stop 6 of 7,” “Walking steps,” “Take one step,” and “Next tour stop.” Enlarge the small, faint measurement labels and field-note descriptions.

12. **P2 — Clarify overlapping rewards.**  
    “Get her home in 8 first. Then collect the four notes over different walks.”  
    Winning already satisfies Home in 8. A rate of 1 with leash 1 also meets Short leash and Home in 8 on the same walk.  
    **Rewrite:** “Your first win earns Home in 8. Try other walks to collect any missing notes. One walk can meet more than one challenge.” Ensure the awarding logic agrees.

13. **P3 — Correct the historical timeline.**  
    “The next year Mikolov, Razvan Pascanu and Yoshua Bengio asked why it worked.”  
    Their [November 2012 preprint](https://arxiv.org/pdf/1211.5063v1) already contains norm clipping and its proposed explanation.  
    **Rewrite:** “Later in 2012, Pascanu, Mikolov and Bengio circulated their explanation and norm-clipping rule. Their paper appeared at ICML in 2013.”

14. **P3 — Fix the textbook pointer.**  
    “Toy 4.3 · Aggarwal §4.3.2, 4.5.6”  
    The header omits the [section actually titled Cliffs and Valleys](https://www.charuaggarwal.net/TOC-neuralii.pdf#page=13).  
    **Rewrite:** “Toy 4.3 · Aggarwal §§4.3.2–4.3.3, 4.5.6.”