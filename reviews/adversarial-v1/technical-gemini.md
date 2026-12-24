# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to make a neural-network digit reader misclassify handwritten digits—and reach at least 90% confidence in a wrong answer—using as few square edits as possible, then compare that manual search with a one-step gradient push across all squares. Newcomers see the `Your goal:` banner immediately at the top on desktop and mobile, but `"Toy 1.9"` and `"make it sure"` (`≥90%`) go undefined there, and on phones the playable grid sits off-screen below two static example grids that look tappable.

1. **P1 (must fix)**
   - **Quote:** `"Show the 64 numbers, then tap a square that already reads 15 or 16. What happens on the first tap? (It's already full, so it goes straight to blank.)"`
   - **Why it's a problem:** In `fool.js`, `tap(value, original)` deduplicates `[original, 16, 0]` by exact equality. Only `16` jumps to `0` on tap one; `15` builds `[15, 16, 0]`, so tap one sets it to `16` and marks it changed.
   - **Suggested rewrite:** `"Show the 64 numbers, then tap a square that already reads 16. What happens on the first tap? (It's already full, so it goes straight to blank—whereas 15 steps up to 16 first.)"`

2. **P1 (must fix)**
   - **Quote:** `"The push moved 46 of the 64 squares, each by 3 levels (a square already at 0 or 16 can't go further that way)."`
   - **Why it's a problem:** `push()` clamps `c + eps * Math.sign(g[i])` to `[0, 16]`. Squares starting 1–2 levels from `0` or `16` and pushed into that boundary count as moved, yet change by only 1–2 levels. In Step 6's view, 18 squares (`64 - 46`) are unchanged, yet 21 squares are white (`0`), proving at least three moved squares clipped early; larger pushes clip many more.
   - **Suggested rewrite:** `"The push moved 46 of the 64 squares, each by up to 3 levels (squares at or near 0 or 16 stop at the boundary)."`

3. **P1 (must fix)**
   - **Quote:** `"Make the reader read any of the twenty digits as a different digit."` / `"You made adversarial examples."`
   - **Why it's a problem:** An adversarial example must preserve the human-recognizable digit while flipping the model's prediction. Because `verdict()` checks only `r.guess !== digit` and Tasks 1–2 cap no edits, changing 25 squares to redraw a `1` as an obvious `8` shows `"Fooled"`, ticks Tasks 1–2, and announces `"You made adversarial examples"` when the reader actually read the new `8` rightly. Even 1–3 edits on an 8×8 grid can change the digit for humans, which the text never states disqualifies an adversarial example.
   - **Suggested rewrite:** `"Make the reader read any of the twenty digits as a different digit using 4 squares or fewer (while a person still sees the original digit)."` In *What just happened*: `"Whenever your edit stayed small enough that a person still read the original digit—not a redrawn one—you made an adversarial example."`

4. **P1 (must fix)**
   - **Quote:** `"But it adds up its 64 squares with fixed pulls, so a change in the right square, in the right direction, can tip the sums toward another digit."`
   - **Why it's a problem:** Toy 1.9's reader has 32 hidden ReLU neurons (`fool.js`), not fixed direct pulls from 64 inputs to 10 digit sums. Edits switch hidden ReLUs on and off (`h > 0`), changing each square's effect. Saying it adds up 64 squares with fixed pulls builds a linear-model misconception learners must later unlearn.
   - **Suggested rewrite:** `"Its weights are fixed after training, and wherever the same hidden neurons stay active it behaves locally like weighted sums—so nudging sensitive squares tips the final scores toward another digit."`

5. **P2 (should fix)**
   - **Quote:** `"On big photos the same trick can be invisible. Here, with only 64 squares, it can't be."`
   - **Why it's a problem:** Three paragraphs earlier, *More to try* notes a 1-level push fools borderline digits (`3 · 1st`, `6 · 2nd`, `9 · 2nd`) and asks `"can you see a difference at all?"`—contradicting `"it can't be"` (and Step 6's `"have to be big enough to see"`). Visibility here also comes from huge blocks on white paper and 17-step shading (`1/16 ≈ 6%` vs. `1/255` masked by photo texture), not dimensionality alone.
   - **Suggested rewrite:** `"On big photos the same trick can be invisible. Here—with 64 large blocks on white paper and only 16 ink levels—most fooling edits show clearly, though a 1-level push on a borderline digit nearly hides."`

