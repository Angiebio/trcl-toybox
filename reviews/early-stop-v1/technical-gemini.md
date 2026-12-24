# technical · gemini-4-carbon-high via agy

**The goal:** The learner is meant to train a neural network step by step on noisy practice checks, stop training (via a patience rule that restores the best checkpoint) when error on held-out quiz checks stops improving rather than while practice error keeps falling, and evaluate the kept curve once on a sealed test envelope. A newcomer sees that goal immediately in the bold first sentence on [first-screen.png](packet/first-screen.png) and [phone.png](packet/phone.png), though the `Play` controls and `Fig. 2` sit below the fold behind `"Start"` and the intro alternates `"scores"` (higher-is-better) with `"miss"` (lower-is-better) before defining `"miss"`.

1. **P1 (must fix) — Misconception and math muddle on early stopping vs. L2 regularization**
- **Quoted text:** `"“at least under the quadratic approximation of the objective function”"` and `"early stopping also uses the quiz to pick its moment, which a leash doesn't."`
- **Why it's a problem:** `"which a leash doesn't"` plants a misconception: L2 regularization *also* uses the validation set ("the quiz") to choose its penalty strength. Goodfellow et al. (§7.8) contrast *cost*: early stopping sweeps all stopping times in **one** training run, whereas tuning an L2 leash requires retraining per candidate strength. Also, a straight-line model with squared error *already has* an exact quadratic objective; Goodfellow's quadratic-approximation caveat applies when extending the intuition to non-quadratic losses near a minimum.
- **Suggested rewrite:** `"For a straight-line model with squared error trained by gradient descent from zero, Goodfellow and coauthors show stopping early acts like an L2 weight penalty (Toy 5.4's leash)—extended to general losses near a minimum ‘under the quadratic approximation of the objective function.’ Both use the quiz to pick their strength, but early stopping tests every stopping point in one run instead of retraining per leash setting."`

2. **P1 (must fix) — Factor-of-2 gradient mismatch between `net.js` and stated MSE step size**
- **Quoted text:** `"Each step is plain gradient descent on the average squared miss over the practice checks, step size 0.1, up to 50,000 steps."`
- **Why it's a problem:** Differentiating $\frac{1}{n}\sum(\hat{y}_i-y_i)^2$ gives $\frac{2}{n}(\hat{y}_i-y_i)$, whereas `net.js` (`const e = (y - d.y) / n;`) omits `2`—descending **half** the average squared miss at step size `0.1` (equivalently, `0.05` on the average squared miss). Reproducing World 15 in PyTorch or NumPy (`MSELoss`, `lr=0.1`) moves twice as fast.
- **Suggested rewrite:** `"Each step is plain gradient descent on half the average squared miss over the practice checks, step size 0.1 (equivalently, 0.05 on the average squared miss), up to 50,000 steps."` (Update the `net.js` comment above `step()` to match.)

3. **P1 (must fix) — False `"flat line ... with small random weights"` claim contradicts `makeNet` and Step 0**
- **Quoted text:** `"started as a flat line at the practice average with small random weights."` (and Tour Step 1: `"it starts out as a flat line at my average."`)
- **Why it's a problem:** Nonzero output weights (`0.1 * gauss(r)`) make Step 0's curve on [sigmoid-step.png](packet/sigmoid-step.png) visibly tilted (~4.2 to ~5.0), not flat. Worse, input weights and biases are *large* (`SD 4` and `3.2`) to spread `tanh` bends across the day; only *output* weights start small. Initializing *all* `tanh` weights small traps every unit in the linear regime near zero.
- **Suggested rewrite:** `"started as a nearly flat line near the practice average, with wide random input weights and shifts so the 24 bends span the day and small random output weights (spread 0.1)."` (Tour Step 1: `"it starts out as a nearly flat line near my average."`)

4. **P1 (must fix) — Calling lower-is-better RMSE `"quiz score"` reverses plain English, and `"miss"` is undefined on-page**
- **Quoted text:** `"Press Play and watch two scores"` and `"65% of kept curves had a quiz score below their real miss"`
- **Why it's a problem:** Outside ML, higher **quiz scores** are better, making `"a quiz score below their real miss"` read as *worse* rather than flattering. Meanwhile, `"miss"` (RMSE, defined only in `net.js`) is undefined on-page—so `Quiz miss 1.98` on 10 checks can look like ~2 missed questions rather than ~2 liveliness points (0–10 scale) off—and `"Press Play"` sits above an orange `"Start"` button while `Play` is off-screen.
- **Suggested rewrite:** Intro: `"Click Start, then press Play and watch two misses (typical error in liveliness points—lower is better)..."` Science notes: `"65% of kept curves had a quiz miss lower (better-looking) than their real miss"` (Replace `"quiz score"` with `"quiz miss"` throughout.)

