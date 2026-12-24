# technical · gemini-4-carbon-high via agy

**The goal:** The learner is meant to adjust four toy scores and a temperature knob to unlock four target softmax "moods"—discovering how softmax turns relative score gaps into positive shares summing to 1, how temperature sharpens or flattens shares without changing the top pick, and why shares aren't automatically calibrated probabilities—and while a newcomer sees that headline goal immediately on [first-screen.png](packet/first-screen.png) and [phone.png](packet/phone.png), the mood thresholds and active tracker are withheld until Step 6 so early play cannot visibly advance it.

1. **P1 must fix**
   - **Quote:** `"Torn: two toys tie for favorite, with between 0.45 and 0.55 each."`
   - **Why it's a problem:** When two toys tie for the top score (`v === top` in `favorites`), softmax assigns them identical shares. Because all four shares are strictly positive and sum to 1, each tied toy's share is strictly below `0.50` (and rounded to two decimals can never exceed `0.50`). Suggesting two tied toys could get `0.51`–`0.55` each implies shares summing to `1.02`–`1.10`, contradicting the core lesson that shares add up to 1. Conversely, a near-tie (say `0.52` and `0.46`) fits `"between 0.45 and 0.55"` intuitively yet fails the exact-tie check.
   - **Suggested rewrite:** `"Torn: two toys tie for favorite, with 0.45 to 0.50 each (leaving at most 0.10 for the other two together)."`

2. **P1 must fix**
   - **Quote:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."`, `"low makes the gaps bigger and Siggy decisive, high makes them smaller and Siggy dithery, and her favorite never changes."`, and `"Chatbots use the same knob when choosing their next word (Toy 12.3)."`
   - **Why it's a problem:** This conflates deterministic decision (`argmax`) with stochastic sampling. First, `"predicts what Siggy will do"` primes families to expect random pouncing, though `her pick` is always deterministic `argmax` (and there are five sliders, not `"the slider"`). Second, the page stresses four times that temperature *never* changes the pick, then says chatbots use temperature to choose their next word without explaining how. Learners who know LLM temperature alters outputs will doubt the math; newcomers will assume chatbot temperature never changes word choice.
   - **Suggested rewrite:** Change the pair prompt to `"Playing together? One of you predicts how Siggy's shares will shift; the other moves a slider."` In *Why “temperature”?*, add: `"Classifiers pick the single top share (argmax), so temperature never changes their answer; chatbots instead roll a weighted die using the shares when choosing their next word (Toy 12.3), so higher temperature lets runners-up win more often."`

3. **P1 must fix**
   - **Quote:** `"In 1902 Josiah Willard Gibbs wrote down how a system in equilibrium spreads over its possible states, dividing each state's energy by a number he called the modulus and said had “properties analogous to temperature”. Raise the temperature and high-energy states get a bigger share; lower it and the lowest-energy state takes nearly everything."`
   - **Why it's a problem:** Softmax computes $e^{+z_i/T}$, so lowering $T$ concentrates share on the **highest** score. Gibbs' canonical distribution exponentiates **minus** energy ($e^{-E_i/\Theta}$), which is why lowering temperature favors the **lowest**-energy state. Omitting the minus sign makes the formula just taught predict the opposite physical limit—something pharmacy, medicine, and nursing students trained in thermodynamics will spot immediately.
   - **Suggested rewrite:** `"...dividing minus each state's energy (−E) by a number he called the modulus and said had “properties analogous to temperature” (so low energy acts like a high score). Raise the temperature and high-energy states gain share; lower it and the lowest-energy state takes nearly everything."`

4. **P1 must fix**
   - **Quote:** `"Fig. 1. Siggy's toys. Each one glows with its share of her attention, and the bar below shares out one whole between them."` and `"Drag a score bar. Can you make the yarn my favorite?"`
   - **Why it's a problem:** On Step 1 ([first-screen.png](packet/first-screen.png)), shares, glows, and the stacked bar are hidden—only raw scores appear—yet `Fig. 1`'s caption already describes glowing toys and `"the bar below"`, making the figure look broken. Meanwhile, Step 1 tells learners to drag a `"score bar"` (confusing sliders with share bars) while those sliders sit below the fold.
   - **Suggested rewrite:** Use a Step-1 caption matching what is visible (`"Fig. 1. Siggy's toys and her current score for each."`), switch to the full caption in Step 2 when glows and the bar appear, keep the sliders visible alongside Step 1, and say `"Drag yarn's score slider below past 3.00."`

5. **P2 should fix**
   - **Quote:** `"Your goal: find all four of Siggy's moods by turning her toy scores into shares: decisive, dithery, feather fan and torn."` and `"A mood counts only when the learner's own move makes it, in the challenge step or free play, and stays ticked."`
   - **Why it's a problem:** The top banner and `FOUR MOODS` card assign the mood hunt immediately without giving thresholds, yet discoveries made during Steps 1–5 (including Step 4's `"Slide the temperature down to 0.3"`, which produces Decisive) do not count, and each step resets the sliders. On Step 6 ([sigmoid-step.png](packet/sigmoid-step.png)), `Skip to free play` sits redundantly beside `Free play`, and the mood list repeats a third time in [challenge.png](packet/challenge.png).
   - **Suggested rewrite:** Frame the top banner as `"Your goal: take a 5-step tour of how scores become shares, then find all four of Siggy's moods: decisive, dithery, feather fan and torn."` Count any mood earned by a learner's own slider move at any step, and remove `Skip to free play` on Step 6.

