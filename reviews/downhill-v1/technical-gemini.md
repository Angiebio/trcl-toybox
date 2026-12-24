# technical · gemini-4-carbon-high via agy

**The goal:** The learner is meant to choose a constant learning rate (step size) that guides Siggy down a foggy 2D loss surface from the starting paw print to her cushion in 10 steps or fewer while observing crawl, zigzag, and divergence regimes. A newcomer sees the 10-step goal immediately in the hero headline on both desktop ([first-screen.png](packet/first-screen.png)) and mobile ([phone.png](packet/phone.png)), though clicking `Start` launches an 8-step tour rather than that challenge and a second goal ("and four field notes") is withheld until the end (see Finding 10).

---

### 1. [P1] `hill.js` hides the 8-week age centering, states a false derivative comment, and includes unused learning-rate decay code
* **Quoted text:** `// guessed grams = base + gain × age` / `export const guess = ([base, gain], age) => base + gain * age;` / `dGain += 2 * miss * p.age; // nudging gain moves older ones more` / `export const shrink = (size, t, k = 0.1) => size / (1 + k * t);`
* **Why it's a problem:** Three errors in 42 lines billed as "the exact code the toy runs": (1) `p.age` in the dataset is actually centered age (`weeks - 8`, from `-4` to `+4`), contradicting `grams = base + gain × (weeks − 8)` right above it (plugging `base = 751, gain = 81.3, age = 8` into `base + gain * age` yields `1,401 g`, not `751 g`). (2) Because the line pivots at 8 weeks (`p.age = 0`), `// nudging gain moves older ones more` is mathematically false: nudging `gain` moves a 4-week-old (`|-4| = 4`) four times as much as a 9-week-old (`|+1| = 1`) and moves an 8-week-old not at all. (3) `shrink` is unused here and contradicts Tour Step 3's core lesson that strides shorten only because the slope flattens while step size stays fixed.
* **Suggested rewrite:**
  ```js
  //   guessed grams = base + gain × (weeks − 8)
  export const guess = ([base, gain], weeksFrom8) => base + gain * weeksFrom8;
  // ... inside slope():
  dGain += 2 * miss * p.weeksFrom8; // tilts around 8 wks: ages far from 8 move most
  ```
  Delete `shrink` from this file (move it to the later decay toy).

### 2. [P1] Tour Step 6 falsely claims every leap above 0.15 lands higher than the last
* **Quoted text:** `"Bigger still and... uh oh. Every leap lands higher than the last, and I go flying off the map! On this hill there's a sharp line. Above a step size of 0.15, each zigzag grows instead of shrinking. Press Walk and watch my typical miss climb."`
* **Why it's a problem:** With Hessian eigenvalues $2$ (`base`) and $13.33$ (`gain`), stepping from the paw print `(450, 0)` at the Step 6 preset `0.18` ([sigmoid-step.png](packet/sigmoid-step.png)) actually **lowers** the loss on Step 1: `Typical miss` drops from `370 g` to `354 g` (consistent with `Fig. 3` landing "92% past the bottom" of the 1D slice, which is still lower than `-100%` at the start). At `0.16` (also above `0.15`), the first **two** steps drop (`370 g` $\to$ `317 g` $\to$ `307 g`) because progress along `base` briefly outweighs divergence across `gain`. Learners pressing `Step` at `0.18` or testing `0.16` see the miss fall and think `0.16` is converging or the explanation is wrong.
* **Suggested rewrite:** `"Bigger still and... uh oh. Even if my first step or two gets closer along the valley, each leap across the valley lands higher up the opposite wall than the last—and soon I go flying off the map! Above 0.15, those zigzags grow instead of shrinking. Press Walk and watch my typical miss take off."`

### 3. [P1] Gradient formulas omit the sign of `miss`, inverting standard statistics convention
* **Quoted text:** `"∂L/∂base = 2 × average(miss) / ∂L/∂gain = 2 × average(miss × (weeks − 8)) / w ← w − η ∇L"`
* **Why it's a problem:** Outside `hill.js`, `miss` is never given a sign. Grad students in nursing, pharmacy, medicine, business, and policy learn residuals as `observed − predicted` (`actual − guess`), while plain English ("Typical miss: 370 g") treats a miss as unsigned. Using `actual − guess` flips the sign of `∇L` and sends `w ← w − η ∇L` uphill.
* **Suggested rewrite:** Precede the equations with: `"Here each weigh-in's signed miss is guessed grams − actual grams (positive when the line guesses too high, negative when too low):"`

