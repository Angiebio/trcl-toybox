# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to move a cat named Siggy onto her cushion by step 20 and keep her there until step 80, using some slider while only checking 4 or fewer "weigh-ins" each step.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **3.** The goal box and the big orange text say what I'm trying to do, and I see it's a two-player thing where one person guesses and the other moves a slider, but I don't actually know what "weigh-ins," "mini-batches," or "shrinking steps" mean yet—or where the slider is.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   Set the batch size to 4 or less, pick a step size (and probably turn on shrinking steps), and press Walk so Siggy reaches her cushion by step 20 and doesn't wobble off it before step 80.

5. **List every word or sentence that confused you, quoting it.**
   - `"Typical miss"` / `"typical miss 60 g or less"` — I get that lower is better, and 60 g or less means she's on the cushion, but I don't really know what "typical miss" is measuring.
   - `"gain per week (g)"` and `"base: weight at 8 weeks (g)"` — I don't get why moving Siggy on a map changes a kitten's weight or a line on a growth chart.
   - `"Step t uses step size ÷ (1 + 0.1 × t): half size by step 10, a third by step 20."` — Too much math at once; I just know it makes her steps smaller.
   - `"∇LB"`, `"w ← w − η ∇LB"`, `"ηt = η₀ / (1 + kt)"` — Looks like algebra/calculus symbols, no idea what they mean.
   - `"stochastic gradient"`, `"learning-rate decay (inverse decay)"`, `"unbiased estimate of the gradient"`, `"one over the square root of the batch size"`, `"least mean square"` — All the textbook words in the table and the "science below" section.
   - `"trainable neuron"` / `"single neuron, ADALINE"` — I only know neurons from biology, so I don't get how a neuron is a machine or a cat game.

6. **In your own words, what did you learn?**
   If you only look at a few kitten weigh-ins at a time instead of all 36, it's faster/cheaper, but Siggy wobbles around more. If you start with bigger steps and make them smaller as she goes, she can get to the cushion quickly and then stay there without bouncing off.

7. **What would make you give up and close the page?**
   - If I kept tweaking the sliders and pressing Walk and she kept hopping off the cushion at step 60 or 70, and I couldn't figure out why.
   - Scrolling down into the "science below" wall of math and textbook quotes—it looks like homework, and I'd just close it if I thought I had to read all that.

8. **One change that would make the goal clearer.**
   Put a short, plain hint right under the sliders (or in the checklist) like: *"Try a small batch (4 or less), a medium step size, and check 'Shrink her steps' so she doesn't bounce off."* Right now there are two sliders, a checkbox, and three buttons, and it's not obvious which ones you're supposed to change to win.
