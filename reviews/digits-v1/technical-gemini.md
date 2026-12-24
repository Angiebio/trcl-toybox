# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to hand-draw every digit from 0 to 9 so a tiny pre-trained neural network classifies each one correctly (and optionally fool it three times) while discovering how preprocessing, 8×8 pooling, hidden neurons, and softmax turn strokes into guesses—and while a newcomer sees this goal immediately in bold at the top of the first screen on desktop and phone, they do not see early enough that drawings only count after pre-selecting `Your digit` under a pad that sits below the fold on mobile.

1. **P1**
   **Quoted text:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."`
   **Why it's a problem:** Shown beside `Start` above the fold on desktop and mobile, this Toy 1.1 leftover sends pairs (such as a grandpa and teen) hunting for a nonexistent slider and names Siggy rather than the reader as the predictor.
   **Suggested rewrite:** `"Playing together? One of you draws a digit; the other guesses what the reader will say before you lift the pen."`

2. **P1**
   **Quoted text:** `"Softmax makes the shares: each score s is raised to es, and each result is divided by their total, so the shares are positive and add up to 1."`
   **Why it's a problem:** Even rendered as $e^s$, saying "each score $s$ is raised to $e^s$" mathematically describes $s^{(e^s)}$ (which isn't positive or real for negative scores). Softmax raises Euler's constant $e \approx 2.718$ to the power $s$, and non-CS readers aren't told what $e$ is.
   **Suggested rewrite:** `"Softmax makes the shares: for each score s, it computes eˢ (Euler's constant e ≈ 2.718 raised to the power s), then divides each result by the sum of all ten so the shares are positive and add up to 1."`

3. **P1**
   **Quoted text:** `"It squints: it adds up the ink in each 4-by-4 block of squares (the darker lines on the pad) and gets 64 numbers, each from 0 to 16."` / `"Fig. 1. The ink in each 4-by-4 block of the pad, counted: 0 is empty paper, 16 is a block full of ink."`
   **Why it's a problem:** With `"Size and center"` ON by default during Steps 1–4, `eye.js` stretches and centers strokes into Fig. 2 *before* counting blocks. When a learner follows Step 2 (`"Draw slowly and watch the 8-by-8 grid fill in"`), a small corner stroke jumps to the middle of the 8×8 grid and shifts dynamically as they draw—contradicting the pad's darker grid lines three steps before Step 5 reveals preprocessing was active.
   **Suggested rewrite:** Step 2: `"First I size and center your drawing to match the paper forms (Step 5 shows how). Then the reader squints: it splits that tidied image into an 8-by-8 grid of 4-by-4 blocks and counts each block's ink, 0 to 16."` Fig. 1: `"Fig. 1. Ink per 4-by-4 block—counted from the tidied image in Fig. 2 when sizing is on, or directly from the pad's darker grid lines when sizing is off (0 to 16)."`

4. **P1**
   **Quoted text:** `"WHAT IT SEES · 64 numbers, one per block (the inputs, x)"` and `"the 64 squares, 0 to 16 | x | the input features (pixel values)"` above `"hⱼ = max(0, wⱼ·x + bⱼ)"`
   **Why it's a problem:** In `reader.js`, `x` is `counts / 16` ($0$ to $1$). Plugging $x \in [0, 16]$ into $w_j \cdot x + b_j$ scales weighted sums $16\times$ too high relative to the learned bias $b_j$. Row 1 also labels spatial sizing `"normalization"` while omitting actual $[0, 1]$ feature scaling.
   **Suggested rewrite:** Heading: `"WHAT IT SEES · 64 block counts, 0 to 16 (divided by 16 to make the inputs, x)"`. Table row 1 textbook column: `"preprocessing (spatial registration)"`; row 2: `"the 64 counts divided by 16 (0 to 1) | x | normalized input features (pixel values)"`.

5. **P1**
   **Quoted text:** `"Your goal: draw every digit, 0 to 9, so the reader reads it right."` / `"Draw any digit, 0 to 9, big enough to fill the box."` / `"Your digit 0 1 2 3 4 5 6 7 8 9 0 of 10"`
   **Why it's a problem:** Learners draw correctly read digits throughout Steps 1–6 (or skip the tour) yet stay stuck at `0 of 10` because ticks register only on stroke end *while* a `"Your digit"` button is pre-selected (with $\ge 40$ raw ink squares)—a rule withheld until Step 7. `"Your digit"` looks like a passive progress bar rather than a required pre-selector, and clicking `[7]` *after* drawing a `7` awards nothing.
   **Suggested rewrite:** Relabel `"Your digit"` to `"Target digit (pick first):"` and show `"Pick a target digit below to earn ticks"` under `"Reads it as …"` whenever none is selected. Step 1: `"Pick a target digit below the pad (or doodle freely), draw it big enough to fill the box, and check what it reads."`

