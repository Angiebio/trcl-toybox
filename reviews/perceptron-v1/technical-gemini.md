# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to step through how Rosenblatt's perceptron nudges a straight-line boundary one mistake at a time to separate two classes, see narrow gaps inflate the nudges needed, and watch inseparable points make one straight line nudge forever. A newcomer sees two-thirds of this goal early on desktop ([first-screen.png](packet/first-screen.png)) and mobile ([phone.png](packet/phone.png)), but `"Your goal:"` omits `"squeeze"`, and on phones the interactive map starts completely below the fold beneath a decorative card.

1. **P1 — Nonexistent "slider" and "hand line" controls**
- **Quote:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."` / `"With the hand line on, comma and period turn the line, minus and equals slide it."`
- **Why it's a problem:** Neither a slider nor a "hand line" mode exists in Toy 1.2; pairs beside `Start` and keyboard users are sent hunting for leftover Toy 1.1 controls.
- **Suggested rewrite:** `"Playing together? One predicts Siggy's next call and how her line will flinch; the other presses Step."` Delete `"With the hand line on..."` from the keyboard note.

2. **P1 — Step 1 asks newcomers to mutate training data before learning starts**
- **Quote:** `"Find the mouse and the big dog. Then tap an empty spot to add a toy of your own."`
- **Why it's a problem:** On desktop, the mouse starts below the fold and visible empty canvas sits mostly in the `"huge"` upper half among purple not-toys. Tapping there contradicts Step 2 (`"My first line says big things are toys. That's exactly backwards"`) and across most of that region makes the dataset inseparable—causing Step 5 (`"Press Play"`) to loop forever and spoil Step 7.
- **Suggested rewrite:** `"Find the tiny mouse (bottom-right) and huge dog (top). Where on this map would a bouncy ball live?"` Defer adding points to Step 6.

3. **P1 — The line jumps off-map on 7 of 14 default nudges—including first and next-to-last**
- **Quote:** `"Watch the last nudge closely. A wrong toy always pulls the line toward itself. Can you predict which way the line will flinch before you press Step?"`
- **Why it's a problem:** With `α = 0.5` and features in `[0, 1]`, every odd nudge shifts `b` by `±0.5` and pushes the line completely outside `[0, 1]²`—including Nudge 1 in Step 3 (`0.42x₁ + 1.07x₂ = 0`) and Nudge 13 (`0.84x₁ − 0.47x₂ − 1.00 = 0`). On the learner's first `Step` (for five presses) and right before Nudge 14, no line is visible on the map, so learners think the line disappeared rather than shifted off-window.
- **Suggested rewrite:** Lower `α` or pad the plot axes so the boundary stays visible; otherwise draw an off-edge arrow and revise: `"Pause before a mistake while the line is visible on the map. Can you predict which way it will flinch?"`

