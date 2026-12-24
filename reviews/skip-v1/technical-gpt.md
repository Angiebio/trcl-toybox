# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Define the learning signal before asking learners to interpret it.**  
   “Your goal: give every layer of a tall stack a shortcut around it, and see how much more of the learning signal reaches the bottom.”  
   The goal is to compare how shortcuts affect sensitivity through a deep stack and explain when they help or fail, and newcomers see it early enough on both desktop and phone. But “1 in 2.87 million” sounds like a probability. The toy computes the derivative of the final output with respect to an earlier value. Nothing is being trained.  
   **Rewrite:** “Give the bottom number a tiny nudge. How much does the top answer change? We call that sensitivity the signal. Learning uses signals like this to adjust weights.”

2. **P1 — The chart silently loses the sign of the gradient.**  
   “Each dot is the signal at that layer's answer, starting at 1 at the top”  
   At step 6, the plain stack alternates between positive and negative sensitivities. The first step back from the top is approximately −0.447, yet the graph shows a positive height. This obscures the central lesson about cancellation. In the skip stack, the dots also represent block outputs, which include the shortcut.  
   **Rewrite:** “Read from right to left. Height shows the size of the signal at each block’s output. A minus sign means a nudge there moves the final answer in the opposite direction.” Add distinct negative markers.

3. **P1 — Separate the bend’s slope from the layer’s derivative.**  
   “The layer's own slope is added to that 1, and it can be negative.”  
   The adjacent display says “slope 0.1966”. Both available bends have nonnegative slopes. The negative contribution comes from the weight. Learners searching for a negative S-curve slope will never find one.  
   **Rewrite:** “The bend’s slope here is 0.1966. Multiply by the pull of −2 and the layer contributes −0.3932. Add the shortcut’s 1 and the block passes back 0.6068 times the incoming signal.”

4. **P1 — Correct the generalization about short paths.**  
   “most of the signal travels the short ones.”  
   The helper guide also says the longest road “is the faintest.” Neither holds across the permitted settings. With ten active ReLUs, pull 2, mood 0 and clue 0.5, the largest combined contribution comes from roads through seven layers. The longest individual road contributes 1,024. [Veit et al.](https://arxiv.org/pdf/1605.06431) reported an empirical finding in trained networks.  
   **Rewrite:** “With our starting S curve, short roads contribute most. Try ReLU with pull 2. Which roads contribute most now?”

5. **P1 — Make Mission 3 distinguish fading from reversal.**  
   “make the signal through the skip stack smaller than 1/1000 anyway.”  
   With ReLU, pull −4, mood 4 and clue 0.5, the result is −3. That is numerically smaller than 0.001 but three times as large in magnitude. The supplied code omits the mission checker, so verify its comparison. Also, “Mission 3 finds one example where it is cancelled” overstates what passing requires.  
   **Rewrite:** “Make the signal’s size less than 0.001, whether positive or negative. Can you make it exactly zero?” Check `Math.abs(signal[0]) < 0.001`.

6. **P2 — The code manufactures exact zeros.**  
   “anything that close counts as 0”  
   With plain ReLU, pull 0.1, mood 0 and clue 0.5, layer 12 has a genuinely positive total near 5 × 10⁻¹³. The code replaces it with zero, destroying a legitimate sensitivity of 10⁻¹². This contradicts the graph’s distinction between exact zero and tiny values.  
   **Rewrite:** “We distinguish zero from values too small to draw.” Replace blanket rounding with a narrowly targeted roundoff correction for cancellation, and regression-test this example.

7. **P2 — Explain why the longest road differs from the plain stack.**  
   “The one road through every layer works like a plain stack”  
   Learners see 1 in 2.87 million versus 1 in 41.5 quintillion for apparently identical calculations. Adding shortcuts changes the values entering later bends and therefore their slopes. The roads are terms in a derivative expansion, not separate networks running independently.  
   **Rewrite:** “Both multiply ten layer contributions. But the shortcuts changed what reached each layer on the way up, so the slopes on the way back are different.”

8. **P2 — Qualify examples that depend on unchanged controls.**  
   “each layer passes down at most a quarter of it.”  
   “With ReLU and a pull of 1, every block doubles the signal.”  
   The quarter bound assumes pull 1 here. ReLU doubles the signal only while active. Mood −1 and clue 0.5 leave every ReLU off. The suggested cancellation experiment also depends on the clue.  
   **Rewrite:** “With pull 1, the S passes back at most a quarter. With ReLU, pull 1, mood 0 and clue 0.5, every block doubles it.” Give complete starting settings for each experiment.

9. **P2 — Remove the assumed prerequisite.**  
   “Here's my stack from The Fading Signal”  
   That toy is marked “coming”. Step 1 introduces several unfamiliar terms before explaining them, and step 3 adds four unexplained multiplication factors.  
   **Rewrite:** “Start with a number called the clue. Each layer multiplies it by a weight (pull), adds a fixed amount (mood), then uses a curve (bend) to make its answer. The next layer receives that answer.” Demonstrate one numerical example before introducing the backward calculation.

10. **P2 — Correct the identity-shortcut history and mathematics.**  
    “always open, always exactly the input.”  
    “Only an exact skip works this way”  
    The [original ResNet paper](https://arxiv.org/pdf/1512.03385) also used projections where dimensions changed. Mathematically, even a shortcut adding a constant has derivative 1. The [follow-up paper](https://arxiv.org/pdf/1603.05027) also requires attention to what happens after addition.  
    **Rewrite:** “ResNet used ungated shortcuts, often copying the input unchanged. Some changed its dimensions. Here we copy the input and leave the sum untouched, giving the shortcut a derivative of 1.”

11. **P3 — Make the graph readable during the challenge.**  
    “0.127” and “0.21”  
    In the step-6 screenshot these labels nearly run together. Tiny graph lettering and the thousandfold grid spacing make the selected layer difficult to inspect, especially for older participants.  
    **Rewrite:** “At the clue: 0.127. At layer 1: 0.210.” Put these in a separate, larger readout and highlight the corresponding dots.