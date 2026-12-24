# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to sort the four cat toys (the fun ones like the feather and bag from the boring/scary ones like the sock and vacuum) on that graph at the bottom, first by trying to separate them with a straight line and then with some kind of bent line.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **3** — The cat-toy story makes sense, and "Your goal" tells me what I'm trying to do, but words like "XOR," "hidden layer," and "neurons" sound like math or computer science stuff I don't know, and I can't quite see the whole puzzle or controls yet without scrolling.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
   Test three setups on the cat-toy graph—one straight line, two helpers with a bend, and two helpers without a bend—to see that a straight line can’t separate the diagonal toys, and that the "bend" is what actually lets the border curve.

5. **List every word or sentence that confused you, quoting it.**  
   - `"take away their S, so each passes its total straight through"` (I don't know what "their S" means—is it an S-shape?—or what "passes its total straight through" means.)
   - `"A new random beginning for the network's weights."` (What are "weights"?)
   - `"steps downhill"` and `"ouch (log loss)"` (I don't know what "log loss" is or why it's called "steps downhill".)
   - `"no. 7, 2 hidden units"` (What does "no. 7" mean? Why 7?)
   - `"With “One line”, drag the knobs (or train) until the line gets 9 of 12 right"` (In the screenshot I'm on "Hidden layer, no bend", and I don't see any round knobs to drag, so I'm not sure what "drag the knobs" or "train" refers to—is "train" clicking Play?)
   - `"The dashed green lines are the hidden helpers' own lines; the purple ink is Siggy's border."` (In `sigmoid-step.png`, I see the dashed green lines `h1` and `h2`, but I don't see any purple ink/border on the graph—just orange and purple dots.)
   - `"“Just enough is fun” is exclusive-or, XOR: fun when exactly one trick is on."` / `"the two-input case of parity"` / `"not linearly separable"` / `"a nonlinear activation function"` / `"the identity (linear) activation"` / `"the output unit (sigmoid)"` / `"gradient descent"` / `"a local minimum"` (All of the textbook/math terms in the table and "The science below" section.)
   - `"Take the four corners: (0, 0) and (1, 1) are not fun, (0, 1) and (1, 0) are fun. A line w₁x₁ + w₂x₂ + b would need b ≤ 0..."` (The algebra proof—I skipped right past this.)

6. **In your own words, what did you learn?**  
   One straight line can't separate things that sit on opposite diagonals (like the fun toys on one diagonal and the sock/vacuum on the other). Adding extra "helpers" doesn't fix it by itself, because adding straight lines together just makes another straight line. You need the "bend" inside the helpers so the border can actually curve around the groups.

7. **What would make you give up and close the page?**  
   Getting stuck on Step 6 or the "Try this" checklist when I can't tell if I'm supposed to click **Play**, **Step**, or drag something, or seeing **0 of 3 done** at the bottom when I already clicked through the tour—and then scrolling down into math formulas (`w₁x₁ + w₂x₂ + b`), `log loss`, and 95 lines of code, which makes me feel like I'm in the wrong class.

8. **One change that would make the goal clearer.**  
   Make it obvious how the "Step 6 of 7" tour connects to the **0 of 3** checklist below (or put the 3-step checklist right next to the Play/Step buttons), and explain "their S" / "weights" / "log loss" in plain English—or hide the math/code behind a clearly labeled "Extra / Advanced" button so it doesn't look like required reading.
