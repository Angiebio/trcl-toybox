# technical · gemini-4-carbon-high via agy

**Goal:** In one sentence, the learner is meant to test a single overfitting neural network against a majority vote of 25 bootstrapped networks across multiple worlds and model types to discover when voting reduces errors on unseen data—and when sample luck or shared model bias defeats it—culminating in finding a 12–13 split vote, a test point where the litter beats the lone network, and a world where the litter loses. A newcomer sees the broad question immediately at the top of desktop and phone screens, but not early enough in usable terms: the hero directs them to tick `"Show new things"` (hidden far below the fold) before explaining what `"notes"`, `"things"`, or `"worlds"` mean, while the three concrete targets sit several screens down.

1. **P1 (must fix) — Step 6 omits its straight-line explanation and shows bendy-kitten scores under `"Straight-line kittens"`**
   - **Quoted text:** `"Step 6 of 7 · Siggy says / Straight-line kittens / My lone kitten gets 24 of 200 new things wrong; the litter of 25, 19. The litter wins by 5. / Switch to “Straight-line kittens” and look at the mistakes. Then switch back."`
   - **Why it's a problem:** Step 6's core lesson from the AI guide (why straight lines fail on a circle and why voting cannot cure a shared blind spot) is missing on entry. Pairing `"Straight-line kittens"` with unlabeled bendy scores (`24` vs. `19`) tells unclicked readers that straight lines win; `"Then switch back"` erases any dynamic straight-line copy again; and the `KITTENS` toggle sits off-screen below five other control sections.
   - **Suggested rewrite:** `"With bendy kittens, the litter won (19 mistakes vs. 24). Now try straight-line kittens: no single line can go round the middle, so every kitten shares that blind spot—and voting can't fix a blind spot everyone shares. Scroll to KITTENS, switch to “Straight-line kittens” to compare mistakes, then switch back."`

2. **P1 (must fix) — Flawed statistics explaining why straight-line voting fails (base rate vs. `"coin flip"`, Hansen & Salamon 1990, and `"stable"` vs. `"unsteady"` contradiction)**
   - **Quoted text:** `"The straight-line kittens here get about 46% of new things wrong, hardly better than chance, which is why their vote goes nowhere."` (Also: `"barely better than a coin flip"`; `"a stable, high-bias learner (logistic regression)"` vs. `"On a round border, the best line is itself unsteady"`.)
   - **Why it's a problem:** First, the radius-0.3 circle covers $\pi(0.3)^2 \approx 28.3\%$ of the unit square (~72% of test points are *not* toys). Predicting `"not a toy"` everywhere—a valid linear classifier—gets ~28% wrong, not `"nearly half"`; 46% error is much *worse* than majority-class guessing, not `"better than chance"` (a serious biostatistics misconception for healthcare students). Second, under Hansen & Salamon's (1990) *independent-error* assumption, 25 voters at 46% error (54% accuracy) would cut error from 46% to **34.4%**; voting stalls because errors are *heavily correlated* (shared bias), not because 46% is near 50%. Third, calling straight kittens `"stable"` in the glossary contradicts calling them `"unsteady"` later (on a symmetric circle, slope direction has zero true signal and swings with noise).
   - **Suggested rewrite:** `"Each straight kitten makes correlated mistakes: no half-plane—and no majority vote of lines slicing across the map—can enclose a round island. Voting cuts random wobble when errors are independent; it cannot fix shared underfitting (high statistical bias), even when noise swings individual lines around."`

3. **P1 (must fix) — Prompts direct learners to two nonexistent UI controls: `"Show the real border"` and `"The map shows"`**
   - **Quoted text:** `"(Switch “The map shows” to see each one's rings.)"` and `"Tick “Show the real border”. Which notes are labeled wrong?"`
   - **Why it's a problem:** `"The map shows the litter of 25's vote..."` is a static caption below the x-axis (switching views appears tied to unstyled rows in `MISTAKES`), and `"Show the real border"` does not exist anywhere in the controls or legend.
   - **Suggested rewrite:** Add a `"Show the real border"` checkbox (with legend swatch) and an explicit view toggle, or match actual controls: `"(Click “My lone kitten” or “The litter of 25” in the MISTAKES table to compare rings.)"` and remove `"Show the real border"` until built.

4. **P1 (must fix) — Copy-pasted keyboard instructions describe an eraser and point-editing tools from another toy**
   - **Quoted text:** `"Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor..."`
   - **Why it's a problem:** This toy has no eraser or point-editing task; Challenges 1 and 2 require probing vote splits and tapping test dots. Inherited boilerplate misleads readers and leaves keyboard users without challenge controls.
   - **Suggested rewrite:** `"Keyboard: arrow keys move the probe (Shift for small steps); Enter asks the litter's vote there or inspects the nearest new thing."` (Unbind inherited point-mutation keys.)

