# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to steer how a language model picks each next word from fixed scores—using greedy choice, seeded sampling, temperature, and top-*k*/top-*p* cuts—so Siggy writes lively sentences that still make sense. A newcomer sees the banner goal immediately ([first-screen.png](packet/first-screen.png), [phone.png](packet/phone.png)), but cannot act on it early enough: `"Next word"` sits far below the fold, and the concrete targets (`Try this`) sit near the bottom and ignore attempts until Step 7.

1. **P1 (Must fix) — Batch normalization misattributed as why LLM servers vary at temperature 0**
   - **Quote:** “the arithmetic changed slightly with the size of the group. Their example of an operation whose answer depends on its neighbours is batch normalization, from Toy 4.8.”
   - **Why it's a problem:** Transformers use LayerNorm or RMSNorm, not batch normalization—and even batch normalization uses frozen running statistics at inference rather than mixing other users' requests. Thinking Machines Lab (2025) traced nondeterminism to floating-point non-associativity when GPU reductions (`matmul`, RMSNorm, attention) regroup sums across batch sizes; batch normalization was merely a contrast. Learners will falsely think LLMs run batch normalization across users.
   - **Suggested rewrite:** “Floating-point addition isn't associative, so when GPUs regroup sums for different request-batch sizes (in matrix multiplies, attention, or RMSNorm), tiny rounding shifts can flip close races—even though, unlike batch normalization during training (Toy 4.8), an LLM's math doesn't depend on neighbouring requests.”

2. **P1 (Must fix) — Sum-to-1 rounding in the word table gives identical scores unequal shares**
   - **Quote:** “chased 3.0 0.61”, “the −2.5 0.01 / yarn −2.5 0.00 / mouse −2.5 0.00 / box −2.5 0.00 / in −1.0 0.01”, and “Shares add up to 1, as printed (a 0.00 is a sliver, never zero).” ([sigmoid-step.png](packet/sigmoid-step.png))
   - **Why it's a problem:** Largest-remainder rounding forces printed shares to sum to `1.00`, breaking softmax symmetry: six words tie at `−2.5` (true share `0.0025`), yet `the` prints `0.01` by row order while `yarn` and `mouse` print `0.00`. Meanwhile `the` (`−2.5`) matches `in` (`−1.0`, `0.0111`, 4.5× larger), and `chased` (`0.6048`) prints `0.61`.
   - **Suggested rewrite:** Print true rounded shares (`chased 0.60`, `napped 0.37`, `in 0.01`, `0.00` for every `−2.5` row) with: “Shares add up to 1 before rounding (0.00 is a positive sliver, never zero unless cut).”

3. **P1 (Must fix) — Misstated $T \to 0$ limit for near-ties**
   - **Quote:** “As T gets close to 0, sampling gets close to greedy, but only where there's a real gap: Siggy's table has near ties (after “and”, “chased” and “napped” score 2.4 and 2.1), so even at 0.2 she sometimes leaves the loop.”
   - **Why it's a problem:** As $T \to 0^+$, softmax converges to greedy for *any* positive gap, including `2.4` vs. `2.1` ($\Delta z = 0.3$); only *exact* ties ($\Delta z = 0$) stay split. Siggy leaves the loop ~73% of the time at `T = 0.2` (across `"Siggy"`, `"the"`, `"yarn"`, and `"and"`) because softmax scales by $\Delta z / T$, so `0.2` isn't small enough relative to `0.3–0.5` gaps.
   - **Suggested rewrite:** “As T approaches 0, sampling approaches greedy unless top scores tie exactly. Because softmax divides gaps by T, small gaps—like 2.4 vs. 2.1 after “and”, or 2.6 vs. 2.2 after “the”—need T much colder than 0.2 to lock onto the leader.”

4. **P1 (Must fix) — First-screen action and pair prompt fail on load**
   - **Quote:** “Start by pressing “Next word”.” and “Playing together? One of you sets the temperature; the other predicts the next word before the dice roll.” ([first-screen.png](packet/first-screen.png), [phone.png](packet/phone.png))
   - **Why it's a problem:** Above the fold on desktop and phone, only `"Start"` appears; `"Next word"` sits below the 11-row word table. Also, the toy loads in `"Always the top"` mode, where temperature does nothing and no dice roll occurs.
   - **Suggested rewrite:** Place `"Next word"` inside the stage card above the fold (or write “Press Start to reach the controls”), and update the pair prompt: “Playing together? Switch to “Roll the dice”: one sets temperature; the other predicts the next word.”

5. **P2 (Should fix) — Greedy (`temperature 0`) framed solely as broken, omitting factual use**
   - **Quote:** “Always taking the top word, I go round in a loop and never reach the end. Big models do it too: a 2020 study found that always picking the likeliest words gives text that's bland, or gets stuck in repetitive loops.”
   - **Why it's a problem:** Siggy *must* loop forever once greedy revisits a word because her table checks only one word back. Full-context chat models routinely finish cleanly at `temperature 0`, which medicine, pharmacy, law, and policy practitioners choose for factual consistency.
   - **Suggested rewrite:** Add to *Why not always take the top?*: “Siggy loops forever because her table sees only the last word. Full-context chatbots often finish cleanly at temperature 0—preferred for factual, clinical, or legal tasks where consistency beats variety.”

