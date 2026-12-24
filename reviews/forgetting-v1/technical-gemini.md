# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to adjust a single recurrent unit's tape length, recurrent weight ("memory pull"), and initial sound to see how backward gradient signals compound across time—and discover why latching a memory in a saturating activation still starves gradient-based learning. A newcomer sees the `"Your goal:"` banner immediately on `first-screen.png` and `phone.png`, but too early for its terms to register: Siggy, the guided tour, the meaning of `"how much the first step still matters"`, and every slider sit hidden below the fold.

---

1. **P1 must fix — Broken mission-list rendering and backwards jump button (`challenge.png`)**
   - **Quoted text:** `"Each one checks itself as you change the tape, and stays ticked once you've done it."` / `"Take me to the missions"`
   - **Why it's a problem:** In `challenge.png`, mission-card CSS fails to apply: default `<ol>` numbers duplicate the item labels (`"1. 1"`, `"2. 2"`, `"3. 3"`, `"4. 4"`), visible checkboxes/cards are missing so learners cannot see where missions stay `"ticked"`, and raw `"·"` status placeholders render on orphan lines below each hint. Directly above Mission 1 sits a purple `"Take me to the missions"` button—inside the missions section itself—when learners reading the missions actually need a button jumping back up to the tape and sliders.
   - **Suggested rewrite:** Fix the mission-list selector (`list-style: none`, card borders, explicit `☐`/`☑` status badges replacing raw `"·"`), and change the button in the `"Try this"` header to `"Take me to the tape and sliders"` (scrolling up to the bench).

2. **P1 must fix — Mission 1's hint steers learners to settings (`w = 0.5`, `20` steps) that cannot pass Mission 1**
   - **Quoted text:** `"Each step back multiplies by the memory pull times tanh's slope, and tanh's slope is never more than 1. So with a pull of 0.5, twenty steps keep at most 0.5 × 0.5 × ..., nineteen times. Is that under a millionth?"`
   - **Why it's a problem:** Non-CS learners read that rhetorical question as *"Yes—try `0.5` and `20` steps."* Mathematically, $0.5^{19} = 1/524{,}288 \approx 1.91 \times 10^{-6}$, nearly twice a millionth ($10^{-6}$). Worse, across all allowed first sounds $[-1, 1]$, the smallest sensitivity achievable at `w = 0.5, Length = 20` (at `First sound = ±1.00`) is $1.585 \times 10^{-6}$ (`1 in 631,000`), so Mission 1 never ticks and learners assume the checker is broken.
   - **Suggested rewrite:** `"Each step back multiplies by memory pull × tanh's slope (at most 1). With a pull of 0.5, twenty steps multiply nineteen times: at most 0.5¹⁹ ≈ 1 in 524,000—close to a millionth, but not quite under it. Try 22+ steps, or a slightly smaller pull like 0.4."`

3. **P1 must fix — Misconception: framing a raw `tanh` hidden state as certainty ("sure" / "not sure"), with an undisclosed `±0.5` cutoff**
   - **Quoted text:** `"Her memory at the end: 0.19 (not sure of anything)"` / `"With 30 or more steps, keep her sure of the first sound at the end, while step 1 matters less than a thousandth."`
   - **Why it's a problem:** Calling $h_T \in (-1, 1)$ `"not sure"` versus `"sure"` teaches learners—especially in medicine, nursing, pharmacy, and policy—that a raw hidden activation is a calibrated probability or confidence score. With $w = 1.5$, a barely audible whisper (`First sound = 0.02`) latches to the exact same `0.86` as a full `1.00` squeak: the unit latched 1 bit of sign, not justified certainty. Furthermore, the `±0.5` threshold for `"sure"` (documented only in the AI guide) is never stated on the page, so latching $h_{30} = 0.47$ at $w = 1.09$ fails Mission 4 without explanation.
   - **Suggested rewrite:**
     - Readout: `"Her memory at the end: 0.19 (faint squeak trace)"` and `"0.86 (strong squeak trace, past +0.50)"`.
     - Mission 4: `"With 30 or more steps, keep her final memory strong (past +0.5 or −0.5) while the learning signal from step 1 shrinks below a thousandth."`

4. **P1 must fix — Misconception: calling $\partial h_T / \partial h_1$ "how much step 1 still matters" conflates local gradient with causal importance**
   - **Quoted text:** `"Your goal: stretch a tape of sounds and see how much the first step still matters at the end, then find settings that keep it from fading away or blowing up."` / `"Step 1 still matters at the end: 0.0999 after 10 steps"`
   - **Why it's a problem:** In ordinary English, *"how much step 1 mattered"* means macroscopic causal impact ($\Delta h_T$). In Tour Step 4 and Mission 4 ($w = 1.5, x_1 = 1$), step 1 alone determines whether final memory is `+0.86` or `−0.86`, yet the readout says step 1 `"matters"` `1 in 341 billion`; in Tour Step 5 ($x_1 = 0$), nothing happened at step 1, yet it `"matters 86.5"`. Equating local derivative sensitivity ($\partial h_T / \partial h_1$) with feature importance is a major interpretability misconception when units saturate.
   - **Suggested rewrite:**
     - Goal: `"Your goal: stretch a tape of sounds and see how much a tiny nudge at step 1 still moves the end (the learning signal), then find settings that keep that signal from fading away or blowing up."`
     - Readout: `"Learning signal from step 1 (nudge sensitivity): 0.0999 after 10 steps"`.

