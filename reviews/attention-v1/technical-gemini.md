# technical · gemini-4-carbon-high via agy

**The goal:** The learner is meant to steer the query vector of “it” across three endings of one sentence so its attention weights land on the appropriate referent(s) (≥0.70 on “mouse”, ≥0.70 on “Siggy”, and a split across both), and while a newcomer sees this goal immediately in the bold opening line above the fold, pairs or eager newcomers who start aiming right away hit silent score-locking until Step 6.

1. **P1 (Must fix) — Technical error & misconception on how a word gets different queries across sentences**
   - **Quoted text:** `each word's query, key and value are computed from its numbers (like the word vectors of Toy 3.5) by multiplying them by grids of numbers the network learned in training. That's how the same word can ask different questions in different sentences.`
   - **Why it's a problem:** Mathematically, multiplying a static word vector $x_{\text{it}}$ (even with position, since “it” is word 6 in all three sentences) by a fixed learned matrix $W_Q$ produces the **exact same query vector** in all three endings—as `selfAttend` (`const Q = xs.map((x) => times(q, x))`) demonstrates twenty lines lower. A single self-attention layer on word vectors cannot alter “it”’s query based on “squeaked” versus “was hungry”. Instead, Layer 1 first mixes surrounding context (including “squeaked” or “hungry”) into “it”’s representation, and only in *subsequent* stacked layers does multiplying that updated context vector by $W_Q$ yield different queries.
   - **Suggested rewrite:** `In one self-attention layer (Toy 12.2), each word's query, key and value come from multiplying its current numbers by learned grids—so in the first layer, “it” actually asks the exact same question in all three endings. Once that layer mixes neighboring words like “squeaked” or “hungry” into “it”, the next layer computes a different query for each sentence.`

2. **P1 (Must fix) — Sign error in dot-product explanation (“bigger scores either way”)**
   - **Quoted text:** `Pointing opposite ways, they score below zero. And longer arrows make bigger scores either way.` (also in `attention.js`: `opposite gives a score below zero. Longer arrows give bigger scores either way.` and Step 4: `Keep the query pointing the same way but make it longer, and every score grows in step.`)
   - **Why it's a problem:** Lengthening an opposite-pointing arrow turns `-1.35` into `-2.70`, which is a *smaller* (lower) score, not a bigger one—only its magnitude grows. Because Step 3 immediately defines softmax with `a bigger score gets a bigger share`, telling non-CS learners that longer arrows make `bigger scores either way` implies lengthening an opposite arrow *increases* that word’s share. Likewise, in Step 4, negative scores drop further below zero rather than growing.
   - **Suggested rewrite:** Step 2 / `attention.js`: `Pointing opposite ways, they score below zero. Longer arrows push scores farther from zero either way—higher above zero, or deeper below it.` Step 4: `Keep the query pointing the same way but make it longer, and every score stretches away from zero in step, widening the gap between high and low scores.`

3. **P1 (Must fix) — Collision between geometric arrow “length” ($\|k\|_2$) and JS array `.length` (dimension $d_k$)**
   - **Quoted text:** `// Toy 12.2 divides by the square root of the key's length.` and `throw new Error("A query and a key need the same length");`
   - **Why it's a problem:** Everywhere on the bench (`Length of the query: 0.71`, `A longer arrow is pickier`), “length” means Euclidean arrow magnitude. Reusing `length` for array dimensionality ($d_k = 2$) teaches learners that scaled dot-product attention normalizes by vector magnitude $\sqrt{\|k\|_2}$ rather than dimension $\sqrt{d_k}$, and makes the error string read as if query and key arrows must have equal geometric length.
   - **Suggested rewrite:** `// Toy 12.2 divides by the square root of how many numbers are in a key (here 2).` and `throw new Error("A query and a key need the same number of coordinates");`

4. **P1 (Must fix) — Fig. 2 caption calls a 27% share “mostly” that word’s value on initial load**
   - **Quoted text:** `“It” takes away (0.55, −0.40): mostly squeaked's value, with 0.27 of its attention.`
   - **Why it's a problem:** `0.27` is 27%, not “mostly”; 73% of the mix comes from the other six words, which is why `(0.55, −0.40)` sits far from `squeaked`’s `(1.6, −0.6)`. For quantitative learners in medicine, pharmacy, or policy, calling 0.27 “mostly” is numerically false and contradicts Step 5’s point that unfocused attention blurs values together (and at `q = (0, 0)`, an unconditional template calls `0.14`–`0.15` “mostly”).
   - **Suggested rewrite:** Gate the wording on the top share: use `mostly <word>'s value, with <share> of its attention` only when `share >= 0.50`; for `0.20–0.49`, use `a mix led by <word>'s value (0.27), pulled toward the other words (0.73 combined)`; below `0.20`, use `a nearly even mix of every word's value`.

