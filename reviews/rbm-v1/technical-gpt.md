# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The game’s novelty test does not establish generalization.**  
   “a copy, and a new dream” → “memorizing, and generalizing”  
   “with just 3 nines, 40 of 60 dreams were new.”  
   I reran the experiment. All 40 “new” nines were **the same rounded picture**, exactly the pixel-by-pixel majority vote of the three lessons. The machine produced that picture before Study, too. Distance from training examples establishes neither originality nor generalization.  
   **Rewrite:** “Our game calls a picture new if enough squares differ from every lesson. Even the same picture can earn that label repeatedly. Can you catch two genuinely different nines?” Remove the textbook equivalence.

2. **P1 — The pile-size experiment changes the learning rate.**  
   “Every pile was studied for the same 3,000 looks”  
   `const step = rate / N;`  
   The code updates after each example. The three-example pile gets a multiplier of 0.0333 per example, versus 0.01 for larger piles. Holding it at 0.01 changed the three-nines result from 40 new dreams to **zero**. The main sevens result survived.  
   **Fix and rewrite:** Use a constant per-example multiplier, recompute every tally, and say “I look at 3,000 examples in all, using the same learning rate for every look.”

3. **P1 — The displayed and scored dream differs from the sampled picture.**  
   “then the picture rolls its dice from the hidden units, 200 times.”  
   “Each dream is rounded to ink or paper”  
   `dream()` samples binary pixels into `v` but saves probabilities `p`. This distinction materially changes the experiment. With ten sevens, scoring the final sampled pictures yielded 44 new dreams out of 60, versus three using rounded probabilities.  
   **Rewrite beside the canvas:** “Darker means a higher chance of ink. I roll dice using those chances to keep dreaming. For scoring, we turn chances above 50% into ink.” Show the scored picture alongside.

4. **P1 — The comparison picture teaches the wrong weight-update rule.**  
   “Right: where they differ, which is where my links change the most.”  
   The difference image shows \(v_0-v_1\), which determines the visible-bias update. Weight changes also depend on hidden-unit probabilities. A nearly matching square can have a large weight update. Show me one itself changes no weights.  
   **Rewrite:** “Right: where my quick dream missed ink or added extra ink. To adjust a link, I also check how likely its hidden unit was to switch on.”

5. **P1 — The proposed explanation exceeds the evidence.**  
   “three pictures are few enough for 16 hidden units to simply remember; thirty are not, so the units have to learn pieces that many 7s share”  
   Sixteen binary units aren't sixteen memory slots. No demonstrated capacity limit forces this explanation. Moreover, before Study, all twenty initial dreams from thirty sevens passed both picture tests in my rerun.  
   **Rewrite:** “With these piles, thirty examples produced fewer close matches. Learning shared strokes is one possible explanation. Let's compare dreams before and after studying to see what changed.”

6. **P2 — Links don't light up, and increasing a weight can weaken inhibition.**  
   “Links that light up together on the real 7 get a little stronger; links that light up together in my quick dream get a little weaker.”  
   Units switch on. Links are signed numbers. The code uses hidden probabilities in both update products, with sampled hidden states used to generate the reconstruction, consistent with [Hinton’s guide, §3](https://www.cs.toronto.edu/~hinton/absps/guideTR.pdf).  
   **Rewrite:** “For each link, I compare how much its square and hidden unit go together in the lesson and in my quick dream. I nudge the link’s number up or down according to the difference.”

7. **P2 — Biases disappear from the intuitive explanation.**  
   “whichever units are on add their links together, and that decides how inky each square is likely to be.”  
   Every square also has a learned starting tendency. The code initializes its bias to the log-odds of its ink frequency, clipped to 1–99%. This explains why recognizable digits appear before training.  
   **Rewrite:** “Each square starts with its own tendency to be inky. Every hidden unit that's on can push that chance higher or lower. Studying changes both the starting tendencies and the links.”

8. **P2 — The reader is an imperfect judge.**  
   “the digit reader from Toy 1.9, which never saw her dreams, says what it reads.”  
   The reader trained on the same handwriting collection and must choose among ten digits, even for nonsense. Its displayed percentage can easily be mistaken for the probability of being correct.  
   **Rewrite:** “Another machine makes its best guess. Its percentage shows how it divided its vote among ten digits. It can be confidently wrong. What digit do you see?”

9. **P2 — The winning condition arrives late.**  
   “Your goal: teach Siggy some handwritten digits, then catch her dreaming new ones.”  
   The learner must train Siggy and catch recognizable, sufficiently different handwriting for three distinct digits, but newcomers see only the broad aim early enough on either desktop or phone.  
   **Rewrite near Start:** “Can you catch three different digits? Each earns a tick when the reader recognizes it and at least eight squares differ from even the closest lesson. Start with sevens.”

10. **P2 — The central experiment needs a visible comparison.**  
    “Then choose 100 under Lessons, and study and dream again.”  
    The gallery retains earlier dreams without labeling their pile sizes. Learners must remember which results belong together. The concluding explanation emphasizes thirty instead of the hundred they just tested.  
    **Rewrite:** “Dream five times with 3 lessons, then five times with 30. Which pile produced more copies?” Keep two labeled result rows visible together.

11. **P2 — The exact learning rule doesn't require endless sampling.**  
    “which means running its dice to the end, a very long time.”  
    Gibbs sampling has no final roll. This particular RBM even permits exact computation by summing over its 65,536 hidden configurations.  
    **Rewrite:** “The exact rule needs an average over the machine's whole distribution. Computing that gets expensive as machines grow. Long sampling runs can estimate it. Our shortcut starts at a lesson and takes just one step.”

12. **P3 — The weight-tile caption contradicts the picture.**  
    “Before studying: the links are tiny and random, so the tiles are nearly blank.”  
    The mid-tour screenshot shows conspicuous colored speckles because the display rescales to the current largest weight. Color intensity cannot reliably indicate growth across training.  
    **Rewrite:** “Before studying, the links are tiny and random. We've turned up the colors so you can see them.” Add a numerical scale or offer a fixed-scale view.