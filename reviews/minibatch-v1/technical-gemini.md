# technical · gemini-4-carbon-high via agy

**The Goal**
The learner is meant to choose a batch size of 4 or fewer, a step size, and step-shrinking so Siggy reaches the 60 g accuracy cushion by step 20 and stays on it through step 80, discovering why noisy mini-batch updates require learning-rate decay. A newcomer sees this goal immediately in line one—actually *too* early, before "Siggy," "her cushion," "step," or "weigh-ins" have been defined, and right above a `Start` button that launches a 7-step demo whose walks do not count toward the goal.

**Findings**

1. **P1 must fix — Code and comment in `hill.js` claim uncentered `age`, contradicting Fig. 1 and the math**
   - **Quoted text:** `//   guessed grams = base + gain × age` / `export const guess = ([base, gain], age) => base + gain * age;` / `dGain += 2 * miss * p.age; // nudging gain moves older ones more`
   - **Why it's a problem:** The toy actually fits `grams = base + gain × (weeks − 8)`, centering age at 8 weeks (`−4` to `+4`) to match Fig. 1's horizontal axis (`base: weight at 8 weeks (g)`). Anyone checking `hill.js` ("the real code the toy runs, shown as it is") with `base = 780`, `gain = 85`, and `age = 8` from Fig. 2 gets `1,460 g` instead of `780 g`—and with uncentered ages `4..12`, step size `0.1` diverges violently. Furthermore, with centered `weeks − 8`, `// nudging gain moves older ones more` is mathematically false: changing `gain` pivots the line around week 8, moving 8-week-olds by zero and 4-week-olds (`−4`) just as much in magnitude as 12-week-olds (`+4`), in opposite directions.
   - **Suggested rewrite:**
     ```js
     // Straight line centered at 8 weeks: guessed grams = base + gain × (weeks - 8)
     export const guess = ([base, gain], weeksFrom8) => base + gain * weeksFrom8;
     // inside slope():
     dGain += 2 * miss * p.weeksFrom8; // pivots at week 8: moves 4- and 12-week guesses most
     ```

2. **P1 must fix — Broken prerequisite: Toy 2.4 relies on Toy 2.3, marked `coming`, leaving the map and error metric unexplained**
   - **Quoted text:** `"Back on my foggy hill. In Toy 2.3, every single step looked at all 36 of our weigh-ins before deciding which way was down."` / `"Fig. 1. The same hill as Toy 2.3."` / `"2.3 Downhill in the Fog coming"`
   - **Why it's a problem:** Toy 2.3 is unpublished, and visitors routinely arrive out of sequence. Outsourcing setup to Toy 2.3 leaves unexplained that each `(base, gain)` spot on Fig. 1 is one candidate straight line on Fig. 2, how `"Typical miss"` (root-mean-square error in grams) relates to `ouch` in `hill.js` (mean squared error in $\text{g}^2$), and how fitting a straight line connects to Chapter 2 (`How a network finds who to blame`). Non-CS adults see a cat head moving across a square with no conceptual link to the growth chart.
   - **Suggested rewrite:** Tour Step 1: `"Each spot on my map is one straight-line guess at how our litter grows (8-week weight and weekly gain). Lower ground means smaller misses; my cushion is any line within a 60 g typical miss. Checking all 36 weigh-ins before each step finds downhill cleanly, but gets slow on big datasets."` Fig. 1 caption: `"Each spot is one growth line; rings mark equal typical miss."`

3. **P1 must fix — Misconception in slider label: defining learning rate $\eta$ as "how far each step goes"**
   - **Quoted text:** `"STEP SIZE · how far each step goes (the learning rate, η)"`
   - **Why it's a problem:** Learning rate $\eta$ multiplies the slope (`w ← w − η ∇L`); actual step distance is $\eta \times \|\text{slope}\|$. Believing $\eta$ is step distance blocks learners from explaining why full-batch descent (`all 36`, shrinking off) slows down and stops at the bottom instead of hopping by $\eta$ forever, and obscures slope-magnitude noise from extreme weigh-ins.
   - **Suggested rewrite:** `"STEP SIZE · how strongly each step reacts to the slope (the learning rate, η)"`

4. **P1 must fix — Misconception in `hill.js`: calling both intercept and slope "weights"**
   - **Quoted text:** ``// `base` and `gain` are the two weights.``
   - **Why it's a problem:** In neural networks and Aggarwal, `gain` scales an input feature (a **weight**) whereas `base` adds an input-independent offset (a **bias**). Calling an intercept a weight must be unlearned as soon as learners meet `y = w·x + b`, and hides why `dBase` (`2 * miss`) lacks the input factor in `dGain`.
   - **Suggested rewrite:** ``// `base` (the bias) and `gain` (the weight) are the line's two adjustable parameters.``