### 4. [P1] Charts referenced in Tour Steps 1 and 5 sit off-screen on desktop and mobile
* **Quoted text:** `"These dots are my littermates and me, weighed every week. ... Tap a few spots on the map and watch the line on the growth chart change."` and `"Press Step slowly and watch the cross-section, Fig. 3: the ring is where each step lands."`
* **Why it's a problem:** In [first-screen.png](packet/first-screen.png), `Fig. 2` (the dots) is completely below the fold while `Fig. 1` beside Siggy's speech bubble has no dots. Even scrolled to the bench top in [sigmoid-step.png](packet/sigmoid-step.png), `Fig. 2` is cut off above `450 g` (hiding the initial flat line) and `Fig. 3` is 100% off-screen. On [phone.png](packet/phone.png), tapping `Fig. 1` or pressing `Step` updates charts screens below.
* **Suggested rewrite:** Name the chart explicitly in Step 1 (`"In the growth chart (Fig. 2), each dot is one weekly weigh-in..."`) and display `Fig. 2` / `Fig. 3` in view beside `Fig. 1` (e.g., compact tabbed or paired panels that auto-focus `Fig. 2` in Steps 1–2 and `Fig. 3` in Steps 5–6).

### 5. [P2] Slider header defines learning rate as step distance, building a core misconception
* **Quoted text:** `"STEP SIZE · how far each step goes (the learning rate, η)"`
* **Why it's a problem:** Saying `η` is `"how far each step goes"` teaches beginners that `η` fixes the geometric step length $\|\Delta w\|$, directly contradicting the caption beneath the slider (`"Each step is step size × slope, so steep ground makes long strides even when the step size stays the same"`). Also, `η` appears in a primary UI label without pronunciation for non-CS learners or families talking aloud.
* **Suggested rewrite:** `"STEP SIZE · how strongly she reacts to the slope (the learning rate, η, said 'AY-tuh')"`

### 6. [P2] Calling `base` and `gain` "weights" collides with kitten body weights and conflates bias with weight
* **Quoted text:** `"Siggy wanted the line that fits her litter's weights best."` / `"a guess (a line) | w = (base, gain) | the weights (parameters)"` / `"// `base` and `gain` are the two weights."`
* **Why it's a problem:** Using `"weights"` for kitten masses in grams and model parameters in adjacent sentences trips non-CS readers. Moreover, in Aggarwal's neural-network notation, `gain` multiplies the input (**weight**) whereas `base` is an intercept (**bias**); lumping both as `"weights"` must be unlearned when biases and weights behave differently (initialization, regularization, neuron diagrams).
* **Suggested rewrite:** Refer to kitten measurements as `"weigh-ins"` or `"body weights"`, and describe `(base, gain)` as `"the two parameters (settings): a baseline (bias) and a slope (weight)"`.

### 7. [P2] No explanation of how a straight-line fit relates to neural networks—or why real training cannot "lift the fog"
* **Quoted text:** `"On the way you'll meet gradient descent, the way neural networks learn"` and `"She couldn't see the whole hill, so she did what training does: felt the slope where she stood, stepped downhill, and repeated."`
* **Why it's a problem:** Grad students trained in statistics know a 2-parameter least-squares line has an exact closed-form trendline and needs no iterative search; beginners may think a neural network *is* a straight line. Meanwhile, clicking `"Lift the fog"` begs the question of why real training doesn't just map the hill and pick the lowest point.
* **Suggested rewrite:** Add to *What just happened*: `"Fitting a line is like training a tiny one-neuron model with just two parameters—small enough to solve directly or map completely when you lift the fog. Real neural networks stack thousands to billions of parameters: no one-step formula exists, and checking a grid across millions of dimensions is impossible, so feeling the local slope (via backpropagation) is all training ever gets."`

