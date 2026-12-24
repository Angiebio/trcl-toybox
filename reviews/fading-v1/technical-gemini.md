# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to send a backward sensitivity signal down a deep stack of neurons to see why repeated multiplication makes gradients vanish or explode and find settings that keep it steady—and while a newcomer sees this goal immediately in bold at the top of [first-screen.png](packet/first-screen.png) and [phone.png](packet/phone.png), the sliders needed to act on it sit below the fold behind a readout that pre-spoils the first experiment.

1. **P1 — Equating a single-input inactive ReLU with a "dead ReLU" and overgeneralizing a width-1 stack**
- **Quoted text:** `"a switched-off ReLU | z < 0, f′(z) = 0 | a dead (dying) ReLU"` and `"With ReLU, switch a layer off (its total below 0) and see the signal at the clue become exactly 0."`
- **Why it's a problem:** Having $z < 0$ on *one* clue is healthy ReLU sparsity, not a "dead ReLU" (which stays below 0 across *all* training clues so it never recovers). Also, one off unit zeros the whole backward signal here only because each layer is one neuron wide; in wider layers, active sibling neurons still carry gradients. Learners must unlearn both later.
- **Suggested rewrite:** Split the table row into `"a switched-off ReLU (this clue) | z < 0, f′(z) = 0 | an inactive ReLU (sparse activation)"` and `"a ReLU below 0 for every clue | z < 0 for all x | a dead (dying) ReLU"`. In "What just happened," note that one off ReLU blocks the whole stack only because there is one neuron per layer.

2. **P1 — Implying hand-tuned positive pulls (`w = 4` or `w = 1`) are Glorot/He initialization, plus undefined symbols**
- **Quoted text:** `"Real networks pick their starting pulls so each layer keeps the signal about the same size, on average: careful starting pulls, or initialization."` (right before `"Four missions: keep the signal steady through 20 layers with an S, and with ReLU"`) and `"careful starting pulls | Var[w] = 2/(nin + nout), 2/n | Glorot (Xavier) and He initialization"`
- **Why it's a problem:** Defining initialization immediately before Missions 1–2 implies Glorot/He initialization sets every pull to `4` (with `mood = -2` on the S) or `1` (on ReLU). Real starting weights must be *random and centered at 0* (negative as well as positive, whereas `Pull (w)` only allows `0` to `8`), shrunk by layer width $n$ so summed activations don't blow up—and initialization cannot balance logistic sigmoids on Mission 1's knife edge. Meanwhile, `Var[w]`, `nin`, `nout`, and `n` appear in the table undefined.
- **Suggested rewrite:** Step 7: `"In this one-neuron-wide stack with positive-only pulls, you'll hand-pick one pull to keep the signal steady. Real networks have wide layers and negative pulls too: they draw random positive and negative starting pulls scaled to layer width so signals stay steady on average (initialization)."` Define `Var[w]` (spread around 0) and `nin, nout, n` (neurons per layer) below the table.

3. **P1 — Off-by-one bead/signal mapping leaves Layer 10 stuck green at `1`, `clue` unlit, and `57.7` beside Layer 1's cursor**
- **Quoted text:** `"Beads glow green with the signal (fading as it fades) and orange where it's bigger than 1."` and `"Layer 1: total 0.750 · ReLU is on: slope 1 · pull × slope = 1.5 × 1 = 1.5. Signal above this layer: 38.4; it hands down 57.7."` ([sigmoid-step.png](packet/sigmoid-step.png))
- **Why it's a problem:** Plotting `signal[k]` (the signal *entering* layer $k$) above Layer $k$'s bead creates three visual contradictions: Bead 10 (`top`, Layer 10) sits permanently at `1` and glows green even when Layer 10 is exploding (`1.5`) or switched off (`0`); `clue` stays hollow/unlit despite holding `57.7`; and selecting Layer 1 drops the cursor through `38.4` right next to `clue`'s `57.7` label.
- **Suggested rewrite:** Color each layer bead $k$ by the signal *leaving* it (`signal[k - 1]`) with a separate `top = 1` marker on the right (or place layer beads *between* the 11 signal dots), and label the selected dot's own value (`38.4`) on the cursor.

4. **P1 — Textbook section contradiction (`§4.3.1` vs. `§4.3.2`)**
- **Quoted text:** `"Toy 4.2 · Aggarwal §4.3.1"` vs. `"§4.3.2 “The Vanishing and Exploding Gradient Problems”"`
- **Why it's a problem:** In Aggarwal (2nd ed., 2023), *"The Vanishing and Exploding Gradient Problems"* is §4.3.2, contradicting the top header.
- **Suggested rewrite:** `"Toy 4.2 · Aggarwal §4.3.2"`

