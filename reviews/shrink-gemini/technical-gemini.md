# technical · gemini-4-carbon-high via agy

**Goal:** Learners are meant to tame an overfitting 11-term curve with L2 and L1 weight penalties to lower quiz-dot error and earn four field notes—yet despite a headline goal atop [first-screen.png](packet/first-screen.png) and [phone.png](packet/phone.png), newcomers lack an actionable goal early enough because it warns against a nonexistent `"wiggle (11)"` control, leaves `"guesses ... well"` undefined, and buries the field-note rules.

1. **P1 — Step 6 contradicts its live readout and treats `u², u⁴, u⁶` as interchangeable.**
   - **Quote:** `"On my day, u, u³ and u⁵ rise and fall almost together, and so do u², u⁴ and u⁶. When L1 keeps one, it may drop a look-alike that would have done nearly as well."`
   - **Problem:** In [sigmoid-step.png](packet/sigmoid-step.png) (`L1` = `0.0032`), `"Kept: u, u², u³, u⁴, u⁵, u⁶, u¹¹"` shows all six named terms survived while `u⁷–u¹⁰` dropped. Also, on $[-1, 1]$, each even power ($u^2, u^4, u^6$) is U-shaped with one midday dip; forming Siggy's dawn-and-dusk peaks requires opposing even weights (`+u²`, `−26.3` on `u⁴`, `+u⁶` in Fig. 2), so one alone cannot replace the others.
   - **Rewrite:** `"Careful: high odd powers (u⁵, u⁷, u⁹, u¹¹) bend similarly near midnight, as do high even powers (u⁶, u⁸, u¹⁰). Here L1 kept u⁶ and u¹¹ and dropped u⁷–u¹⁰, though a look-alike could share that job. Zero means 'not needed given the others', not 'useless'."`

2. **P1 — Fig. 4 and Fig. 3 vanish during tour steps while visible sections reference them.**
   - **Quote:** `"Find an L1 leash length that puts the dot in the two-weight picture (Fig. 4) on a corner of the diamond: one weight exactly zero."`
   - **Problem:** The tour opens automatically on load and unmounts Fig. 3 and Fig. 4 outside Steps 3 and 5 (absent from the rendered Step 6 page), while `Field notes` (`"Your own moves count, even during the tour"`), `Try this`, `More to try`, and `The science below` stay visible and send learners to Fig. 4.
   - **Rewrite:** Keep Fig. 3 and Fig. 4 mounted throughout the tour, or add an inline `"Show Fig. 4"` toggle beside `On a corner`.

3. **P1 — Fig. 2's live caption reports a negative weight (`−26.3`) as positive (`26.3`).**
   - **Quote:** `"A small 0 means exactly zero: the biggest weight is 26.3; 7 of 11 terms in use; dropped: u⁷, u⁸, u⁹, u¹⁰."`
   - **Problem:** In [sigmoid-step.png](packet/sigmoid-step.png), no upward bar reaches `+15`; `u⁴` points down at `−26.3`. Dropping the minus sign states the wrong weight right after Step 1 explained negative weights.
   - **Rewrite:** `"A small 0 means exact zero: the largest weight in size is −26.3 (on u⁴); 7 of 11 terms in use; dropped: u⁷, u⁸, u⁹, u¹⁰."`

4. **P2 — The opening goal references a nonexistent `"wiggle (11)"` control and hides field-note rules.**
   - **Quote:** `"Don't lower the wild curve's wiggle (11)."` / `"Find a strength that guesses the hollow dots well."`
   - **Problem:** There is no wiggle control here, `(11)` is undefined if Toy 5.1 was skipped, and `"guesses ... well"` sets no target—while the four `Field notes` pills under Fig. 1 hide their criteria (like `"within 10%"` or flattening the curve in `Too tight`) until [challenge.png](packet/challenge.png).
   - **Rewrite:** Cut the duplicate `THE GOAL` box on [first-screen.png](packet/first-screen.png), put hover/tap rules on the four pills, and write: `"Your goal: Siggy's curve keeps all 11 terms. Penalize ('leash') big weights to lower Quiz miss and earn four field notes."`

