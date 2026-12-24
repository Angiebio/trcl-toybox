# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to train a two-factor recommender on partial cat-toy ratings, test its predictions against six held-out ratings, verify that rotating all taste vectors leaves predictions unchanged, and warm up a cold-start kitten by adding ratings—and while a bold "Your goal" banner appears above the fold on desktop and mobile, it misleads newcomers by telling *them* to guess ratings rather than train and audit a model.

1. **P1 must fix**
- **Quoted text:** `"Nova hasn't rated anything, so no nudge ever touches her numbers. Her guesses come from her random start and nothing else."`
- **Why it's a problem:** Only Nova's *numbers* ($p_{\text{Nova}}$) stay at her random start; each *guess* $p_{\text{Nova}} \cdot q_t$ also uses a **trained** toy vector $q_t$. Random vectors in $[0.1, 1]^2$ only dot to $[0.02, 2.00]$, never the science section's `−0.37 to 3.08 paws`; training pushes toy coordinates below `0` and above `1`, visibly moving Nova's guesses during training and contradicting `"and nothing else."`
- **Suggested rewrite:** `"Nova hasn't rated anything, so her two numbers stay stuck at her random start while the toys' numbers train. Multiplying her random numbers by the trained toys gave guesses from −0.37 to 3.08 paws across 200 starts, saying nothing about her."` (Update `"Her guesses come from her random start alone"` in the Nova panel and science notes to match.)

2. **P1 must fix**
- **Quoted text:** `"Your goal: guess which toys each cat will like from the ratings it already gave, then check your guesses against ratings we hid."` / `"From the paws they gave, guess the rest. Then check."`
- **Why it's a problem:** Newcomers are told *they* will enter and check guesses beside a `FILL IN THE BLANK` card that looks clickable, yet learners never input guesses (only Nova's real ratings), and `"Your guesses"` later means model output. Worse, that 3×3 card marks **Luna's bag** and **Mochi's feather** with dashed `?` boxes—reserved in the grid below for sealed ratings—though both are uncheckable "never tried" (`·`) cells with no hidden rating (and `feather` has only one rating shown).
- **Suggested rewrite:** `"Your goal: train a recommender to guess which toys each cat will like, check its guesses against six sealed ratings, spin its hidden numbers, and warm up a new kitten."` Show `Siggy, Mochi, Pepper` × `laser, mouse, box` in `FILL IN THE BLANK` (`?` on sealed cells, `·` on `Siggy's box`), captioned: `"Can arithmetic fill the blanks and match the '?' ratings we hid?"`

3. **P1 must fix**
- **Quoted text:** `"Trained: 300 rounds, practice miss 0.14 paws. Open the envelope to check."` / `"Train a model yourself (press Train), then open the envelope."` / `"On a trained model, turn the tastes by at least 90 degrees either way."`
- **Why it's a problem:** During the tour, `Try this` and `More to try` stay visible demanding `Turn the tastes`, `Rounds`, and `New start` while progressive disclosure hides all three controls. Meanwhile, on a tour-trained model, the bench prompts `"Open the envelope to check"` and relabels `Train` to `"Train again"`, yet opening the envelope silently leaves `beat it` unchecked.
- **Suggested rewrite:** Keep all controls visible (or add `"In the tour? Click Skip to free play for all controls"` above `Try this`), change `(press Train)` to `(press Train or Train again)`, and on tour-trained runs display: `"The tour trained this run—press Train again yourself, then open the envelope."`

4. **P2 should fix**
- **Quoted text:** `"Fig. 2. Every cat (dots) and toy (squares) placed by its two hidden numbers, the first across and the second up."`
- **Why it's a problem:** Calling a joint user–item scatter plot a `"map"` invites the misconception that closeness between a cat dot and toy square means a high rating. Under a dot product, a toy farther out in the same direction from $(0,0)$ beats one sitting right on the cat's dot—essential before word2vec in Toy 3.5.
- **Suggested rewrite:** Append to `Fig. 2`: `"A high guess doesn't mean a dot sits near a square—it means both arrows point roughly the same way from zero and reach far out."`