6. **P2**
   **Quoted text:** `"A share is a score for how well your ink matches each digit, not the chance it's right."`
   **Why it's a problem:** This conflates raw logits (`scores`) with relative softmax `shares`: even when every digit scores poorly (negative logits) on a drawn heart, softmax forces shares to total 100%, giving the least-negative digit >75% despite poor matching everywhere. Further, in Aggarwal §1.3.2, softmax outputs *are* modeled class probabilities—conditioned on the closed-world assumption that the input is a form-like digit.
   **Suggested rewrite:** `"A share is how softmax splits 100% across 0–9 by comparing their raw scores. Because all 100% must go to those ten digits, even a doodle can hand one digit a huge share—so a high share isn't a promise it's right."`

7. **P2**
   **Quoted text:** `"Between the 64 squares and the ten shares sit 32 hidden neurons. Each is a neuron like me in Toy 1.1, but with 64 clues instead of three... One never lights up, whatever you draw. Can you find it? That quiet one went dark during training and can't come back. Toy 4.4, Dying ReLUs, is about exactly that."`
   **Why it's a problem:** First, standalone visitors don't know Toy 1.1, while Toy 1.1 players met Siggy (a *sigmoid* neuron that never permanently dies at zero), and `"ReLU"` appears undefined inside `"Dying ReLUs"`. Second, neither the tour nor `"What just happened"` mentions the 10 output neurons ($V, c$) that combine 32 non-digit hidden maps into 10 digit scores. Third, tile 8 in Fig. 3 is already blank white on an empty pad, spoiling `"Can you find it?"` and implying dead ReLUs die from having zero weights (hiding its $-0.149$ bias and subsequent weight decay).
   **Suggested rewrite:** `"Between the 64 squares and the ten shares sit 32 hidden neurons. Each adds 64 weighted clues plus a bias and applies ReLU (passing positive totals, clipping ≤ 0 to 0); each digit 0–9 then takes its own weighted sum of those 32 answers. Their maps (orange pulls up, lilac holds back) spot stroke pieces, not whole digits. Notice the blank tile at top right? Its bias went negative enough in training that every digit scored ≤ 0, shutting it off permanently while weight penalties shrank its pulls away (Toy 4.4: Dying ReLUs)."`

8. **P2**
   **Quoted text:** `"Its bias is −0.149 and its 64 pulls are all tiny (none bigger than 0.00012). Even with every square full of ink, its total would be at most −0.1489, below zero, so ReLU keeps its answer at 0 for any drawing at all."`
   **Why it's a problem:** Inking *every* square does not maximize $w \cdot x + b$ if any weights are negative (leaving negative-weight squares empty scores higher), and $-0.149 + 64 \times 0.00012 = -0.1413$, not $-0.1489$.
   **Suggested rewrite:** `"Its bias is −0.149, no pull exceeds 0.00012, and its positive pulls sum to ~0.0001. Even a drawing inking only positive-pull squares reaches at most −0.1489—still below zero, so ReLU outputs 0 for every possible drawing."`

9. **P2**
   **Quoted text:** `"With “Size and center” off, draw a small 4 in one corner. What does it read? Then switch sizing back on."`
   **Why it's a problem:** Learners frequently click `Next` right after seeing the corner failure, entering Step 7's challenge with sizing still off and failing normal digits.
   **Suggested rewrite:** `"Switch “Size and center” off and draw a small 4 in a corner. After seeing it misread, switch sizing back on to watch that 4 snap into focus."` (Also auto-restore sizing to ON upon entering Step 7.)

10. **P2**
    **Quoted text:** `"DRAW EACH DIGIT 0 1 2 3 4 5 6 7 8 9 SO THE READER READS IT RIGHT"`
    **Why it's a problem:** On mobile, the pad sits below the fold while this static showcase sits directly under `Start` with an imperative command, looking like tappable buttons; across the page, four separate `0–9` grids compete, and `Start` sits above an already-open Step 1 on desktop.
    **Suggested rewrite:** `"TEN REAL TEST DIGITS · 0 TO 9 / Paper forms looked like these. Yours won't—can you get all 10 read right?"` (Make `Start` scroll to the pad on mobile and hide it on desktop when Step 1 is visible.)

11. **P3**
    **Quoted text:** `"For comparison, a reader with no hidden layer at all, drawing straight lines between the digits (softmax regression), read 94.8% of the strangers' digits."`
    **Why it's a problem:** On a 2D drawing page, non-CS adults can picture straight lines drawn across the 8×8 canvas rather than flat linear boundaries in 64-number space.
    **Suggested rewrite:** `"For comparison, a reader with no hidden layer—scoring each digit directly from one weighted sum of the 64 squares (softmax regression)—read 94.8% of the strangers' digits."`

12. **P3**
    **Quoted text:** `"On: your drawing is redrawn with a standard pen, stretched to fill a 20-by-32 box, and centered."`
    **Why it's a problem:** Sideways stretch is capped at $2\times$ vertical stretch (`"Why size and center?"`), so a drawn `1` stays narrow in Fig. 2 rather than filling a 20-wide box.
    **Suggested rewrite:** `"On: your drawing is redrawn with a standard pen, scaled to 32 squares tall (and up to 20 wide, without over-widening thin digits like 1), and centered."`
