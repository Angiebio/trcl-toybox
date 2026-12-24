# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The cleaner is presented as a nearest-neighbor search.** “It pulls whatever you draw toward the nearest thing it knows how to draw.” Also, “projected back toward the data manifold.”

   The JavaScript computes a reconstruction from learned weights. It never searches the training pictures. Even an ideal denoiser can blend several plausible originals. The nearest-digit display is a separate measurement, and six successful doodles establish no guarantee.

   **Rewrite:** “It learned to redraw pictures from examples of digits. Even a heart may come out looking digit-like. Let's see whether yours does. We'll use real digits to measure what changed.”

2. **P1 — The cleaner and reader are too easily confused.** “It can't say ‘that's not a digit’.” “Fool the cleaner: smudge a digit so it cleans it into a different digit.”

   The cleaner produces 256 ink amounts. The separate reader assigns a digit. A wrong reading doesn't establish that the cleaner changed the digit's identity. The reader already makes mistakes on 3.2% of clean examples.

   **Rewrite, before the first experiment:** “The cleaner draws a picture. A second network, the reader, guesses a number from 0 to 9 for each picture. It can guess wrong. What number do *you* see?”

3. **P1 — The doodle challenge promises more than it measures.** “Turn a doodle into a digit” and “at least 10 squares closer to a real digit than your drawing.”

   Fewer mismatched squares don't establish that an image became recognizable. The comparison uses only 1,000 training examples. The single displayed match also leaves unclear whether both distances use the same reference or each picture's own closest match.

   **Rewrite:** “Make a doodle more digit-like by our measure. Find a drawing whose cleaned version has at least 10 fewer mismatched squares against its closest example.” Show both distances and their respective matches, and identify the sample of 1,000.

4. **P2 — The goal needs a definition of success.** “Your goal: smudge a handwritten digit, and see if the cleaner can clean it up.”

   The learner should damage a digit and discover when reconstruction improves recognition even while changing the original handwriting; newcomers see the action immediately on desktop and phone, but the distinction arrives too late.

   **Rewrite:** “Smudge a digit. Can the cleaner help the reader get it right again? Can you catch it changing the handwriting along the way?”

5. **P2 — The empty pad already appears to contain an answer.** “Draw something first.”

   The step-six screenshot shows a blank input, a substantial purple reconstruction, a matching 4 and 44 squares of added ink. A newcomer could reasonably suspect a leftover picture or broken reset. This is an opportunity to explain biases. With zero input, the hidden values are ReLU(b₁), and the decoder also has its own biases.

   **Rewrite:** “Even a blank pad gets a picture! The network has learned starting values called biases that affect what it draws even when you give it no ink. Now add a stroke.”

6. **P2 — The twin comparison overstates the evidence.** “Given smudged digits, it mostly copies the smudges too.”

   Similar reader accuracy (76.9% versus 77.5%) cannot establish that the same smudges survived. Even similar error counts can involve entirely different squares. A compressed ordinary autoencoder can remove some noise without denoising training.

   **Rewrite:** “The twin practiced copying clean digits. On our mixed-smudge test, its pictures were about as easy for the reader to recognize as the smudged inputs. Try both on the same picture. Which marks survive?”

7. **P2 — The glowing tiles invite a binary interpretation.** “The ones lit up are what the cleaner is using to rebuild your picture.”

   A tile depicts fixed learned weights. Its glow indicates a positive activation, which can be tiny or large. Different weights can increase or decrease ink, and reusing the weights backwards doesn't undo the squeeze mathematically.

   **Rewrite:** “Each tile shows one unit's learned pattern of connections. The pattern stays put. Your drawing changes how strongly the unit responds. A glow means its response is above zero. Stronger responses give that pattern more influence.”

8. **P2 — Two different square-counting rules sound interchangeable.** “Counting changes of more than half a square” and “‘Squares different’ rounds both pictures to ink or paper and counts where they disagree.”

   A square changing from 0.49 to 0.51 crosses the ink threshold but changes by only 0.02. It counts under one rule and disappears under the other. “Half a square” also sounds spatial.

   **Rewrite:** “The change map counts large changes in darkness, greater than 0.5 on our 0–1 scale. The comparison score counts squares that switch sides of the halfway mark.” Define the table's “SQUARES WRONG” alongside it.

9. **P2 — The theoretical result needs its conditions.** “The change the cleaner makes points toward where digits are likelier.”

   [Alain and Bengio's Theorem 1](https://jmlr.org/papers/volume15/alain14a/alain14a.pdf#page=5) concerns optimal reconstruction with squared error and Gaussian noise approaching zero. This toy uses cross-entropy and different corruption processes.

   **Rewrite:** “For an idealized denoiser trained with tiny amounts of Gaussian noise and squared error, the correction points locally toward more probable pictures. Our cleaner uses different training rules, so we test what it actually does.”

10. **P2 — The evaluation caveat is buried.** “By 13 people it never saw” and “the strangers' digits were seen once in development.”

    These statements concern different kinds of exposure. The writers were excluded from training, but developers inspected test performance before finalizing the design. The guide omits that qualification.

    **Rewrite:** “These 13 writers contributed no training pictures. We did inspect an earlier model's results on this test set during development.” Put this beside the headline results and in the helper guide.

11. **P2 — The first experiment asks learners to track too much.** “Scribble on the 3 with the pen, rub bits out with the eraser, or press Specks. Watch the cleaned picture on the right, and what the digit reader makes of each.”

    Three actions, two pictures and two guesses compete for attention. On the phone, even the example extends below the first screen. The opening example's 3-to-3 reading also leaves the payoff unclear.

    **Rewrite:** “Press Specks once. Before you look at the reader, can you still see a 3? Can your partner? Now compare the reader's two guesses.” Move the longer introduction below the first playable experiment.