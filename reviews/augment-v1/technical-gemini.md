# technical · gemini-4-carbon-high via agy

**The learner's goal:** The learner is meant to train a small digit-reading neural network on transformed copies of centered handwritten digits so it accurately reads off-center digits, while discovering that only transformations preserving each digit's true label help.

**Is it visible early enough?** On desktop ([first-screen.png](packet/first-screen.png)), the conceptual goal and the `7` vs. upside-down `6` card appear immediately above the fold, so a newcomer sees the main idea right away; however, on mobile ([phone.png](packet/phone.png)) the entire first screen is 16 lines of text with no visual, and on both screens the three concrete goal badges (`Found: ... 0 of 3`) appear under the grids long before their rules are explained near the bottom ([challenge.png](packet/challenge.png)).

---

1. **P1 (Must fix) — False geometric equivalence between `6 ↔ 9` rotation and `3`/`5` mirroring**
   - **Quoted text:** `"Upside-down copies told it something false: that a 6 turned halfway round is still a 6, when it looks like a 9. It believed that too, and started mixing up sixes and nines. Mirror copies did the same to the 3s and 5s."`
   - **Why it's a problem:** A horizontally mirrored `3` (`Ɛ`) does not look like a `5`, nor does a mirrored `5` look like a `3` (a mirrored `5` resembles a `2`, while `Ɛ` isn't any digit). Learners who follow *More to try* #3 will immediately see that `3` and `5` do not swap under mirroring. It also conflates inter-class label collision (`6 ↔ 9`) with out-of-distribution shapes (`3 → Ɛ`) that waste capacity and blur boundaries (e.g., `3` read as `8`).
   - **Suggested rewrite:** `"Upside-down copies told it something false: that a 6 turned halfway round is still a 6, when it looks like a 9. It believed that too, and started mixing up sixes and nines. Mirror copies hurt differently: a mirrored 5 can look like a 2, and a mirrored 3 (Ɛ) isn't any digit at all, forcing the reader to blur what counts as a 3."`

2. **P1 (Must fix) — Undefined `(share 76%)` on Step 1 blurs decision vs. softmax score vs. probability**
   - **Quoted text:** `"Plain lessons read it as 4 (share 76%) ✗"`
   - **Why it's a problem:** Tour Step 1 sends newcomers straight here, yet `"share"` is never defined in this panel while meaning *fraction of ink* and *test-set accuracy* elsewhere on the page. Non-CS learners cannot tell whether `76%` means 76% of `0`s, 76% of runs, or 76% certainty. If read as probability of being right, it plants a classic misconception: `76%` is an uncalibrated softmax score, wildly overconfident on a shifted input where actual accuracy is `8%`.
   - **Suggested rewrite:** `"Plain lessons chose 4 (76% of its vote across 0–9) ✗"` plus a one-line caption: `"The reader scores all 10 digits, turns those scores into votes adding to 100% (softmax), and picks the top vote—even when an off-center digit leaves it guessing."`

3. **P1 (Must fix) — Misconception that each pooled square has one weight, plus overloaded `"the reader"`**
   - **Quoted text:** `"Every lesson the plain reader saw was centered by a computer program, so it learned what digits look like in the middle of the card, and stumbled when they weren't. Its filters slide and its pooling forgives a little, but the reader at the end gives every pooled square its own weight."`
   - **Why it's a problem:** Calling both the entire CNN and its final dense layer `"the reader"` confuses newcomers and suggests only the final layer learns during `Teach`. Mathematically, the dense layer does not give each of the 324 pooled activations *one* weight (`"its own weight"`, implying a 324-weight spatial mask): it uses **10 weights per pooled spot—one per digit** ($324 \times 10 = 3,240$ weights plus 10 biases), explaining why a shifted `0` actively hits positive weights for `4`.
   - **Suggested rewrite:** Keep `"the reader"` for the whole CNN and rename the dense head `"the scoring layer at the end"` here, in Step 2, and in the glossary: `"Its filters slide and its pooling forgives a little, but the scoring layer at the end has a separate weight for every pooled spot and every digit (0 to 9)—so a digit in a new spot hits the wrong digits' weights."`

4. **P1 (Must fix) — Tour Step 5 references upside-down `6`s not yet on screen, while `Teach` falls below the fold**
   - **Quoted text:** `"Let me turn some lessons upside down too. Same digit, new angle! Hmm. Look at this 6's versions. Some of them look an awful lot like a 9, and they're still labeled 6."` / `"Try it: Turn on “Upside down” and press Teach."`
   - **Why it's a problem:** Advancing the tour neither selects `6` under *One lesson* (defaulting to `5`) nor enables *Upside down*, so when learners read `"Look at this 6's versions"`, no upside-down `6`s are displayed. Worse, in [sigmoid-step.png](packet/sigmoid-step.png), placing `DIGIT BY DIGIT` above `CHANGES TO ALLOW` pushes *One lesson* and `Teach` below the viewport right when Steps 5–6 ask learners to use them.
   - **Suggested rewrite:** Keep `CHANGES TO ALLOW` and `Teach` above `DIGIT BY DIGIT`, and reorder Step 5: `"More changes, better reader? Try it: Check “Upside down”, click 6 under “One lesson” to preview its versions—notice how some look like a 9 while still labeled 6—then press Teach and check Digit by digit."`