5. **P2 (should fix) — Vote share risks being misread as calibrated probability, and `Fig. 1` misdescribes lone-kitten view**
   - **Quoted text:** `"Fig. 1. Siggy's map. The wash is the verdict in view: orange says toy, lilac says not a toy, deeper where the litter agrees, paler where it's split."`
   - **Why it's a problem:** In lone-kitten view, shading reflects one network's continuous output (`a - 0.5`), not a litter split. Also, the AI guide's caveat (`"17 of 25 kittens saying toy is not a 68% chance"`) is absent from the page; medicine, law, and policy learners routinely mistake deep-orange consensus (like World 17's mislabeled bottom-right corner, where true toy probability is 0%) for calibrated probability.
   - **Suggested rewrite:** `"Fig. 1. Orange predicts toy, lilac not a toy—deeper where the lone kitten's score is stronger or more kittens agree. Vote share isn't a probability: near wrong notes, most kittens can agree and still be wrong."`

6. **P2 (should fix) — `"What just happened"` contradicts World 17's table, where the litter fits every noisy note (`0` wrong) and the lone kitten misses `1`**
   - **Quoted text:** `"One kitten, a small neural network, learned from all forty notes and bent its border to fit every one, including the notes that were wrong."`
   - **Why it's a problem:** Directly above, World 17's table shows `My lone kitten: 1` note wrong versus `The litter of 25: 0` (the litter swallows the bottom-right wrong notes too). Saying `"every one"` contradicts `1`, and `0` vs. `1` on `NOTES` suggests bagging wins by fitting noisy training labels *tighter*.
   - **Suggested rewrite:** Change `"every one"` to `"almost every one"`, and choose a default tour world where the litter makes *more* `NOTES` mistakes than the lone kitten (ignoring wrong labels) while making *fewer* `NEW THINGS` mistakes.

7. **P2 (should fix) — Main prose credits diversity solely to bootstrap handfuls, hiding that `bendyKitten` also varies random initial weights**
   - **Quoted text:** `"A litter of kittens each learned from a bootstrap handful... Each one wobbled in its own places"` and `"Same notes, different handfuls"`
   - **Why it's a problem:** `bendyKitten(mine, { ...opts, seed: seed * 101 + k })` varies *both* handfuls and initial weights. Crediting bootstrap subsampling alone obscures why modern deep ensembles usually keep 100% of data and vary only random seeds (networks disagree without losing 37% of data).
   - **Suggested rewrite:** `"Each bendy kitten got its own bootstrap handful and random starting weights, so each wobbled in different places"` (and `"Same notes, new handfuls and starting weights"`).

8. **P2 (should fix) — Opening screen tells newcomers to tick a hidden checkbox before defining `"notes"`, `"things"`, or `"worlds"`**
   - **Quoted text:** `"Start by ticking “Show new things” to see how one kitten does on things it has never seen. ... Start / Playing together? Before each new world..."`
   - **Why it's a problem:** `"Show new things"` sits far below the fold on desktop and phone while competing with `Start`, and non-CS newcomers meet `"40 notes"`, `"new things"`, and `"new world"` before learning what is being sorted (toys by size and wiggle).
   - **Suggested rewrite:** Ground the story in the hero (`"Siggy took 40 notes on which objects make fun toys—by size and wiggle—with a few wrong labels."`), let `Start` scroll to Step 1, and keep `"Tick 'Show new things'"` inside Step 1.

9. **P2 (should fix) — Legend omits the active purple border and purple test dots, and misstates boundary tie-breaking**
   - **Quoted text:** `"a toy / not a toy / a mistake (wrong side, or right on the line) / a kitten's border / the lone kitten's / a new thing"`
   - **Why it's a problem:** The primary dark-purple verdict border has no legend entry; `"a new thing"` shows only an orange dot though ~72% of test dots are purple; and `says: (x) => sc(x) > 0` returns `false` at `sc(x) === 0`, so a `c = 0` point `"right on the line"` is *not* counted as a mistake.
   - **Suggested rewrite:** Add the dark-purple line (`"border in view"`), show orange and purple dots for `"a new thing (toy / not a toy)"`, and shorten the ring label to `"a mistake"`.

10. **P2 (should fix) — Challenge tracker ignores discoveries made during Step 5**
    - **Quoted text:** `"They count from the tour's last step on, or in free play, and stay ticked once found."`
    - **Why it's a problem:** Step 5 prompts learners in World 17 to press `"New world"`; their first click hits World 18 (a loss), yet Challenge 3 ignores it because they have not reached Step 7.
    - **Suggested rewrite:** `"They count once the bendy litter of 25 has voted, and stay ticked once found."` (Count discoveries from Step 3 onward.)

11. **P3 (nice to have) — Hero `"×5"` badge obscures that the litter is 25 (and exceeds real cat biology)**
    - **Quoted text:** `"OR A LITTER / ×5 / each from its own handful, then a vote"`
    - **Why it's a problem:** Five kitten icons plus `"×5"` reads as `"5 kittens"` before 25 is ever mentioned—and cat-savvy families know domestic litters average 3–5 kittens (Guinness record: 19, never 25).
    - **Suggested rewrite:** `"OR A LITTER OF 25 (five litters' worth!) — each from its own handful, then a vote"`.
