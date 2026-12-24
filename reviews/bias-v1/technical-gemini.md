# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to try splitting wiggling toys from still objects using a zero-bias line pinned to `(0, 0)`, discover why no pinned line gets fewer than 3 mistakes here, turn on the bias so the line shifts off `(0, 0)` to classify every object right, and rearrange points to see when a pinned line works without bias. A newcomer sees the first two parts immediately in `Your goal:` ([first-screen.png](packet/first-screen.png), [phone.png](packet/phone.png)), but not early enough visually or completely: on load, `(0, 0)`, the pin, the line, the mouse, and the sock sit below the fold (and Step 1 draws neither line nor pin), while the third task is omitted from `Your goal:` and buried down the page.

1. **P1 (must fix) — Nonexistent controls leaked from other toys (`"slider"` and `"hand line"`)**
   - **Quoted text:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."` and `"With the hand line on, comma and period turn the line, minus and equals slide it."`
   - **Why it's a problem:** No slider exists anywhere on this page ([first-screen.png](packet/first-screen.png), [sigmoid-step.png](packet/sigmoid-step.png), [phone.png](packet/phone.png)), derailing family co-play right beside `Start`. No `"hand line"` toggle exists either (a Toy 1.2 leak), breaking keyboard instructions; also, `"Drag the round knobs"` is plural when mood is off and only one knob appears.
   - **Suggested rewrite:** `"Playing together? One of you drags Siggy's line knob (or clicks Step); the other predicts which points she'll miss."` and `"Keyboard: arrows move the cursor (Shift for small steps); Enter adds/erases a point; Delete removes the nearest. Comma/period turn Siggy's line; with mood on, minus/equals slide it."`

2. **P1 (must fix) — Presupposes unpublished Toy 1.2, leaving `score`, negative `pull`, map washes, and decision-vs-probability undefined**
   - **Quoted text:** `"My score is pull × wiggle plus pull × size."` / `"Maybe my learning rule from Toy 1.2 can find a better turn than you can."` / `"1.2 Siggy's Perceptron coming"`
   - **Why it's a problem:** The footer marks Toy 1.2 as `coming`, so learners arriving from Toy 1.1 haven't met `score`, `pull`, or Rosenblatt's rule. Non-CS adults hit `pull of size (w₂): −1.00` ([sigmoid-step.png](packet/sigmoid-step.png)) without knowing what negative pulls mean, why `score = 0` forms a line, what the orange/purple background washes mean (explained in `agents.md`, missing on the page), or that `score` is a yes/no decision margin rather than a probability (vital for medical/policy students).
   - **Suggested rewrite:** Add to `Fig. 1`: `"Orange wash: Siggy guesses 'toy' (score > 0); purple wash: 'not a toy' (score ≤ 0)."` Step 3: `"I compute a decision score (not a probability): pull₁ × wiggle + pull₂ × size. Positive pulls push toward 'toy', negative toward 'still thing', and my line sits where score = 0. At (0, 0) both inputs are 0, pinning score = 0 there."` Step 4: `"Maybe automatic training helps: whenever I miss a point, a learning rule nudges my pulls toward putting it on its right side."`

3. **P1 (must fix) — Challenge 1 implies perceptron training minimizes errors on inseparable data**
   - **Quoted text:** `"With her mood off, turn the knob (or train her) until the pinned line makes only 3 mistakes, the fewest any line through the corner can make in this room."`
   - **Why it's a problem:** `learn()` updates on every misclassified point without tracking total errors. From `w = [0.30, −1.00]` (`rate = 0.5`, `bias = false`), nudge 1 hits 3 mistakes (`[0.75, −0.79]`) and nudge 2 immediately jumps to 5 (`[1.07, −0.36]`), thrashing forever. Saying `"(or train her)"` contradicts Step 4, lets `Play` auto-tick row 1 on a fleeting frame, and plants the misconception that perceptrons converge to minimum-error lines on inseparable data.
   - **Suggested rewrite:** `"With her mood off, turn the knob (or click Step to catch a fleeting 3-mistake nudge—Play keeps thrashing!) until the pinned line makes 3 mistakes, the fewest possible here."`

4. **P1 (must fix) — AI helper guide says `"pinned to the middle"`, contradicting the plot**
   - **Quoted text:** `"A line pinned to the middle can't always do the job. Let it go, and see what a bias is for."`
   - **Why it's a problem:** On `[0, 1] × [0, 1]`, `(0, 0)` is the bottom-left corner, whereas a line pinned to the middle `(0.5, 0.5)` *would* solve this `wiggle ≈ 0.5` room with 0 mistakes. AI tutors fed `agents.md` will repeat this falsehood.
   - **Suggested rewrite:** `"A line pinned to the (0, 0) origin—here, the bottom-left corner—can't always split the data. Unpin it to see what bias does."`

