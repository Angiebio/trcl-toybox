# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The stated goal is impossible at the sentence boundaries.**  
   > “Your goal: set the dials so every word looks at the word just before it, then just after it, then both at once with two heads, in ‘Siggy chased the mouse’ and its flip.”

   Newcomers see the goal early enough on desktop and phone, but the first word has no predecessor and the last has no successor. Only the AI guide explicitly exempts them. The winning threshold also comes too late.

   **Rewrite:** “In both sentences, make each word give at least half its attention to its previous neighbor, then its next neighbor, then do both with separate heads. Skip any missing neighbor.” Mark exempt rows in the grids.

2. **P1 — The tour skips the central operation of attention.**  
   > “Every word makes three small lists of numbers from its own four: a query (what it's looking for), a key (what it offers to anyone looking) and a value (what it hands over).”

   Learners never see how these produce the answer. They can win without understanding values, or mistake a share for the probability that a word is correct.

   **Rewrite:** “Compare ‘chased’ ’s query with each key to get four scores. Softmax turns those scores into shares totaling 1. Each share tells us how much of that word’s value goes into the mixture. Here ‘chased’ takes about 21% of Siggy’s value, 39% of its own, 15% of ‘the’ and 25% of ‘mouse’.” Animate that mixture arriving at `(0.18, 0.41)`.

3. **P1 — The displayed matrix convention contradicts the formula.**  
   > “each row makes one number of the query”  
   > “Q = XWQ, K = XWK, V = XWV”

   The code and glossary use column vectors. With words stacked as rows, the displayed matrices require transposition. The supplied value matrix is 2×4, so multiplying a four-column X directly by it is impossible. The untransposed query rotation would also reverse Turn.

   **Rewrite:** “With our recipe matrices and one word per row, Q = XWQᵀ, K = XWKᵀ and V = XWVᵀ.”

4. **P2 — The position experiment can appear to disprove its own lesson.**  
   > “Flip the sentence: does it still look the same?”

   At Meaning 0, Place 4 and Turn 0, the numerical grid stays identical after flipping because it depends entirely on positions. A learner may conclude that positions accomplished nothing.

   **Rewrite:** “Follow ‘chased’ across the flip. How much does it give ‘mouse’ each time? The pattern stays in the same squares, but different words occupy them.” The share changes from approximately 0.03 to 0.21.

5. **P2 — The challenge omits practice with its most important control.**  
   > “Set each head's dials (and places, if you need them).”

   Places are necessary for every job. Step 4 never asks learners to move Turn, and Step 6 resets places to off. Two apparently unresponsive sliders invite aimless guessing.

   **Rewrite:** “Switch places on for both heads. Give Place some strength. Move Turn one tick each way and watch which stripe darkens. Can you make the two heads favor opposite neighbors?” Disable inactive controls with a visible explanation.

6. **P2 — Scores and attention shares are conflated.**  
   > “Every score in my grid is divided by 2”

   The grid displays shares after softmax. Dividing those visible numbers by two would make each row total 0.5.

   **Rewrite:** “Before making the shares you see, I divide each matching score by 2. Softmax then turns the four scores into shares totaling 1.”

7. **P2 — The gradient readout describes the wrong quantity.**  
   > “how much the top share moves for a tiny nudge to its score: 0.1713”

   This is a rate of change, \(p(1-p)\), rather than the change itself. Increasing the score by 0.01 would move this share by approximately 0.0017.

   **Rewrite:** “Raise the winning score by 0.01. Its share would increase by about 0.0017.” Show the actual before-and-after shares with sufficient decimal places.

8. **P2 — Scaling is presented as a guarantee and interrupts the main puzzle.**  
   > “which keeps softmax from going all-or-nothing when arrows get long”

   Score differences determine concentration. Scaling reduces a tendency under particular statistical assumptions. It cannot guarantee balanced shares. Step 5 also introduces dot products, random vectors, square roots and gradients before learners finish their positional experiment.

   **Rewrite:** “With longer lists of random numbers, score gaps often grow. Dividing by √d usually makes the competition less lopsided. Try another draw. Does it always work?” Move this experiment after the two-head challenge.

9. **P2 — The tour overgeneralizes which words can interact.**  
   > “In self-attention every word looks at every word, itself included, all at the same time.”  
   > “each word looking only at earlier words”

   The original Transformer’s decoder allows attention to the current position too. The distinction matters for the forthcoming next-word toy. [Original paper, §3.2.3](https://papers.nips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf)

   **Rewrite:** “Here every word can consult every word, including itself. A next-word model usually allows each position to consult itself and earlier positions only.”

10. **P2 — The shared recipe and Meaning dial need sharper definitions.**  
    > “The same recipe makes them for every word: a little grid of numbers, a matrix.”

    This suggests one matrix produces all three vectors identically. It also leaves negative Meaning unexplained and encourages treating the invented numbers as measured semantic properties.

    **Rewrite:** “We invented two numbers for each word. Every word uses the same three recipes. Your dials change the query recipe. Keys copy all four numbers, and values keep the first two. Negative Meaning reverses which matches the query favors.”

11. **P2 — The second head is unnecessarily difficult to read.**  
    > “HEAD 2”  
    > “The row for ‘chased’ · tap a word”

    The screenshot shows no row labels beside Head 2. Its columns are offset from Head 1, and the single bar display represents Head 1 without saying so. Partners could easily compare the wrong cells.

    **Rewrite:** “Head 1’s shares for ‘chased’.” Repeat row labels on both grids, align their columns and let players switch the bars between heads.

12. **P3 — The clock analogy overstates how real models encode position.**  
    > “real models add them into the same numbers as the word.”

    That describes the original Transformer. Other approaches, including [rotary position embeddings](https://arxiv.org/abs/2104.09864), work differently. This particular clock also repeats every six positions.

    **Rewrite:** “The original Transformer added many position waves to each word’s numbers. We use one clock in two separate slots. Our clock repeats after six ticks, so it works for this four-word puzzle but would confuse positions 1 and 7.”