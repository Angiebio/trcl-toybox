# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to knock a single ReLU hidden unit onto its zero-slope side for all training examples with one oversized learning-rate step, verify that further steps on those examples cannot revive it, and restore learning two ways (adding an active-region input and switching to Leaky ReLU).

**Goal visibility:** Newcomers see this goal immediately above the fold on desktop and mobile, though *"Siggy's purr helper"*, *"ramp"*, and *"laps"* appear before Step 1 explains the cat-on-a-warm-lap scenario.

1. **P1 (must fix) — Maximum-slider trap in Step 7 and the Challenge**
   - **Quoted text:** *"Find a learning rate big enough to push every practice lap off the ramp in a single step. Then wake it up two ways: with the plain ramp, by adding a lap whose total lands on the ramp and training; and with a leak, by switching the shape and training."*
   - **Why it's a problem:** From the challenge start (`w=1.5, b=−0.2, v=0.8, c=0.1`), learners naturally drag the `0.1–10` slider to `10`. At `9.4–10.0`, one step pushes threshold `−b/w` past `1.6` (`1.81` at `10`), off Fig. 2's `0–1.6` warmth axis—erasing the orange band so Part 2 is impossible without resetting. At `9.2–9.3`, `v` flips negative (`≤ −0.0059`), so adding a warm lap in the remaining sliver makes `miss·v > 0` and pushes `w, b` *further negative*. Only the hidden AI-helper guide mentions this trap.
   - **Suggested rewrite:** Warn inline when `−b/w ≥ 1.6` or `v ≤ 0` (or cap the challenge slider at `9`), and revise *Try this*: *"Find a learning rate big enough (try 6–8) to push every practice lap off the ramp in one step. Above 9, the orange band moves past 1.6 and Siggy's pull flips negative—press 'Start over' with a gentler giant step."*

2. **P1 (must fix) — Toy rescues framed as real-world ML fixes**
   - **Quoted text:** *"You'll see how that happens, why more practice doesn't fix it, and what does."* / *"It came back when something moved its totals onto the ramp (a warmer lap), or when the flat side stopped being flat (a leak)."*
   - **Why it's a problem:** Non-CS learners walk away believing practitioners fix dead ReLUs mid-training by fabricating extreme out-of-range examples (`warmth > 1.16` vs. `0.1–0.9` data) or hot-swapping activations after death. In practice (Aggarwal §4.4.2), dead ReLUs are *prevented up front* (smaller learning rates, proper initialization, or choosing Leaky ReLU before training); here, the warm lap merely mimics *earlier layers shifting a unit's inputs* inside deeper nets.
   - **Suggested rewrite:** Hero: *"You'll see how an oversized step causes that, why more steps on the same data can't undo it, and what must change—the inputs reaching the helper or its zero slope—for blame to flow again."* Add to *What just happened*: *"In practice we prevent dead ReLUs up front rather than adding extreme data after death; the warm lap stands in for earlier layers shifting a unit's inputs."*

3. **P2 (should fix) — Calling Leaky ReLU's negative side "the flat side" and blaming slope for `v` freezing**
   - **Quoted text:** *"Then every lap on the flat side still sends back a trickle of blame, and my helper can learn its way back to the ramp."* / *"Then the blame on the helper's pull, its mood and Siggy's pull from it was exactly 0, every step, so more training changed nothing but Siggy's own mood."*
   - **Why it's a problem:** Leaky ReLU passes gradient below zero precisely because that side is *no longer flat* (also misstated in *Causes*). Second, outgoing weight `v` does not backpropagate through the activation's slope (`∂L/∂v = avg(miss·a)` vanishes because *answer* `a = 0`). Thinking zero activation slope freezes outgoing weights breaks on saturating activations (sigmoid, `tanh`, ReLU6), where ceiling slope is 0 (`w, b` freeze) while `a ≠ 0` (`v` learns).
   - **Suggested rewrite:** Step 6: *"Then the left side isn't flat anymore—every lap below zero sends back a trickle of blame, and my helper can learn its way back to the ramp."* *What just happened*: *"Then blame on the helper's pull and mood was 0 (slope 0), and blame on Siggy's pull from it was 0 (answer 0), so training changed only Siggy's own mood."*