5. **P2 (should fix) — `"No mood"` / `"her mood"` breaks on negative offsets and multi-neuron layers**
   - **Quoted text:** `"The pin is what happens when I have no mood."` / `"If the toys and the not-toys could be split by a line through the corner, I wouldn't need a mood at all."`
   - **Why it's a problem:** `"No mood"` conflates `b = 0` with locking `b` off (`bias = false`), and `"her mood"` frames bias as one changing emotion of the whole cat. Here training settles at `b = −1.00`—not grumpiness, just an offset holding back `"toy"` until `wiggle > ~0.55`—and in multi-neuron layers (Toy 1.7), every neuron has its own bias simultaneously.
   - **Suggested rewrite:** `"In Toy 1.1 we called bias Siggy's 'mood'—a baseline offset added before clues arrive. Locking b at 0 pins her line to (0, 0); unlocking b lets it learn an offset (negative here, holding back 'toy' until wiggle passes half), and in larger networks every neuron learns its own bias."`

6. **P2 (should fix) — Equating `(0, 0)` with `"the corner"` and `"half-turn"` inside a `90°` box**
   - **Quoted text:** `"the pin at the corner | (0, 0) | the origin"` and `"all the toys lie within a half-turn that the still things stay out of."`
   - **Why it's a problem:** In health, business, and policy data, features are often mean-centered (`(0, 0)` in the middle) or far above zero (`96–104 °F`, `(0, 0)` off-chart), so zero-bias doesn't generally mean `"bottom-left corner"`. Also, `[0, 1] × [0, 1]` shows only a `90°` quarter-turn (making `"half-turn"` opaque), and dragging any point onto `(0, 0)` forces `score = 0` (`isWrong = true`), blocking Challenge 3.
   - **Suggested rewrite:** `"Because wiggle and size start at 0 here, the origin (0, 0)—where all inputs are zero—is the bottom-left corner (with centered data, (0, 0) sits inside the map). Away from (0, 0), a pinned line works only when both classes occupy separate angular wedges from (0, 0)."`

7. **P2 (should fix) — `"no pin"` tracker pill contradicts Challenge 3; first screen clips the map**
   - **Quoted text:** `"Try this   pinned   unpinned   no pin   0 of 3"` ([sigmoid-step.png](packet/sigmoid-step.png)) and `"Find the mouse and the sock."` ([first-screen.png](packet/first-screen.png))
   - **Why it's a problem:** `"unpinned"` and `"no pin"` sound identical, yet `"no pin"` tracks Challenge 3 ([challenge.png](packet/challenge.png)), where the pin **must stay on** (`mood off`). Meanwhile, the tall hero + `TOYS` box pushes `(0, 0)`, mouse, and sock below the fold above a redundant `Start` button.
   - **Suggested rewrite:** Relabel the tracker `"pinned: ≤3 wrong"` · `"unpinned: 0 wrong"` · `"pinned: 0 wrong"`, and compact the hero/legend so the full map fits above the fold without a duplicate `Start` button.

8. **P3 (nice to have) — `"Turn the knob all the way round"` vs. 90° knob arc requiring `Flip sides`**
   - **Quoted text:** `"Turn the knob all the way round and watch: the line never leaves the pin."`
   - **Why it's a problem:** The knob in [sigmoid-step.png](packet/sigmoid-step.png) rides a `90°` arc inside `[0, 1] × [0, 1]`, not `360°`; if `"toy"` flips to the upper-left side, sweeping the entire arc never reaches 3 mistakes without `Flip sides`.
   - **Suggested rewrite:** `"Sweep the knob across its arc (and click Flip sides to swap which side means 'toy'): the line turns and flips without leaving the pin."`

9. **P3 (nice to have) — McCulloch & Pitts (1943) precision and unguided `More to try` #1**
   - **Quoted text:** `"McCulloch and Pitts's in 1943, fired when “a certain fixed number of synapses” were excited at once: a threshold."` and `"Then switch the mood off. Where does the line jump to, and why there?"`
   - **Why it's a problem:** M-P (1943) units fired at `≥ θ` (not `> θ`) unweighted excitatory inputs *with no inhibitory veto* and had no learning rule (Rosenblatt 1957 added learnable weights). In `More to try` #1, training settles at `w = [1.70, −0.10], b = −1.00`; zeroing `b` slides the line parallel onto `x₁ ≈ 0.06 x₂` right against the vertical axis, with no hint or `agents.md` answer.
   - **Suggested rewrite:** Note M-P fired `"when at least θ excitatory synapses fired with no inhibitory veto—a fixed threshold before Rosenblatt (1957) made weights learnable"`, and add a hint to `More to try` #1 (and `agents.md`): `"(Its tilt stays fixed because w₁, w₂ didn't change—setting b = 0 slides it parallel onto (0, 0), nearly hugging the left axis.)"`