4. **P1 — Step 6 and Challenge 2 misdirect learners to `"the number under my pulls"`**
- **Quote:** `"Watch the number under my pulls: the nudges I'd need to settle from my first guess."` / `"The number under her pulls updates as you drag."`
- **Why it's a problem:** Directly under her pulls in [sigmoid-step.png](packet/sigmoid-step.png) sit `nudges so far: 0` and `rounds so far: 0`, which stay `0` while dragging; the 14-nudge forecast sits lower under `THE GAP`, clipped at the bottom of the viewport.
- **Suggested rewrite:** `"Watch the forecast under THE GAP: the nudges I'd need to settle from my first guess."` / `"The forecast under THE GAP updates as you drag."` (Move `THE GAP` higher so it isn't clipped.)

5. **P1 — `(y − ŷ)` scaling error and boundary-tie contradiction on point `(0.30, 0.50)`**
- **Quote:** `"9 on the wrong side."` / `"she says “toy” when it's above zero. A point is a mistake when y × score ≤ 0, so sitting exactly on the line counts as wrong."` / `"one common version uses (y − ŷ) in place of y, which is 0 when the guess ŷ is right and ±2 when it's wrong: the same rule, scaled."`
- **Why it's a problem:** Three linked errors surface at starting not-toy `(0.30, 0.50)`, which sits *on* `size = 0.50` (`score = 0`): (a) only 8 points lie on the wrong side, leaving Step 2 ring-counters puzzled why a square on the line is ringed; (b) if `score ≤ 0` meant predicting `"not-toy"` (`ŷ = −1`), that square wouldn't be wrong and would give `y − ŷ = 0`, not `±2`; (c) doubling updates only preserves the path from `w = 0, b = 0`—from Siggy's `(0, 1, −0.5)`, doubling settles in 8 nudges (`1.46x₁ − 0.70x₂ − 0.50 = 0`), not 14.
- **Suggested rewrite:** Change `"on the wrong side"` to `"wrong (wrong side or on the line)"` and note ties in Step 2. In `"The rule, in symbols"`: `"Above zero means 'toy', below zero 'not-toy', and zero is undecided, so y × score ≤ 0 counts boundary ties as wrong for both classes. ... From w = 0, b = 0, using (y − ŷ) (±2 on strict mistakes) traces the same lines; from Siggy's nonzero start, scaling α changes the path."`

6. **P2 — Undefined `"mood"` and `"Right? Change nothing"` risk lasting misconceptions**
- **Quote:** `"how hard wiggling pulls me toward “toy”, how hard size does, and my mood."` / `"getting past it takes a bend: Toy 1.8, The XOR Heartbreak."`
- **Why it's a problem:** Visitors skipping Toy 1.1 get no definition of `"mood (bias, b)"`, easily confusing it with Siggy's happy/puzzled face icons or social bias. Health and policy students familiar with logistic regression may also read `score` as probability or assume deep networks do `"Right? Change nothing"`, missing that multi-layer training requires smooth activations and losses (Toys 1.4–1.6), not only `"a bend."`
- **Suggested rewrite:** Step 4: `"...and my mood (bias)—my starting lean toward 'toy' before looking, which slides the line."` `"What just happened"`: `"Siggy makes a hard yes/no call (not a probability), so barely-right points cause no update; modern networks add smooth scores (Toys 1.4–1.6) plus bends (Toy 1.8)."`

7. **P2 — Bench jargon (`"half a point"`, `←`, `feature`) and missing bias update in `ON THE BENCH`**
- **Quote:** `"and half a point to my mood."` / `"pull ← pull + 0.5 × answer × feature"` / `"a nudge	w ← w + α·y·x"`
- **Why it's a problem:** `"Point"` means a map dot everywhere else; `THE RULE` uses `←` and `feature` before defining either; and `ON THE BENCH` separates `x = (x₁, x₂)` from `b`, omitting `b ← b + α·y`.
- **Suggested rewrite:** Step 4: `"...and 0.5 to my mood."` `THE RULE`: `"new pull = old pull + 0.5 × answer × (wiggle or size)"`. `ON THE BENCH`: `"w ← w + α·y·x, b ← b + α·y"`.

8. **P2 — Novikoff's `(R/γ)²` defines `γ` as `"the widest gap"` instead of the margin**
- **Quote:** `"the number of mistakes is at most (R/γ)², where R is the length of the longest point and γ is the widest gap any line can leave"`
- **Why it's a problem:** `γ` is the plane-to-point margin—*half* the class-to-class gap (using full gap makes `(R/γ)²` 4× too small)—and Siggy's 14-nudge run starts nonzero.
- **Suggested rewrite:** `"mistakes are at most (R/γ)², where R is the longest point's length and γ is the widest margin (plane-to-point distance, half the full gap); Siggy's nonzero start shifts this bound."`

9. **P2 — Pairwise-line separability argument fails on collinear sets (including 2 points)**
- **Quote:** `"an optimal line can always be slid and turned until it touches two of the points without changing which side any other point is on, so the toy checks every line through every pair."`
- **Why it's a problem:** For collinear sets—such as 1 toy and 1 not-toy after `Clear the map`—the pair's line contains all points and no parallel shift splits them; grazing opposite-class points also puts them on the line. (Verify live code on 2-point maps.)
- **Suggested rewrite:** `"For non-collinear points, a separating line can graze two points and tilt slightly off them; checking lines along and perpendicular to every pair finds any split."`

10. **P3 — `"Too Good to Be True"` prompt conflates overfitting with narrow-margin error**
- **Quote:** `"Her line fit every point she'd seen, and it's still wrong about this one. Toy 5.1, Too Good to Be True, picks this up."`
- **Why it's a problem:** One straight line cannot overfit via excess flexibility; missing a new boundary point ([challenge.png](packet/challenge.png)) reflects narrow margin (Toy 3.1) and unseen data, not overfitting.
- **Suggested rewrite:** `"...Her line fit every point she'd seen, yet hugged one side and missed a new spot. Toy 3.1 (wider margins) and Toy 5.1 (training versus unseen data) pick this up."`