5. **P2 — Three conflicting spatial directions on one screen**
- **Quoted text:** `"The stack lies on its side: the clue on the left, the top on the right. Higher dots mean more signal"`, `"At the clue: 1 top × 1.5 layer 10 × ... × 1.5 layer 1 = 57.7"`, and `"Signal above this layer: 38.4; it hands down 57.7."`
- **Why it's a problem:** The chart runs `clue ← top`, the multiplication strip directly underneath runs `top → layer 1` (mirror-reversed), and the inspector says `"above"` / `"hands down"` while vertical chart height means signal size (so an exploding signal rises *upward* as it is "handed down").
- **Suggested rewrite:** Align left-to-right order between chart and multiplication (`57.7 at clue = 1.5 [layer 1] × … × 1.5 [layer 10] × 1 [top]`, or put `top` on the chart's left), and write `"Signal entering from the right (above): 38.4; hands left (down): 57.7."`

6. **P2 — Framing pure sensitivity (`1` at top, measured "at the clue") as an error signal aimed at input data**
- **Quoted text:** `"THE SIGNAL STARTS AT 1 AT THE TOP"`, `"Signal reaching the clue: 57.7 after 10 layers"`, and `"The bottom layers' blames are tiny"`
- **Why it's a problem:** Real "blame" starts from a prediction *error* (zero when right, signed when wrong), whereas `1` is output sensitivity ($\partial a_N / \partial a_k$). Also, measuring success `"at the clue"` implies backpropagation updates input data $x$ rather than layer pulls and moods (and at `Layers = 1, ReLU, Mood = 1, Clue = 0.5, Pull = 0`, `"Signal reaching the clue"` is `0` even though Layer 1's parameters have non-zero gradients).
- **Suggested rewrite:** Step 1: `"When the top answer is wrong, learning multiplies that error by a sensitivity signal going down the stack (started here at 1). Each layer uses the signal reaching it to adjust its pull and mood; what exits Layer 1 to the clue shows all layers combined."`

7. **P2 — Undefined `total` and asking where totals sit on an undrawn S curve**
- **Quoted text:** `"my S's slope where that layer's total sits."` and `"Look at layer 2 and then layer 1. Where does each total sit on the S?"`
- **Why it's a problem:** `total` ($z_k = w a_{k-1} + b$) is never defined in the tour, bench, or table—sounding like a running sum across layers. Worse, no S curve (or ReLU bend) is drawn on screen, inviting beginners to confuse `total = 0` with `0.50` (`Clue`'s midpoint and the S's output midpoint) as `"the middle of the S"`.
- **Suggested rewrite:** Define `total` in Step 1 (`"pull × incoming answer + mood, called that layer's total"`), add `total`, `pull`, `mood`, `bend`, and `clue` to the table, and draw a tiny bend sparkline marking the selected layer's `total` inside `One layer, up close`.

8. **P2 — Hero callout spoils the prediction game and Step 1 before sliders appear**
- **Quoted text:** `"Playing together? One of you predicts how much signal reaches the bottom; the other drags the layers slider to check."` beside `"3 layers 0.012 / 10 layers 1 in 2.87 million / 30 layers 1 in 26.7 quintillion"`
- **Why it's a problem:** No slider is visible above the fold, and the hero box already prints the 10- and 30-layer answers, spoiling both the pair game and Step 1 (`"Drag the layers slider from 3 up to 10"`).
- **Suggested rewrite:** Show `"3 layers → 0.012 / 10 layers → ?"` in the hero box, and move `"Playing together?"` beside the `Layers` slider.

9. **P2 — Unlabeled bench mission circles force scrolling away from sliders**
- **Quoted text:** `"Missions 1 2 3 4 0 of 4"` and `"Take me to the missions"` ([challenge.png](packet/challenge.png))
- **Why it's a problem:** Mission rules sit a screen below the bench while the bench shows only `1 2 3 4`, forcing repeated scrolling (and `"Take me to the missions"` inside the mission list actually jumps *away* from the mission text back to the bench).
- **Suggested rewrite:** Show the clicked mission's rule and hint beside the bench during free play, and rename the button `"Try on the bench"`.

10. **P3 — Step 6 (`"So I tried ReLU"`) silently resets four other sliders**
- **Quoted text:** `"So I tried ReLU. Its slope is exactly 1 whenever its total is above 0, so nothing shrinks by a quarter. But my pull still multiplies: with a pull of 1.5, the signal grows to 57.7 at ten layers."`
- **Why it's a problem:** Advancing from Step 5 (`pull = 6, mood = -3, clue = 0.55, layers = 20`) silently resets `pull`, `mood`, `clue`, and `layers`; manually clicking `ReLU` on Step 5's settings kills Layer 2 (`total = -1.2`) and outputs `0`.
- **Suggested rewrite:** `"So I switched to ReLU—and reset mood to 0, clue to 0.50, layers to 10, and pull to 1.5..."`

11. **P3 — Raw float notation `"9.54e-7"` in main play prompts**
- **Quoted text:** `"(A quarter, ten times over, is 9.54e-7: just under a millionth.)"`
- **Why it's a problem:** Non-CS adults and teens often misread `e-7` as calculator error syntax or Euler's $e$.
- **Suggested rewrite:** `"(A quarter, ten times over, is 0.95 millionths—or 1 in 1.05 million, just under a millionth.)"`
