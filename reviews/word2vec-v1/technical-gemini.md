# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to train a 2D word2vec map on Siggy's 30-line diary so words sharing verbal company cluster together, then steer a made-up word (“blorp”) into three groups (meals, play, naps) solely by choosing its sentences. A newcomer sees this goal immediately above the fold on desktop and mobile, though early UI friction obscures when and where to act on it (Findings 3 and 7).

1. **P1 (must fix)**
- **Quoted text:** `"Here the three groups end up as three spokes in a fan, and every word in a spoke points almost exactly the same way (a cosine that prints as 1.000)."` and `"It's 1 for the same direction, 0 for square on and −1 for opposite."`
- **Why it's a problem:** In the `after training` preview and `pass 200` (`random start no. 1`) map, all 21 words sit in the left half-plane (`x < 0`), the right half is empty, and all seven `naps` words collapse onto one tiny green triangle near `(0, 0)`—visually touching `blorp` and pointing (~`170°`) right between `meals` (~`124°`) and `play` (~`229°`). Without a bias term, `k = 5` negative sampling spends one dimension pushing word vectors opposite context vectors, leaving one axis to stack groups top, middle, and bottom. In Step 4 (`Pick “ate”`), `"ate"` therefore scores ~`+0.6`–`0.7` cosine with `naps` despite zero shared company. Also, `"square on"` means *head-on* in US English, not `90°`.
- **Suggested rewrite:** `"With five negative pushes per real pair and no bias term, one dimension pushes word arrows opposite hollow company arrows, leaving mainly one axis to stack groups top, middle and bottom—pulling all three to one side, shrinking the middle group near the center, and leaving its angle fairly close (cosine around 0.6) to the outer two."` In Step 4, replace `"0 for square on"` with `"0 at a right angle (90°)"`.

2. **P1 (must fix)**
- **Quoted text:** `"SIGGY'S DIARY · 30 lines; grey words are left out"` followed by `"Iatethetuna"`, `"Iatethesalmon"`, `"Iatethechicken"`.
- **Why it's a problem:** Diary word elements use CSS spacing without literal space characters in the DOM, breaking screen readers (`"Isleptonthesofaandinthesunbeam"`), copy-paste, and find-in-page.
- **Suggested rewrite:** Insert `" "` text nodes between word spans so rendered lines read `"I ate the tuna"`.

3. **P1 (must fix)**
- **Quoted text:** `"Make blorp a meal word, then a play word, then a nap word. Add lines with the buttons below, press Play, and watch the tracker under the map."`
- **Why it's a problem:** Line buttons append rather than replace, and neither Step 6 nor *Try this* tells learners to click `Clear blorp's lines` between jobs. Adding `chased` after `ate` pulls `blorp` between `meals` and `play`—straight through `naps` (~`170°`), failing both `play` (nearest neighbours are naps) and `naps` (no nap line). Meanwhile, `BLORP'S LINES` is buried below two technical tables, off-screen in Step 6 on desktop and far below `Play` on mobile.
- **Suggested rewrite:** Move `BLORP'S LINES` directly under the Step 6 card and write: `"Make blorp a meal word, then clear its lines for a play word, then clear again for a nap word (ticked finds stay saved)."`

4. **P1 (must fix)**
- **Quoted text:** `"Your goal: train a map of the words in Siggy's diary, then give a made-up word, “blorp”, a meaning just by choosing the company it keeps."` and `"Give blorp three meanings. Blorp is a made-up word, so the only thing it can mean is the company you give it."`
- **Why it's a problem:** Both main headlines equate co-occurrence with meaning, directly contradicting *Company, not meaning* (`"In this toy it plainly doesn't: the map has never seen a fish"`). Non-CS grad students who skip the bottom notes leave with the exact `"distribution = understanding"` misconception the toy warns against.
- **Suggested rewrite:** Goal: `"...then make the map treat a made-up word, “blorp”, like food, a toy or a bed—just by choosing the company it keeps."` Challenge: `"Give blorp three roles on the map. Blorp has no meaning—all the map sees is the company you give it."`

