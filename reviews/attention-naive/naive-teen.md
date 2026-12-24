# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to aim an arrow to show whether the word "it" in a sentence is talking about Siggy (the cat), the mouse, or both, depending on how the sentence ends.

2. **How sure I am (1–5):** **4.** The big orange "Your goal" sentence and the little box about playing together ("One of you reads an ending aloud and says who 'it' is; the other aims the arrow") make the game part pretty clear, even though I have no idea what "softmax" or "network" means.

3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   For each of the three sentence endings ("squeaked," "was hungry," and "was fast"), I have to drag the orange arrow (or move the sliders) so the word "it" gives enough attention—at least 0.70, or 0.40–0.50 each for "fast"—to the mouse, Siggy, or both.

5. **List every word or sentence that confused you, quoting it.**
   * `"the same softmax as Toy 1.5 does the sharing."` (I don't know what softmax is, and I didn't play Toy 1.5.)
   * `"every word's key is a thin arrow from the middle; 'it''s query is the thick orange one."` ("Key" and "query" don't mean anything to me here—why is an arrow a "key"?)
   * `"WHAT 'IT' TAKES AWAY · the values, mixed by share"` / `"Each word's value is a point; spokes are as thick as 'it''s share for that word, and the star is the mix"` (I don't get what "values" or "taking away a mix" has to do with figuring out who "it" is.)
   * `"every word's key, its score (the query dot its key) and its share of attention"` / `"query · key = (0.5 × 1.0) + (−0.5 × 1.7) = −0.35."` (What is "dot"? Why are we multiplying negative numbers?)
   * `"Pick each ending beside the compass"` (I didn't realize the square with arrows was called a compass.)
   * `"The tour is practice; targets count from its last step on, or in free play, and stay ticked."` (Wait—so none of the aiming I did before Step 6 counted?)
   * `"In '… was hungry', find a query where 'it' looks mostly at itself. Now try in '… squeaked': why can't it get past half there?"` (I don't know why "it" would look at itself, or why it can't get past half.)
   * `"queries, keys and values are computed from each word's numbers by recipes it learned in training (that's self-attention, Toy 12.2)"` (Way too many new words at once.)

6. **In your own words, what did you learn?**
   I learned that pointing the orange arrow toward a word's arrow makes "it" pay more attention to that word, and making the arrow longer makes it focus even harder on that word—so to split attention between Siggy and the mouse for "fast," you have to point right between them.

7. **What would make you give up and close the page?**
   Getting stuck on the "fast" one because it's super picky ("only 24 of the 3,721 slider settings land it"), or scrolling down and seeing all the math tables, negative decimals, and code and thinking I'm supposed to understand all of that to finish the game.

8. **One change that would make the goal clearer.**
   Keep the "Try this" checklist right next to the arrow square (or show the 0.70 / 0.40–0.50 targets clearly right there) without calling the arrow a "query" or the targets "keys" until after you've already solved the three endings.