5. **P2 — Step 1 overloads newcomers with polynomial algebra before their first drag.**
   - **Quote:** `"Each bar in Fig. 2 is one term's weight: how much of one shape (u, u², u³ ..., where u is the hour squeezed to run from −1 to 1) goes into the curve."`
   - **Problem:** Non-CS adults and teens hit an unexplained `"wiggle-11"` callback, exponents, `[−1, 1]` rescaling, standardization, and `10⁻⁹` before touching a slider.
   - **Rewrite:** `"The curve fits 12 filled practice dots; 12 hollow quiz dots test it. Right now it mixes 11 bendy shapes (Fig. 2) using huge opposing weights to hit every practice dot, failing on the quiz."` (Move `u ∈ [−1, 1]` to `The science below`.)

6. **P2 — Step 2 calls `Quiz miss` `"the hidden miss"`, a label absent from the UI.**
   - **Quote:** `"Even the faintest leash on the slider, a billionth, calms the curve a little, and the hidden miss drops."`
   - **Problem:** The scoreboard displays `Practice miss` and `Quiz miss`; `"hidden miss"` suggests an unshown third metric.
   - **Rewrite:** `"Even the faintest leash on the slider—one billionth—calms the curve a little, and the Quiz miss drops."`

7. **P2 — The dog-leash analogy implies a hard cap, and slider directions invert.**
   - **Quote:** `"LEASH · a price on big weights (the penalty)"` / `"Here the leash is a length rather than a strength: the shape holds every pair of weights small enough to fit."`
   - **Problem:** A real leash pulls zero until taut, implying penalties clip big weights while ignoring small ones. Tightening also means larger `Strength` ($\lambda$) on the main slider but smaller `length` in Fig. 4.
   - **Rewrite:** Use **elastic leash**: `"An elastic leash pulls continuously on weights—a price on size."` In Step 5's note: `"Fig. 4 swaps elastic pull (strength λ, bigger = tighter) for tether length (smaller = tighter)."`

8. **P2 — Step 5's `"corners and edges"` remark contradicts the 2D diamond above it.**
   - **Quote:** `"It's a picture for two terms; with 11 there are many more corners and edges, which is why zeros come up so often."`
   - **Problem:** On Fig. 4's 2D diamond, an *edge* leaves both weights nonzero; edges only lie on zero-weight planes in 3D (an octahedron) and higher.
   - **Rewrite:** `"It's a two-term picture. In 3D the diamond becomes an eight-sided crystal whose sharp ridges and corners sit on zero-weight axes—and with 11 terms, thousands of corners and ridges zero out weights."`

9. **P2 — `"Starting level"` misleads on a time plot and misses neural networks' unpenalized *bias*.**
   - **Quote:** `"Second, the curve's starting level, its average height, is never leashed: leashing it would pull the whole curve toward zero liveliness for no reason."`
   - **Problem:** On a midnight-to-midnight axis, `"starting level"` reads as 12:00 am liveliness ($\approx 4.3$), not the practice-dot mean ($\approx 4.9$). For Aggarwal §5.4, also link this offset to a neuron's bias and distinguish neuron connection weights from powers $u^k$.
   - **Rewrite:** `"Second, the curve's baseline offset—the practice dots' mean (a neural network's bias, likewise usually unleashed)—is never penalized. Neural networks apply L2 and L1 to connection weights between neurons."`

10. **P3 — Mobile opens on text-only copy using `L1` and `terms` before defining them.**
    - **Quote:** `"Playing together? One of you sets the leash; the other guesses how many terms L1 will keep."`
    - **Problem:** [phone.png](packet/phone.png) shows no graph above the fold, and families hit `L1` and `terms` before either is introduced.
    - **Rewrite:** Move beside `LEASH`: `"Playing together? Pick 'L1: drops terms'—one sets Strength; the other guesses how many bars survive."`

11. **P3 — `More to try` #3 obscures L1's five-term cap on six dots.**
    - **Quote:** `"Clear the dots and tap in six of your own. With no leash the toy refuses to draw 11 terms. Does a leash fix that? Why can it?"`
    - **Problem:** With 6 dots (centered rank $\le 5$), L2 uses all 11 terms, while L1 keeps at most 5 ($N - 1$).
    - **Rewrite:** `"Clear the dots and tap in six. With no leash, infinitely many curves tie. Try L2, then L1: why can L2 use all 11 terms while L1 keeps at most 5?"`
