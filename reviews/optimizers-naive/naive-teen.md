# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think the goal is:** We're supposed to race six runners downhill to a cat's cushion on five different hills—betting on who will win each race with Grandpa—to win four trophies.
2. **How sure I am (1–5):** **3** — I get that it's a racing and betting game with hills and trophies, but words like *gradient descent*, *AdaGrad*, and *step-size racer* sound like confusing math class stuff.
3. **First thing I'd tap:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
Pick different hills or starting spots to race the six runners down to Siggy's cushion so that different types of runners win—getting all four trophies (one for plain GD, one for a momentum runner, one for a step-size runner, and an upset on the same hill) to prove that no single runner wins everywhere.

5. **List every word or sentence that confused you, quoting it.**
* `"The racers are the optimizers people train neural networks with: plain gradient descent, momentum, Nesterov, AdaGrad, RMSProp and Adam."` (I don't know what an optimizer, neural network, or any of those runner names actually mean.)
* `"Each spot is a pair of settings (two weights); the height is the ouch, how badly those settings do"` ("weights" and "ouch" as a height on a map don't make sense to me.)
* `"home: within 0.01 of the lowest ouch, to the end of the race"`
* `"learning rate 0.06, keep 0.9"` / `"keeps 0.9 and 0.999"`
* `"Each racer's ouch above the bottom, step by step, counted in tens (each gridline is ten times the one below)."` (The `0.00001` to `10` chart!)
* `"generalize worse (often significantly worse) than SGD, even when these solutions have better training performance."`
* `"adaptive, per-parameter learning rates"` / `"the decay rate (β, ρ, μ)"` / `"converged to within a tolerance"`
* All the math formulas and code at the bottom (`w ← w − η g`, `∇f(w + β v)`, `10⁻⁸`, `optimizers.js`).

6. **In your own words, what did you learn?**
There's no single "best" runner. Some runners just look at the slope right under their feet (and get stuck in little dips), some build up speed like a heavy ball so they roll right over small dips (but can overshoot), and some change their step size for each direction (which helps on flat ground or lined-up valleys, but gets messed up if the valley is slanted). Who wins depends on the hill and where you start.

7. **What would make you give up and close the page?**
Scrolling past the game and hitting a huge wall of college-level math formulas, textbook citations, and JavaScript code—or staring at the `0.00001` to `10` "ouch" graph and the `learning rate` / `keep` numbers and feeling like I'm supposed to understand them to play. Also, realizing that tapping **Race** on the tour doesn't even count toward the 4 trophies until you pick a hill or tap a start yourself.

8. **One change that would make the goal clearer.**
Right at the top, put a simple one-line instruction like: **"Tap the map or pick a hill, then hit Race—try to get a different type of runner to win each of the 4 trophies!"** and hide all the math/code/textbook stuff behind a collapsed "For Teachers / Nerds" button so it doesn't look like homework.
