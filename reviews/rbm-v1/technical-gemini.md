# technical · gemini-4-carbon-high via agy

**The goal**
The learner is meant to train a restricted Boltzmann machine on small and large piles of handwritten digits, discover why few lessons cause copying while dozens yield novel digits, and catch recognizable new dreams for three digits. A newcomer sees the main premise immediately above the fold ([first-screen.png](packet/first-screen.png), [phone.png](packet/phone.png)), though `Study` and `Dream` sit below the fold and the three-digit rule behind `0 of 3` stays hidden until Step 7 ([challenge.png](packet/challenge.png)).

1. **P1 — Mini-batch bug in `learn()`**
   - **Quote:** `"The bench shuffles the lessons and hands them to learn ten at a time."` / `m.W[i][j] += step * (v0[i] * h0[j] - v1[i] * h1[j]);`
   - **Why it's a problem:** Mutating `m.W`, `m.b`, and `m.c` inside `for (const v0 of batch)` runs single-item online updates (each digit sees weights already altered by earlier ones), not 10-item mini-batches. Worse, if a 3-lesson pile passes `N = 3`, `step = rate / N` triples the per-look learning rate (`0.033` vs. `0.01`), confounding the 3-vs.-30 test.
   - **Suggested rewrite:** Accumulate `dW`, `db`, and `dc` over `batch`, update `m` once after the `v0` loop, keep batch size fixed at 10 across shuffled rounds, and re-verify the 60-dream counts.

2. **P1 — Dream probabilities vs. binary dice rolls**
   - **Quote:** `"then the picture rolls its dice from the hidden units, 200 times."` / `"Each dream is rounded to ink or paper"`
   - **Why it's a problem:** The page calls squares binary (`"ink or paper"`), yet dreams on the opening screen render blurry/gray because `dream()` returns ink *probabilities* `P(vᵢ = 1 | h)`, not sampled pixels `v`. Only the AI guide mentions this, leaving learners puzzled why dice rolls need rounding and blurring probability, sampling, and `0.5` thresholding.
   - **Suggested rewrite:** Add to Step 5 and the dream caption: `"Each turn rolls ink-or-paper dice to advance, while the grid shades squares by ink chance (darker = likelier). To judge the final frame, squares at 50% or above count as ink."`

3. **P1 — Untrained weight tiles contradict Fig. 2**
   - **Quote:** `"Before studying: the links are tiny and random, so the tiles are nearly blank."`
   - **Why it's a problem:** In [sigmoid-step.png](packet/sigmoid-step.png) (before `Study`), every tile shows vivid orange/lilac static. Scaling colors to current `max(|W|)` makes `0.01` noise look as strong as trained weights, contradicting Fig. 2 and hiding weight-magnitude growth.
   - **Suggested rewrite:** Use a fixed color scale (e.g., full saturation at `±2.0`) so `0.01` links truly look nearly blank; otherwise write: `"Before studying: links are tiny random noise (magnified here), with no strokes yet."`

4. **P1 — CD-1 prose contradicts `rbm.js`**
   - **Quote:** `"look at a real picture (v), let the hidden units roll (h), redraw the picture (v′), look again (h′), and change each link by a little times vᵢhⱼ − v′ᵢh′ⱼ."`
   - **Why it's a problem:** In `rbm.js`, binary roll `hs` only drives `v1`; `v0[i] * h0[j]` uses continuous probability `h0 = P(hⱼ = 1 | v)`, and biases `bᵢ`, `cⱼ` update too.
   - **Suggested rewrite:** `"look at a real picture (v), find hidden on-chances (p) and roll dice (h), redraw ink chances (v′), find new on-chances (p′), and nudge links by a step times vᵢpⱼ − v′ᵢp′ⱼ (and biases by vᵢ − v′ᵢ, pⱼ − p′ⱼ)."`

5. **P2 — Summary table equation and undefined symbols**
   - **Quote:** `"σ(cⱼ + Σᵢ vᵢ wᵢⱼ)"` / `"dream and compare | Δw ∝ ⟨vh⟩real − ⟨vh⟩dream | contrastive divergence (CD-1)"`
   - **Why it's a problem:** The next row defines `"dreaming"` as full Gibbs sampling (`v → h → v → …`). Subtracting `⟨vh⟩dream` under full dreaming is exact Boltzmann maximum-likelihood learning, not CD-1's one-step reconstruction. This non-optional table also drops `σ`, `cⱼ`, and `⟨·⟩` undefined.
   - **Suggested rewrite:** Add a biases row (`bᵢ, cⱼ`), gloss `σ` as the S-curve mapping a sum to a 0–1 chance, and write `Δw ∝ ⟨vp⟩real − ⟨v′p′⟩1-step`.

