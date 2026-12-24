# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — A flat spot does not mean learning stops.** “Networks learn by nudging their numbers and watching how the answer moves, so wherever a shape is flat, the nudges stop teaching anything.”

   The slider explores a fixed function. Training uses derivatives of the error to adjust weights and biases. At 5, sigmoid qualifies as flat (slope 0.00665), yet with a target of 0 and binary cross-entropy, the error’s slope with respect to the total is about 0.993. [See Goodfellow et al., §6.2.2.2.](https://www.deeplearningbook.org/contents/mlp.html)

   **Rewrite:** “A tiny slope inside a network can weaken the learning signal that travels backward. A zero slope blocks that signal along this path for this example. Other paths can still learn.”

2. **P1 — A dying ReLU can recover.** “A unit whose total is negative for every example answers 0 and has slope 0, so no nudge can bring it back.”

   Its own incoming weights receive no ordinary gradient from those examples. Changes in earlier layers or optimizer momentum can still revive it. The history drawer repeats this error.

   **Rewrite:** “If every training example lands on ReLU’s flat side, its incoming weights get no learning signal through it. The unit can get stuck, though changes elsewhere can sometimes wake it up.”

3. **P1 — The tour contradicts the code at zero.** “Sign answers −1 or +1, a perceptron's no or yes.”

   `Math.sign(0)` returns 0. The learner is explicitly invited to cross zero. A binary perceptron needs a rule for ties, and this implementation of Sign has three possible outputs.

   **Rewrite:** “Try −0.05, 0 and +0.05. Step answers 0, 0, 1. Sign answers −1, 0, +1. Notice what happens exactly in the middle.”

4. **P1 — Undefined slopes disappear from the explanation.** “Leaky ReLU keeps a little slope everywhere” and “1, everywhere from −1 to 1” (Hard tanh in the guide).

   The code returns `null` at Leaky ReLU’s zero and Hard tanh’s endpoints. Likewise, “steepest slope 0” for the switches invites confusion about their jumps.

   **Rewrite:** “Leaky ReLU has slope 0.1 below zero and 1 above. Hard tanh has slope 1 strictly between −1 and 1. At a corner or jump there’s no single slope, so that spot doesn’t count as flat.” Label the switches “Slope 0 except at the jump.”

5. **P2 — The goal asks for an impossible seventh find.** “Your goal: find a flat spot on each of Siggy's seven answer shapes, and catch the one that never goes flat.”

   A newcomer sees the goal early enough on both desktop and phone, but the actual task is to find flat spots on six shapes and identify the seventh by comparing slopes.

   **Rewrite:** “Six shapes have places where a tiny move barely changes the answer. Find one on each, then catch the seventh shape that never goes flat.”

6. **P2 — Rounding undermines an experiment.** “Hard tanh and tanh agree exactly at one total. Where? (Look closely near zero.)”

   At 0.10 both answers round to 0.100 on the illustrated display. At 6, tanh rounds to 1.000 and its slope to 0.0000, apparently contradicting two lessons.

   **Rewrite:** “At 0.10 these answers look identical. Show more digits. Which one has already started bending?” Add extra precision and display tiny positive slopes as “under 0.0001” instead of zero.

7. **P2 — The tour reveals the hunt’s answer.** “Flat (slope under 0.01) never, anywhere”.

   The Step 6 screenshot displays this answer immediately before the hunt. Meanwhile, only the helper guide explains why earlier discoveries earn no ticks.

   **Rewrite:** Replace the specimen’s flatness row with “Show me a hint” until solved. Add near Start, “Practice first. Your finds start counting in Step 7 or free play.”

8. **P2 — Define the total and distinguish the function from its output.** “Every artificial neuron ends the same way: it adds up its clues into a total, then puts the total through a shape to get its answer.”

   This overgeneralizes and skips weights and bias. A hidden neuron’s answer can simply be another neuron’s input.

   **Rewrite:** “In our neuron, each clue gets multiplied by a weight. Add those results and a bias to get the total. The activation function turns that total into an output, which can become another neuron’s clue.”

9. **P2 — Teach slope before asking learners to find it.** “Where is the slope biggest?”

   A beginner may look for the highest point. The graph’s unequal axis scales also make the green dash’s angle misleading as a numerical measure.

   **Rewrite:** “Slope tells you how much the answer changes compared with your move. Predict where the same little move will change the answer more, near 0 or near 5. Try both, then swap jobs.”

10. **P2 — Separate scores, probabilities and decisions.** “You need a score between 0 and 1, like Siggy's toe beans in Toy 1.1.”

    The range alone establishes neither a probability interpretation nor a decision.

    **Rewrite:** “Which shape gives a smooth score between 0 and 1? Suppose your rule says yes above 0.8. What happens at 0.73? To know whether 0.73 really means about 73 in 100, we’d need to check against real outcomes.”

11. **P2 — Make the comparison reproducible.** “Drag each one left of zero and compare the slopes.”

    Hard tanh’s negative side contains two different slopes and a corner. Partners can report different results and both be right.

    **Rewrite:** “Compare both shapes at −0.5, then at −2. Which one changes its slope? What happens at −1?”

12. **P3 — Specify the library interface.** “PyTorch's default is 0.01, Keras's 0.3”.

    Keras has two relevant defaults.

    **Rewrite:** “[PyTorch’s LeakyReLU layer](https://docs.pytorch.org/docs/main/generated/torch.nn.LeakyReLU.html) defaults to 0.01. Keras defaults to 0.3 in its [layer](https://keras.io/api/layers/activation_layers/leaky_relu/) and 0.2 in its [activation function](https://keras.io/api/layers/activations/#leaky_relu-function).”

13. **P3 — Describe the speech result precisely.** “Their biggest leaky and plain networks got almost the same share of words wrong, 23.7% and 23.6%”.

    Word error rate includes inserted words, so it differs from the fraction of spoken words misidentified.

    **Rewrite:** “Their largest networks scored almost equally, with 23.7 word errors per 100 spoken words for leaky ReLU and 23.6 for plain ReLU. That counts missing, extra and mistaken words.” [Original results, Table 1](https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf) · [NIST definition](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=150472#page=2)