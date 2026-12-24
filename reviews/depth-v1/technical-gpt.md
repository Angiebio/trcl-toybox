# technical · GPT via codex exec (model from ~/.codex/config.toml)

**Goal:** Build the same zigzag with stacked layers and with one wide layer, then compare their neuron counts. Newcomers see that goal early enough on both desktop and phone.

1. **P1 — The first peg breaks the stated rule.**  
   “The toy works out each neuron's pull so the line passes through the zigzag at every neuron's spot.”  
   Try activating only the middle peg for the one-tooth tent. The target there is 1, but the network outputs 0. Every active ramp is zero at the leftmost active peg. This could make a learner think the toy is broken.  
   **Rewrite:** “Your line stays at zero through the first active peg from the left. I'll adjust the pulls to hit the target at every later active peg and at the strip's end.”

2. **P1 — Explain the extra neuron before the challenge.**  
   “A neuron buys one corner, so a zigzag with 1,024 straight pieces costs 1,024 neurons.”  
   There are only 1,023 corners. The missing explanation is essential to solving the challenge, yet it's buried in the proof and helper guide. The peg at zero also contradicts “using only neurons that bend something.”  
   **Rewrite:** “One peg starts the climb at zero. Each peak and each inside valley needs another peg. Count them together. Can you make two teeth without any spare pegs?”

3. **P1 — Distinguish a neuron's activation from the graph it produces.**  
   “Each neuron here bends a line in one place.”  
   A ReLU has one bend as a function of its own input total. A deeper neuron can switch on and off many times across the original strip. That's precisely how this example achieves its savings.  
   **Rewrite:** “A neuron lets positive totals through and turns negative totals into zero. Watch the second layer. Its second neuron wakes up wherever the first tent rises above ½. How many places does it cross that height?”

4. **P1 — Correct the definition of the output.**  
   “An ordinary wide layer, whose answer is its neurons' pulls plus a mood.”  
   This describes adding weights. The code adds weighted neuron outputs, plus a bias. The tour also risks suggesting that the second ReLU itself produces negative values.  
   **Rewrite:** “Multiply each neuron's answer by its weight, add those results, then add the bias. In our tent, the second neuron gives a positive answer, but its weight of −4 pulls the combined answer down.”

5. **P1 — Repetition is sufficient here, not necessary generally.**  
   “Only for patterns that repeat.”  
   Depth can also save neurons when approximating a smooth, steadily increasing curve such as \(x^2\). [Yarotsky's Proposition 2 and Theorem 6](https://arxiv.org/pdf/1610.01145) establish this distinction.  
   **Rewrite:** “Repeated teeth explain the savings in this example. Other patterns can also benefit when a network builds complicated calculations from simpler ones.”

6. **P1 — The jiggle table measures counts, not survival.**  
   “Kept them all” and “How many keep all 64?”  
   At six folds the sole qualifying trial had **65** pieces. None had exactly 64. A changed graph can have more pieces while losing its original corners entirely.  
   **Rewrite:** Rename the columns “Median piece count” and “At least as many pieces as before.” Ask, “Does having as many pieces mean the orange line still matches the purple one?”

7. **P2 — Separate sensitivity from training.**  
   “Real training never hands a network numbers this exact.”  
   That's an unsupported absolute. Many different weights can produce the identical function. The jiggle tests one hand-built network's sensitivity and gives no comparison with the wide network's sensitivity.  
   **Rewrite:** “We chose these weights by hand. Small random changes often spoil this particular design. Training might find a different solution, and this experiment doesn't tell us how often it will.”

8. **P2 — Correct the helper's spare-peg rule.**  
   “A neuron switched on in the middle of a straight stretch gets a pull of 0 and bends nothing.”  
   With only pegs 0 and 2/8 active against the one-tooth tent, the second peg has pull −8/3, despite sitting on a straight stretch of the target.  
   **Rewrite:** “If your line already follows a straight stretch of the target, adding a peg inside that stretch gives it zero pull.”

9. **P2 — Qualify universal approximation.**  
   “One wide layer can do anything, eventually.”  
   This blurs exact reproduction and approximation, particularly after an exact-copy challenge. The result also depends on adjustable biases and suitable activations. [Leshno and colleagues](https://archive.nyu.edu/handle/2451/14329) explicitly discuss these conditions.  
   **Rewrite:** “With enough adjustable ReLU neurons and biases, one hidden layer can get as close as you like to any continuous curve on this strip. Our eight pegs give you only eight possible starting spots.”

10. **P2 — Let the learner discover the crossover.**  
    “Why does stacking win, and when does it stop winning?”  
    The first screen reveals the answer and implies a later reversal that never occurs in the bill.  
    **Rewrite:** “Make your prediction. When will the two designs tie? At what fold will one first cost less?” Reveal the six-versus-eight comparison after the learner tries.

11. **P2 — Separate the two control modes.**  
    “Copy this zigzag (the dashed line):”  
    In the mid-tour screenshot, stacked mode is selected and the visible dashed line is the horizontal fold guide. The wide-layer instructions describe a different dashed line and pegs that aren't visible.  
    **Rewrite:** Show only the active mode's instructions. Give each challenge a button labelled “Open the 2-tooth challenge” or its equivalent.

12. **P2 — Preserve exponents in accessible text.**  
    “2k−1 teeth, 2k straight pieces” and “212 = 4,096 layers.”  
    The supplied text loses superscripts, changing the mathematics for anyone copying it or reading a flattened version.  
    **Rewrite:** Supply plain-text equivalents `2^(k−1)` teeth, `2^k` pieces, `2^k − 1` corners and `2^12 = 4,096`. Apply this throughout the proof and paper formula.

13. **P2 — Correct the circuit history.**  
    “Long before neural networks, computer scientists proved depth matters for logic circuits.”  
    [Rosenblatt's perceptron paper](https://pubmed.ncbi.nlm.nih.gov/13602029/) appeared in 1958, well before Håstad's 1986 result. The circuit description also omits negated inputs, which [Håstad's model](https://people.kth.se/~johanh/paritycorr.pdf) permits.  
    **Rewrite:** “Decades before this zigzag result, researchers showed that computing parity with AND and OR gates and negated inputs gets enormously expensive when circuit depth stays fixed.”

14. **P3 — Make the largest graph readable.**  
    “Fold all the way to 10.”  
    At the pictured graph width, 512 teeth occupy less than one screen pixel each on average. Learners cannot visually verify the doubling.  
    **Rewrite:** Add a magnified view labelled “Here are 8 of your 512 teeth. The counter measures the whole strip.”