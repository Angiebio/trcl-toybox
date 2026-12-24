# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The goal and the first move.** “Your goal: draw every digit, 0 to 9, so the reader reads it right.” “Draw any digit, 0 to 9, big enough to fill the box.”

   A newcomer sees the goal of getting all ten of their own digits recognized immediately on both desktop and phone, but the tour waits until step 7 to explain that they must select a target first. Their first successful drawing may earn nothing.

   **Rewrite step 1:** “Pick a digit under the pad. That tells the game what you meant to draw. The reader sees only your ink. Draw it big and see if you earn a tick!”

2. **P1 — The grid teaches the wrong computation.** “It squints: it adds up the ink in each 4-by-4 block of squares (the darker lines on the pad) and gets 64 numbers, each from 0 to 16.”

   With sizing on by default, the code counts ink in a transformed copy. A learner comparing the pad with the grid could reasonably conclude that the arithmetic doesn't work. Preprocessing arrives three steps too late.

   **Rewrite:** “First I resize and center a copy of your drawing and even out the strokes. Then I add up the ink in each 4-by-4 block of that copy.” Show the processed copy in step 2.

3. **P1 — Softmax, probability and decision.** “A share is a score for how well your ink matches each digit, not the chance it's right.”

   This conflates raw scores, relative probabilities and the final decision. [MLPClassifier produces probability estimates](https://scikit-learn.org/stable/modules/neural_networks_supervised.html). Whether those estimates correspond to actual success rates is a separate question of [calibration](https://proceedings.mlr.press/v70/guo17a.html).

   **Rewrite:** “The reader gives each digit a probability estimate among its ten choices. If 3 leads with 40%, it guesses 3. Would it get about four out of ten similar guesses right? We'd have to test that. Even a cat must get a digit guess.”

4. **P1 — Softmax formula.** “each score s is raised to es”

   The base and exponent are reversed in the explanation. The JavaScript implements the correct operation.

   **Rewrite:** “Raise e to the power of each score s, giving eˢ. Divide each result by the sum of all ten results.”

5. **P1 — The quiet neuron's proof.** “Even with every square full of ink, its total would be at most −0.1489, below zero, so ReLU keeps its answer at 0 for any drawing at all.”

   Filling every square also activates negative weights. That needn't maximize the total. The stated weight bound provides a much simpler valid proof.

   **Rewrite:** “Even if all 64 inputs each added 0.00012, together they'd add only 0.00768. That's nowhere near enough to overcome the −0.149 bias. This neuron always gives zero.”

6. **P2 — An unsupported training story.** “That quiet one went dark during training and can't come back.”

   Final weights establish present inactivity. They don't establish when the neuron became inactive or whether it was ever active. Zero gradient from the examples doesn't preclude updates from regularization or [Adam's accumulated momentum](https://arxiv.org/abs/1412.6980).

   **Rewrite:** “In this trained reader, one neuron stays at zero whatever you draw. During training, neurons like this can get stuck because they stop receiving feedback from the examples.”

7. **P2 — The picture versus the activation.** “Each little square shows what one looks for: orange where ink pulls it up, lilac where ink holds it back.”

   The colored tiles are already visible above an empty drawing. Learners could mistake the colors for current activity and the glow for a binary answer. The bias is invisible.

   **Rewrite:** “The colors stay put. They're the weights this neuron learned. It starts with a number called its bias and adds up the pushes from your ink. A positive total passes through unchanged and lights the tile. Otherwise it sends zero.”

8. **P2 — A missing link to the output.** “One score per digit: a weighted sum of the 32 hidden answers.”

   The code also adds `out.b[k]`. More importantly, the tour never explains how those 32 answers become competing digit scores.

   **Rewrite:** “Each digit has its own 32 weights and its own starting bias. The same hidden neuron can push the score for 3 up and the score for 8 down.” Add this to step 6 and correct the code comment.

9. **P2 — A hidden scoring rule.** “If the reader reads it as the digit you picked, it gets a tick here and in the tracker under the pad.”

   The guide additionally requires 40 squares' worth of ink. A small correctly recognized digit can apparently fail without explanation.

   **Rewrite:** “Draw your own digit using at least 40 little squares' worth of ink. When you lift the pen, a matching guess earns a tick.” Give immediate feedback when ink is insufficient.

10. **P2 — The sizing experiment can be invalid.** “With ‘Size and center’ off, draw a small 4 in one corner.”

    Step 4 just loaded an example. If it remains underneath, `fit && !pad.base` bypasses sizing altogether.

    **Rewrite:** “Clear the example first. Switch sizing off and draw a small 4 in a corner. Switch sizing back on without redrawing. What changes in the grid? Does the guess change too?”

11. **P2 — The family instructions refer to another toy.** “One of you predicts what Siggy will do; the other moves the slider.”

    There is no slider. The first invitation to play together sends both people looking for a nonexistent control.

    **Rewrite:** “One of you draws a 3. Before you close its loops, the other predicts what the reader will guess next. Try it, then swap roles.”

12. **P2 — Winning versus measuring accuracy.** “And the honest test is strangers' handwriting, digits it never saw while it learned. Yours count.”

    Players adapt their handwriting and retry until successful. Ten ticks can conceal dozens of errors.

    **Rewrite:** “Your handwriting gives the reader a new challenge. Want to measure how well it reads yours? Draw each digit once and count the first guesses it gets right. Then play for all ten ticks.”

13. **P3 — Overgeneralizing the history.** “a reader does best on handwriting like the handwriting it learned from.”

    [NIST's own Table 4](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir4912.pdf#page=47) complicates that conclusion. Training on students' digits produced similar error rates on Census workers and students, 3.5% and 3.8% respectively.

    **Rewrite:** “A reader can struggle with writing styles missing from its lessons. Learning from a wider variety of handwriting can help.”