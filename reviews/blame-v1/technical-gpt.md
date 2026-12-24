# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The goal confuses sensitivity with responsibility.**  
   “Your goal: find out who's to blame for Siggy's mistake” and “every number in the relay knows its share.”

   The learner’s goal is to predict how changing one number affects the loss and discover how the chain rule calculates that effect. Newcomers see the goal early enough on both screens, but the wording promises an explanation of who caused the mistake. Gradients depend on units, can be negative and do not divide the loss into shares.

   **Rewrite:** “Which number makes the biggest difference to Siggy’s ouch right now? Try the same tiny nudge on each one, then discover how to predict the result.”

2. **P1 — Step 4 asks learners to compare different quantities.**  
   “Nudge my pull by +0.001 and compare how far the ouch moved with the multiplication under the relay.”

   The actual change is approximately 0.000125. The multiplication gives 0.125. They differ by a factor of 1,000. The JavaScript correctly divides by the nudge, but the instruction omits that essential operation.

   **Rewrite:** “The ouch moved about 0.000125. Divide that by your nudge, 0.001, and you get about 0.125. Compare that rate with the multiplication below.”

3. **P1 — A runner can have several slopes.**  
   “Each runner knows one slope.”  
   “The × passes on ‘times the clue’.”

   Multiplication has two input slopes. The loss also has two, with opposite signs. This distinction is fundamental to understanding the backward sweep and explains why clue and pull receive different blame.

   **Rewrite:** “Each incoming arrow has its own slope. Hold the other number still. A nudge to my pull gets multiplied by my clue (0.6). A nudge to my clue gets multiplied by my pull (3).”

4. **P1 — Backpropagation and learning are conflated.**  
   “the idea that lets a neural network work out which of its many numbers to change, and how much.”

   Backpropagation computes derivatives. The training procedure specifies which parameters can change, and an optimizer determines the updates. Here the clue and target also receive derivatives, although ordinarily neither would be adjusted during training. The [1986 paper, equations 7–8](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf), separates these operations.

   **Rewrite:** “The chain rule tells us how sensitive the ouch is to each number. During training, a separate rule uses those clues to adjust the pull and mood. This toy stops before that adjustment.”

5. **P2 — The opening never explains what 0.86 means.**  
   “Here's how I decided” and “squished through my S into an answer.”

   The code produces a continuous score. It contains neither a decision threshold nor a random draw. Learners could reasonably interpret 0.86 as an actual decision or an established 86% probability. Step 1 also introduces five unfamiliar terms almost simultaneously.

   **Rewrite:** “My clue measures how much it wiggles. My pull controls how strongly that matters. My mood adds a head start. The S-shaped curve turns the total into a score between 0 and 1. Higher means more inclined to pounce. This time I scored 0.86, but the target was 0 for staying put.”

6. **P2 — The picture invites confusion between values and slopes.**  
   “That's its local slope, written on its arrow.”

   In the second screenshot, following the arrow marked ×1.20 from squeak 0.60 would give 0.72, yet fear is 0.36. A novice needs an explicit distinction between calculating a value and calculating its response to change.

   **Rewrite:** “The circles show answers. The green arrow numbers tell you how tiny changes travel. Fear is 0.60 squared, or 0.36. Its arrow says ×1.20 because fear is changing at that rate here.”

7. **P2 — The second relay silently changes what blame measures.**  
   “the blame from both roads adds up.”

   Until now blame meant sensitivity of the loss. The second relay has no loss or target. A positive derivative now means increasing urge, with no implication that anything is getting worse.

   **Rewrite:** “This time forget the ouch. We’re measuring how the squeak changes my urge. Curiosity pushes it up, fear pulls it down, and we add those two effects.”

8. **P2 — Mission 3 can be solved without discovering saturation.**  
   “Get the ouch above 0.8 while the pull's blame is smaller than 0.01 (either sign).”

   Set clue to 0, mood to 3 and should to 0. The code gives loss 0.907 and exactly zero pull gradient. Mission 2’s trick solves Mission 3, bypassing the intended lesson about the sigmoid’s flat ends.

   **Rewrite:** “Keep the clue at 1 and ‘should’ at 0. Get the ouch above 0.8 while the pull’s blame lies between −0.01 and +0.01.” Enforce those conditions in the checker.

9. **P2 — Zero slope needs a more revealing experiment.**  
   “That's how a slope finds the top of a hill.”

   Zero slope alone cannot distinguish a maximum, minimum or stationary inflection. Learners may also expect a zero gradient to guarantee zero movement. At squeak 1, a +0.1 nudge actually lowers urge by 0.01.

   **Rewrite:** “Find where the two slopes cancel. Now try a little louder and a little quieter. Both lower the urge! That’s how we know this particular flat spot is a peak.”

10. **P2 — Mission scoring contradicts the tour’s visible invitation.**  
    “Each one checks itself as you change the relay” versus “Missions only count settings the learner made after the last tour step”.

    The tracker is already visible during Step 6. Someone who discovers cancellation then can reasonably expect credit.

    **Rewrite:** “During the tour you’re practising. Reach ‘Your turn’ to start collecting mission ticks.” Display this beside the tracker until scoring begins.

11. **P2 — Rounded zero can masquerade as exact zero.**  
    “Make the pull's blame exactly zero”.

    At clue 1, pull 6, mood 4 and target 0, the derivative is approximately 0.000091. The screenshot’s three-decimal format would display 0.000. This undermines the distinction between Missions 2 and 3.

    **Rewrite:** Display “+0.000091” or “positive, below 0.0005” for tiny nonzero values. Reserve “exactly 0” for genuine zeros.

12. **P3 — The code comment overgeneralizes numerical checking.**  
    “they agree when the nudge is small.”

    The included ReLU implementation chooses slope zero at zero, while every positive nudge there measures one. Extremely small nudges can also amplify rounding error, as [Baydin et al., §2.1](https://jmlr.org/papers/volume18/17-468/17-468.pdf) explain.

    **Rewrite:** “At smooth points, a suitably small nudge usually gives a close estimate. Sharp corners and computer rounding need extra care.”