5. **P2 (Should fix) — Tour spoils all three challenges verbatim, `Found: 0 of 3` lacks rules, and 15% of seeds fail `Nudge-proof`**
   - **Quoted text:** `"Use the changes and Teach. Each part is checked on your own recipe's reader, on the run on show. Only recipes you chose count."`
   - **Why it's a problem:** The `Found` chips under the grids ([sigmoid-step.png](packet/sigmoid-step.png)) give no hint of their rules far below ([challenge.png](packet/challenge.png)). Tour Steps 3–5 dictate the exact checkboxes for all three challenges, leaving no transfer problem (or solving all three during the tour). Finally, `Nudges both ways` misses `Nudge-proof` in 3 of 20 runs, so a learner on an unlucky `New run` can think the right answer is wrong.
   - **Suggested rewrite:** Reveal each `Found` chip's rule on hover/tap (or link to *Try this*); flip *Only what it's shown* to test transfer (**up-and-down** two-square nudges $\ge 80\%$ while left-and-right stays $< 50\%$); and add: `"Missed 80% or 90% by a point? Random luck moves scores slightly—press New run and re-teach."`

6. **P2 (Should fix) — Unitless `%` grids beside `/50` counts, unexplained orange outline, and overloaded `"squares"`**
   - **Quoted text:** `"Two squares: 35%"` / `"Each square: % of 500 strangers' digits read right, nudged that way (green box: as written; a step right in the grid is a nudge one square right)."`
   - **Why it's a problem:** In [sigmoid-step.png](packet/sigmoid-step.png), bare `45` on the left grid means **45%** (poor), inches from bare `45` in `DIGIT BY DIGIT` meaning **45/50 = 90%** (strong). Cell `8` has an unexplained orange outline while *Up close* is off-screen, colliding with `"Orange: at least 5 fewer right..."` across from it. Also, `"square"` means grid cells, image pixels, and pooled cells, making `"Two squares: 35%"` look like 2 cells rather than the 16-cell outer ring.
   - **Suggested rewrite:** Title grids `"Plain lessons (% right) · run 1"`, change `"Two squares: 35%"` to `"Outer ring (2-pixel nudges): 35%"`, and update the footnote: `"Green box: as written. Orange outline: cell shown up close below. One cell right = nudged 1 pixel right."`

7. **P2 (Should fix) — Hero card overclaims universal `"anywhere"` invariance**
   - **Quoted text:** `"THE GOAL: READ IT ANYWHERE, KEEP IT TRUE"` / `"Nudged copies teach the reader to find a 7 anywhere."`
   - **Why it's a problem:** Augmentation with $\pm 2$-pixel shifts only teaches tolerance over the shift range shown, not anywhere on an arbitrary image (as Step 4 and `"invariance to translation (learned, partly)"` later note). Promising `"anywhere"` in [first-screen.png](packet/first-screen.png) plants the overclaim later text walks back.
   - **Suggested rewrite:** `"THE GOAL: READ IT OFF-CENTER, KEEP IT TRUE"` / `"Nudged copies teach the reader to recognize a 7 across the nudges it's practiced."`

8. **P2 (Should fix) — Unglossed CNN jargon in Step 2 and premature 20-run `"points"` spoiler in Step 6**
   - **Quoted text:** `"The filters slide (Toy 9.1), and pooling forgives a few small wiggles (Toy 9.3)."` / `"Over 20 runs, Mirror cost 3.5 points on digits as written, Upside down 5.1, and all five changes at once 19.4."`
   - **Why it's a problem:** Non-CS newcomers arriving directly at Toy 9.4 hit unglossed `"filters"` and `"pooling"` on Step 2 (and `"Toys 9.1 to 9.3"` lacks link styling in [first-screen.png](packet/first-screen.png)). In Step 6, Siggy cites 20-run `"points"` (ambiguous between percentage points and `/50` counts) before Step 7 introduces multi-run variance and before learners try Mirror themselves.
   - **Suggested rewrite:** Step 2: `"Its pattern-spotters (filters, Toy 9.1) slide across the card, and shrinking the map (pooling, Toy 9.3) forgives tiny wiggles."` Step 6: Cut `"Over 20 runs..."` from the tour card, leaving those percentage-point averages for *What just happened*.

9. **P2 (Should fix) — Test-set tuning caveat is hidden inside the collapsed optional section**
   - **Quoted text:** `"On the bench, of course, you choose recipes by looking at the strangers' scores, which is fine for a toy and is exactly what you shouldn't do in real work (Toy 5.2 says why)."`
   - **Why it's a problem:** Learners are told they can skip *The science below · optional*, yet the bench trains medicine, pharmacy, law, and policy students to tune recipes and re-roll seeds directly on the held-out test set (`500 strangers' digits`).
   - **Suggested rewrite:** Surface one sentence in *What just happened*: `"One real-world catch: here you picked recipes by watching the strangers' test scores—fine for exploring, but in a real study you'd choose your recipe on a separate practice set and check the held-out test set only once (Toy 5.2)."`

10. **P3 (Nice to have) — `"500"` listed as a textbook symbol, unexplained `W, b`, truncated means, and text-only mobile fold**
    - **Quoted text:** `"the strangers' digits	500	a held-out test set (other writers)"`, `"the reader at the end	W, b	a fully connected layer"`, and `"percentages are cut, not rounded, to one decimal."`
    - **Why it's a problem:** `500` is a sample count, not a textbook symbol; `W, b` never defines `W` (weights) or `b` (biases, unmentioned elsewhere); truncating biases `Fig. 1` downward by ~0.05 percentage points; and [phone.png](packet/phone.png) shows no visual above the fold.
    - **Suggested rewrite:** Leave `SYMBOL` blank for `"the strangers' digits"`, write `"W (weights), b (biases)"`, round `Fig. 1` normally to one decimal, and place the `7 / 6→9` visual card right below `Your goal:` on mobile.
