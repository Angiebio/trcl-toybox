# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Separate memory, confidence and decision.** “Past ±0.5, I'm sure.” “Hmm. I can't remember. memory 0.39”

   With both knobs at 1, all five final scores have the correct sign, yet the tracker awards 0/5. Information survives even when Siggy declines to answer. Learners could also interpret 0.76 as a 76% probability.

   **Rewrite** “My memory is a score. At +0.50 or higher I say squeak. At −0.50 or lower I say woof. In between I pass. A score of 0.39 still leans squeak.” Mark both cutoffs on the bars.

2. **P1 — Correct the definition of recurrence.** “That's what makes it recurrent: the same weights, reused at every step”

   Weight sharing alone doesn't create recurrence. A network processing each sound independently could share weights too. The defining feature here is feeding the previous state into the next computation. See [Goodfellow et al., equation 10.5](https://www.deeplearningbook.org/contents/rnn.html).

   **Rewrite** “It's recurrent because each step feeds its memory into the next. Using the same two weights every time is called weight sharing.”

3. **P1 — Fix what the arrows teach.** “Every arrow carries the same two knobs” and “watch every chip on the tape change at once.”

   Each arrow carries one weight. Moving one knob changes only its corresponding chips. Moreover, the displayed weight is easily mistaken for the amount being transmitted.

   **Rewrite** “Move the ear pull and watch the downward labels change together. Each multiplies the sound. Even an ear pull of 4 gives zero on a quiet step. Now move the memory pull and watch the horizontal labels.”

4. **P2 — Distinguish persistence from passing the cutoff.** “Past 1, it holds.” “A pull under 1 shrinks it every step.”

   At \(w=1.05,\ u=1\), tape 1 ends at 0.47. A nonzero settled memory exists above 1, but its magnitude reaches 0.5 only at \(w=\ln 3\approx1.099\). Shrinkage applies to nonzero memory during quiet, including at \(w=1\).

   **Rewrite** “During quiet, a memory pull of 1 or less gradually fades a nonzero memory. Above 1, some memory can last indefinitely. Try 1.05 and 1.10. Which keeps me above the answer line?”

5. **P2 — Make the family challenge achievable.** “the other has to invent a sixth tape that fools them.”

   Of the 1,307 winning settings, 1,131 cannot be fooled by any tape containing a noise. Every new noise clears the correct cutoff even against the strongest opposing memory, and quiet preserves the decision. There is also no described custom-tape control.

   **Rewrite** “After 15 lessons, inspect tape 4 immediately after the woof. What would Siggy answer if the tape ended there? Now include the last quiet step.” The score changes from −0.42 to −0.52. This also demonstrates why success on training examples doesn't guarantee success on new ones.

6. **P2 — Make the numerical demonstrations reproducible.** “the woof only knocks it down to 0.75”

   At \(w=2.5\), that result requires \(u=1.5\). With the earlier ear pull of 1, the result is 0.90. Step 3 actively encourages changing both knobs.

   **Rewrite** “For this experiment I've set memory pull to 2.5 and ear pull to 1.5. Watch what happens when the woof arrives.” State both starting settings whenever the tour resets them.

7. **P2 — Explain what learning adds together.** “the total ouch, (last memory − target)² / 2” and “each step's copy of the unit gets its own share of the blame”

   That formula scores one tape. The bars represent signed changes in loss, which can cancel. Summing the five tapes' gradients reproduces 15 lessons. Averaging them at the stated learning rate takes 72.

   **Rewrite** “Each tape gets a penalty for missing its target. The bars show how increasing the memory pull would change this tape's penalty. Some contributions oppose others. Add them across steps, then across all five tapes. For each knob, subtract 0.1 times its total.”

8. **P2 — State the playable goal earlier.** “A seven-step tour with Siggy, then five tapes to get right.”

   **Goal:** Find one pair of knob settings that remembers the latest noise through silence and switches when a new noise arrives on all five tapes. Newcomers see the story goal immediately on desktop and phone, but the actual task becomes explicit only at step 6, which is itself the challenge.

   **Rewrite** “Can you find one setting for two knobs that gets all five tapes right? First experiment with Siggy, then try it yourself, then watch her learn.”

9. **P2 — Prevent apparently incorrect scoring.** “if it's at most −0.5”

   At \(w=2.75,\ u=2.95\), tape 4 ends at −0.495214. At the displayed precision that's −0.50, yet the correct tracker result is 4/5.

   **Rewrite** “Memory −0.495. Just short of the −0.500 needed for woof.” Show extra precision near either cutoff.

10. **P2 — Separate the three positions on screen.** “Step 6 of 7 · Siggy says” “Look at step” “1 of 8”

    The highlighted first column reads 0.76 while Siggy reports 0.39. A newcomer must reconcile the tour position, inspected sound and final answer. The tiny numerical labels make this harder.

    **Rewrite** “Tour 6 of 7” / “Inspect sound 1 of 8 · memory 0.76” / “Final answer after sound 8 · memory 0.39.” Enlarge the memory values and defer the unexplained slope to an optional expansion.

11. **P2 — Avoid teaching architectural conventions as requirements.** “Real units have one.” “has a weight for every pair of them.”

    Biases and fully connected recurrent layers are optional. Siggy already implements a genuine recurrent network.

    **Rewrite** “Larger recurrent networks often carry many memory numbers. Many also learn a bias, an extra number added to the total each step. We keep it at zero so swapping squeaks and woofs reverses the scores.”

12. **P3 — Preserve the interesting wrinkle in Elman's experiment.** “But its error dropped at exactly the steps where a guess was possible.”

    [Elman's paper, p. 186](https://www.cnbc.cmu.edu/~plaut/IntroPDP/papers/Elman90CogSci.struct-time.pdf#page=8) explains that averaging concealed the network's actual strategy.

    **Rewrite** “It tried the XOR rule at every step. That worked every third bit. On the random bits, it could still get lucky. The average error revealed the pattern.”