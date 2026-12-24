# technical · gemini-4-carbon-high via agy

**The Goal**
The learner is meant to step through how one recurrent unit updates a single-number memory across a sequence of sounds and hand-tune its two shared weights (`memory pull` and `ear pull`) so one fixed setting recalls the last non-quiet noise across all five test tapes, before watching gradient descent learn a setting automatically. A newcomer sees the high-level objective immediately above the fold (`"Your goal: help Siggy remember the last noise she heard..."` and `"five tapes to get right"`), but on the first screen its concrete mechanics are obscured by two competing orange primary buttons (`Start` and `Hear the next sound`) and a partner-guessing prompt that fires before any rules are shown.

---

### Findings

**1. [P1] The `±0.5` decision cutoff vanishes after Tour Step 1 and is invisible on the gauges and challenge**
* **Quote:** `"Past ±0.5, I'm sure."` / `"Hmm. I can't remember. memory 0.39"` / `"Siggy says can't remember / memory 0.39 · should say squeak"`
* **Why it's a problem:** Once the learner leaves Step 1 (or skips to free play), the `±0.5` cutoff never appears on the bench, under the knobs, in Step 6, or in the challenge list. On the tape, `0.51` (passes) and `0.47` or `0.39` (fails) render as identical bright-orange bars with no `±0.5` threshold lines, leaving learners unable to see why an orange bar of `0.39` means `"can't remember"`. Also, `"Past ±0.5"` is ambiguous to non-math readers (`−0.3` can sound "past −0.5").
* **Suggested rewrite:** Draw dashed `+0.5` and `−0.5` threshold ticks inside every memory box (muting bar color inside the `(-0.5, +0.5)` band), and add below the Knobs formula and Challenge intro: `"At the end of a tape, Siggy says squeak at +0.5 or above, woof at −0.5 or below, and 'can't remember' in between."` Use that same phrasing in Step 1.

**2. [P1] Unexplained `tanh` and orphaned calculus line (`"slope of tanh"`) in the main step inspector**
* **Quote:** `"Then I squash the total to between −1 and 1 (with tanh)."` / `"Memory = tanh(1.00) = 0.76. (Before this step: her starting memory 0.) The slope of tanh there is 0.420."`
* **Why it's a problem:** For a nursing undergrad or grandparent, `tanh` arrives cold with no visual S-curve and no intuition for *why* squashing is needed (without it, `w > 1` explodes toward infinity). Worse, `One step, up close` highlights `"The slope of tanh there is 0.420"` in green throughout the tour and manual challenge, even though derivatives play zero role in the challenge and `"slope"` is never explained in the tour.
* **Suggested rewrite:** Hide `"The slope of tanh there is 0.420"` in Toy 8.1 (or show it only during Step 7 with a plain-English gloss), add a tiny S-curve diagram/tooltip, and rewrite Step 2: `"Then I squash the total with an S-curve (called tanh) so my memory stays between −1 and 1 instead of growing without bound."`

**3. [P1] Conflating hidden state $h_t$ with output confidence ("sure"), and omitting the readout layer from the main summary**
* **Quote:** `"near 1 means "the last noise was a squeak", near −1 "a woof". Past ±0.5, I'm sure."` / `"Does each squeak make her more sure?"`
* **Why it's a problem:** First, learners in medicine, pharmacy, nursing, or law will read `0.76` and `"more sure"` as a calibrated **probability** (76% sure, 50% threshold), whereas $h_t \in (-1, 1)$ is an uncalibrated hidden activation—and Step 7's squared-error loss `(last memory − target)² / 2` keeps penalizing `0.60` toward `1.00` even after the `±0.5` decision rule is satisfied. Second, `What just happened` and its textbook table omit the readout weight $W_{hy}$ ($y_t = W_{hy} h_t$), making learners think real RNN hidden units must directly encode class labels rather than arbitrary internal representations read out by an output layer.
* **Suggested rewrite:** Replace `"sure"` / `"more sure"` with `"clear enough to call"` / `"lean harder toward squeak"`, and add a sentence (plus table row for $y_t = W_{hy} h_t$) directly in `What just happened`: `"One shortcut here: a textbook RNN uses an output weight (Why) to turn its hidden memory ht into a final score or probability yt; Siggy reads ht directly with a ±0.5 cutoff."`

