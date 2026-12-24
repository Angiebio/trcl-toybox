# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do I think I'm supposed to do? What's the goal?**
   I'm supposed to help a cat named Siggy fix a mistake she made (she thought a robot vacuum was something to pounce on, I think?) by stepping through some connected circles and doing a little bit of multiplication to make her answer less wrong.

2. **How sure am I (1 to 5)?**
   **2.5** — The big "Your goal" sentence and the cat/vacuum drawings make it feel friendly, and it promises "nothing harder than one multiplication at a time," which helps. But words like "Backprop," "neural network," "0.68," and "½ × 0.68² = 0.23" still make me feel like I'm about to be tested on math I don't really understand.

3. **What is the first thing I would click or touch?**
   The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   I'm supposed to trace Siggy's mistake backward through the circles and lines to see which connections caused it, and then adjust the numbers one step so her "ouch" (how wrong she was) gets smaller—and at the end, fill in four missing blame numbers by hand and take steps until her ouch is cut in half.

5. **List every word or sentence that confused you, quoting it.**
   - `"At each neuron the blame went through its S (times its slope); at each pull it split off (times what came in along that pull)"` — I don't know what "through its S" or "times its slope" means here.
   - `"learning rate of 0.5"` / `"a learning rate of 2"` — I don't know what a "learning rate" is or why 0.5 vs. 5 matters.
   - `"In free play, tap the clues to make the toy mouse (wiggle 0.8, huge 0.05) and set 'She should' to pounce. Which way does each pull's blame point now?"` — What does "which way does each pull's blame point" mean? Like positive or negative?
   - `"the error signal (often written delta)"`, `"the gradient for that weight"`, `"the sigmoid's derivative"`, `"a gradient-descent update with learning rate η"`, `"a gradient check (a centered finite difference)"` — All of the "IN THE TEXTBOOKS" column looks like a foreign language.
   - `"Helpers hⱼ = σ(wⱼ₁x₁ + wⱼ₂x₂ + bⱼ); Siggy ŷ = σ(v₁h₁ + v₂h₂ + c); ouch L = ½(ŷ − y)²."` — Seeing all those Greek letters and subscripts makes my brain shut down a little.
   - `"The last step of the tour puts the big dog in the grass, with different pulls and the blame hidden."` — Wait, what? A big dog? Earlier it was a robot vacuum.

6. **In your own words, what did you learn?**
   I learned that when a computer network makes a wrong guess, it doesn't just guess randomly next time—it works backward from the mistake to figure out how much each connection ("pull") contributed to being wrong ("blame"), and then nudges all those numbers slightly in the opposite direction so it's a little less wrong next time. I also learned you can double-check that math by poking one number up and down ("Check with a nudge") to see if the mistake actually changes by the amount you calculated.

7. **What would make you give up and close the page?**
   Getting to `"Be the backprop: four blanks and a step"` and realizing I have to do the math myself with `"the blame hidden"`, especially if I didn't fully understand where `"blame at helper B's total × huge = 0.035 × 0.900 = 0.031"` came from in the first place. Also, if I scrolled down and saw the big table of calculus symbols (`∂L/∂w`, `δ = ∂L/∂z`) or the 79 lines of JavaScript code, I'd feel like I wandered into a class I'm not qualified for and close the tab.

8. **One change that would make the goal clearer.**
   Right at the top (or right before `"Be the backprop: four blanks and a step"`), show a simple 1–2–3 checklist of what I'm actually going to do—like: *1. Click through the tour to see how blame is calculated, 2. Check one number with a nudge, 3. Fill in 4 blame boxes yourself to help Siggy avoid the big dog*—so I know what the finish line looks like before I start.
