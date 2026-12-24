# technical · GPT via codex exec (model from ~/.codex/config.toml)

**Goal:** Learners should predict missing cat–toy ratings from observed ratings and check their predictions against withheld answers, and this goal appears early enough on both desktop and phone.

1. **P1 — The worked arithmetic is wrong as displayed.**  
   **Quote:** “(0.57 × 0.55) + (2.02 × 2.07) = 4.48 paws.”  
   The displayed calculation gives 4.4949. The model uses more precise numbers, but a learner checking with a calculator will reasonably think they've misunderstood multiplication.  
   **Rewrite:** “Using the rounded numbers gives about 4.49 paws. Keeping all the digits, the model gets 4.48, shown as 4.5 in the grid.”

2. **P1 — Nova's predictions have two sources.**  
   **Quote:** “Her guesses come from her random start and nothing else.”  
   Nova's vector stays random, but each prediction also uses a toy vector learned from the other cats. Her predictions can change during training even without her ratings. This error recurs throughout the page and guide.  
   **Rewrite:** “Nova's two numbers stay where they randomly started. The toys' numbers still learn from the other cats. Together they produce guesses, but those guesses tell us nothing about Nova's own tastes yet.”

3. **P1 — The opening puzzle promises answers that don't exist.**  
   **Quote:** “From the paws they gave, guess the rest. Then check.”  
   The opening illustration marks Luna's bag and Mochi's feather with question marks. Neither has a recorded rating. Later, “?” specifically means a sealed answer. A family could choose an impossible question before starting.  
   **Rewrite:** Use dots for those two cells. Add “? = answer inside the envelope. · = never tried.” Replace the partner prompt with “Each guess Siggy's laser rating. Write both guesses down. Train, open the envelope and see who came closest.”

4. **P1 — Explain predictions outside the rating scale.**  
   **Quote:** “from 1 paw (meh) to 5 paws (MINE)” and “0.3”  
   Biscuit's laser prediction is already outside that range. The dot product has no built-in limits. Negative scores appear later without explaining how they are possible.  
   **Rewrite:** “Cats can give 1 to 5 paws. The model's guesses can fall below 1 or above 5 because its arithmetic has no stopping points. A guess of 0.3 means it overshot the low end.”

5. **P2 — A nudge can make an individual prediction worse.**  
   **Quote:** “so the guess moves toward the real rating.”  
   The regularization term also pulls both vectors toward zero. Even an exactly correct prediction can become less accurate after its update. Practice error needn't decrease every round either.  
   **Rewrite:** “Each nudge tries to reduce the miss while gently shrinking the hidden numbers. Sometimes a guess gets worse. Watch what happens over many rounds.”

6. **P2 — Teach the score before asking learners to beat it.**  
   **Quote:** “It misses the sealed ratings by 1.20 paws, typically.”  
   Learners encounter practice miss, envelope miss and the yardstick before understanding their relationship. They could compare the displayed 0.14 practice score directly with 1.20.  
   **Rewrite:** “The laser ratings we can see are 1, 4, 5 and 2, so the yardstick guesses 3 for Siggy. We score both methods on the same six hidden answers. Smaller wins. Big mistakes count extra because we square each miss before averaging and taking the square root.”

7. **P2 — The challenge encourages tuning on the test set.**  
   **Quote:** “The sealed envelope is the honest test” and “Try 20, then 50.”  
   Repeatedly choosing settings using the revealed results turns the envelope into a validation set. The optional warning arrives too late. The 200 starts also reuse exactly six answers, whose mean is 4 versus 3 for training.  
   **Rewrite:** “Your first opening checks six unseen answers. After that, you're experimenting with those same answers. To judge your winning settings fairly, we'd need another envelope.”

8. **P2 — Explain how cats borrow information.**  
   **Quote:** “cats who rated alike ended up with alike numbers”  
   Similar observed ratings don't guarantee similar vectors, particularly with missing observations. The actual mechanism is shared parameters.  
   **Rewrite:** “Mochi's bag rating helps shape Mochi's numbers. Other cats' box ratings help shape the box's numbers. Put those together and we can guess how Mochi would rate the box.”

9. **P2 — The map invites a misleading distance interpretation.**  
   **Quote:** “my laser-loving friends sit on one side, the box lovers on another.”  
   Learners may infer that the nearest toy is the best recommendation. A dot product depends on both arrow lengths and their alignment.  
   **Rewrite:** “Look at the two arrows from the center. How closely they point in the same direction matters, and so do their lengths. The distance between their tips isn't the rating.”

10. **P2 — Distinguish the invented tastes from the learned factors.**  
    **Quote:** “Because two tastes made the data, two hidden numbers can fit it”  
    Noise, rounding and limiting ratings to 1–5 can destroy an exact two-factor fit. The synthetic construction also makes this puzzle unusually favorable to the chosen model.  
    **Rewrite:** “We invented these ratings using two numbers per cat and toy, then added noise and rounded them. That gives this model a head start, although it may never reproduce every rating exactly.”

11. **P2 — Move the first prediction ahead of the explanation.**  
    **Quote:** “Matrix factorization, the method at the heart of the Netflix Prize, gives every cat and every toy two hidden numbers…”  
    The phone screen spends nearly its entire height introducing terminology and future activities. The partner invitation begins below Start and is cut off.  
    **Rewrite:** “Can you beat the model? Pick a rating for Siggy's laser before you press Train.” Put this beside Start with the relevant ratings. Introduce matrix factorization in Step 2.

12. **P3 — State the regularization objective unambiguously.**  
    **Quote:** “minimize Σ over known (c, t) of (rct − pc · qt)² + λ(‖pc‖² + ‖qt‖²)”  
    The summation's scope is unclear. The code applies the penalty once per observed training pair, which matters when Nova adds ratings.  
    **Rewrite:** “Minimize \(\tfrac12\sum_{(c,t)\in D}[(r_{ct}-p_c\cdot q_t)^2+\lambda(\|p_c\|^2+\|q_t\|^2)]\), where \(D\) contains only training ratings.”

13. **P3 — Make the numerical experiments reproducible.**  
    **Quote:** “Across starts 1 to 200, with 300 rounds, 187 beat it”  
    The supplied code leaves `rand` unspecified. I reproduced both reported win counts using Mulberry32 and row-order training data. Readers need those details to replicate them.  
    **Rewrite:** “To reproduce these runs, seed Mulberry32 with the start number, initialize seven cats then six toys, and shuffle the training ratings from grid order using the same random stream.”