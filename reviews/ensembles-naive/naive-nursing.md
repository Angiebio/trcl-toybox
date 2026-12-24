# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / the goal:** I'm supposed to press Start and see if a group of kittens voting together is better at sorting out which things are toys than just one kitten working by itself.
2. **How sure I am (1–5):** **4**. The orange "Your goal" text and the big orange "Start" button make it pretty clear how to begin, even if the graph at the bottom and terms like "bagging" and "40 notes" feel a little unfamiliar.
3. **First thing I would click or touch:** The orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
The goal is to see when a group of 25 kittens voting together is better at sorting out new toys than one kitten working alone—and to find out when the group actually does worse.

**5. List every word or sentence that confused you, quoting it.**
* `"Aggarwal §5.5.1–5.5.3"`
* `"bagging"` / `"bootstrap aggregating"` / `"bootstrap handful (forty notes drawn at random with replacement)"`
* `"The wash is the verdict in view"`
* `"17 of 25 saying toy is a vote, not a 68% chance"`
* `"the verdict in view disagrees with the label"`
* `"Bendy (little networks)"` / `"small neural network"`
* `"new starting weights"`
* `"overfitting (high variance)"` / `"high bias"` / `"logistic regression"`
* `"10 tanh units, trained by plain gradient descent for 2500 steps at a rate of 2, on clues re-centered to run from −1 to 1"`
* `"1 − 1/e"`
* `"squared error"`
* `"generalization"` / `"parametric model selection"` / `"batch normalization"` / `"ImageNet"`
* `"not a vox populi, but a vox expertorum"`

**6. In your own words, what did you learn?**
I learned that if you give 25 kittens each their own random mix of the notes, they each draw a slightly different line around what counts as a toy, and when they vote together, their mistakes in between the notes mostly cancel out so they do better on new things than one kitten alone. But if the kittens can only draw straight lines, voting doesn't help because they all miss the round middle in the same way.

**7. What would make you give up and close the page?**
The graph in [sigmoid-step.png](naive-rest/sigmoid-step.png) has so many overlapping green lines, orange dots, purple squares, and rings that it's hard to tell what I'm even looking at, and scrolling past the activity into all the math and textbook terms (`tanh`, `gradient descent`, `1 − 1/e`, `logistic regression`) makes me feel like I'm in the wrong class.

**8. One change that would make the goal clearer.**
Keep the top and the "Try this" challenges in plain everyday words without textbook terms like `"high variance"`, `"logistic regression"`, or `"starting weights"`, and let me turn off all those extra green lines on the map by default so I can actually see what the lone kitten and the group are doing.