5. **P2 (should fix)**
- **Quoted text:** `"The first term wants the real pair's score near 1; the others want each random pair's score near 0. It's a logistic regression that tells real neighbours from random words"`
- **Why it's a problem:** Learners easily mistake `σ(v′c · vw)` for co-occurrence probability and expect trained real pairs in `THE LAST NUDGE` to reach `1`. Because `k = 5` noise draws pick blindly—sometimes hitting real neighbours—1-count real pairs like `(ate, salmon)` receive ~2.1 pushes toward `0` per pull toward `1`, converging near `0.3–0.5` (`PMI − log k`), below their `0.5` start.
- **Suggested rewrite:** `"Each nudge pulls the real pair toward 1 and pushes up to five random draws toward 0. Because random draws outnumber real pairs five to one—and sometimes hit real neighbours—trained real pairs settle around 0.3–0.5 while unrelated pairs drop near 0. It scores 'real pair versus five noise draws', not co-occurrence probability."`

6. **P2 (should fix)**
- **Quoted text:** `"takes one small step that tries to raise the real pair's score (one word's solid arrow times the other's hollow arrow, squashed into 0 to 1)"` and `"THE LAST NUDGE · scores before and after (sigmoid of word · company)"`
- **Why it's a problem:** Step 3 dives into SGD mechanics before Steps 4–5 teach how to read map angles and rotation. It leaves `"arrow times arrow"` undefined, mismatches tour terms (`"neighbor"`, `"squashed into 0 to 1"`) against UI labels (`"company"`, `"sigmoid"`, `"·"`), and never explains the 40× magnified green move arrow documented only in the AI guide.
- **Suggested rewrite:** Move Step 3 after Steps 4–5 and write: `"Multiply how much the word's solid arrow aligns with the other's hollow 'company' arrow (word · company), then squash that into 0 to 1 (a sigmoid). The green arrow magnifies the word's move 40×."`

7. **P2 (should fix)**
- **Quoted text:** `"Start"` and `"Playing together? One of you writes blorp's lines and guesses where it'll land; the other presses Play."`
- **Why it's a problem:** `Start` sits above an already-open Step 1 requesting an off-screen `Play` button, while `"Playing together?"` sends pairs to write `blorp`'s lines before Step 6 unlocks credit (`"jobs count from its last step on, or in free play"`).
- **Suggested rewrite:** Relabel `Start` as `"Jump to map"` (scrolling map and `Play` into view) and write: `"Playing together? Finish the tour—or click Free play—so finds count: one picks blorp's lines and guesses; the other presses Play."`

8. **P2 (should fix)**
- **Quoted text:** `"Nobody's used it yet, so it sits at the very middle of the map with no direction at all."` and `"word2vec is a shallow network: no hidden layer with a bend in it, just a lookup table of vectors feeding a logistic score."`
- **Why it's a problem:** Untrained word2vec input vectors (and `start()`) initialize randomly, never at `(0, 0)` (all-zero vectors freeze gradients). Also, `"no hidden layer with a bend in it"` reads as "no hidden layer" with undefined `"bend"`, clashing with Aggarwal §3.6's linear-hidden-layer diagram.
- **Suggested rewrite:** `"We parked blorp at the middle so you can watch company pull it."` and `"word2vec is a shallow network: one linear hidden layer (no curved activation—one-hot input acts like a table lookup) feeding a logistic score."`

9. **P3 (nice to have)**
- **Quoted text:** `"The step this toy takes is the gradient of that, times a step size of 0.05: the code below, line for line."`, `"...factorizing a table of how much more often word pairs appear together than chance would predict, shifted by log k."`, and `"which words stand near each other in a line, up to two places apart. I leave out little words like “I”, “the” and “in”"`
- **Why it's a problem:** `pass()` drops `r === c` draws without redrawing (<5 negatives on ~24% of steps) and `nudge()` mutates `m.ctx[o]` in place (altering ~42% of steps with duplicate noise words). Shifting by `log k` requires a *log*-ratio (PMI) and enough dimensions. Finally, Step 2 states `"two places apart"` before removing grey stop words, making `"I curled up in the basket"` look three apart.
- **Suggested rewrite:** Say `"follows word2vec's in-place update on that objective (skipping draws hitting c)"`, `"given enough dimensions, factorizing the log-ratio of co-occurrence versus chance (PMI), shifted by log k"`, and in Step 2 remove grey words *before* counting two places apart.
