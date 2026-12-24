# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The main takeaway misstates outlier sensitivity.** “the SVM and logistic regression a capped price per bad point” and “the perceptron never settles at all.” Both hinge and logistic losses grow without bound on increasingly wrong predictions. Their slopes are bounded. A recording error can still leave data separable.  
   **Rewrite:** “On badly wrong points, squared loss grows quadratically, while hinge and logistic losses grow roughly linearly. All three lines can move. The perceptron keeps wandering if no separating line exists.”

2. **P1 — The perceptron breaks the common recipe.** “Each teacher picks the line that makes its total smallest.” Setting every weight and bias to zero minimizes the displayed perceptron criterion on *any* dataset, despite every point tying. The algorithm updates on ties. Exhausting 1,000 rounds also [doesn't prove impossibility](https://courses.cs.cornell.edu/cs4780/2022sp/notes/LectureNotes06.html).  
   **Rewrite:** “Three teachers minimize a total cost. The perceptron keeps correcting mistakes and ties until it completes a clean round. After 1,000 rounds we report ‘hasn't settled yet.’”

3. **P1 — Logistic regression really does estimate probabilities.** “Don't call logistic regression's 0-to-1 number a probability.” This teaches helpers to deny the [model's probabilistic interpretation](https://www.microsoft.com/en-us/research/wp-content/uploads/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf#page=225). Calibration is a separate question.  
   **Rewrite:** “The raw score becomes an estimated probability through an S-shaped curve. Above 50%, we predict toy. To trust an estimate of 80%, we'd check whether about eight in ten similar predictions come true.”

4. **P1 — The street can contain mistakes even on separable data.** “Only the points on the street's edges hold it in place.” With the supplied code, moving the yarn to (0.48, 0.80) makes the SVM misclassify it, although a vertical line at 0.46 separates everything.  
   **Rewrite:** “On our starting map, three edge points hold the street open. This SVM also allows trespassers in exchange for a wider street. They tug too.”

5. **P1 — Halos promise more than they measure.** “No halo, no say.” “a point's share of the gradient.” A loss slope measures sensitivity to a score change. Actual movement after refitting also depends on the features and other points. At hinge corners, the derivative is undefined.  
   **Rewrite:** “A halo shows how sensitive this point's cost is to its score right now. It can't tell you exactly how far dragging it will move the line.” Explain the SVM's chosen subgradient, αᵢ/C, separately.

6. **P1 — The two-point experiment contradicts the code.** “Least squares, the SVM and logistic regression all agree when they're this simple.” Keep just the yarn and sock. Least squares crosses the bottom at 0.431, the other two at 0.508. The tiny penalty includes the bias and selects among otherwise tied solutions.  
   **Rewrite:** “The SVM and logistic regression draw the perpendicular bisector. Least squares can fit both scores perfectly with many different lines. Which one did our solver choose?”

7. **P1 — The visual legend contradicts the demonstration.** “A dashed ring marks a mistake for the inked teacher.” Step 6 shows several dashed orange rings alongside zero mistakes. They're also used for overshooting least-squares targets.  
   **Rewrite:** “Dashed halo = past the target. Red × = mistake.” Give mistakes a genuinely distinct symbol throughout.

8. **P2 — Introduce scores before Step 3.** “Least squares wants every toy's score to be exactly +1.” Newcomers haven't learned where scores come from. “A pull for each feature, plus a mood” leaves the bias obscure.  
   **Rewrite:** “Each teacher multiplies wiggle and size by its own weights, adds them, then adds a starting amount called the bias. Positive means toy, negative means not-toy. Zero is the line.”

9. **P2 — Goal and first interaction.** “Your goal: drag one ball of yarn around the map and find out which of four line-drawing rules flinches, and why.” Learners should predict, observe and explain how four classifiers respond to moving one example, and they see that goal early enough on both screens. The promised experiment waits until Step 6, however, and the phone initially hides the map.  
   **Rewrite:** “Predict which line will move most. Start by dragging the yarn on the map.” Offer that experiment immediately.

10. **P2 — Make the recap reproducible.** “a bad apple no line could get right” and “2 wrong in all.” A line can classify the yarn correctly by sacrificing others. The supplied code gives two least-squares mistakes at (0.15, 0.90), but three at (0.03, 0.97).  
    **Rewrite:** “No line gets all twelve right. At the marked spot, least squares misses two. Try moving farther and watch the count change.” Mark the reference position.

11. **P2 — Challenge instructions overpromise.** “every one of them outside the SVM's street” and “Any point with no halo under the SVM, dragged deeper into its own side, works.” Edge points must be allowed. Moving the mouse to (0.50, 0.10) travels 0.268 deeper into toy territory but moves least squares only about 0.007.  
    **Rewrite:** “Keep every point on or beyond its correct edge. For challenge 2, try the yarn. Watch whether least squares moves enough.”

12. **P2 — Training success doesn't establish trust.** “a new point just past it is a coin toss.” The perceptron assigns no probability. Boundary proximity alone establishes no error rate.  
    **Rewrite:** “A small measurement change could flip that prediction. To decide which teacher to trust, test them on labeled examples they haven't seen.”

13. **P2 — Keyboard users lack a documented way to complete the goal.** “arrow keys move a cursor” and “Enter adds a point there.” Neither describes moving an existing point.  
    **Rewrite:** Implement and document “Space picks up the nearest point. Arrow keys move it. Space drops it and completes one drag.”

14. **P2 — Separate fictional labels from pet safety.** “Any cat would agree the yarn is a toy.” Families could take this literally. [Cornell advises avoiding swallowable strands](https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/safe-toys-and-gifts).  
    **Rewrite:** “On Siggy's pretend map, yarn counts as a toy. Keep real loose yarn away from cats.”

15. **P3 — Update the solver history.** “which the widely used LIBSVM software also uses.” [LIBSVM](https://www.csie.ntu.edu.tw/~cjlin/libsvm/) switched to second-order working-set selection in version 2.8.  
    **Rewrite:** “We use the maximal violating pair rule used by earlier versions of LIBSVM.”