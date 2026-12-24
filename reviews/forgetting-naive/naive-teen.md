# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I think I'm supposed to play a game with a mouse named Siggy where I change some settings to keep a "squeak" signal from disappearing or getting too huge over a bunch of steps, and maybe guess the numbers with my grandpa.
2. **How sure I am (1–5):** **2** — I see the "Your goal" part, so I get the basic idea of keeping a signal from fading away, but words like "vanishing and exploding gradient problems in recurrent networks" and the chart with boxes and `w 0.90` at the bottom make it feel more like a confusing math or science textbook than a game.
3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
The goal is to move the sliders for steps, memory pull, and first sound to complete the four missions—making Siggy's signal shrink, stay steady, blow up, or get stuck—and see why a memory that holds on tight can't pass feedback back to the start.

**5. List every word or sentence that confused you, quoting it.**
* `"gradient descent finds it hard to learn across a long gap"` — I still don't know what "gradient descent" means.
* `"Each step: memory = tanh(w × old memory + the sound)."` — I don't know what `tanh` is or why it's in the middle of the math.
* `"tanh's slope there: 0.6459"` — What does a word's "slope" mean?
* `"The knife edge from the tour is one way; then add steps."` — I don't know what "knife edge" means here.
* `"On the way back, each step multiplies that signal by the memory pull times tanh's slope there"` — Why is it going "back" from the end to step 1 instead of forward?
* `"∂hT/∂h1 = ∏t=2..T w · tanh′(zt), tanh′(z) = 1 − tanh²(z)"` — This whole math line looks like a foreign language.
* `"one step's local derivative (in a big network, a Jacobian)"` — No idea what a "local derivative" or a "Jacobian" is.
* `"saturation; storing a bit this way is “information latching”"` — Both "saturation" and "information latching" sound like science jargon.
* `"sufficient for λ₁ < 1/γ, where λ₁ is the largest singular value of Wrec"` — Completely lost here.
* `"The ouch for one sequence: (last memory - target)² / 2."` — Why is it called "ouch"?

**6. In your own words, what did you learn?**
I learned that if Siggy's memory pull is too small (under 1), her memory of the squeak fades away, and the signal going back to step 1 shrinks to almost nothing. If you turn the memory pull up high enough to make her actually remember the squeak at the end, her memory gets stuck on the flat part of `tanh`, so the signal going back to step 1 still shrinks anyway. Basically, you can't have both a memory that holds on tight and a strong signal going back to the start.

**7. What would make you give up and close the page?**
If I kept scrolling past the four missions into `"The science below · optional"` and saw all those Greek letters, `∂hT/∂h1`, and giant blocks of textbook quotes, I'd feel like I was in an advanced math class and close it. Also, trying to figure out Mission 2 and Mission 3 without understanding what `tanh` or `"knife edge"` means would get frustrating pretty fast.

**8. One change that would make the goal clearer.**
Put the **Four missions** checklist right next to the sliders (or at the top of the bench) with a simple, plain-English label for what `tanh` is—like calling it a "squishy curve" instead of `tanh`—so you immediately see what you're trying to beat without having to scroll down to find the missions.
