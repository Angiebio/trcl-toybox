# technical · gemini-4-carbon-high via agy

**The Goal**
In one sentence: the learner is meant to inspect a small digit-reading CNN’s six feature maps, test what its predictions depend on by covering parts of digits with paper or ink, and discover why both feature maps and occlusion tests can mislead without controls. On desktop (`first-screen.png`), a newcomer sees the conceptual goal and visual preview immediately; on mobile (`phone.png`), over 120 words of dense prose push every visual below the fold, and the concrete `0 of 3` challenge rules sit far down the page (`challenge.png`), detached from the workbench.

---

### Findings

**1. P1 (Must fix) — False math statement conflating a filter’s weights with its zero-input output, while omitting bias and ReLU**
* **Quoted text:** `"With nothing on the paper, every one of these filters adds up to 0, so its map can only light up near ink."` (Tour Step 7) and `"because with no ink under them its filters add up to exactly zero."` (*What just happened*)
* **Why it’s a problem:** Earlier, a filter is defined as `"nine numbers"` (`W (3 × 3)`). A filter’s nine weights do not add up to zero, nor does a filter’s sum depend on what sits under it. What equals zero on blank paper (`x = 0`) is the *map’s weighted sum plus bias* ($0 \cdot W + b = 0$), and only because blank paper is `0` *and* untrained biases start at `0` (a trained filter with $b > 0$ can light up on blank paper). Saying `"its filters add up to zero"` teaches a false property of CNN kernels. Furthermore, neither the tour nor *What just happened* ever mentions bias or zeroing out negatives (ReLU) before dropping `ReLU(x ⋆ W + b)` into the summary table—so learners cannot tell why strong negative anti-matches (such as the top edge of a stroke under Filter 5) appear as the same white as blank paper.
* **Suggested rewrite:**
  * Add to Step 2: `"At each spot, it multiplies nine picture squares by those nine numbers, adds an offset (bias), and turns any negative total to 0."`
  * Step 7: `"Blank paper is all zeros, and before training each filter's offset (bias) also starts at 0—so away from the ink, every spot calculates 0 and stays white."`
  * *What just happened*: `"because blank paper is all zeros and the untrained biases start at zero, every blank spot multiplies out to zero."`

**2. P1 (Must fix) — Truncated accuracy percentages (`96.7%`, `12.7%`) and stale parameter count (`3,000-odd`) in `inside.js`**
* **Quoted text:** `"The 1,797 digits by 13 other writers were scored once, at the end: 1,739 right, 96.7%."` (*The network, exactly*, Step 1, AI guide); `"It reads 230 of the 1,797 strangers' digits right (12.7%; guessing would average 10%)."` (*The same network, before its lessons*, Step 7, *What just happened*); `"// 3,000-odd numbers are in net-weights.json."` (`inside.js`)
* **Why it’s a problem:** Both accuracies were truncated rather than rounded: $1{,}739 / 1{,}797 = 96.772\%$ (**96.8%**) and $230 / 1{,}797 = 12.799\%$ (**12.8%**). Grad students in medicine, pharmacy, policy, and business routinely check table numerators against percentages and notice rounding errors. Separately, `inside.js` says `3,000-odd numbers` (copied from Toy 9.4’s 4-filter, 3,290-parameter network), contradicting `4,930 numbers in all` on the same page ($6 \times 9 + 6 + 486 \times 10 + 10 = 4{,}930$).
* **Suggested rewrite:** Update `96.7%` to `96.8%` and `12.7%` to `12.8%` everywhere. In `inside.js`, replace `its 3,000-odd numbers` with `its 4,930 learned numbers`.