6. **P2 (Should fix) — Undefined `"softmax"` on screen 1 and missing exponentiation in Step 5**
   - **Quote:** “or a roll of the dice weighted by softmax's shares” and “Temperature works as it did in Toy 1.5: it divides every score before sharing.”
   - **Why it's a problem:** Newcomers without Toy 1.5 hit `"softmax"` undefined in sentence two, and in everyday proportions dividing every score by $T$ wouldn't change shares at all. Omitting exponentiation makes temperature look paradoxical.
   - **Suggested rewrite:** Lead: “…weighted by shares made from word scores (via softmax)…” Step 5: “Temperature divides every score before softmax exponentiates them into shares—stretching score gaps when cold and shrinking them when hot.”

7. **P2 (Should fix) — Calling shares `"a score"` and overloading `p` in the textbook table**
   - **Quote:** “And the shares themselves are a score, not a promise.”, “a word's share | pi = softmax(z / T)i”, “roll the dice | i ~ p”, and “the nucleus | p”
   - **Why it's a problem:** Calling shares “a score” blurs the score (logit) vs. share (probability) distinction just taught, while the table uses `p` for both the pre-cut probability vector and the scalar nucleus cutoff.
   - **Suggested rewrite:** “And the shares measure phrasing plausibility, not truth—an estimate, not a promise.” Use `P_i` and post-cut `i ~ P` in the table, reserving `p` for the nucleus threshold.

8. **P2 (Should fix) — Subword citation mislabels BPE as WordPiece**
   - **Quote:** “Rico Sennrich, Barry Haddow and Alexandra Birch, “Neural machine translation of rare words with subword units” (2016), arXiv:1508.07909. Where word-piece tokens come from.”
   - **Why it's a problem:** Sennrich et al. (2016) introduced Byte Pair Encoding (BPE) for subwords; WordPiece is a distinct algorithm (Schuster & Nakajima, 2012; Wu et al., 2016).
   - **Suggested rewrite:** “…Where subword tokens (byte-pair encoding) come from.”

9. **P2 (Should fix) — `Fig. 1` contradicts the initial ruler and misplaces the underline legend**
   - **Quote:** “The ruler for the next word, after “Siggy”.” vs. “Fig. 1. Siggy's sentence so far, and the ruler her last word was rolled on: each word owns a stretch as long as its share, and the dart is where the dice landed. Long shots, words with a share under 0.05 at temperature 1, are underlined with dots.” ([sigmoid-step.png](packet/sigmoid-step.png))
   - **Why it's a problem:** Before starting, the ruler shows the *next* word (no dart), and greedy mode rolls no dice. Dotted underlines in `HER WORD TABLE` resemble web links because their legend sits across in `Fig. 1`, while the ruler's orange hatching goes unexplained.
   - **Suggested rewrite:** Update `Fig. 1` to cover both states (noting orange hatching for long shots) and repeat “Dotted underline = long shot (< 0.05 at T = 1)” under `HER WORD TABLE`.

10. **P2 (Should fix) — Challenge tracker silently ignores valid sentences before Step 7**
    - **Quote:** “They count from the tour's last step on, or in free play, and stay ticked once written.” ([challenge.png](packet/challenge.png))
    - **Why it's a problem:** Steps 5–6 already prompt *Runaway* and *Hot but tidy* sentences, and visitors scrolling straight to `Try this` while Step 1 remains open above get `0 of 3 written` on valid solutions.
    - **Suggested rewrite:** Count valid sentences from page load (Steps 1–2 only loop anyway) and write: “Each stays ticked once written.”

11. **P3 (Nice to have) — Blind 1-in-205 seed search in `"More to try"`**
    - **Quote:** “Find a dice seed that writes “Siggy chased the moon.” at temperature 1. How unlikely was “moon” after “the”?”
    - **Why it's a problem:** At $T = 1$, $P(\text{“Siggy chased the moon.”}) = 0.605 \times 0.838 \times 0.0198 \times 0.487 \approx 0.0049$ (~1 in 205 seeds), tedious with sequential `"New dice"` clicks.
    - **Suggested rewrite:** “Check seeds 3–25 (or use temperature 2) to catch a sentence containing “moon”. At temperature 1, how unlikely was “moon” after “the”?”

12. **P3 (Nice to have) — `sampler.js` nucleus tolerance cuts nonzero words when `p = 1`**
    - **Quote:** `while (n < order.length && sum < p - 1e-12) sum += sh[order[n++]];`
    - **Why it's a problem:** At `p = 1` and `T = 0.2`, tail words (`moon`, `spoon`, combined share $9.4 \times 10^{-14} < 10^{-12}$) are zeroed and marked `"cut"` despite `p = 1` keeping 100%.
    - **Suggested rewrite:** Guard `if (p !== null && p < 1)` before the `while` loop (or use `1e-15`).