5. **P1 (must fix) — `Fig. 1` has no attached legend (buried off-screen below `Fig. 2`), and curves swap colors**
- **Quoted text:** `"Fig. 1. Siggy's notebook (made up: synthetic). practice · quiz (never trained on) · envelope · the network's curve · after a stop, the other curve (the one at the moment of stopping, or the kept one while training goes on)"`
- **Why it's a problem:** In `sigmoid-step.png`, the top plot sits unlabeled while `Fig. 1.` is buried off-screen *below* `Fig. 2`, the counters, and `Field notes`. Clicking `Keep training` also swaps which curve is orange vs. lilac, forcing the confusing `"the other curve"` legend.
- **Suggested rewrite:** Move `Fig. 1.` directly under the top chart, keep line styles fixed (solid orange = current curve; dashed green = kept best curve), and write: `"Fig. 1. Siggy's notebook (synthetic): filled dots practice · hollow dots quiz · gold squares envelope · orange line current curve · dashed green line kept best curve · orange arrows off-paper excursions."`

6. **P2 (should fix) — `"Playing together?"` game breaks logically and auto-stops when patience is on**
- **Quoted text:** `"Playing together? One of you shouts “stop!” when you think the quiz is at its best; the other watches Fig. 2 and keeps training to see who was right."`
- **Why it's a problem:** If Player 2 watches `Fig. 2`, Player 1 cannot see the quiz miss; `"who was right"` implies two competing guesses; and whenever `"stop by myself"` is checked, Siggy auto-stops before anyone shouts.
- **Suggested rewrite:** `"Playing together? Uncheck ‘stop by myself.’ One watches Fig. 1 and shouts ‘stop!’ when the curve looks right; the other watches Fig. 2, clicks ‘Stop here,’ then keeps training to check the call."`

7. **P2 (should fix) — `Fig. 2`'s log axis hides late patience cost and leaves Step 0 blank above live numbers**
- **Quoted text:** `"Fig. 2. Misses as training goes on (each mark along the bottom is ten times more steps)"` and `"Now no checks yet."`
- **Why it's a problem:** On a log axis (with accelerating speed), 300 extra steps at `3,780→4,080` span ~3% of a decade vs. 60% for 30 steps at `10→40`, making late patience look nearly free; meanwhile `Step 0` shows `Quiz miss 1.98` below an empty chart.
- **Suggested rewrite:** `"Fig. 2. Misses from step 10 onward (log scale—equal extra steps look wide early and tiny late): practice (purple), quiz (orange), best quiz (green ring), stop (green flag). Step 0's misses appear below."`

8. **P2 (should fix) — Field notes use passive `"Find..."` copy, an untaught `Keep training` button, and an opaque tour rule**
- **Quoted text:** `"Your own moves count, even during the tour. The tour's own settings don't."` and `"Find an auto-stop with patience of 3 checks or fewer, then Keep training until the quiz beats the curve it kept."`
- **Why it's a problem:** All four notes on [challenge.png](packet/challenge.png) say `"Find..."` instead of actions to take; `Keep training` is never used in the 7-step tour (Step 4 restarts instead); and credit when pressing `Play` on Steps 1–2's tour presets is ambiguous.
- **Suggested rewrite:** `"Runs you press Play on count; pre-loaded tour steps don't."` Use imperative verbs, e.g., `"Let patience ≤3 auto-stop, then click Keep training (under The Stop) until the quiz beats the kept curve."`

9. **P2 (should fix) — *More to try* asks a comparison while forbidding the yardstick, conflating selection with evaluation**
- **Quoted text:** `"Open the envelope at a stop, then keep training to 50,000 steps. Is the curve at the end better or worse than the one you kept? (The envelope already played its part; it can't vote again fairly.)"`
- **Why it's a problem:** Learners are asked which curve is better and immediately told not to use the envelope, with no alternative metric named. Also, comparing two fixed strategies once on a test set (as Prechelt did) *is* fair evaluation; peeking at the envelope to *choose* which curve to keep is what cheats.
- **Suggested rewrite:** `"Open the envelope at a stop, then keep training to 50,000 steps. Using the true miss (or Fig. 1's jaggedness), is the end curve better or worse than the kept one? (In real life you get no true miss—and can't peek at the envelope to pick which curve to keep.)"`

10. **P3 (nice to have) — Overgeneralizing `"practice miss only ever fell"` and omitting the `1.0` noise floor**
- **Quoted text:** `"Every step made it fit those 20 a little better, so its practice miss only ever fell."`
- **Why it's a problem:** Mini-batch or larger-step training losses bounce in real ML, and because `Fig. 2` runs to `0`, learners aren't told that *even Siggy's true rhythm* averages a `1.0` miss through the 1-point daily wobble—so misses below `1.0` (`0.50` practice, `0.84` quiz) already reflect fitting noise.
- **Suggested rewrite:** `"Here, taking small steps on all 20 checks at once, its practice miss steadily fell—even past 1.0, the lowest miss her true rhythm itself averages across 1-point daily wobbles."`