**3. P1 (Must fix) — Hiding 98.6% of the network’s parameters between the six maps and the vote**
* **Quoted text:** `"This one learned to read handwritten digits, and here it is opened up: its six maps for any digit"` (Intro) and `"Switch between Trained and Before its lessons. What changes in the maps? What changes in the answer?"` (Tour Step 7)
* **Why it’s a problem:** Outside the collapsed optional science section, nothing mentions what happens *after* the six maps. Visually (`sigmoid-step.png`), `The digit → Six maps` leads directly to `It reads 8 (98%)`. Learners infer that the six 9-number filters (54 weights) *are* the whole network, leaving Step 7’s core puzzle—how accuracy jumps from 12.8% to 96.8% while the maps still look like the digit—unexplained. In fact, 4,870 of the 4,930 parameters sit downstream in a scoring layer (after 2×2 pooling) that learns how to weigh and combine map spots for each digit, which is also why a bright map spot need not matter to the final answer.
* **Suggested rewrite:** Add to Step 1: `"After these six maps, a scoring layer of nearly 4,900 learned numbers weighs regions across all six maps to vote on 0 through 9."` Add to Step 7: `"Before training, both the filters and that scoring layer are random—tracing the ink isn't enough to read the digit."`

**4. P1 (Must fix) — Inverted sign colors across views, contradictory sweep description, and ambiguous orange box**
* **Quoted text:** `"Filter 5's nine numbers: orange (plus) along the top, purple (minus) along the bottom."` (Tour Step 2); `"cover every spot in turn, and color each by how much the right answer's share dropped. The darkest spots are where a cover hurt most."` (Tour Step 5); `"Maps: brighter purple, stronger match, on one shared scale (the brightest square of any map is full purple). Orange box: the cover."` (Workbench legend)
* **Why it’s a problem:**
  1. On the digit and maps, **purple = positive** (ink / strong match). In the 3×3 filter weights, **purple = negative (`−`)** and **orange = positive (`+`)**. In the sweep, **warm/orange = negative change (share fell)** and **cool = positive change (share rose)**.
  2. Step 5 says `"The darkest spots are where a cover hurt most"`, ignoring dark *cool* spots where a cover *raised* the right digit’s share—causing learners to misread the sweep on misclassified digits (*More to try* #3). Step 5 also omits that each sweep cell summarizes a 4×4 patch (16 squares), and that a share can drop steeply without flipping the top decision.
  3. In `sigmoid-step.png`, no cover is placed, so the only orange box on screen outlines Map 5 right above `"Orange box: the cover."`
* **Suggested rewrite:**
  * Display `+` and `−` directly inside the 3×3 filter cells, and specify `"Orange square on the digit: the cover."`
  * Step 5: `"Now cover every 4-by-4 patch in turn. Warm spots show where covering lowered the right digit's share (even when the top answer stayed the same); cool spots show where covering raised it."` Show a warm/cool legend whenever Sweep is checked.

**5. P2 (Should fix) — Textbook table mislabels `softmax` outputs as `"class scores"`**
* **Quoted text:** `"its vote | softmax | class scores (not calibrated probabilities)"` (Table) vs. `"a fully connected scoring layer giving each digit a score from all 486 pooled numbers; softmax."` (*The network, exactly*)
* **Why it’s a problem:** In Aggarwal and standard ML usage, *class scores* (logits) are the unbounded **pre-softmax** outputs—matching how *The network, exactly* uses `"a score"`—whereas `softmax` converts scores into **softmax probabilities** (summing to 1, though often uncalibrated). Calling post-softmax values `"class scores"` teaches terminology students must unlearn.
* **Suggested rewrite:** `"its vote | softmax(z) | softmax probabilities (uncalibrated probability estimates computed from raw class scores z)"`.

**6. P2 (Should fix) — Step 6’s `"top rubbed out"` example doesn’t fit the 4×4 cover on the displayed `8`, and its prompt skips comparing fills**
* **Quoted text:** `"And sometimes a cover really does make a different digit: an 8 with its top rubbed out is a 6. / Switch the cover to Ink. Find a spot where a paper cover and an ink cover give different answers."` (Tour Step 6)
* **Why it’s a problem:** The displayed `8` (`sigmoid-step.png`) has an upper loop 8 squares wide, so a 4×4 cover cannot rub out `"its top"` (a cropping example borrowed from Shorten & Khoshgoftaar); covering the *upper-right wall* of an `8` (or the *left wall* of a `9`’s loop, as in the top card) is what a 4×4 paper cover actually turns into a `6` (or `3`). Also, telling learners only to switch to `Ink` never prompts them to toggle `Paper` ↔ `Ink` on the *same* spot to observe the answers differ.
* **Suggested rewrite:** `"And sometimes a paper cover makes a different digit: erase the upper-right arc of an 8 and it looks like a 6. / Try it → Put a cover on one spot, then toggle Paper and Ink to find a spot where the two fills give different answers."`

**7. P2 (Should fix) — Two-player rule spoils the prediction, and `Found` pills look like unexplained buttons**
* **Quoted text:** `"Playing together? One of you puts the cover down; the other predicts, before looking, whether the answer will change. Then swap."` (Intro) and `"Found: [Change its mind] [Fix a misread] [Paper or ink?] 0 of 3"` (`sigmoid-step.png`)
* **Why it’s a problem:** Putting the cover down immediately updates `It reads …` beneath the digit, so the second player cannot look to see *which* spot was covered without seeing the answer. Meanwhile, the three `Found:` boxes use button-style borders with no visible explanation on screen (`Try this` is far below, and `Fix a misread` / `One it gets wrong` is never mentioned in the tour).
* **Suggested rewrite:**
  * Co-op prompt: `"Playing together? One of you points to a spot (or moves the dashed keyboard box there); the other predicts whether covering it will change the answer—then tap or press Enter to check. Swap!"`
  * Style `Found` items as checklist badges (`○ Fix a misread`) with a visible `"3 challenges ↓"` jump link, and point to `One it gets wrong` at Step 7’s end.

**8. P2 (Should fix) — Mobile text wall, unlinked `"pattern-spotters"` term, Step 3 typo, and conflated filter-naming logic**
* **Quoted text:** `"Your goal: look inside a little network that reads digits: see where each of its six pattern-spotters lights up..."` (`phone.png`); `"At the bottom of a a 6, a 1, a 9, a 2, a 4 and a 5."` (Step 3); `"But a filter's favorite spots turned up in 6 different digits, so naming it is a guess. It finds a pattern, not a digit."` (*What just happened*)
* **Why it’s a problem:** `phone.png` shows 120+ words before any image, uses `"pattern-spotters"` once without equating it to `"filter"`, and assumes `(Toy 9.1)`. Step 3 has `"a a 6"` and lists six items for eight thumbnails. In *What just happened*, appearing in 6 digits proves a filter isn’t a *digit* detector, not why naming its *pattern* (`"bottom-edge finder"`) is only a guess (which is because eight maximal patches show only one extreme of where 3×3 arithmetic fires).
* **Suggested rewrite:** Shorten the second intro paragraph so the visual preview sits higher on mobile and write `"each filter (pattern-spotter)"`. Fix Step 3 to `"Across its eight favorite spots, it lit up on six different digits (1, 2, 4, 5, 6, and 9)."` Clarify *What just happened*: `"Its eight favorite spots span 6 digits, so it detects a local stroke pattern, not a digit—and even 'bottom-edge finder' is just our shorthand for its top matches, not every place it fires."`

**9. P3 (Nice to have) — Unintroduced `"sizing steps"` in *More to try* and hidden magnitude scaling in Step 7**
* **Quoted text:** `"Draw a digit small and off to one side. The sizing steps move it to the middle: why might that matter for a network like this one (Toy 9.4)?"` (*More to try*) and `"on one shared scale (the brightest square of any map is full purple)"` (Legend)
* **Why it’s a problem:** Standalone visitors are never told `Draw my own` auto-centers and resizes drawings. Also, scaling each view’s own maximum to full purple makes weak random maps in `Before its lessons` look just as vivid as trained maps.
* **Suggested rewrite:** Write `"Before scoring your drawing, the pad centers and resizes it to match the training digits: what would go wrong without that step?"` and note in *The same network, before its lessons* that per-picture brightness scaling also hides differences in raw activation strength.
