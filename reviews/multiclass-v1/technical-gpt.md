# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The “No island” challenge teaches the wrong impossibility.**

   “It never gets that thing right.”

   Convexity guarantees that *some* example must be wrong. The enclosed example can be right at the expense of a surrounding one. I reproduced this with the supplied code: move the vacuum to (0.70, 0.10). After 300 steps, the mouse inside the green rubber band is correctly classified and the vacuum is wrong. Correct the AI guide and challenge completion condition accordingly.

   **Rewrite:** “Can Siggy get the hidden thing right without getting a surrounding thing wrong? After 300 steps, see which things she sacrifices.”

2. **P1 — The central limitation is attributed to the wrong thing.**

   “find out what one score per kind can and can't do.”

   The learner’s goal is to train a three-way sorter and discover which arrangements defeat it, and newcomers see that goal early enough on both desktop and phone. However, one score per kind can produce extraordinarily complicated territories. The restriction comes from using *linear* scores on the two given features.

   **Rewrite:** “Teach Siggy to sort things three ways using movement and loudness. Then try to stump her by putting things where straight borders won't work.”

3. **P1 — Erasing a class does not remove its output.**

   “Erase every run-away thing. Now there are two kinds.”

   The supplied classifier retains three scores because `step` uses `m.b.length`. Erasing examples leaves a third softmax term in the denominator. The stated sigmoid identity requires two outputs. Unless additional interface code rebuilds the classifier, this experiment cannot demonstrate the claimed equivalence.

   **Rewrite:** “Erase the run-away examples. Does ‘run away’ still get a share? Now switch to a two-score model and compare it with logistic regression.” Provide that switch.

4. **P1 — The definition of a border contradicts the mathematics and code.**

   “the purple ink is where two kinds' scores tie.”

   “every spot belongs to someone (ties happen only on the borders themselves).”

   Scores of 8, 2, 2 contain a tie without a decision boundary. Only ties for first place matter. Moreover, `winner()` returns −1 on a top tie, including everywhere at initialization. Calling all twelve examples “on the wrong side” before any border exists compounds the confusion.

   **Rewrite:** “Purple marks where two or more kinds tie for the lead. An exact tie gives Siggy no single answer, so we count it as a miss.”

5. **P1 — The challenges promise outcomes their conditions cannot guarantee.**

   “any points with all three kinds will do.”

   “Find the three-way tie”

   “the three of them meet at one spot.”

   Overlapping labels can make perfect classification impossible. Even perfectly sortable classes can occupy three parallel strips without a common junction. And 50%, 25%, 25% satisfies the challenge despite having a clear winner.

   **Rewrite:** “Use the starting points for these first two challenges. Find a near-tie where everyone gets at least 25%. Can you get closer to one-third each?”

6. **P1 — The guide confuses model probabilities with calibration.**

   “Don't call the shares probabilities or chances. They're probability-shaped scores”

   Softmax outputs are the model’s predicted probabilities in multinomial logistic regression. Calibration concerns how well those predictions match observed frequencies. Teaching learners to deny the probability interpretation creates an unnecessary obstacle later. [Bishop §4.3.4](https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf#page=229)

   **Rewrite:** “The shares are Siggy's predicted probabilities. A 90% prediction is her estimate. To see whether she earns that confidence, check how often she's right on new examples where she predicts 90%.”

7. **P2 — A training step can hurt an individual example.**

   “Each step, every thing raises its own kind's score a little and lowers the other kinds' scores”

   The code averages competing contributions before updating. On the very first step, the cushion’s nap share falls from 33.3% to 30.5%. The guide’s “Softmax's gradient” also describes the gradient of cross-entropy loss with respect to weights.

   **Rewrite:** “Each example asks for more share for its own kind. Siggy combines all those requests into one update. Some examples can lose ground while the group improves.”

8. **P2 — The tour leaves a 326-step teaching gap.**

   “How many steps until every thing sits in its own kind's territory?”

   “On the starting points that takes 335 steps”

   Running the supplied code gives zero classification mistakes at step **9** and average loss below 0.15 at step **335**. Learners can reasonably think the tracker is broken. Also, `step()` returns the pre-update loss, so verify that the tracker measures the updated model.

   **Rewrite:** “Pause when the last mistake disappears. Why is the challenge still open? Keep playing. Ouch measures how little share the right answers get, even when they're already winning.”

9. **P2 — The perceptron comparison misdescribes its output and stopping condition.**

   “it only says which kind wins, not by how much.”

   The probe displays raw scores, so learners can compare winning margins. The perceptron also cannot reach zero mistakes on the impossible arrangement from Step 6.

   **Rewrite:** “Restore the starting points. This teacher shows scores without turning them into percentages. It stops when every answer is right, if that’s possible.”

10. **P2 — The map needs a clearer visual explanation before the mathematics.**

    “Orange circles I chase, purple squares I nap on, green triangles I run away from.”

    Step 6 shows dashed polygons alongside “No guess yet.” Beginners could easily mistake the rubber bands for learned boundaries or assume Siggy recognizes the pictures.

    **Rewrite:** “The shapes show the answers we gave Siggy. She sees only movement and loudness. After training, the background shows her guesses. The dashed bands wrap the examples, wherever her guesses land.”

11. **P2 — The weight and bias metaphors arrive without definitions.**

    “each with its own pulls and its own mood”

    A mood sounds temporary or emotional. A pull sounds like attraction toward a location. Neither explains what multiplying a feature or adding a constant accomplishes.

    **Rewrite:** “Each kind starts with a score called its bias. Two numbers called weights tell me how much movement and loudness raise or lower that score.”

12. **P2 — The guide overgeneralizes the weakness of binary classifiers.**

    “Gluing two-class lines together (one-versus-the-rest) leaves ambiguous regions”

    Independent yes/no votes can conflict. Standard one-versus-rest classification can instead select the largest continuous output, as [Rifkin and Klautau describe](https://jmlr.org/papers/volume5/rifkin04a/rifkin04a.pdf).

    **Rewrite:** “Three separate yes/no votes can disagree. One way to settle that is to compare their scores and choose the highest.”

13. **P3 — The family activity assumes unfamiliar vocabulary.**

    “One of you puts the probe down and guesses the shares out loud; the other reads them off.”

    Neither term has been explained at this point, and placing the probe reveals the answer.

    **Rewrite:** “After training, point near a border. One person guesses which choice will win and by how much. The other taps the spot to check. Swap roles!”