5. **P2 should fix — First-screen and mobile ordering: missing slider, unintroduced `"Her"`, off-screen tape, and error-like `⊗` icons**
   - **Quoted text:** `"Playing together? One of you predicts how much step 1 still matters; the other drags the length slider to check."` / `"Middle row: her memory after each step, with the same memory pull (w) on every arrow."`
   - **Why it's a problem:** On `first-screen.png` and `phone.png`, the co-play prompt directs learners to drag a length slider not visible on screen. `Fig. 1` and its readouts refer to `"Her memory"` before introducing Siggy (a kitten listening to sounds), while Siggy's tour below switches to `"My memory"`. Placing sliders *below* the tall `Fig. 1` card prevents phone users (`phone.png`) from seeing the tape while dragging sliders. Finally, `[1 ⊗] [2 ⊗] [3 ⊗] [4 ⊗]` in `sigmoid-step.png` read as "failed/wrong" (and collide with `×` meaning `0` in `Fig. 1`).
   - **Suggested rewrite:** Introduce `"Siggy the kitten"` in the hero, move `"Playing together?"` beside the `Length (steps)` slider, keep a compact sticky tape visible above sliders on mobile, and replace `⊗` badges with empty circles `○` until completed `✓`.

6. **P2 should fix — `tanh`, `"total"`, and `"tanh's flat part"` arrive cold without plain-English definition or an S-curve visual**
   - **Quoted text:** `"Walking back from the end, each step multiplies by two numbers: my memory pull, and tanh's slope where that step's total sits."` / `"Each step: memory = tanh(w × old memory + the sound)."`
   - **Why it's a problem:** Non-CS adults and teens hit raw trig notation (`tanh`) and undefined `"total"` in Step 2 (`total` is only defined lower down inside `One step, up close`). Every explanation depends on `"tanh's steep middle (0)"` versus `"tanh's flat part"`, yet no S-curve is drawn or explained anywhere.
   - **Suggested rewrite:** `"Each step adds a total = w × old memory + the sound, then passes it through tanh—an S-shaped squashing curve that keeps memory between −1 and +1 (steepest with slope 1 at 0, flattening near ±1)."` Pair with a small `tanh` sparkline in `One step, up close`.

7. **P2 should fix — Misconception: `"Under 1 / Over 1"` ignores sign (`|w|`), and the silent tape obscures why real RNNs explode on real data**
   - **Quoted text:** `"Under 1, the signal shrinks away, like a power of 0.9. Over 1, it can grow, but only while the memory sits near 0, where tanh is steepest."`
   - **Why it's a problem:** Because the bench restricts `w` to `0..3`, learners absorb `"weight < 1 shrinks"`—which fails for negative weights like $w = -1.5$ ($|w| > 1$). Also, in a 1D `tanh` unit with silence after step 1, *every* $x_1 \neq 0$ with $w > 1$ saturates to a fixed point where $w \tanh'(z^*) < 1$; sustained explosion occurs only at $x_1 = 0$ (where parameter gradients are `0`), hiding why real RNNs explode during training.
   - **Suggested rewrite:** `"When the pull's size is under 1 (between −1 and +1), the signal must shrink. Beyond ±1, it grows while totals stay near 0. On this silent tape that only persists at a 0 sound, but in real networks—with new inputs at every step and many neurons interacting—totals repeatedly cross steep regions and gradients truly blow up."`

8. **P2 should fix — Log-1000 plot makes a 90% drop look flat, and Tour Step 2 mixes backward and forward order**
   - **Quoted text:** `"Bottom row: how far her memory at the end would move per tiny nudge to her memory at each step, on a scale where each gridline is a thousand times smaller."` / `"Walking back from the end, each step multiplies by two numbers: my memory pull, and tanh's slope where that step's total sits. At step 2, that's 0.9 × 0.646 = 0.581. The next step does it again, with the same memory pull, and the next."`
   - **Why it's a problem:** In `first-screen.png` and `sigmoid-step.png`, compressing 18 orders of magnitude into ~60 px makes a 10× drop (`1` to `0.0999`) move only ~3 px—looking flatter than the orange memory bars (`0.76` to `0.19`). Meanwhile, Step 2 says `"Walking back from the end"`, immediately jumps to `"step 2"`, and says `"The next step does it again"`, confusing `10 → 2` with `2 → 10` and leaving unclear why `step 1` is absent from the product.
   - **Suggested rewrite:** Label the green axis `"×1,000 smaller per line"` directly on the chart, and rewrite Step 2: `"Walking back from step 10 to step 1, each arrow multiplies by memory pull × tanh's slope at the step that arrow enters (steps 10 down to 2; step 1's memory is where we stop). Step 2's arrow multiplies by 0.9 × 0.646 = 0.581; the strip below multiplies all nine arrows."`

9. **P3 nice to have — Unexplained jargon (`"no ouch"`, `"ear pull"`) in standalone prose**
   - **Quoted text:** `"One unit, one number of memory, one sound worth remembering, no bias, and an ear pull fixed at 1. The toy measures sensitivity only: it has no ouch and takes no learning steps."`
   - **Why it's a problem:** `"ouch"` (loss) and `"ear pull"` (input weight) are defined only inside collapsed code comments, tripping newcomers arriving directly at Toy 8.3.
   - **Suggested rewrite:** `"...and an input weight ("ear pull") fixed at 1. The toy measures sensitivity only: it computes no prediction error ("ouch") and takes no learning steps."`
