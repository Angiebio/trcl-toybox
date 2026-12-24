# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to train a 2-to-1-to-2 linear autoencoder by gradient descent onto Pearson's PCA line to spot an outlier by its rebuild miss, then add or move points to create a worse outlier and mask outliers with a crowd.
A newcomer sees `"Your goal:"` immediately, but does not see the real goal early enough: the banner frames the network's arithmetic as manual work by the learner, spoils the cardboard-box answer beside it, and buries the three actual challenges (`"Try this"`) screens below (Finding 6).

1. **P1 (must fix) — Tour Steps 4–6 assume training already ran, falsifying claims on an untrained screen**
   - **Exact quoted text:** `"The box doesn't: it's big but light, far from my line, so its gap is long. The thing I rebuild worst is my best guess at what's odd. The ring marks it."`
   - **Why it's a problem:** Non-CS learners routinely click `Next` to read ahead before waiting 788 steps (or after pressing `Reset`). As seen at Step 6 in [sigmoid-step.png](packet/sigmoid-step.png), the model can still sit at `"First guess 0 steps"`: the purple line is `44.1°` from PCA (undercutting Step 4), the orange ring marks **the big dog** rather than the box (falsifying Step 5), and Step 6 discusses tilting an untrained horizontal line.
   - **Suggested rewrite:** Auto-settle on entering Steps 4–6, or show an inline prompt when unsettled: `"Press Play until I settle first—my flat first guess rings the big dog instead of the box."`

2. **P1 (must fix) — False mathematical claim that both offsets (`c` and `a`) are needed to unpin the line from `(0, 0)`**
   - **Exact quoted text:** `"The network needs its offsets (c and a): without them the best line would be pinned through the corner of the map, the same pin Toy 1.3 shows for a line with no bias."`
   - **Why it's a problem:** Only rebuilder offset `a` unpins the line. Because `d(e₁x₁ + e₂x₂ + c) + a = d(e₁x₁ + e₂x₂) + (a + cd)`, squeezer offset `c` merely shifts `h` along `d` and can be absorbed into `a` (`c = 0` still yields Pearson's exact uncentered line and perpendicular projections), whereas `a = (0, 0)` pins the line to `(0, 0)` even when `c ≠ 0`.
   - **Suggested rewrite:** `"The network needs its rebuilder offset a: without a, every rebuild h · d passes through (0, 0), like Toy 1.3's no-bias line. (Squeezer offset c only shifts where h = 0 sits along that line; a alone can absorb it.)"`

3. **P1 (must fix) — Axis-aligned initial weights trap vertical clouds `90°` off PCA, `makeAutoencoder` is dead code, and circles lack a unique PCA line**
   - **Exact quoted text:** `"a linear squeezer trained on squared misses has Pearson's line as its one best answer."` / `"Erase every thing but two."` / `"On a round cloud the toy's “settled” can stop a degree or so short."`
   - **Why it's a problem:** Starting at `{ e: [1, 0], c: -0.5, d: [1, 0], a: [0.5, 0.5] }` sets `e[1] = d[1] = 0`. On vertical clouds (`sxx < syy`, `sxy = 0`) with mean `x₁ = 0.5` or `x₂ = 0.5`—e.g., erasing down to `(0.3, 0.2)` and `(0.3, 0.8)`—gradients on `e[1]` and `d[1]` vanish, settling on a horizontal saddle point `90°` off PCA. Second, Baldi & Hornik require `λ₁ > λ₂`: on an even circle (`λ₁ = λ₂`), every diameter ties (`pca()` outputs an arbitrary `0°`). Third, `makeAutoencoder` in the `"exact code the toy runs"` is never called.
   - **Suggested rewrite:** Perturb initial weights off-axis (`e: [1, 0.02], d: [1, 0.02]`), cut unused `makeAutoencoder`, and write: `"When one direction spreads strictly more than the other, Pearson's line is the unique minimum (aside from perpendicular saddles); on an even circle, every diameter ties."`

4. **P1 (must fix) — Scaling-invariance claim fails if `a` is halved, uses undefined `"pulls"`, and overstates `"size means nothing"`**
   - **Exact quoted text:** `"doubling the squeezer and halving the rebuilder changes nothing you can see."` / `"halving the rebuilder's pulls"` ([challenge.png](packet/challenge.png)) / `"The one number's size means nothing on its own"`
   - **Why it's a problem:** Doubling `e, c` and halving *all* rebuilder parameters (`d` and `a`) changes rebuilds to `dh + a/2`; anchor `a` must stay fixed. `"Pulls"` is never defined on this page, and `"means nothing on its own"` implies `h` fails to order items even within one fixed network.
   - **Suggested rewrite:** `"The one number is like Celsius vs. Fahrenheit: double the squeezer (e and c) and halve the rebuilder's step (d, keeping anchor a fixed), and every one number doubles while rebuilds stay put."`