**4. [P1] Competing first-screen primary buttons, premature guessing game, and misleading `?` in the hero card**
* **Quote:** `"Start / Playing together? One of you reads the tape aloud, one sound at a time; the other guesses Siggy's memory before pressing the button."` / `"SHE HEARS, ONE AT A TIME / ? / THE LAST NOISE: SQUEAK OR WOOF?"`
* **Why it's a problem:** On desktop, the tour card starts closed while two bright-orange primary buttons (`Start` and `Hear the next sound`) compete in the first viewport; on phone, `Hear the next sound` is below the fold. Following `"guesses Siggy's memory before pressing the button"` on screen 1 is impossible (nobody knows `−1` to `1`, `w = 0`, or `tanh(1) = 0.76` yet) and steers users into `Hear the next sound` without opening Step 1. Meanwhile, putting `?` inline as the 8th symbol in the hero sound row makes the task look like predicting the *next* sound rather than recalling the last noise heard.
* **Suggested rewrite:** Open Step 1 by default (making `Hear the next sound` secondary until then), move `?` to the answer line below the hero divider, and move `"Playing together?"` to Step 2: `"Playing together? One reads the next sound; the other predicts whether Siggy's bar will jump, flip, or fade before pressing Hear the next sound."`

**5. [P2] Inaccurate math claims about `w = 1`, `tanh`, and settled states**
* **Quote:** `"A pull under 1 shrinks it every step. What if it's more than 1?"` / `"With a memory pull under 1, each quiet step shrank the memory until she wasn't sure of anything."` / `"tanh of a number is always a little closer to 0 than the number itself."` / `"With w = 1.5 it settles at 0.86."`
* **Why it's a problem:** On the Step 6 screen, `w` is literally `1.00` (not "under 1") and memory *still* shrinks to `0`; even at `w = 1.05`, `0.76` shrinks below `0.5`. Also, `"always a little closer to 0"` fails at `0` ($\tanh(0)=0$) and misdescribes large slider totals ($\tanh(7) \approx 1$ squashes by 6 units, not "a little", hiding saturation). Finally, $w = 1.5$ has *two* nonzero attractors (`±0.86`).
* **Suggested rewrite:** `"At 1 or under, quiet steps shrink any nonzero memory toward 0; between 1 and 1.1 it still settles inside ±0.5; past 1.1, it holds beyond ±0.5."` In `The recurrence`: `"For any nonzero total, tanh nudges small numbers slightly toward 0 and squashes large ones hard inside −1 and +1... Past w = 1 two settled memories appear (±0.86 at w = 1.5)."`

**6. [P2] `"Share of the blame"` hides opposing gradient signs, and `w(t)` looks time-varying**
* **Quote:** `"each step's copy of the unit gets its own share of the blame, and the shares add up."` / `"moves each knob 0.1 times its blame, downhill."` / `"∂L/∂w = Σt ∂L/∂w(t)"`
* **Why it's a problem:** Everyday "blame" is non-negative, so `knob − 0.1 × blame` sounds like `w` must shrink—yet from `(0.5, 0.5)`, `w` *grows*, and on Tape 4 (`Three squeaks, then a woof`) step 4's copy pushes `w` *down* (`+0.30`) while step 5 pushes `w` *up* (`−0.15`), partially canceling. Also, `w(t)` looks like "$w$ as a function of time $t$", contradicting shared weights.
* **Suggested rewrite:** Explain that each copy contributes a *signed push* (up or down) and the pushes add (and can cancel); write `∂L/∂w = Σt ∂L/∂w⁽ᵗ⁾` with `(w⁽ᵗ⁾ = step t's copy)`.

