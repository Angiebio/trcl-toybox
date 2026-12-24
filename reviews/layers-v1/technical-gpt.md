# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Explain what the numbers mean before anyone plays.**  
   “POUNCE!” / “answer 1.00” / “A: toys”  
   The decision rule is buried in the code and AI guide. A newcomer could reasonably read 1.00 as certainty or a 100% chance of pouncing. The actual score here is approximately 0.999899, rounded for display.  
   **Rewrite beside the diagram:** “A neuron lights when its total is above zero. With the S, that means a score above 0.50. Siggy always pounces above that cutoff. At a tie she stays put. Her score isn’t a probability.”

2. **P1 — The picture teaches the wrong effect of negative weights in step 6.**  
   “Lines are pulls: orange pulls toward lighting up, lilac holds back, thicker is harder”  
   With the bend removed, B sends −1.80 through a weight of −3. That **adds 5.40** to Siggy’s total. A negative weight can increase the total when its input is negative. Thickness represents weight magnitude, which differs from actual contribution.  
   **Rewrite:** “Each line multiplies the number passing through it. Orange means a positive multiplier, lilac a negative one. Tap a line to see what it adds.” Show the signed product during the animation.

3. **P1 — The central feature-learning example contradicts the diagram.**  
   “Nobody measured ‘big’ for me, but helper B's answer works like a brand-new clue.”  
   Someone explicitly measured “huge.” B transforms that single measurement. This misses the opportunity to demonstrate combining clues into a genuinely useful feature.  
   **Rewrite:** “You already measured how huge each thing is. B turns that measurement into a warning signal. Later, you’ll combine several clues to make a toy spotter.”

4. **P1 — Helpers aren’t on/off switches.**  
   “So I pounce on squeaky things that aren't big”  
   With the tour settings, set squeak to 0.60 and huge to 0.40. A lights, B stays dark, yet Siggy stays put. The supplied code gives her a score of 0.399. She receives both continuous values, including the dark helper’s contribution.  
   **Rewrite:** “I listen to how strongly each helper answers. A encourages me, B holds me back, and A has to outweigh B by enough to overcome my sleepy mood. Even a dark helper can influence me.”

5. **P2 — Distinguish the goal from the demonstration.**  
   “Your goal: give Siggy two helper neurons, a toy spotter and a danger spotter, and teach her to decide from what they say.”  
   The goal appears early enough on desktop and phone, but the illustrated targets look like current results, omit the sock, and contradict the initial squeak detector.  
   **Rewrite:** “Make A light only for the mouse and feather, B only for the vacuum and dog, and Siggy pounce only on the two toys, leaving the sock alone.” Label the pictures “Your targets” and the opening network “Practice settings.”

6. **P2 — Teach the controls before asking learners to experiment.**  
   “Each helper does exactly what I did in Toy 1.1: each clue times its pull, plus a mood, through the S.”  
   This assumes three unfamiliar concepts and a previous lesson. “Mood” can suggest a changing emotional state instead of a fixed starting value.  
   **Rewrite:** “A starts at −2. The mouse’s squeak adds 0.90 × 4 = 3.60. That makes 1.60. The S squeezes that into a score of 0.83. Try changing the multiplier, then the starting value.”

7. **P2 — Make the blank challenge intelligible.**  
   “Here's a blank network: every pull and mood at zero.”  
   Blank sigmoid helpers both send 0.50. A learner expecting silence may be baffled when changing only Siggy’s pulls makes her pounce on everything.  
   **Rewrite:** “Everyone starts exactly on the fence. Each helper sends 0.50 for every object. First make A give different answers to the feather and sock. Leave my controls alone until both helpers are ready.”

8. **P2 — The challenge doesn’t require Siggy to use both helpers.**  
   “Build the spotters, then let her decide.”  
   Once A correctly identifies the toys, Siggy can use A alone with weight 2 and bias −1, ignoring B entirely. All three checks can pass. This is a useful discovery worth surfacing.  
   **Rewrite:** “After solving it, turn Siggy’s pull on B to zero. Does she still get everything right? What extra information does B give her?”

9. **P2 — Separate the total from the final activation in the collapse demonstration.**  
   “compare my answer with the one-neuron answer” / “Siggy's total, through her helpers, is 9.20.”  
   The comparison displays totals while the diagram displays a score. Only the helpers lost their S. The equivalent weights also exceed the normal slider limits.  
   **Rewrite:** “Both routes give a total of 9.20. Both still use Siggy’s S, giving the same score of about 0.9999. The equivalent neuron may need stronger pulls than our sliders allow.”

10. **P2 — Narrow the architectural claims.**  
    “the shape of every deep network, in miniature” / “layers, with their bend, are the only way.”  
    Deep networks can have recurrent connections, branches and shortcuts. XOR establishes a limitation of a single weighted-sum classifier operating on the original inputs. Other representations can solve it. [Goodfellow et al., §6.1](https://www.deeplearningbook.org/contents/mlp.html)  
    **Rewrite:** “This is a miniature feed-forward network. In Toy 1.8, one neuron using the two original clues can’t solve the puzzle. Helpers with bends can.”

11. **P2 — Distinguish hand design, supervision and training.**  
    “a hidden activation, a learned feature” / “The network that sorted out a family tree by itself.”  
    This toy’s features are hand-designed. The historical network received extensive supervised training. Backpropagation computes gradients, and an update rule changes the weights. [Original 1986 paper](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf)  
    **Rewrite:** “You designed these features yourself. In the family-tree experiment, researchers supplied 100 relationship facts. Training adjusted the weights, and useful hidden features emerged without anyone assigning those features directly.”

12. **P3 — State the approximation theorem’s output condition.**  
    “any smooth pattern, over a bounded range of inputs”  
    The cited result uses a weighted sum of hidden activations. Siggy’s final sigmoid restricts her output range. [Cybenko, 1989](https://papers.baulab.info/papers/Cybenko-1989.pdf)  
    **Rewrite:** “With enough S-shaped helpers, a weighted sum of their answers can approximate any continuous function on a closed, bounded box of inputs as closely as you like. Siggy adds one more S to keep her score between zero and one.”