5. **P2 (Should fix) — Largest-remainder rounding creates fake unequal shares when all scores are `0.00`**
   - **Quoted text:** `Shares add up to 1.00 (rounded).` / `Make the query as short as you can. What happens to the shares? What does “it” take away?` (with `agents.md`: `two decimals, largest-remainder rounded so they add up to exactly 1.00.`)
   - **Why it's a problem:** When learners follow *More to try* and set `q = (0, 0)`, every word’s score is `0.00`, yet largest-remainder rounding prints two `0.15`s and five `0.14`s in “squeaked” (and four `0.13`s, four `0.12`s in 8-word endings). Learners reasonably infer a positional bias toward early words during an exercise meant to demonstrate uniform attention.
   - **Suggested rewrite:** Round each share independently (`toFixed(2)`) so equal scores always show identical shares, and write: `Exact shares add up to 1 (rounded values may total 0.98–1.02).`

6. **P2 (Should fix) — Worked doubling example `(1.2, 2.0)` → `(2.4, 4.0)` exceeds the `[-3, 3]` sliders and assumes Toy 1.5**
   - **Quoted text:** `Doubling the query doubles every score, which does exactly what halving the temperature did in Toy 1.5 (for the query (1.2, 2.0) in “squeaked”, the mouse's share goes from 0.85 to 0.99).`
   - **Why it's a problem:** Because sliders stop at `±3.0`, learners cannot enter `(2.4, 4.0)` on the bench to test the claim. Also, “temperature” is invoked here and in Step 4 without ever defining it for learners who skipped Toy 1.5.
   - **Suggested rewrite:** `Doubling the query doubles every score, sharpening shares just like halving softmax's temperature—its smoothness dial—in Toy 1.5 (in “squeaked”, doubling (0.6, 1.0) to (1.2, 2.0) lifts the mouse's share from 0.56 to 0.85).`

7. **P2 (Should fix) — Silent target gating during Steps 1–5 makes the live scoreboard appear broken**
   - **Quoted text:** `Playing together? One of you reads an ending aloud and says who “it” is; the other aims the arrow.` and `The tour is practice; targets count from its last step on, or in free play, and stay ticked.`
   - **Why it's a problem:** The top prompt invites pairs to switch endings and aim immediately, and `Endings … 0 of 3` plus the ending buttons are live on screen during Step 1. Yet hitting `mouse ≥ 0.70` in Steps 1–5 leaves `Squeaked mouse ≥ 0.70 ○` unticked, while the rule explaining why sits screens lower under *Try this*.
   - **Suggested rewrite:** Credit learner-aimed targets on any step, or label the tracker right under the compass: `Endings (practice in Steps 1–5 · click Free play anytime to score)`.

8. **P2 (Should fix) — Step 2’s tap feedback happens off-screen below the fold, and “square on” misleads US/ESL readers**
   - **Quoted text:** `Square on, they score 0.` and `Tap “mouse” in the sentence to see its score worked out.`
   - **Why it's a problem:** In North American usage, “square on” means *head-on / directly facing* ($0^\circ$ or $180^\circ$), not $90^\circ$. Meanwhile, tapping “mouse” at the top of the bench updates a line below `Fig. 2` and the 7-row table—off-screen on both desktop and phone—so tapping appears unresponsive.
   - **Suggested rewrite:** Change `Square on, they score 0.` (and `square on gives 0` in `attention.js`) to `At a right angle (90°), they score 0.` Display the tapped word’s worked dot product directly under the sentence bars or inside Step 2’s card.

9. **P2 (Should fix) — Punishing mobile target (`24 / 3,721`) for “Fast”, unlabeled axes, and near-duplicate Keys/Values**
   - **Quoted text:** `Fast: either could be fast, so split it, 0.40 to 0.50 each.` and `Here every word's key and value are two numbers we chose by hand:`
   - **Why it's a problem:** At normal lengths, even `Across = 0.1` (`q = (0.1, 2.2)`) yields `0.53` and `0.43`, failing `0.40–0.50` by one slider notch (<3°)—a frustrating touchscreen pixel-hunt. Additionally, non-CS adults are never given intuition for what “Across” and “Up” represent, and 9 of 10 words place `value ≈ key` in the same quadrant, obscuring why values differ from keys.
   - **Suggested rewrite:** Widen `Fast` to `0.35 to 0.55 each` (and update *More to try*’s grid count), and add one orienting note: `In our hand-made coordinates, both living creatures (“Siggy” and “mouse”) point Up while Across tells them apart—and keys stay separate from values because how a word matches a search need not equal the information it hands over.`

10. **P3 (Nice to have) — Jargon pileup, “every other word” self-contradiction, and bidirectional vs. next-word framing in the intro**
    - **Quoted text:** `Underneath is attention: how a network decides, word by word, how much to look at every other word. A query, keys, scores, shares from the same softmax as Toy 1.5, and a weighted mix. It began in 2014, in machine translation.`
    - **Why it's a problem:** Five undefined terms appear before **Start**; `"every other word"` contradicts `"it"` attending to `it (own key)` (`0.24`) right below; and `"word by word"` evokes left-to-right next-word generators (which cannot peek ahead at `"squeaked"` or `"was hungry"`, unlike bidirectional readers or 2014 cross-sentence translation).
    - **Suggested rewrite:** `Underneath is attention: how a network reading a whole sentence decides, for each word, how much to focus on every word (itself included) and what to pull back—an idea born in 2014 to help translation networks look back across a source sentence.`
