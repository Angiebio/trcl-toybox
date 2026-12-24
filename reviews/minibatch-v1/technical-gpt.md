# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The shuffled deck breaks the unbiasedness claim.**  
   **Quote:** “The slope from a random handful is a noisy estimate of the whole litter's slope, and on average it's exactly right.”  
   After the first deal, the next handful is sampled from the remaining cards. Siggy’s position already depends on the previous cards. The expected gradient given that history can differ from the full gradient. This is a [known property of random reshuffling](https://arxiv.org/pdf/1803.07964#page=2). Correct the tour, science notes, guide and code comments.  
   **Rewrite:** “At any fixed spot, averaging over all possible handfuls gives the whole litter’s slope. During our walk, each new handful comes from whatever cards are left.”

2. **P1 — The learning rate is confused with the distance traveled.**  
   **Quotes:** “STEP SIZE · how far each step goes” and “my steps never get any smaller”.  
   The update length is the learning rate multiplied by the gradient’s magnitude. A constant rate allows different-sized steps. A decreasing rate can still produce an unusually large next step. This distinction is central to the lesson.  
   **Rewrite:** “Step size · how strongly to follow the slope. Even with this setting fixed, steeper slopes make me take bigger hops. Shrinking turns down that multiplier as I go.”

3. **P1 — The code explanation uses the wrong age coordinate.**  
   **Quotes:** “guessed grams = base + gain × age” and “nudging gain moves older ones more”.  
   The guide specifies `weeks − 8`. The implementation agrees only if `p.age` is already centered, a conversion absent from the displayed code. Increasing gain by 1 moves the predictions at weeks 4 and 12 by equal amounts in opposite directions. Verify the conversion happens exactly once.  
   **Rewrite:** “Here `age` means weeks minus 8. Base is the predicted weight at eight weeks. Changing gain tilts the line around that point.”

4. **P2 — Explain what Siggy is actually learning before asking learners to walk.**  
   **Quote:** “Back on my foggy hill. In Toy 2.3, every single step looked at all 36 of our weigh-ins before deciding which way was down.”  
   A newcomer encounters slopes and a map without knowing why a kitten’s location represents a prediction. Toy 2.3 is marked “coming”.  
   **Rewrite:** “I’m trying to draw one line that predicts our weights from our ages. Every spot on this map is a different line. Moving right raises it. Moving up increases the weekly gain. Lower ground means better guesses.”

5. **P2 — Define what the score measures.**  
   **Quote:** “Typical miss”  
   Learners could reasonably interpret this as average absolute error, an individual kitten’s error or the last handful’s error. The displayed loss function computes mean squared error in grams squared. Explain and verify the square-root conversion.  
   **Rewrite:** “Typical miss measures how far the line’s predictions are from all 36 weigh-ins, giving extra importance to big misses. We square the misses, average them, then take the square root to get grams.”

6. **P2 — The counter obscures the cost of the demonstration.**  
   **Quotes:** “Weigh-ins looked at” and “each wobbly step costs four weigh-ins instead of 36.”  
   The toy also shows a full-data comparison arrow and a full-data score. It even displays 370 g when the counter reads zero. Learners need to distinguish the update budget from the work of evaluating and illustrating it.  
   **Rewrite:** “Weigh-ins used to choose steps (repeats count). The score and purple arrow use all 36 separately so you can compare.”

7. **P2 — Decay is presented as necessary and guaranteed.**  
   **Quotes:** “Why the steps have to shrink” and “each wobble is too small to knock me off my cushion.”  
   The guide’s own experiments give the best constant setting 15% success and the best shrinking setting 96.5%. Neither supports an absolute claim.  
   **Rewrite:** “Why shrinking often helps. Smaller late steps make it harder for an unlucky handful to knock me off. Can you find a shuffle where I still slip?”

8. **P2 — The convergence theorem needs its assumptions.**  
   **Quote:** “A classic sufficient condition is that the steps add up to infinity, so she can always get anywhere”  
   These are conditions on learning rates, not distances traveled. Convergence also depends on the objective and sampling assumptions. The [original Robbins–Monro paper](https://www.columbia.edu/~ww2040/8100F16/RM51.pdf) explicitly imposes restrictions.  
   **Rewrite:** “Under suitable assumptions about the hill and the noise, these two rules for learning rates can establish convergence over an indefinitely long walk. They don’t guarantee success in 80 steps.”

9. **P2 — Separate noisy movement from overshooting.**  
   **Quote:** “Set the batch to all 36 and turn shrinking off. Does she jitter? Why not?”  
   Full-batch descent eliminates sampling noise. A sufficiently large learning rate can still cause oscillation or divergence.  
   **Rewrite:** “Try all 36 with a small fixed step size. Now increase it. If she bounces back and forth, does changing the shuffle change her path?”

10. **P2 — The practice walk looks like a failed challenge.**  
    **Quote:** “The checklist under the map keeps score.”  
    The sixth tour screen prescribes a batch of six while displaying a failed four-or-fewer condition and “0 of 3”. Only the helper guide explains that preset walks cannot score. Hide the challenge checklist during demonstrations.  
    **Rewrite:** “Practice walk · We’re using six weigh-ins to explore shrinking. Your challenge starts when you choose your own settings.”

11. **P2 — The goal needs a precise scoring window.**  
    **Quote:** “get Siggy onto her cushion by step 20 and keep her there through step 80”  
    The goal appears early enough on desktop and phone, but this wording suggests that leaving after an early arrival counts against the learner. The actual checks begin at step 20.  
    **Rewrite:** “Choose settings that use at most four weigh-ins per step and keep Siggy’s typical miss at 60 g or less on every step from 20 through 80.”

12. **P2 — Put the evidence beside the action.**  
    **Quote:** “Press Walk. Watch the step size readout fall, and my typical miss settle under the line.”  
    In the mid-tour screenshot, the referenced graph is below the viewport. The map’s contours are barely visible, and its small labels make shared viewing difficult. Bring the miss graph beside Walk during this demonstration, darken the contours and enlarge the readouts.  
    **Rewrite:** “Press Walk. Can you spot the last time the miss crosses above 60 g?”

13. **P3 — Correct the helper guide’s terminology attribution.**  
    **Quote:** “Aggarwal (§2.6.1) and Goodfellow distinguish stochastic gradient descent (one example) from mini-batch SGD”  
    [Goodfellow’s Algorithm 8.1](https://www.deeplearningbook.org/contents/optimization.html) explicitly calls a minibatch update SGD.  
    **Rewrite:** “Aggarwal distinguishes single-example and mini-batch updates. Goodfellow and many practitioners also use SGD as the broader term.”