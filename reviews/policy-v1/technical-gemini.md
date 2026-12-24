# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to tune Siggy's baseline ("her usual") and step size ("nudge size") so surprise-driven updates reliably and thriftily form a habit for the best jar across 1 and 200 kittens, yet newcomers do not see *their* role early enough because the top `Your goal:` banner describes Siggy's automatic rule (`"Press Start, then Step"`) while the learner's controls and three-part challenge sit far below the fold.

1. **P1 (must fix) — False math hint conflating reward shift with softmax logit shift**
   - **Quoted text:** `"Does anything change at all? Why not? (Toy 1.5 has a clue: adding the same amount to every score.)"`
   - **Why it's a problem:** Toy 1.5's softmax invariance ($\text{softmax}(H + c\mathbf{1}) = \text{softmax}(H)$, adding a constant to every jar's score/logit `lean`) is unrelated. Here +4 is added to every dip's *reward* (`pay`), never to every jar's `lean` (the four leans always sum to 0). Nothing changes because `pay` and `her usual` both rise by 4 and cancel in `surprise = pay − usual` before `nudge()` runs. Citing Toy 1.5 is mathematically false and teaches learners to confuse rewards ($R$) with logits/scores ($H$).
   - **Suggested rewrite:** `"Does anything change at all? Why not? (Clue: check what +4 does to her pay, her usual, and surprise = pay − usual.)"`

2. **P1 (must fix) — Arithmetic error in the nudge-size slider caption**
   - **Quoted text:** `"Each stop roughly doubles or halves the last: 0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.40, 0.50, 0.60, 0.80, 1.00, 1.20, 1.60, 2.00, 2.50, 3.00."`
   - **Why it's a problem:** Only `0.05 → 0.10` doubles; the remaining 14 stops grow by 20%–50% (`0.20 → 0.25` is +25%; `0.25 → 0.30` is +20%). Every *three* stops roughly double (15 doublings from `0.05` would reach `1,638.4`, not `3.00`). Non-CS learners checking the listed numbers will distrust the scale or their own arithmetic.
   - **Suggested rewrite:** Replace `"Each stop roughly doubles or halves the last:"` with `"Spaced on a multiplying scale (every three stops roughly double):"`.

3. **P1 (must fix) — Omitting `lean` from the tour misstates what gradient ascent updates and what baselines preserve**
   - **Quoted text:** `"Siggy never kept a guess for any jar. She kept odds, rolled them to choose, and after each dip nudged them by her surprise: the pay minus her usual."`
   - **Why it's a problem:** In `gradient.js` and neural policy networks (Aggarwal §11.6), gradient ascent cannot add $\alpha \times \text{surprise}$ directly to probabilities; it updates unconstrained scores/logits (`lean`, $H_j$), which softmax nonlinearly maps to probabilities (`odds`). Consequently, subtracting a baseline leaves the expected change in **`lean`** ($\mathbb{E}[\Delta H]$) unchanged—*not* the expected change in **`odds`** ($\mathbb{E}[\Delta \pi]$). Steps 1–7 never mention `lean`, leaving `lean 0.00` in [sigmoid-step.png](packet/sigmoid-step.png) unexplained and inviting learners to misread Step 4's Behind-the-lids line and Fig. 2's nudge check (both in `lean` units: `+0.025`, swing `0.14`) as percentage-point odds shifts.
   - **Suggested rewrite:** `"She kept a lean (an unconstrained score) for each jar, turned leans into odds adding to 100%, rolled them to choose, and nudged her leans by her surprise."` (Also introduce `lean` in Tour Step 2.)

4. **P1 (must fix) — Dip 1 moves nothing despite "After every dip," and the goal hides learner agency**
   - **Quoted text:** `"Your goal: help Siggy turn treats into a habit for the best jar. After every dip she nudges her odds of picking that jar: up if it went better than usual, down if it went worse. Press Start, then Step."`
   - **Why it's a problem:** In `dip()`, on Dip 1 with `compare = true`, `usual` equals `pay`, making `surprise = 0`. Obeying `"Press Start, then Step"` leaves every bar frozen at `25%` on click 1, contradicting `"After every dip"` and Step 1's `"After each dip... which jar's odds went up or down"` (explained only behind lifted lids and optional bottom fine print). Moreover, Siggy already forms a moon habit automatically at default settings, so `"help Siggy..."` hides what the *learner* controls.
   - **Suggested rewrite:** `"Your goal: tune Siggy's baseline ('her usual') and nudge size so 200 kittens reliably form a habit for the best jar. Dip 1 sets her usual; from dip 2 on, each dip nudges her odds up if it beat her usual, down if not. Press Start, then Step twice."` (Note Dip 1 in Step 1 too.)

5. **P2 (should fix) — "Even odds, 25% each" misuses the idiom, and unclarified "odds" collides with clinical/policy training**
   - **Quoted text:** `"Kitten no. 9, ready: even odds, 25% each. Press Step or Play."`
   - **Why it's a problem:** In everyday English and statistics, *even odds* means 1-to-1 (50%), never 25% across four jars (*equal* odds). Furthermore, pharmacy, medicine, nursing, law, and policy students learn strictly that **odds** ($p/(1-p)$, where log-odds maps to `lean`) are not **probabilities** ($p$, summing to 100%). Deferring that caveat to the bottom glossary creates needless terminology interference.
   - **Suggested rewrite:** `"Kitten no. 9, ready: equal odds, 25% each. Press Step or Play."` Add to Fig. 1: `"(here 'odds' means probabilities adding to 100%, not the p/(1−p) statistical ratio)"`.

6. **P2 (should fix) — Step 6 implies policy gradients exist to beat value/UCB rules on 4-jar bandits**
   - **Quoted text:** `"In between, on these jars, she missed fewer treats over 1,000 dips than any of Toy 11.1's rules, though not over the first 100."`
   - **Why it's a problem:** Comparing tuned `0.80` (`22.8` missed) against untuned UCB1 (`66.4`) suggests policy gradients generally beat UCB on simple bandits (on Sutton & Barto's Fig. 2.6, UCB wins, as only the AI guide admits). Learners never hear *why* deep learning (Aggarwal §11.6, AlphaGo, InstructGPT) actually needs policy gradients: continuous or huge action spaces, neural state inputs, and mixed strategies where per-action value tables fail.
   - **Suggested rewrite:** Append: `"On broader bandit benches UCB often wins; policy gradients earn their real keep beyond four jars, when neural networks face continuous actions or thousands of words where one table guess per action is impossible."`

