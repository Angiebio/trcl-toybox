# technical · gemini-4-carbon-high via agy

**Goal**
The learner is meant to adjust a polynomial curve's flexibility ("wiggle") so it predicts held-out points rather than memorizing practice points, discovering underfitting, overfitting, and the bias–variance trade-off across repeated days.
Newcomers see the verbal goal immediately on desktop and mobile, but three stacked intro blocks push the chart halfway below the desktop fold and completely off the first mobile screen—making learners read about "hollow hidden dots" and "the hidden miss" before seeing any chart—while the `THE GOAL` graphic muddies what they are aiming for (Finding 4).

1. **P1 (must fix)**
- **Quoted text:** `"Clear the practice dots and tap in five of your own. What's the biggest wiggle the toy will draw? Why that one?"`
- **Why it's a problem:** No `"Clear the practice dots"` control exists in the UI (only `"Clear the faint days"`), and neither the tour nor the caption states any gesture for deleting existing dots. Learners click `"Clear the faint days"` or stall.
- **Suggested rewrite:** Add a `"Clear practice dots"` button, or state the actual deletion gesture: `"Tap seven filled dots to remove them so five remain (press New day to reset). What's the biggest wiggle the toy will draw, and why?"`

2. **P1 (must fix)**
- **Quoted text:** `"Press New day ten times at a wiggle of 11, then at 6, keeping an eye on the hidden miss. How often does 11 win? (Compare with "What we found" once you've solved it.)"`
- **Why it's a problem:** `New day` steps forward sequentially (`day 2, 3, …`) with no replay, and `Hidden miss` shows only the active day, so this never compares wiggles 11 and 6 on the same ten days—whereas `Fig. 2` already plots both on each day. Also, no `"What we found"` heading is visible (`"What just happened"` omits multi-day win counts), and `"once you've solved it"` does not say that all four field notes unlock it.
- **Suggested rewrite:** `"Press New day ten times and compare wiggles 6 and 11 in Fig. 2 each day. How often does 11 have the lower hidden miss? (Collect all four field notes to unlock 'What we found' and compare over 1,000 days.)"`

3. **P1 (must fix)**
- **Quoted text:** `"bias² + variance + noise"` / `"Noise is the spread of the checks themselves around the real rhythm, here 1 point"` / `"the day-to-day wobble | σ² | noise (irreducible error)"`
- **Why it's a problem:** Every term in `bias² + variance + noise` has units of *squared* points. Defining `noise` there as `"the spread… here 1 point"` ($\sigma$) rather than $\sigma^2 = 1^2 = 1$ squared point (and omitting `"squared"` from `variance`) is a dimensional error masked only because $1^2 = 1$. Non-CS graduate students trained in basic statistics know $\sigma$ versus $\sigma^2$ and will trip on adding `bias²` to `1 point` and labeling a 1-point wobble `σ²`.
- **Suggested rewrite:** `"Bias² is the squared gap between the all-days average curve and the real rhythm. Variance is the average squared distance one day's curve strays from that average. Noise (σ²) is the average squared wobble—here 1² = 1 squared point—so even the real rhythm has a typical miss (√1) of 1 point."` Table: `"the day-to-day wobble (spread / squared) | σ / σ² | noise SD / noise variance"`.

4. **P2 (should fix)**
- **Quoted text:** `"Orange: perfect practice, wild between. Green dashes: what you're after."` and `"The hollow dots are checks my lab partner kept hidden from me."`
- **Why it's a problem:** `"Green dashes: what you're after"` conflates the orange fitted curve $\hat{y}(x)$ with the unknowable true function $f(x)$ (green dashes, hidden until Step 7), which 12 noisy checks cannot recover. Meanwhile, `"hidden dots"` sit visibly on Fig. 1 without Step 1 stating *who* cannot see them (the curve-fitter), and `"hidden"` collides with neural-network *hidden units* in Aggarwal.
- **Suggested rewrite:** In `THE GOAL`: `"Wild orange: hits every filled dot, swoops between. Smooth orange: lands near the hollow test dots too."` In Step 1, add: `"At any wiggle you pick, the computer fits the orange curve using only the filled practice dots—the hollow held-out dots stay hidden from the curve-fitter."`

