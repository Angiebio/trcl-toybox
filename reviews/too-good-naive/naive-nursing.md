# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. I think I'm supposed to pick how wiggly a line on a graph should be so it can guess where the hidden hollow dots are, instead of just connecting the filled dots it already knows about.
2. **3** — The "Your goal" sentence makes sense in plain English, and the little cat picture is cute, but words like "overfitting," "bias and variance," and the graph with dashed lines already make me feel like I'm about to be tested on math I don't know yet.
3. The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   I'm supposed to slide the "Wiggle" bar until I find a curve that's bendy enough to follow Siggy's normal daily energy pattern, without being so wiggly that it just memorizes one day's random dots and misses the hidden ones.

5. **List every word or sentence that confused you, quoting it.**
   - `"the polynomial's degree, d"`
   - `"hidden miss is within 10% of the best any wiggle gets on these dots"`
   - `"Your own moves count, even during the tour. The tour's own settings don't."`
   - `"gray ticks: each miss · earlier days · her real rhythm · average curve over every possible day · orange arrows: where the curve leaves the paper (those guesses still count)."`
   - `"The shaded band is your wiggle; an arrow at the top means off the chart."`
   - `"Practice miss 2.39 Hidden miss 2.53"` (I don't know if 2.39 is good, bad, or what units it's in—like, out of 10?)
   - `"bias"` and `"variance"` and `"noise (irreducible error)"`
   - `"ŷ = b + w₁u + w₂u² + … + w_d u^d"` and `"√(average of miss²)"` / `"root mean squared error (RMSE)"`
   - `"the fitted model"` / `"held out"` / `"validation set"`
   - `"The science below · optional"` (the whole section—especially `"Least squares"`, `"singular value decomposition"`, `"Runge's phenomenon"`, `"double descent"`) and `"Peek at the code"` (all the JavaScript).

6. **In your own words, what did you learn?**
   If a line is too stiff (like a straight line), it misses Siggy's morning and evening zoomies completely. If it's too wiggly, it hits every single practice dot perfectly, which *looks* great, but it's basically just memorizing today's random noise—so when you test it on new hidden dots or a new day, it swings wildly and gets them wrong. The best setting is somewhere in the middle ("Sweet spot"), where it's bendy enough to catch her real routine but not so bendy that it freaks out over every little bump.

7. **What would make you give up and close the page?**
   - Seeing all the math symbols and code (`ŷ = b + w₁u...`, `RMSE`, `fit.js`) if I didn't realize they were optional—it makes me feel like I'm in the wrong class.
   - Having to hunt for the four "field notes" when the instructions say things like `"Your own moves count, even during the tour. The tour's own settings don't."` and `"within 10% of the best any wiggle gets"`—I'd feel like I'm doing a math worksheet where I don't even know if I'm clicking the right thing.
   - The second graph (`Fig. 2`) with `"typical miss"` and `"The shaded band is your wiggle; an arrow at the top means off the chart"`—I already had to figure out the first graph, so seeing a second graph right below it feels overwhelming.

8. **One change that would make the goal clearer.**
   Instead of just showing `"Practice miss 2.39"` and `"Hidden miss 2.53"` as mystery numbers, show a simple label or meter like **"Goal: get Hidden miss as low as you can"** (or **"Best so far: 1.12"**) right next to it, so I immediately know what "good" looks like without having to guess.