7. **P2 (should fix) — Undefined "Missed treats" and unexplained Toy 11.1 callbacks block standalone visitors**
   - **Quoted text:** `"which never happens to the benefit-of-the-doubt rule, and over a short summer the greedy rule is hard to beat."` / `"Missed treats 0.0"`
   - **Why it's a problem:** This page never defines `"a short summer"` (100 dips), `"benefit-of-the-doubt"` (UCB1), `"greedy"`, or `Missed treats`. Because `Missed treats` sums expected shortfall ($0.75 - q_J$), it rises by `0.15` even when Siggy *wins* a treat from the 60% heart jar and reads `22.8` despite ~270 empty dips.
   - **Suggested rewrite:** `"which Toy 11.1's uncertainty-bonus rule (UCB1) avoids, and over a short 100-dip run its pick-the-best-so-far ('greedy') rule is hard to beat."` Under `THE LIDS`, define `"missed treats (expected shortfall versus the 75% jar)"`.

8. **P2 (should fix) — Mobile jargon wall above the fold and off-screen 200-kitten panel in Steps 4–6**
   - **Quoted text:** `"Machine learners call that a policy gradient: it's the idea behind REINFORCE (1992), and policy-gradient methods later helped train AlphaGo's policy network and tune chat models like InstructGPT."` / `"Press “Run 200 kittens” at 0.80, then compare my missed treats with Toy 11.1's line under the table."`
   - **Why it's a problem:** In [phone.png](packet/phone.png), 100% of the first screen is text citing `Toy 11.1`, `Aggarwal §11.6`, `REINFORCE (1992)`, `AlphaGo`, and `InstructGPT` before any jar or `Start` button shows. In [sigmoid-step.png](packet/sigmoid-step.png) (and Steps 4–5), `"Run 200 kittens"` and Fig. 2 sit below the fold while the adjacent bench still says `Press Step or Play`; scrolling down hides the tour card.
   - **Suggested rewrite:** Move the `REINFORCE`/`AlphaGo`/`InstructGPT` sentence to *"What just happened"* so `Start` and jars fit above the fold on phones; dock Fig. 2 beside the tour in Steps 4–6 (or write `"Scroll down to Fig. 2 and press “Run 200 kittens”"`).

9. **P3 (nice to have) — Opaque "nudge check" caption in Fig. 2 and singular/plural slip in Fig. 1**
   - **Quoted text:** `"Kitten no. 9 · 1,000 dips each"` / `"scores each one twice, the way she did and the other way, so the two numbers come from the very same dips."`
   - **Why it's a problem:** Fig. 1 pairs singular `"Kitten no. 9"` with `"each"`. Fig. 2 omits *what* is measured (moon's `lean`), reuses `"scores"` (elsewhere meaning `lean`), and says `"the two numbers"` when four print.
   - **Suggested rewrite:** Fig. 1: `"Kitten no. 9 · up to 1,000 dips"`. Fig. 2: `"computes each dip's nudge to moon's lean twice—with her usual and against 0—so both averages and swings use the same dips."`