5. **P2 should fix — Unanchored opening goal and silent disqualification of tour walks**
   - **Quoted text:** `"Your goal: get Siggy onto her cushion by step 20 and keep her there through step 80, looking at only 4 or fewer weigh-ins each step."` / AI guide: `"The checklist only counts walks from the paw print with settings the learner chose (not straight from a tour step)."`
   - **Why it's a problem:** Above the fold (especially on mobile, where no graphics appear), the goal introduces four undefined terms and repeats verbatim in an adjacent box. Clicking `Start` begins the tour while the live checklist under Fig. 1 flashes an orange fail (`⊗ 4 or fewer a step` at Step 6, preset to batch 6), and walks launched directly from tour presets silently fail to count with no on-screen explanation.
   - **Suggested rewrite:** Lead with `"Can Siggy fit a growth line to 36 kitten weigh-ins by checking just a handful per step?"`, label the goal box `"Challenge (after the tour)"`, dim the checklist during Steps 1–6, and credit any walk started from the paw print.

6. **P2 should fix — Near-invisible hill contours, off-screen tour targets, and toggle-shaped checklist icons**
   - **Quoted text:** `"Press Walk. Watch the step size readout fall, and my typical miss settle under the line."` / `"The ones I'm using light up on the growth chart."` / `"Set the batch size beside Siggy."`
   - **Why it's a problem:** Fig. 1's contour rings have near-zero contrast against the pale canvas—to an older adult ("grandpa") or on a projector, the hill looks blank white. Meanwhile, Fig. 2 is clipped on desktop and Fig. 3 sits completely below the fold, so learners at Step 6 see no `"line."` Lower down in `"Try this"`, status pills look like interactive toggle switches while the sliders sit two charts up.
   - **Suggested rewrite:** Darken Fig. 1's contours to match the purple rings in `"THE GOAL"`; keep compact Fig. 2/3 views visible beside or tabbed near the controls (or write `"scroll to Fig. 3 to watch my typical miss settle under the dashed 60 g line"`); and use plain circular check icons in `"Try this"` with a `"Jump to controls ↑"` link.

7. **P2 should fix — Overstating constant-rate jitter by conflating an exact minimum with a 60 g cushion**
   - **Quoted text:** `"Every handful nudges me a different way, and my steps never get any smaller, so I keep hopping on and off."` / `"Why the steps have to shrink"`
   - **Why it's a problem:** Because the cushion is a region (`≤ 60 g` around a `45.6 g` minimum) rather than a point, a small constant step size (`0.02` at batch 4) stays calmly on the cushion once there—it fails only by arriving after step 20 (constant `0.05` succeeds 15% of shuffles). Claiming constant rates always hop off conflates exact point convergence with the speed-versus-jitter trade-off learners actually test.
   - **Suggested rewrite:** Step 5: `"With steps big enough to arrive by step 20, each handful kicks hard enough to bounce me back off; tiny steps stay put, if I ever arrive in time."` Retitle the science note `"Why shrinking beats a fixed step size"`.

8. **P2 should fix — Tour Step 4 tells learners to press `Walk` to beat 288 weigh-ins, but `Walk` runs to 320**
   - **Quoted text:** `"Press Walk and look at the weigh-ins counter when I first touch my cushion. Walking with all 36, the fewest it can be is 288."`
   - **Why it's a problem:** `Walk` runs to step 80, leaving `Weigh-ins looked at` at `320` (at batch 4)—*higher* than `288`, reversing the lesson if the learner checks at the end.
   - **Suggested rewrite:** Auto-pause Step 4 on first cushion entry (or display `"First touched cushion: 52 weigh-ins"`), or prompt learners to use `Step` until she crosses the ring.

9. **P3 nice to have — Undefined symbols, invisible "epoch" on the bench, and mismatched pair prompt**
   - **Quoted text:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."` / `"Step t uses step size ÷ (1 + 0.1 × t)"` / `"one pass through the deck | | an epoch"` / `"w ← w − η ∇LB"`
   - **Why it's a problem:** Above `Start`, `"the slider"` implies one slider when there are two sliders plus a checkbox. In non-optional text, `"one pass through the deck"` maps to `"an epoch"` despite passes/reshuffles never appearing on the bench or tour, and `t`, `w`, `←`, `∇`, `L`, and `k` appear without glosses for math-anxious readers.
   - **Suggested rewrite:** Use `"the controls"` in the pair prompt; write `"step size ÷ (1 + 0.1 × step)"`; change the table row to `"all 36 weigh-ins dealt once (e.g., 9 steps of 4)"`; and add a one-line key (`w`: current spot · `L`: squared miss · `∇`: slope of · `←`: updates to).
