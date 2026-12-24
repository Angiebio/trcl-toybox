# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to adjust some dials so that each word in the sentence "Siggy chased the mouse" (and its reversed version) pays attention to the word right before it or right after it.
2. **How sure I am:** **3 out of 5.** The "Your goal" sentence makes sense in plain English, and the little "Start" button is obvious, but terms like "heads," "queries, keys and values," and "divided by √d" make me feel like I'm missing some background knowledge.
3. **First thing I would click or touch:** The orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
   I need to turn on the "places" checkbox and adjust the three dials for Head 1 and Head 2 so that in both "Siggy chased the mouse" and "the mouse chased Siggy," one head makes each word give at least 0.50 of its attention to the word right before it, the other head makes each word give at least 0.50 to the word right after it, and then both work at the same time.

5. **List every word or sentence that confused you, quoting it.**  
   - `"every word makes a query, a key and a value from its own numbers, using the same three recipes as every other word"`  
   - `"Head 1's query recipe (a matrix; each row makes one number of the query)"`  
   - `"A random query's score with each of 6 random keys, and the softmax shares"`  
   - `"Scores are divided by √4 = 2 (a key has 4 numbers)."`  
   - `"WHY DIVIDE BY √D? · random arrows of d numbers"`  
   - `"Typical score size: 7.64 (√d is 5.66) · top share: 0.781 · raise the top score by 0.01 and its share rises by about 0.0017"`  
   - `"embedding (plus positional encoding)"`  
   - `"Attention(Q, K, V) = softmax(QKT / √dk) V"`  
   - `"QKT is the grid of every query dotted with every key; softmax works row by row; dk is how many numbers a key has (4 here)."`  
   - `"the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients"`  
   - `"permutation equivariance"`  
   - `"rotary position embeddings"`  
   - `"different representation subspaces at different positions"`  
   - `"concatenated"` (in the code)

6. **In your own words, what did you learn?**  
   I learned that by itself, this "self-attention" thing can't tell what order words are in—if you flip "Siggy chased the mouse" to "the mouse chased Siggy," it treats the words the exact same way, just shuffled. Giving each word a "place" (like a little clock hand) lets it tell which word comes before or after another. I also learned that one "head" can only focus on one kind of job at a time (like looking backward), so you need two heads working side by side to look backward and forward at the same time.

7. **What would make you give up and close the page?**  
   If I scrolled down past the game and saw the big table of symbols (`q = WQ x`, `softmax(QKT/√dk)V`), the `√d` random-draw box with `0.0017` and `softmax shares`, or the block of JavaScript code, I'd feel completely out of my depth and close the tab—especially if I didn't realize those parts are optional. Even in the main game, if I tried moving the "Meaning," "Place," and "Turn" dials without noticing I had to check the `"Give each word its place (a clock hand)"` box first, I'd think it was broken and quit.

8. **One change that would make the goal clearer.**  
   Put the three checklists (**Look back**, **Look ahead**, **Both at once**) and the `"Give each word its place"` checkbox right at the top next to the dials, and hide the `√d` math box and the `"ONE WORD'S NUMBERS"` / matrix numbers behind a `"Show the math"` button so it doesn't look like I need to understand matrices and square roots just to finish the three jobs.