6. **P2 (should fix)**
   - **Quote:** `"Your goal: change as few squares of a handwritten digit as you can until the digit reader from Toy 1.9 reads it wrong, then make it sure of the wrong answer."` / `"You'll hunt for them by hand, a square at a time, then watch the gradient find one in a single step. Press Start, then tap a square."`
   - **Why it's a problem:** Non-CS newcomers meet `"Toy 1.9"` unlinked/unexplained, `"the gradient"` cold before playing, `"shares"` unexplained until Step 3, and `"make it sure"` never defined as `≥90%` in the hero, example card, or *any* of the 7 tour steps. On phones, `"tap a square"` sits right above the static `ONE SQUARE CAN DO IT` grids while the live grid is off-screen.
   - **Suggested rewrite:** `"Your goal: change as few squares of a handwritten digit as you can until our neural-network reader (from Toy 1.9) guesses wrong—and gives that wrong guess a score ('share') of 90% or more."` / `"Hunt by hand first, then try a one-step math shortcut ('the push'). Press Start to jump to the live digit."`

7. **P2 (should fix)**
   - **Quote:** `"Only your own taps count: the tour never changes a square for you, and “Show me the fewest” doesn't count."` / `"The record panel shows each digit's number."`
   - **Why it's a problem:** In Step 6, `"Fooled: it reads 8"` sits right above an unticked `fooled · 0 of 3`, yet *Try this* omits that pushes don't tick rows and `"Show me the fewest"` blocks ticks until `Start over`. While `The push` is active, `"the record panel"` vanishes from the page, `[Your squares] [The push]` sits buried under `THE PUSH`, and `Show the change` falls below the desktop fold.
   - **Suggested rewrite:** Move `[Your squares] [The push]` above `PICK A DIGIT`, show each digit's record on its tile, and write: `"Only your own taps count: pushes don't tick rows, and after 'Show me the fewest' press Start over (or switch digits) first."`

8. **P2 (should fix)**
   - **Quote:** `"Christian Szegedy and colleagues (2014) found changes made for one network often fooled others, though much less often when the other network learned from different examples."`
   - **Why it's a problem:** Policy, law, and medical readers may infer private training sets block transfer attacks. Szegedy's low rate held only for minimum-distortion edits hugging one model's boundary; firmer steps (like FGSM) transfer widely across disjoint datasets and architectures.
   - **Suggested rewrite:** `"Christian Szegedy and colleagues (2014) found barely-over-the-line edits transferred less when another network trained on different examples—but firmer pushes often fool other models even across different datasets and architectures."`

9. **P2 (should fix)**
   - **Quote:** `"The gradient knows where to push, because it's exactly the sensitivity of the reader's mistake to each square."` / `"blame"` / `"Whether a share can be trusted as a chance of being right is a separate question (calibration), and pushed inputs are exactly where it fails."`
   - **Why it's a problem:** On a >99%-right digit, `"mistake"` sounds like zero; `"loss"` goes undefined, and `"blame"` is listed under `ON THE BENCH` without appearing on the bench UI. Also, `"how the sums came out"` hides softmax's exponential amplification, and in-distribution calibration cannot cure off-distribution adversarial overconfidence.
   - **Suggested rewrite:** Replace `blame` in `ON THE BENCH` with `the push's direction` (defining `loss` as penalty for remaining doubt on the true digit), note softmax *exponentiates* sums, and write: `"Calibration tests shares on ordinary inputs; adversarial pushes leave ordinary inputs behind, where even well-calibrated readers are sure and wrong."`

10. **P3 (nice to have)**
    - **Quote:** `"The first tap fills a square with ink, the second makes it blank paper, the third puts it back."` / `"there's exactly one single-square change, out of 84, that makes the reader say 3."`
    - **Why it's a problem:** Blank (`0`) squares—over half the grid—reset on the *second* tap (`0 → 16 → 0`); tap three re-inks them. Next step, `"out of 84"` puzzles readers expecting `64` or `128` (`128` minus 44 boundary squares already at `0` or `16`).
    - **Suggested rewrite:** `"Each tap cycles full ink, blank paper, and original ink (skipping its starting level, so blank squares toggle in two taps)."` And: `"out of 84 possible single-square moves (blank squares can only add ink),"`
