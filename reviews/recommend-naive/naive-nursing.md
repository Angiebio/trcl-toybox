# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to press "Start" (and then "Train") to have the page guess how much different cats will like toys they haven't rated yet, and then compare those guesses against some hidden ratings.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **3.** The big "Your goal" sentence makes sense on its own, and the orange "Start" button is obvious, but the paragraph right under it ("two hidden numbers for every cat and every toy, multiplied and added... turn its hidden numbers") and the grid on the right with `?` and `·` make me feel like I'm about to be tested on math or logic I don't quite understand yet.

3. **What is the first thing you would click or touch?**
   The bright orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   You train the page to guess how much different cats will like toys they haven't rated yet, check those guesses against the hidden "envelope" ratings, and see what happens when you add ratings for a new kitten (Nova) or spin the hidden numbers around.

5. **List every word or sentence that confused you, quoting it.**
   - *"two hidden numbers for every cat and every toy, multiplied and added"*
   - *"collaborative filtering · matrix factorization (latent factors) · held-out test set · the cold start problem"*
   - *"practice miss 0.16"* / *"practice miss 0.16 paws"*
   - *"their dot product is the guess: it grows as they point more the same way and as they get longer. The distance between their tips isn't the rating."*
   - *"turn the tastes by at least 90 degrees either way"*
   - *"Over 200 different starts her guesses ran anywhere from below 0 paws to about 3."* (Wait—if ratings are 1 to 5 paws, how can a guess be below 0?)
   - *"Every cat c gets a vector pc of K = 2 numbers and every toy t a vector qt. The guess is their dot product: r̂ct = pc · qt = pc1qt1 + pc2qt2"* (and the whole `minimize ½ Σ ...` formula, `stochastic gradient descent`, `L2 regularization`, `orthogonal matrix T`, `root mean square`).

6. **In your own words, what did you learn?**
   - A recommender doesn't actually know anything about what a toy is or why a cat likes it—it just uses the ratings other cats gave to guess the missing ones.
   - You can't just trust how well it fits the ratings it already saw; you have to test it on hidden ratings (the "sealed envelope") it never got to look at.
   - If a brand-new user (like Nova) hasn't rated anything yet, the system's guesses for her are just random nonsense until she rates at least a couple of things.

7. **What would make you give up and close the page?**
   - Seeing things like `practice miss 0.16` or `(0.23 × 1.82) + (0.46 × 0.64) = 0.71 paws` right away without knowing if 0.16 is good or bad, or why a 1-to-5 rating system is giving me `0.1` or `0.71`.
   - The "turn the tastes by at least 90 degrees" challenge—I don't really get what turning arrows on a graph has to do with cats liking toys, so if I got stuck on that step, I'd probably just close the tab.
   - Scrolling down and hitting the `minimize ½ Σ ...` math section or the JavaScript code block, which makes me feel like I'm in the wrong class.

8. **One change that would make the goal clearer.**
   - Right at the top (or in the "Find: beat it · turned · Nova" tracker), tell me in plain English what the three things I'm supposed to do actually mean—for example, instead of *"Beat the yardstick"* or *"turn the tastes by at least 90 degrees"*, say *"1. Beat the simple average on the hidden ratings, 2. Spin the map to see the guesses stay the same, 3. Give Nova two ratings so her guesses make sense."*