6. **P2 should fix**
   - **Quote:** `"Doubling every score does exactly what halving the temperature does, which is why a share that looks sure isn't automatically a chance you can bet on."`
   - **Why it's a problem:** Right after Step 3 teaches that *gaps* matter, doubling `[2, 1, 3, 0]` to `[4, 2, 6, 0]` doubles the gaps—so a thoughtful student will ask why confidence *shouldn't* rise. The missing link is that neural-network logits lack natural units: scaling up the final layer's weights doubles every score without getting one extra answer right.
   - **Suggested rewrite:** `"A network's raw scores have no built-in units: doubling its final weights doubles every score—just like halving the temperature—jumping the top share from 0.64 to 0.86 without improving accuracy. That's why a share isn't a chance you can bet on until checked against real outcomes."`

7. **P2 should fix**
   - **Quote:** `"How much each one excites me is its score. A score can be any number, even below zero, and the biggest score is my favorite."` and `"Her attention, shared out"`
   - **Why it's a problem:** If score means excitement, setting all four toys to `−8.00` sounds like aversion, yet softmax awards `0.25` to each because it cannot say "none of the above" (a crucial closed-world pitfall in clinical and policy AI). Also, dividing "attention" simultaneously can mislead learners into reading a classifier's `[0.24, 0.09, 0.64, 0.03]` as a simultaneous mixture of diagnoses rather than belief split across *mutually exclusive* single answers (multi-label cases require separate sigmoids from Toy 1.1).
   - **Suggested rewrite:** In Step 1: `"Scores have no fixed zero—below zero can mean 'puts me off'—and softmax assumes I must choose among the options shown, never 'none of these.'"` In `What just happened`, add: `"In a classifier, shares divide one vote across mutually exclusive answers—only one can be right."`

8. **P2 should fix**
   - **Quote:** `"shares add up to 1.00"` and `"Set the feather's score to −8. Is its share ever exactly zero? (Look at the shares: softmax never gives anything a share of exactly 0, though the page has to round.)"`
   - **Why it's a problem:** Setting feather to `−8` at default scores prints **`0.00`**, so `"Look at the shares"` visually contradicts the point. Common settings (e.g., three toys at `3.00` and one at `−8.00`, printing `0.33, 0.33, 0.33, 0.00`) also sum on screen to `0.99` or `1.01` above `"shares add up to 1.00"`.
   - **Suggested rewrite:** Print positive shares under `0.005` as `"<0.01"`, note `"shares add up to 1.00 (before rounding)"`, and prompt: `"Set feather to −8 so its display drops to <0.01, then raise temperature to 5.0 and watch it return—softmax never made it truly zero."`

9. **P2 should fix**
   - **Quote:** `"SIGGY'S TOYS · scores (logits, z) and shares (softmax)"` and `"it raised e (about 2.718) to the power of each score, so every share is positive, then divided each by the total, so the shares add up to exactly 1."`
   - **Why it's a problem:** With Toys 1.2–1.4 still `"coming"`, undefined `(logits, z)` jargon on the main bench intimidates non-CS newcomers, and `e (about 2.718)` appears abruptly in the main wrap-up without explaining *why* exponentiation makes negative scores positive and makes `+1` shifts cancel.
   - **Suggested rewrite:** Label the bench `"SIGGY'S TOYS · scores and shares"` (keep `logits, z` in the table below), and explain: `"Softmax turns adding into multiplying: each +1 of score multiplies a toy's weight by about 2.72 (e), and each −1 divides by 2.72—keeping negative scores positive and making equal shifts cancel out."`

10. **P3 nice to have**
    - **Quote:** `"Three toys, one kitten: turn scores into shares with softmax, and turn the temperature up and down."` and `"Kenneth E. Train, Discrete Choice Methods with Simulation, 2nd ed. (Cambridge, 2009), ch. 3, free from the author. Luce's choice rule and the logit."`
    - **Why it's a problem:** The AI guide misstates `"Three toys"` right above `"1. Four toys, one kitten"`. On the page, `Read more` cites `"Luce's choice rule"` without explaining independence of irrelevant alternatives (or its failure on near-duplicate options) anywhere in `The science below`.
    - **Suggested rewrite:** Fix `"Three toys"` to `"Four toys"` in `agents.md`, and add one sentence in `The science below` noting Luce's 1959 choice rule and why preserving odds ratios when adding options breaks when two options are close substitutes.

11. **P3 nice to have**
    - **Quote:** `"Temperature"` / `"cold: decisive"` / `"hot: dithery"` and `"FOUR MOODS"`
    - **Why it's a problem:** On [sigmoid-step.png](packet/sigmoid-step.png), a linear `0.2`–`5.0` track squeezes all sharpening (`0.2`–`1.0`) into the leftmost 17% (hard to hit on [phone.png](packet/phone.png)) and places `"cold: decisive"` directly under `1.0`, with no slider min/max labels; meanwhile, `FOUR MOODS` relies on unlabeled orange vs. coral-red bars that red-green color-blind readers cannot tell apart.
    - **Suggested rewrite:** Use a log-scaled temperature slider centered at `1.0` with endpoint labels (`0.2`, `1.0`, `5.0`), label `−8` to `+8` on score sliders, and add matching icons or color/pattern badges to each toy row.