6. **P2 — "Generalizing" proxy and unexplained classifier**
   - **Quote:** `"a copy, and a new dream | | memorizing, and generalizing"` / `"the digit reader from Toy 1.9, which never saw her dreams, says what it reads."`
   - **Why it's a problem:** A 10-way classifier must pick 0–9 even on garbled blends, and differing by 8/256 squares from 3 lessons isn't true generalization—exposed when `"just 3 nines"` gives 40/60 `"new"` dreams, contradicting `"three pictures are few enough for 16 hidden units to simply remember"`. Toy 1.9 is also unexplained.
   - **Suggested rewrite:** Link and gloss Toy 1.9 (`"a 0–9 classifier trained on real digits that always picks its top-scoring digit"`), change the table gloss to `"copying lessons vs. composing variations (a proxy for memorizing vs. generalizing)"`, and note that 3 varied 9s yield noisy blends clearing 8 squares.

7. **P2 — "Links light up", missing cancellation, bias, and symmetry**
   - **Quote:** `"Links that light up together on the real 7 get a little stronger"` / `"whichever units are on add their links together, and that decides how inky each square is likely to be."`
   - **Why it's a problem:** *Units* light up together to change *their connecting link* (confusing activations with weights), and omitting cancellation hides why weakening quick-dream links doesn't erase good dreams. Step 4 also omits baseline square biases `bᵢ` (contradicting Step 1) and two-way link symmetry.
   - **Suggested rewrite:** Step 3: `"When a square and hidden unit light up together on the real 7, their link strengthens; in my quick dream, it weakens. Matches cancel—only mismatches move links."` Step 4: `"Links work both ways: active hidden units add their links onto each square's baseline ink preference."`

8. **P2 — "Random on a leash" conflates weights with PRNG seeds**
   - **Quote:** `"Every roll is random, but it's random on a leash: each dream has a number, and with the same studying, the same number always dreams the same dream."`
   - **Why it's a problem:** Defining `"random on a leash"` as seed numbers leaves unexplained why dice rolls form a 7 and suggests the dream number steers the digit.
   - **Suggested rewrite:** `"Every roll is random, but learned links load the dice so 7-like strokes reinforce each other out of static. (A numbered seed lets 'Dream it again' replay the exact rolls.)"`

9. **P2 — Untrained hidden-unit caption reports coin-toss noise**
   - **Quote:** `"Lesson 1 of the pile: 10 of 16 hidden units are more likely on than off. Before studying, every unit sits near a coin toss."`
   - **Why it's a problem:** Before studying, all 16 boxes render identically, yet counting `> 0.5` on `0.50 ± 0.01` noise sounds like 10 units already activated.
   - **Suggested rewrite:** Before studying, display: `"Lesson 1 of the pile: before studying, all 16 units sit near a 50/50 coin toss."`

10. **P2 — Unpacked jargon and pre-tour prompt**
    - **Quote:** `"picture squares on one side, hidden units on the other"` / `"One of you picks a digit and how many lessons"` / `"however many lessons, a Study is 3,000 looks."`
    - **Why it's a problem:** `"Hidden units"` goes unexplained, `"3,000 looks"` doesn't distinguish single pictures from passes, and `"Playing together?"` beside `Start` derails Step 1's 30-sevens tour.
    - **Suggested rewrite:** Gloss `"16 pattern-spotters called hidden units ('hidden' because they aren't picture squares)"`, specify `"3,000 single-picture looks (1,000 passes through 3 lessons, or 30 through 100)"`, and prefix `"Playing together?"` with `"After the tour:"`.

11. **P3 — Code comment equates ink rate with log-odds bias**
    - **Quote:** `// Each square's own bias starts at how often it's ink in the lessons.`
    - **Why it's a problem:** `Math.log(p / (1 - p))` is log-odds (`-4.6` to `+4.6`), not ink frequency `p` (`0` to `1`), confusing unbounded biases with probabilities.
    - **Suggested rewrite:** `// Each square's bias starts at the log-odds of its ink rate.`

12. **P3 — "On the left" breaks on phones**
    - **Quote:** `"On the left are 30 real handwritten 7s"` / `"Tap a 7 in the pile on the left."`
    - **Why it's a problem:** On narrow screens, the single-column layout stacks the lesson pile *above* the tour card.
    - **Suggested rewrite:** `"In 'Her lessons' are 30 real handwritten 7s"` and `"Tap any 7 in 'Her lessons'."`
