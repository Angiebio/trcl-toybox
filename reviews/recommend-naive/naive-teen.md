# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / the goal:**  
   I think Grandpa and I are supposed to guess what rating Siggy the cat would give the bag, then press Start (and later Train) to see if our guesses beat the computer's guesses at filling in the missing cat-toy ratings.

2. **How sure I am (1 to 5):**  
   **4.** The big "Your goal" sentence and the "Playing together?" box make it pretty clear what to do first, though I'm a little confused about what "Train" is since I only see a **Start** button right now, and "two hidden numbers... multiplied and added" sounds like math I haven't seen yet.

3. **The first thing I would click or touch:**  
   The big orange **Start** button. (Right after Grandpa and I each pick a number for Siggy's bag!)

## After playing

4. **Now, in one sentence: what is the goal?**  
   You train the computer to guess which toys each cat will like based on the ratings it already has, check those guesses against the hidden "sealed envelope" ratings to beat the toy averages, and give the new kitten Nova a couple of ratings so the computer can guess what she'd like too.

5. **List every word or sentence that confused you, quoting it.**  
   - `"recommender systems · collaborative filtering · matrix factorization (latent factors) · held-out test set · the cold start problem"` — I don't know what most of those textbook words mean, especially "matrix factorization (latent factors)".  
   - `"their dot product is the guess: it grows as they point more the same way and as they get longer."` — I haven't learned what a "dot product" is yet.  
   - `"The axes have no names, on purpose."` — If the axes on the map have no names, I don't really get what I'm looking at.  
   - `"Changing them starts the model again untrained."` — Wait, why does picking a rating for Nova wipe out the training?  
   - `"turn the tastes by at least 90 degrees either way."` — I don't know what "turn the tastes" means or why rotating a picture wouldn't change the guesses.  
   - `"What does she get for the tunnel? (It can pass 5: with no per-cat average in this model, two strong tastes add up.)"` — How can a rating pass 5 when the scale is 1 to 5 paws?  
   - `"a stochastic gradient descent step, an epoch"` and `"L2 regularization"` and `"the training RMSE"` — These sound like college math.  
   - `"minimize ½ Σ over (c, t) in D of [ (rct − pc · qt)² + λ(‖pc‖² + ‖qt‖²) ]"` — I definitely don't know what any of those symbols mean.

6. **In your own words, what did you learn?**  
   The computer doesn't actually know anything about cats or toys—it just gives each cat and each toy two secret numbers and nudges them around until multiplying and adding them matches the ratings it already knows. Because it's matching patterns across all the cats and toys, it can guess the missing ratings, and you have to test it on ratings it never saw (the sealed envelope) to see if it's actually good. Also, if a new kitten like Nova hasn't rated anything yet, the computer's guesses for her are just random until you give her a couple of ratings.

7. **What would make you give up and close the page?**  
   If I kept scrolling past the game and hit that giant wall of math symbols and textbook paragraphs ("The model, in symbols", "Checking a recommender honestly", and the code), I'd think it was way too hard for me and close it. Also, on a tablet, having to tap tiny dropdown menus in Nova's row and then re-train every time would get annoying if it's finicky.

8. **One change that would make the goal clearer.**  
   Put the three "Try this" challenges ("Beat the yardstick", "Same guesses, new picture", "Warm up Nova") right at the top or inside the tour itself instead of hiding them way down the page, so you know what you're actually trying to win right from the start.
