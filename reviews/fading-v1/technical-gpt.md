# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Distinguish sensitivity from learning.** “The bottom layers' blames are tiny, so a step downhill barely moves them: learning there crawls.” The code calculates how sensitive the output is to each layer's answer. It computes no loss, weight gradients or updates. Moreover, the shared weight receives contributions from every layer. A tiny input gradient alone cannot establish slow learning.  
   **Rewrite** “A signal of 0.012 means nudging the clue by 0.001 changes the top answer by about 0.000012. Training uses sensitivities like this to work out how to adjust weights to reduce errors.”

2. **P1 — Mission 1 rules out valid solutions.** “And every total has to sit right at the S's middle” and, in the helper guide, “the pull must be 4 and every total must sit at 0”. The supplied code gives **0.516** through 20 layers with pull 8, mood −3 and clue 0.20. Every total is off-center. The mission checks the endpoint, allowing shrinkage and growth to compensate.  
   **Rewrite** “One way to win is to make every layer multiply by exactly 1. What pull would balance the S's maximum slope of 0.25?”

3. **P1 — Mission 4 also teaches a false necessity.** “Pull × slope must be more than 1 at every layer, so the pull must be more than 4, and every total must sit at the middle of the S.” Running `stack` with 12 layers, pull 8, mood −3.8 and clue 0.45 gives **1,026.2**, despite the final layer's factor being 0.738.  
   **Rewrite** “You'll need a pull above 4. Try keeping the totals near the steep middle long enough for the whole product to exceed 1,000.”

4. **P1 — An inactive ReLU isn't necessarily dead.** The glossary equates “a switched-off ReLU” with “a dead (dying) ReLU”. Mission 3 demonstrates inactivity for one input. Another input could activate that same neuron. [Lu et al.](https://arxiv.org/abs/1903.06733) distinguish persistent inactivity across inputs.  
   **Rewrite** “Inactive ReLU — off for this example. A ReLU that stays off across the training examples is called dead.” Correct the helper guide too.

5. **P2 — The quoted multiplication rule is mathematically misleading.** “Unless the values are exactly one, the partial derivatives will either continuously increase (explode) or decrease (vanish).” Alternating factors of 2 and ½ return the signal to 1 repeatedly. The slides' “less than 0.25¹⁰” also excludes attainable equality at pull 1, mood −0.5 and clue 0.5.  
   **Rewrite** “Repeatedly multiplying by the same factor below 1 makes the signal fade. Above 1, it grows. When factors vary, their product decides. Ten sigmoid slopes multiply to at most 0.25¹⁰.”

6. **P2 — The tour asks learners to inspect a missing picture.** “Where does each total sit on the S?” The visible graph plots backward sensitivity against layer number. Its slope is unrelated to the activation slope learners need to inspect. Add a miniature activation curve beside the layer inspector, marking the current total and tangent.  
   **Rewrite** “Find the dot on the S. Is the curve steep or nearly flat there? How much would its answer change if you nudged the total?”

7. **P2 — Introduce the vocabulary before using it.** “Each one takes the answer from below, times my pull, plus my mood, through my S.” This presumes familiarity with another toy and introduces four metaphors in one breath.  
   **Rewrite** “Start with a number, the clue. Each layer multiplies it by a weight (‘pull’), adds a bias (‘mood’), then uses a curve (‘bend’) to turn that total into its answer. The next layer gets that answer.”

8. **P2 — Isolate the effect of changing activation.** “So I tried ReLU.” The transition changes depth, pull, mood and clue alongside the activation. Learners cannot attribute the difference to ReLU.  
   **Rewrite** “Let's compare the two bends with everything else fixed. At ten layers, pull 1.5, mood 0 and clue 0.50, the S gives 0.0000033. Predict what ReLU will give.” Then reveal 57.7.

9. **P2 — Protect the distinction between tiny and zero.** “A cross on the floor means exactly 0.” That explanation appears in the helper guide. The visible scale ends at a sextillionth, yet 30 sigmoid layers with pull 8, mood 6 and clue 1 yield approximately 4.9 × 10⁻¹⁵⁶. Give positive values below the chart their own marker and visible legend.  
   **Rewrite** “Read from right to left. Each line down means divide by 1,000. ↓ means positive but too small to plot. × means exactly zero.”

10. **P2 — Correct the recurrent-network analogy.** “Sharing one pull everywhere is exactly what a recurrent network does as it steps through time (Toy 8.3), and it's the hardest case.” Recurrent networks generally reuse a whole set of weights across time. There is no universal difficulty ranking. [Goodfellow et al., §8.2.5](https://www.deeplearningbook.org/contents/optimization.html).  
    **Rewrite** “Our stack reuses one weight and bias. A recurrent network similarly reuses its weights over time. Wider networks have many paths whose signals can reinforce or cancel each other.”

11. **P2 — Handle numerical roundoff at ReLU's corner.** “This toy uses 0 there.” With one layer, pull 1.5, mood −0.3 and clue 0.20, JavaScript computes a total of approximately 5.55 × 10⁻¹⁷. The code returns signal 1.5 despite the mathematically zero total.  
    **Suggested fix** Use consistent decimal arithmetic for ReLU boundary decisions and add this regression test. Keep the stated zero-slope convention.

12. **P2 — Correct the textbook pointer.** “Toy 4.2 · Aggarwal §4.3.1”. The [author's second-edition contents](https://www.charuaggarwal.net/TOC-neuralii.pdf) place vanishing and exploding gradients in §4.3.2, page 124.  
    **Rewrite** “Toy 4.2 · Aggarwal §4.3.2”.

13. **P3 — Qualify the historical claim.** “the reason deep networks were so hard to train”. This gives one difficulty exclusive credit and obscures other optimization problems covered by the same chapter.  
    **Rewrite** “two important reasons deep networks were historically difficult to train.”

14. **P3 — Make the goal measurable and preserve the guessing game.** “find settings that keep it from fading away or blowing up.” The learner should predict how depth changes the signal and tune a 20-layer stack to keep it near 1, a goal visible early enough on both screens but quantified much later. The desktop preview also reveals the answer to the first prediction.  
    **Rewrite** “Can you get through 20 layers with a signal between ½ and 2? First, guess what survives ten layers. Take turns guessing and moving the slider.” Reveal the numerical preview after the first guess.