4. **P2 (should fix) — Unintroduced output parameters (`v`, `c`) and negative purr predictions**
   - **Quoted text:** *"First it multiplies the lap's warmth by its pull and adds its mood: that's its total. Then the ReLU rule keeps a total above zero and turns anything below zero into 0."*
   - **Why it's a problem:** Outside collapsed drawers, `purr = v·answer + c` never appears. Step 1 implies the ReLU answer *is* Siggy's guess, leaving `Siggy's pull from it (v)` and `Siggy's own mood (c)` unexplained in Steps 2, 4, and *THE NUMBERS*, and leaving negative guesses (`−0.84` after Step 3, below Fig. 2's `0–2` axis) unexplained.
   - **Suggested rewrite:** Add to Step 1: *"Finally, my purr guess is my pull from it times that answer, plus my own mood—an unconstrained score that can dip below 0."* Add that formula to Fig. 2's caption and display negative y-values when `c < 0`.

5. **P2 (should fix) — First-screen "laps" ambiguity and off-screen bench controls**
   - **Quoted text:** *"Playing together? One of you picks the giant learning rate; the other predicts how many laps it will knock off the ramp."* / *"Switch to Leaky 0.1 and train."*
   - **Why it's a problem:** Above the fold (especially on phones, where Step 1 and Siggy's cat avatar are off-screen), *"more practice"*, *"laps"*, *"giant step"*, and *"ramp"* cue track laps rather than warm human laps; and the prompt mentions *"learning rate"* before it is defined (Step 3 locks it to `6`). On the bench, stacking `Fig. 2`, `THE HELPER'S SHAPE`, and `THE NUMBERS` down the right column leaves blank space under `Fig. 1` while pushing `Leaky 0.1` and `THE NUMBERS` off-screen from `Fig. 1` and `Train 100 steps`.
   - **Suggested rewrite:** Opening: *"Siggy the cat purrs louder on warmer human laps. Her helper answers 0 whenever a lap's total falls below zero..."* Move the free-choice co-op prompt to Step 7, and move `Fig. 2` beneath `Fig. 1` in the left column.

6. **P2 (should fix) — Inverted dot colors and unstated curve-vs.-dot shift between figures**
   - **Quoted text:** *"Each dot is one lap at its total: filled orange where blame gets through, hollow where the slope is exactly 0 and nothing gets back to the helper."* / *"Purple dots are the five practice laps; orange dots are laps you've added."*
   - **Why it's a problem:** In Fig. 1, orange means *active practice laps* while added laps are *green* (matching dead-zone shading and omitted from Fig. 1's caption, along with the dashed preview ring); in Fig. 2, practice laps turn *purple* and *orange* means added laps. Also, nothing explains why Fig. 1's kink stays at `0` (dots move) while Fig. 2's dots stay fixed (kink `−b/w` moves).
   - **Suggested rewrite:** Use purple for practice laps and teal for added laps in both figures, document the preview ring in Fig. 1, and add to Fig. 2: *"Unlike Fig. 1 (fixed ReLU at 0, moving totals), here laps stay put and training moves her guess's bend and tilt."*

7. **P2 (should fix) — Missing glossary entries and `δ · f′(z)` notation clash**
   - **Quoted text:** *"blame through the helper | δ · f′(z) | the gradient through the activation"*
   - **Why it's a problem:** Newcomers lack glossary rows for `helper` (hidden unit), `pull` (weight `w, v`), `mood` (bias `b, c`—a fixed threshold-shifting offset across laps, not a fluctuating mood), and `ouch` (loss `L`). Also, `δ` is undefined on the page and double-counts `f′(z)` relative to textbooks defining `δ ≡ ∂L/∂z`.
   - **Suggested rewrite:** Add rows for `helper`, `pull`, `mood` (fixed threshold-shifting bias), and `ouch`, and change the row to *"blame through the helper | (∂L/∂a) · f′(z) | upstream gradient times activation slope"*.

8. **P3 (nice to have) — Post-convergence `blame` check in Step 2 and unlinked `Toy 1.4`**
   - **Quoted text:** *"Take one step and read the blame on my helper's pull and mood. They come only from the laps on the ramp."* / *"(Toy 1.4 has that story)."*
   - **Why it's a problem:** Because the 5 laps fit `max(0, 2 × (warmth − 0.4))` noiselessly, clicking `"Train 100 steps"` 3+ times in Step 1 drives `blame` near `0.000`, blurring Step 4's dead `"0 exactly"`, while the averaged table hides per-lap shares. Also, `Toy 1.4` is unlinked text.
   - **Suggested rewrite:** Link `Toy 1.4`, and snapshot Step 2 at ~25 steps (or add: *"If guesses already fit closely, blame is tiny because misses are tiny—not because the helper is dead"*).
