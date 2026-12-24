# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / the goal:** I think I'm supposed to aim an arrow to show whether the word "it" in a sentence refers to the mouse, Siggy, or both of them, depending on how the sentence ends.
2. **How sure I am:** 4 out of 5. The big orange "Your goal" sentence and the little box with the mouse and three endings make the basic idea pretty clear, even though the paragraph below it with "softmax" and "Toy 1.5" and the decimals at the bottom make me a little nervous.
3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
For each of the three sentence endings ("... squeaked", "... was hungry", "... was fast"), I need to drag the orange arrow (or move the sliders) so that the word "it" gives most of its attention to the mouse in the first one, to Siggy in the second one, and splits it between Siggy and the mouse in the third one.

---

**5. List every word or sentence that confused you, quoting it.**
- `"softmax"` / `"the same softmax as Toy 1.5 does the sharing"` (I don't know what softmax is, and I didn't do Toy 1.5.)
- `"every word's key is a thin arrow from the middle; 'it''s query is the thick orange one"` ("key" and "query" sound like database or computer words to me.)
- `"its score (the query dot its key)"` and `"dot product"` (I don't remember what a dot product is.)
- `"WHAT 'IT' TAKES AWAY · the values, mixed by share"` / `"Each word's value is a point; spokes are as thick as 'it''s share for that word, and the star is the mix"` (I'm not sure what "value" means here or why there's a second graph with a star.)
- `"In a real network nobody does: each word's query, key and value are computed from its numbers (like the word vectors of Toy 3.5) by multiplying them by grids of numbers the network learned in training."` ("word vectors" and "grids of numbers" lose me.)
- `"weighti = escorei / (escore1 + … + escoren)"` (The formula with `e` and subscripts makes my eyes glaze over.)
- `"The split for 'fast' is narrow: only 24 of the 3,721 slider settings land it."` (Makes it sound like I have to hunt for a super tiny exact spot.)

---

**6. In your own words, what did you learn?**
I learned that when a computer reads a sentence like "Siggy chased the mouse because it...", it figures out who "it" means by pointing an arrow ("query") toward the other words' arrows ("keys"). Whichever word's arrow points the same way as the orange arrow gets a bigger share of attention, and you can also make the arrow longer to make that word's share even bigger—or point it right between two words to split the attention.

---

**7. What would make you give up and close the page?**
If I kept dragging the orange arrow or sliding "Across" and "Up" for "... was fast" and couldn't hit that narrow 0.40–0.50 range for both Siggy and the mouse—especially after reading that only 24 out of 3,721 settings work. Also, scrolling down into the formulas, the JavaScript code, and references to earlier toys I haven't done (Toy 1.5, Toy 3.5, Toy 12.2) makes me feel like I'm in the wrong class.

---

**8. One change that would make the goal clearer.**
Keep the instructions focused on **moving the orange arrow to change the bars at the top** ("drag the orange arrow toward 'mouse' until its bar hits 0.70"), and hide or label words like "query", "key", "dot product", and "softmax" as optional terms so it doesn't feel like a math test just to play.