### 8. [P2] Undisclosed Field Notes rules make checkboxes under `Fig. 1` look broken during the tour
* **Quoted text:** `"Press Walk and watch the counter. Then drag the step size smaller still and walk again. That's one of my field notes, under the map."` (Step 4) and `agents.md`: `"The four field notes ... only count for walks that start at the paw print with a step size the learner picked."`
* **Why it's a problem:** The checkboxes sit under `Fig. 1` throughout the tour ([sigmoid-step.png](packet/sigmoid-step.png)), while the paw-print + user-picked rule only appears later in `Try this` ([challenge.png](packet/challenge.png)). Watching Siggy fly off from the paw print at `0.18` in Step 6 leaves `Flew off` unchecked; following Step 4 literally leaves Siggy away from the paw print after the first `Walk` unless reset.
* **Suggested rewrite:** Auto-reset Siggy to the paw print when the slider moves (or explicitly say `"Press Back to the paw print, drag the step size smaller..."` in Step 4), and add subtle helper text beside `Field notes`: `"Ticks on walks from the paw print after you pick a step size."`

### 9. [P2] `"ouch"` appears on `Fig. 3` and in `"ON THE BENCH"` without prior introduction
* **Quoted text:** `Fig. 3` axis `"ouch"` and table row `"ON THE BENCH | the ouch | L(w) | the loss (here, mean squared error)"`
* **Why it's a problem:** Every tour step and `Fig. 1` readout uses `"miss"` / `"typical miss"` (in grams). `"ouch"` is never defined outside the optional math/code sections, leaving non-CS learners unsure what `Fig. 3`'s vertical axis plots or how `"the ouch"` differs from `"typical miss"`.
* **Suggested rewrite:** Update `Fig. 3`'s caption: `"Fig. 3. The hill's height ('ouch,' the average squared miss) sliced the way she's about to step..."`

### 10. [P3] Duplicate hero goal boxes crowd out mobile viewports, and `Start` launches a tour rather than the stated challenge
* **Quoted text:** `"Your goal: get Siggy from the paw print to her cushion in 10 steps or fewer..."` / `"Start"` / `"THE GOAL: Paw print → cushion in 10 steps or fewer."` / `"Paw print to cushion in 10 steps, and four field notes."`
* **Why it's a problem:** Two near-identical goal callouts fill the entire first mobile screen ([phone.png](packet/phone.png)), clicking `Start` drops users into an unfogged map-tapping tour step rather than the 10-step walk, and `"four field notes"` is added to the goal only afterward.
* **Suggested rewrite:** Remove the duplicate `"THE GOAL"` text on mobile (keeping only the mini-graphic), mention `"and collect four field notes"` consistently or call them bonus notes, and rename `Start` to `"Start 2-min tour"` alongside `"Skip to challenge"`.

### 11. [P3] `"across"` flips direction between Step 1 and Step 7, and `Fig. 1` lacks `0`/`450` ticks and contour legend
* **Quoted text:** `"Across is how heavy the line says we are at 8 weeks; up is how much it says we gain each week."` (Step 1) vs. `"the hill is a long oval. Steep across, gentle along."` (Step 7).
* **Why it's a problem:** Step 1 defines `"across"` as horizontal (`base`, gentle), whereas Steps 5–7 use `"across"` to mean vertical across the horizontal valley (`gain`, steep). Meanwhile, `Fig. 1` shows only `300`/`900` and `-200`/`400` without `0` or `450` ticks or a legend entry explaining the purple contour ovals.
* **Suggested rewrite:** Add `0` and `450`/`750` ticks on `Fig. 1`, explain `"purple rings mark equal-miss heights"` in `Fig. 1`'s caption, and write `"steep up-and-down across the valley, gentle left-to-right along its floor"` in Step 7.

### 12. [P3] Unavailable `"Lift the fog"` control and `Toy 2.6` are referenced as if currently active
* **Quoted text:** `"Lift the fog and tap the map to start her far along the valley..."` and `"Toy 2.6, Squash the Valley, is about changing that curve."`
* **Why it's a problem:** Mid-tour (as in Step 6, [sigmoid-step.png](packet/sigmoid-step.png)), `More to try` is already visible below the bench telling learners to `"Lift the fog"` when no fog toggle is present in the controls, and `Toy 2.6` is cited twice without noting it is `"coming"`.
* **Suggested rewrite:** Show the `"Lift the fog"` toggle consistently (or add `"(after finishing or skipping the tour)"`), and append `"(coming soon)"` to Toy 2.6 and Chapter 4 references.
