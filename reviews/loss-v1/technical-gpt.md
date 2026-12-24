# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The sigmoid gives the wrong probability in the dog example.**  
   “Put my lean through my sigmoid tail and you get my share for the truth.”  
   The sigmoid of her lean gives the probability assigned to *toy*. The probability assigned to the actual outcome is σ(m), as the code correctly implements. The distinction matters because learners could conclude that predictions depend on knowing the answer.  
   **Rewrite:** “My sigmoid turns my lean into a chance of ‘toy’. If I give toy 80%, that leaves 20% for ‘not a toy’. Once we know what appeared, we score the chance I gave it.”

2. **P1 — The slope and the direction of learning are confused.**  
   “The green dash is its slope: how hard learning would push me, and which way.”  
   Gradient descent moves opposite the gradient. Furthermore, `slopes` computes dL/dm, whereas the horizontal axis is ŷ. The displayed slope must multiply the returned value by y. Verify that conversion in the graph code. At lean zero, log loss should have slope −0.50 for the mouse and +0.50 for the dog.  
   **Rewrite:** “The green dash shows which way the hill tilts. Learning would try to move downhill. A steeper hill gives a stronger nudge.”

3. **P1 — The fifth challenge can appear impossible.**  
   “She leaned the wrong way, and every meter reads 3 or more.”  
   Step 6 introduces a fourth meter that can never exceed 1. A learner who leaves it visible can reasonably conclude that the challenge is broken.  
   **Rewrite:** “She's leaning the wrong way, and Squared, Hinge and Log loss each read at least 3. The lilac bonus meter doesn't count.”

4. **P1 — The summary promises training outcomes that the demonstration cannot establish.**  
   “Pick squared error and it learns to be exactly right by 1, not more.”  
   “Pick log loss and it keeps nudging every example to be surer”  
   These describe individual loss preferences as guaranteed learning outcomes. Examples share weights and can disagree. If identical clues precede seven mice and three dogs, the best shared log-loss forecast is 70% mouse.  
   **Rewrite:** “Each example asks for a different adjustment. Training has to balance those requests across many examples. The meter you choose affects that balance.”

5. **P2 — The goal is visible early, but the rules for earning credit are hidden.**  
   “Each one checks itself as you go and stays ticked once found.”  
   The learner is meant to find five readings and explain why different losses score the same guess differently, and that goal appears early enough on both desktop and phone. However, the guide says discoveries during steps 1–6 don't count. The challenge list is also separated from the controls by scrolling.  
   **Rewrite:** “Explore first, then collect five readings in Step 7 or free play.” Keep a compact progress indicator beside the slider.

6. **P2 — Confidence, direction and correctness need separating.**  
   “and the bigger the number, the surer she is.”  
   The code comment is wrong for negative scores. “Make me right by 3” also assumes newcomers understand signed margins. A score's magnitude needn't represent calibrated confidence in a real model.  
   **Rewrite:** “The sign tells you which answer I pick. Distance from zero shows how strongly I lean in this game. If it's the dog and I lean −3, I'm right by 3.”

7. **P2 — The lesson risks discrediting squared error for classification generally.**  
   “Why squared error is awkward for yes-or-no”  
   The overshooting problem comes from squaring the difference between an unrestricted score and a fixed target. Squared error on a probability is a legitimate, strictly proper scoring rule. [Gneiting and Raftery](https://sites.stat.washington.edu/people/raftery/Research/PDF/Gneiting2007jasa.pdf) explain why.  
   **Rewrite:** “Why squaring the raw lean can be awkward.” Add a comparison at lean +1 with the mouse. Raw squared error is zero even though Siggy assigns the mouse only 73%.

8. **P2 — Step 6 illustrates its central claim with unreachable numbers.**  
   “a share of 0.01 for the truth costs 4.61, and 0.001 costs 6.91.”  
   The slider bottoms out at approximately 0.018 probability and 4.02 log loss. Learners may hunt for settings that don't exist.  
   **Rewrite:** “Make me wrong by 4. Log loss reaches 4.02, while squared on my share reaches just 0.96. With a longer slider, log loss could keep climbing forever.”

9. **P2 — The graph can contradict the numerical readout.**  
   “The dots ride each curve at her lean”  
   In the mid-tour screenshot the squared marker sits at 5 while the meter reads 12.25. The hollow marker's meaning is unexplained. Additionally, squared probability error rounds to 0.00 at margin 3 despite remaining positive.  
   **Rewrite:** “A hollow dot at the top means the reading is higher than the graph can show. Check the number above.” Display tiny positive losses as “<0.01”.

10. **P2 — The SVM explanation excludes important support vectors.**  
    “the solution depends only on the examples near the boundary.”  
    Badly misclassified examples can be far from the boundary and still influence the solution. Examples exactly on the margin can matter despite zero hinge loss. See [Bishop, §7.1](https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf#page=354).  
    **Rewrite:** “Examples safely beyond the margin on the correct side stop contributing. Examples on the margin, inside it or on the wrong side can still shape the boundary.”

11. **P2 — Changing logarithm bases changes the readings.**  
    “or in log base 2, but for two answers it's the same quantity.”  
    Changing bases rescales the loss and its gradient. A coin-flip prediction costs approximately 0.69 here and exactly 1 in base 2.  
    **Rewrite:** “Different label conventions give equivalent formulas. Different log bases change the units. Our meter uses natural logs.”

12. **P3 — Two challenges overlap without explanation.**  
    “Hinge says 0, but log loss still says more than 0.1.”  
    “She's right, and squared still says 1 or more.”  
    Margins 2.0, 2.1 and 2.2 satisfy both. A single drag can earn two ticks without the learner understanding either.  
    **Rewrite:** “Bonus puzzle! Can you make readings 3 and 4 light up together? Explain why.”

13. **P3 — The history headline makes an unnecessary priority claim.**  
    “Weather forecasters were keeping score first.”  
    First among whom, and for what kind of prediction? The page itself describes earlier mathematical error scoring. [Brier's original paper](https://viterbi-web.usc.edu/~shaddin/teaching/cs699fa17/docs/Brier50.pdf) offers a more interesting hook about rewarding honest forecasts.  
    **Rewrite:** “How do you grade a 70% chance of rain?”