# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The challenge teaches learners to tune on the test set.**  
   “TEST: 40 NEW SLIDES” and “With 24 practice slides, try every keep from 0.5 to 0.95.”

   Repeatedly choosing settings based on these same 40 outcomes makes them a validation set. The winning score can give an optimistic impression of future performance, even though the network never practices on those slides. [Goodfellow et al., §5.3](https://www.deeplearningbook.org/contents/ml.html).

   **Rewrite:** “Use these 40 check slides to compare settings. Scientists call this validation. For a final test, we'd need fresh slides nobody used to pick the setting.”

2. **P1 — A claim about losing whiskers is demonstrably false.**  
   “so losing any one of them wrecked the guess.”

   In my reconstruction of the plotted seed-17 run using the supplied code, removing the second helper in code order leaves the displayed new-slide error at 0.0199. Removing the seventh raises it to 0.5610. The reported 40-run statistic measures the *worst* removal, which cannot establish what happens with every removal.

   **Rewrite:** “Some whiskers mattered enormously. Others barely mattered. Try removing each one, putting it back before you try the next. Which removal hurts most?”

3. **P2 — The goal appears early, but the physical task arrives late.**  
   “Your goal: help Siggy guess well on slides she's never seen”

   The learner's goal is to discover when dropout improves predictions of how far a toy mouse slides, and although the goal appears before Start, the phone's entire opening screen leaves a newcomer guessing what “slides” are.

   **Rewrite:** “Siggy bats a toy mouse across a rug. Can you help her predict how far it will slide? Find out when practicing with missing whiskers makes her guesses better or worse.”

4. **P2 — Explain the score before asking learners to compare it.**  
   “The ouch is half each squared miss, averaged.”

   Lower-is-better is never stated plainly. Four-decimal scores also invite confusion with probabilities. Distinguish the displayed practice-set error from the error experienced during randomly masked training.

   **Rewrite:** “Ouch measures how far off my guesses are. Smaller is better. Zero means every guess was right. After practice, we score both networks with all their helpers switched on.” Move the formula into the optional mathematics.

5. **P2 — Cancellation is evidence, not a direct measurement of co-adaptation.**  
   “We measured that in the toy.”  
   “Dropout switches neurons off at random in practice, so none of them gets lazy.”

   Neither cancellation nor sensitivity to removal establishes that particular features are useful only together. Laziness suggests an entirely different mechanism. Dropout can discourage large, mutually cancelling contributions without eliminating them.

   **Rewrite:** “Two big pushes can nearly cancel. If one disappears, the other can send my guess way off. Practicing with missing helpers makes that risky. We measured how much the pushes cancelled and how much losing a helper hurt.”

6. **P2 — The randomness is described too absolutely.**  
   “Every slide, a different team of whiskers.”

   Teams can repeat. At keep 0.8, all eight participate about 17% of the time. The animation also shows the last slide's mask from a round, while the code draws a separate mask for every slide.

   **Rewrite:** “Every time I practice a slide, each whisker gets a fresh, independent chance to join in. Sometimes the same team turns up again. Sometimes everybody joins!”

7. **P2 — Step 7 changes two experimental conditions without explaining them.**  
   “Try keep 0.5 and press Practice. Then switch to 24 practice slides and compare again.”

   The cited 24-slide result never specifies its keep. Learners cannot tell which comparison isolates the effect of additional examples. Also, “with more practice slides there's less to memorize” reverses the intuition.

   **Rewrite:** “First compare keeps 0.8 and 0.5 using eight slides. Then set Keep back to 0.8 and compare eight slides with 24, practicing each time. More examples can make the shared pattern easier to spot.” Label every reported result with its keep.

8. **P2 — Make the averaging demonstration work under both scaling conventions.**  
   “Show the 256-team average”  
   `avg += chance * guess(net, x, on, 1 / keep).y;`

   The supplied helper always assumes inverted dropout. With `fresh(17)`, strength 0.5 and keep 0.8, it returns 0.7430. The paper's convention gives 0.6944. The supplied code omits the interface caller, so whether it compensates remains unverified.

   **Rewrite:** Pass the scaling convention into `averageThinned`, using `scaleUp ? 1 / keep : 1` for each team. Test the overlay in both modes.

9. **P2 — Specify what stays the same on average.**  
   “so my total comes out the same on average.”

   This holds for a fixed input and fixed learned parameters across random masks. It doesn't imply equal training outcomes or equal average errors. The distinction explains why dropout can change learning despite preserving the expected prediction.

   **Rewrite:** “Imagine one helper normally sends 4. During practice it sends 5 four times out of five, on average, and zero otherwise. That averages to 4. Individual guesses still change, and those misses affect what I learn.”

10. **P2 — Correct the scope of the ensemble mathematics.**  
    “In deeper networks, or with an S on the final answer, the full network is only an approximation to that average.”  
    “it equals a geometric mean of the teams' answers instead.”

    Depth alone doesn't break equality. Nonlinear operations downstream of dropout are the issue. The softmax statement also requires normalization. [Deep Learning, §7.12](https://www.deeplearningbook.org/contents/regularization.html).

    **Rewrite:** “The ordinary average is exact when only the last helpers are dropped and their contributions are added linearly, however deep the earlier network is. With softmax, take each class's weighted geometric mean and normalize the results to sum to one.”

11. **P2 — Give the whiskers a mathematical job before switching them off.**  
    “her guess, a plain sum of what the whiskers send plus a mood.”

    A newcomer encounters helpers, pulls, sends and scaling without learning how they produce a distance. “Mood” obscures the learned output bias.

    **Rewrite:** “Each helper reads how hard I bat and makes a signal. A learned number called a weight controls how much that signal adds or subtracts. I add those contributions to a learned starting value called the bias.”

12. **P3 — Resolve the negative-distance problem.**  
    “how far it slides”

    At zero strength, the supplied data formula permits values as low as −0.20. Removing helpers can also produce negative predictions. A distance cannot be negative.

    **Rewrite:** “Where the mouse stops, measured from a mark on the rug. Negative numbers mean it stopped short of the mark.”