**7. [P2] Non-negative sliders (`0–3`, `0–4`) and `"pull"` / `"mood"` framing obscure negative weights and constant bias**
* **Quote:** `"memory pull w (0 to 3, steps of 0.05), ear pull u (0 to 4, steps of 0.05)"` / `"No mood (bias): squeak and woof are mirror images, so it isn't needed."` / `"b  mood:        a nudge it gives itself every step"`
* **Why it's a problem:** Restricting knobs to `≥ 0`, calling weights `"pulls"`, and never noting in `How this toy simplifies` that real weights can be negative teaches that weights are non-negative strengths. `"Mood"` appears abruptly (never used earlier) and implies a shifting emotion rather than a fixed constant offset.
* **Suggested rewrite:** Note in `How this toy simplifies` that real weights can also be negative (flipping or opposing signals), and replace `"mood"` with `"built-in lean (bias b): a constant offset added every step"`.

**8. [P2] Challenge table and knobs are separated across scroll views, with a confusing button label**
* **Quote:** `"Five tapes, one memory. ... Take me to the challenge"`
* **Why it's a problem:** Near the knobs, `[1 ⊗]…[5 ⊗]` hides what Tapes 2–5 contain and their scores; scrolling down to `Five tapes, one memory` hides the knobs and presents a `"Take me to the challenge"` button *inside* what already looks like the challenge.
* **Suggested rewrite:** Display a compact 5-tape readout directly beside/under the knobs during Step 6 and free play, and rename the lower button `"Jump up to the knobs"`.

**9. [P2] Aggarwal `"shared across layers"` quote invites confusion between time steps and stacked RNN layers**
* **Quote:** `"“the weight matrices Wxh, Whh, and Why are shared across layers”"`
* **Why it's a problem:** Quoted two sections before unrolling is explained (and a sentence before `Why` is defined), `"layers"` makes beginners think deep stacked RNNs share weights across depth layers rather than across time steps.
* **Suggested rewrite:** Add `"shared across [time-step] layers (the unrolled steps in time, not stacked layers in a deep network)"`, and define `Why` immediately before the quote.

**10. [P3] Unexplained `u`, `w`, `h` symbols during Step 1, unlabeled mouse/dog icons, and imprecise `Fig. 1` wording**
* **Quote:** `"Every arrow carries the same two knobs: u, the ear pull, down from each sound; w, the memory pull, from each step to the next."`
* **Why it's a problem:** Each arrow carries *one* knob (and the `0 → step 1` arrow carries none); `u 1.00`, `w 0.00`, and `h` appear on Step 1 before being defined; `quiet` is labeled under `○` while mouse/dog icons lack `squeak`/`woof` labels (and card corners show a decorative `○` identical to the `quiet` glyph).
* **Suggested rewrite:** `"Every vertical arrow carries the same ear pull (u), and every step-to-step arrow carries the same memory pull (w)."` Add `squeak`/`woof` captions under icons, remove the corner `○`, and hide or gloss `u`/`w` chips on Step 1.

**11. [P3] Minor tense slip, chronology phrasing, and AI-guide mouse mismatch**
* **Quote:** `"learning starts from a memory pull of 0.5 and an ear pull of 0.5, and found all five in 15 lessons."` / `"In 1990 Jeffrey Elman ... gave a small network a way to remember."` / `"a squeak (+1, the toy mouse)"`
* **Why it's a problem:** `"starts ... and found"` clashes in tense; saying Elman in 1990 `"gave a small network a way to remember"` reads awkwardly right after Rumelhart et al. (1986) and before Jordan (1986); and the AI guide's `"toy mouse"` contradicts Step 1's live mouse at a hole fleeing the dog's bark.
* **Suggested rewrite:** Change `"found"` to `"gets all five right"`; write `"gave a simple network hidden-state memory"`; and change `"the toy mouse"` in the AI guide to `"the mouse at the mouse hole"`.