5. **P1 (must fix) — Step 2 falsely deduces a straight line from having one hidden number, hiding why autoencoders exist beyond PCA**
   - **Exact quoted text:** `"My rebuilder turns that one number back into two. So every rebuilt thing lands somewhere on one line, the purple one"` / `"Statistics finds it in one go, from the spread of the points; my squeezer has to find it by training."`
   - **Why it's a problem:** One hidden number restricts rebuilds to a 1D *curve*, not a *straight line*; linearity (`"no bends"`, buried in optional notes) forces the line. Otherwise learners conclude all 1-unit bottlenecks produce straight lines and autoencoders are merely slow 788-step PCA.
   - **Suggested rewrite:** `"Because my squeezer and rebuilder use straight-line math with no bends, turning one number into two lands on a straight line. (Add bends and layers, and one number can trace curves PCA can't fit.)"`

6. **P2 (should fix) — First screen spoils the box outlier, blurs learner agency, and references an off-screen `Play` button beside `Start`**
   - **Exact quoted text:** `"Your goal: squeeze each thing's two numbers into one, rebuild them, and use the misses to find the odd one out."` / `"the other presses Play and taps it to check."` / `"FIND THE ODD ONE"` `"box?"` ([first-screen.png](packet/first-screen.png), [phone.png](packet/phone.png))
   - **Why it's a problem:** Before families see the map (clipped on desktop, off-screen on phone), picturing the box under `FIND THE ODD ONE` spoils the co-play guess and Step 1; `"presses Play"` sits beside `Start` while `Play` is below the fold; and `"squeeze each thing's..."` sounds like manual calculation.
   - **Suggested rewrite:** `"Your goal: train a network to squeeze two numbers into one, spot what it rebuilds worst, then stump it."` Replace the box image with `"?"` and begin co-play with `"Press Start to see the map..."`

7. **P2 (should fix) — Missing unit-scaling caveat sets up non-CS students to run PCA/autoencoders on unstandardized columns**
   - **Exact quoted text:** `"His fix was to measure each point's gap straight across to the line, not up or down"`
   - **Why it's a problem:** Perpendicular distance `(y₁ − x₁)² + (y₂ − x₂)²` treats size and weight fairly only because both axes were rescaled to `0–1`. Without this caveat, clinical and business students run PCA/autoencoders on raw columns (meters vs. grams), letting large-number units dominate.
   - **Suggested rewrite:** Append: `"That depends on units: 'straight across' balances size and weight here only because both are scaled 0–1; raw meters and grams must be standardized first."`

8. **P2 (should fix) — Controls required in Steps 4 and 6 sit off-screen below readout panels, and `Fig. 1` omits the outlier ring**
   - **Exact quoted text:** `"With “Add a thing” on, add odd things near the top-left and bottom-right corners, then press Play."`
   - **Why it's a problem:** `PEARSON'S LINE` and `Add a thing` sit off-screen beneath `ONE THING, SQUEEZED` and `MY SQUEEZE`, stalling users looking near the map; `Fig. 1`'s legend also omits the purple line and orange outlier ring.
   - **Suggested rewrite:** Move `Read / Add / Eraser` and a `Pearson's line` toggle directly under the map beside `Step / Play / Reset`, and add `"rebuild line"` and `"worst miss"` to `Fig. 1`'s legend.

9. **P2 (should fix) — Glossary defines `"ouch"` as a dataset average, contradicting single-point `ouch(ae, x)` below, and narrows `"reconstruction error"`**
   - **Exact quoted text:** `"a miss	‖x′ − x‖	the reconstruction error"` / `"ouch	average of ‖x′ − x‖²	mean squared error"` / `"export function ouch(ae, x)"`
   - **Why it's a problem:** Defining `ouch` as the average contradicts `ouch(ae, x)` (one point's `‖x′ − x‖²`) immediately below and makes `"Average rebuild ouch"` redundant; Aggarwal §3.4 also calls squared norm `‖x′ − x‖²` reconstruction error.
   - **Suggested rewrite:** Split into `"a miss: ‖x′ − x‖ (reconstruction distance)"`, `"ouch: ‖x′ − x‖² (squared reconstruction error)"`, and `"average ouch: average of ‖x′ − x‖² (mean squared error)"`.

10. **P3 (nice to have) — The 2–1–2 diagram hides offsets, making `"in 0.50, 0.49 → 0 → out 0.50, 0.50"` look paradoxical**
    - **Exact quoted text:** `"in –, –"` `"→ – →"` `"out –, –"`
    - **Why it's a problem:** Omitting offsets `c` and `a` from the node diagram means tapping `(0.50, 0.49)` on the first guess displays `0` turning into `0.50, 0.50`, puzzling math-cautious adults expecting `0 × weight = 0`.
    - **Suggested rewrite:** Add beneath the readout: `"When the one number is 0, the rebuild lands at the rebuilder's baseline (a₁, a₂)."`

11. **P3 (nice to have) — Science note blurs clean-data novelty detection (Japkowicz et al.) with dirty-batch outlier training**
    - **Exact quoted text:** `"In 1995 Nathalie Japkowicz, Catherine Myers and Mark Gluck trained an autoencoder on normal examples and flagged the ones it rebuilt badly"`
    - **Why it's a problem:** Freezing a model trained only on clean normal recordings prevents test-fault crowds from pulling the line; masking happens here because Siggy trains on an uncleaned mixed pile (Aggarwal §3.4.4).
    - **Suggested rewrite:** Add: `"Unlike Japkowicz et al., who froze a model trained only on clean normal data, Siggy trains on the mixed pile at once—letting outlier crowds pull the line."`