5. **P2 (should fix)**
- **Quoted text:** `"Neural networks face exactly this trade: a bigger network is like more wiggle, and the hidden dots are why people test on data the network never trained on."`
- **Why it's a problem:** With double descent tucked inside an optional drawer, readers leave thinking bigger neural networks inevitably overfit worse—a misconception they must unlearn later in Chapter 5 (regularization) and in modern overparameterized deep learning.
- **Suggested rewrite:** `"Unregularized neural networks face a similar risk: extra capacity lets a network memorize noise—though regularizers ('leashes,' Toy 5.4) often tame that flexibility without shrinking the network, and very large networks can still generalize well. Held-out test data is how we check."`

6. **P2 (should fix)**
- **Quoted text:** `"Playing together? One of you sets the wiggle; the other guesses the hidden miss before you look."`
- **Why it's a problem:** Before `Start`, newcomers know neither what `"hidden miss"` means nor its units, and no hide/peek toggle exists: `Hidden miss` updates live while `Fig. 2` displays all 12 wiggles' hidden misses simultaneously.
- **Suggested rewrite:** Add a `"Hide test score"` toggle, or write: `"Playing together? Before moving the slider, bet whether the orange curve will land closer to the hollow dots or miss them worse."`

7. **P2 (should fix)**
- **Quoted text:** `"Fig. 3 adds them up, with my wobble, as squared misses."` and `"Fig. 3 is worked out exactly, not estimated."`
- **Why it's a problem:** `Fig. 3` is absent unless `"Show her real rhythm…"` is checked (whose label omits `Fig. 3`), orphaning the science-drawer reference, and switches from RMSE (`Fig. 1–2`) to squared points without explaining why.
- **Suggested rewrite:** Label the checkbox `"Show her real rhythm, the all-days average curve, and the exact split (Fig. 3)"`, note that toggle in *The science below*, and write in Step 7: `"Fig. 3 uses squared misses—because bias², variance, and wobble only add cleanly before taking the square root."`

8. **P2 (should fix)**
- **Quoted text:** `"the curve | ŷ = b + w₁u + w₂u² + … + w_d u^d | the fitted model"`
- **Why it's a problem:** This main-page table uses `x` in `(xᵢ, yᵢ)` and `f(x)` but introduces `u` without defining it outside the optional drawer, and leaves `b` unnamed.
- **Suggested rewrite:** `"ŷ = b + w₁u + w₂u² + … + w_d u^d (u = hour rescaled to −1…1; b = intercept)"`.

9. **P2 (should fix)**
- **Quoted text:** `"an arrow at the top means off the chart."`
- **Why it's a problem:** In `Fig. 2`, wiggle 11's line ends at a triangle *inside* the plot below `y = 4` (`y ≈ 3.9`), reading visually as a miss of `3.9` rather than `5.37` and muting the overfitting spike.
- **Suggested rewrite:** Clip the line at the top border with a numeric tag (`"5.4 ↑"`), and write: `"A value with ↑ at the top border means off the chart."`

10. **P2 (should fix)**
- **Quoted text:** `"and the purple dots: my average curve over every possible day."`
- **Why it's a problem:** The 12 practice checks on `Fig. 1` are purple dots; calling a dotted curve `"the purple dots"` (here and in *More to try*) confuses data points with the expected curve.
- **Suggested rewrite:** Replace `"purple dots"` with `"dotted purple curve"` in both places.

11. **P3 (nice to have)**
- **Quoted text:** `"Past 8 the bias creeps up again near midnight, where the curve has the fewest checks to hold it."`
- **Why it's a problem:** Practice checks sit 30 minutes from both midnights (`12:30 am`, `11:30 pm`), whereas daytime gaps reach `2.75h`; midnight is not sparse—it sits at the unwrapped interval boundaries ($u = \pm 1$), where Runge oscillation raises `bias²`.
- **Suggested rewrite:** `"Past 8, bias² creeps up near the two midnights: they sit at the open ends of the 0–24 hour paper, where high-degree polynomials whip (Runge's phenomenon)."`

12. **P3 (nice to have)**
- **Quoted text:** `"0 is a flat line, 1 a straight line, 2 can bend once, 3 twice, and so on."` and `"At wiggle 1, press New day five times. Then slide to 10. Which curves agree with each other, and which go their own way?"`
- **Why it's a problem:** To non-math adults, a flat line *is* a straight line (`0` vs. `1` is level vs. tilted), and Step 6 never notes that sliding to 10 silently refits *earlier* faint day-curves too.
- **Suggested rewrite:** `"0 is a level line, 1 a tilted straight line…"` and `"At wiggle 1, press New day five times—see how closely the days agree. Now slide to 10 to refit those same days and watch them scatter."`