5. **P2 should fix**
- **Quoted text:** `"1 to 5 paws."` / `"Give Nova a 5 for the feather and a 5 for the box, toys my friends never love together. What does she get for the tunnel?"`
- **Why it's a problem:** On a `"1 to 5 paws"` scale, Biscuit's laser is guessed at `0.3` and Nova (`feather=5, box=5`) gets `>5` for `tunnel` because a bare dot product lacks a 1–5 "squeeze" (activation/clipping) and user/item biases. Non-CS learners may treat out-of-range scores as bugs or assume liking two genres inherently predicts >5/5 everywhere.
- **Suggested rewrite:** Add to the legend: `"A dot product has no 1–5 'squeeze,' so guesses can dip below 1 (Biscuit's 0.3) or pass 5."` Append to `More to try` #3: `"Why does tunnel pass 5? (Without per-cat averages, two strong tastes add up.)"`

6. **P2 should fix**
- **Quoted text:** `"To beat, there's a simple yardstick: guess each toy's average rating. It misses the sealed ratings by 1.20 paws, typically."`
- **Why it's a problem:** `"Miss"` (RMSE) is undefined in the main lesson; averaging the six sealed errors by hand gives `1.08` paws, not `1.20`. Also, `"typically"` makes a fixed constant sound random, and `"average rating"` omits `"training"`.
- **Suggested rewrite:** Define `"practice miss"` in Step 3 as `"the root-mean-square gap per rating"`, and write in Step 4: `"guess each toy's average training rating; its root-mean-square miss on the six sealed ratings is 1.20 paws."`

7. **P2 should fix**
- **Quoted text:** `"Press Step to watch one nudge: the line under the grid says the guess before and after. Then press Train and watch the practice miss (Fig. 3) fall."`
- **Why it's a problem:** Pressing `Train` in Step 1 leaves the model converged at round 300 (`miss 0.14`) in Step 3, so `Step` barely moves any guess. Also, text cites `Fig. 2` and `(Fig. 3)` with no `Fig. 1`.
- **Suggested rewrite:** Reset to round 0 entering Step 3 (or say `"Press New start, then Step"`), and number the grid `Fig. 1` or drop figure numbers.

8. **P2 should fix**
- **Quoted text:** `"with data including renters' ages, genders and ZIP codes. After questions from the U.S. Federal Trade Commission and a lawsuit, Netflix dropped it in March 2010."`
- **Why it's a problem:** Law, policy, and health students may infer privacy failed only when demographics were added—missing that ratings alone re-identify people, while `Narayanan and Shmatikov (2008)` sits unexplained in `Read more`.
- **Suggested rewrite:** `"Even plain ratings aren't anonymous: Narayanan and Shmatikov (2008) showed a few movie ratings alone unmask renters in the first Prize dataset. When Netflix planned a 2009 sequel adding ages, genders, and ZIP codes, an FTC inquiry and lawsuit forced its cancellation in March 2010."`

9. **P3 nice to have**
- **Quoted text:** `"the ratings grid | R (cats × toys)"` / `"turning the tastes | pcR, qtR | the factors are identifiable only up to a rotation"` / `"minimize Σ over known (c, t) of (rct − pc · qt)² + λ(‖pc‖² + ‖qt‖²)"` / `"research/toy-12.6-3.4-facts.md"`
- **Why it's a problem:** The table reuses `R` for two matrices; `λ(‖pc‖² + ‖qt‖²)` lacks brackets inside `Σ`; `"up to a rotation"` omits mirror flips ($\det = -1$) that turning cannot undo across starts; and `research/toy-12.6-3.4-facts.md` leaks a raw path.
- **Suggested rewrite:** Use `pcT, qtT` and `"up to an orthogonal transformation (rotation or mirror flip)"`, bracket `[(rct − pc · qt)² + λ(‖pc‖² + ‖qt‖²)]`, and link `"Fact packet (GitHub)"`.
