# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to press **Start** to see how a computer program messes up when reading messy or off-center numbers, and then pick different ways to change its practice examples to see which ones help it learn without confusing it (like turning a 6 upside down so it looks like a 9).

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **4.** The big orange "Your goal" text and the little box on the right with the 7s and the upside-down 6 make it pretty clear what's going on, even though I don't really know what "filter network," "data augmentation," or "translation invariance" mean.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   Pick different combinations of image changes (like nudging, turning, or flipping) and click **Teach** to see which ones help the computer read off-center numbers without accidentally teaching it the wrong answers, and use those combinations to beat the three little challenges ("Nudge-proof," "Only what it's shown," and "Six or nine?").

5. **List every word or sentence that confused you, quoting it.**
   - `"A filter network (Toys 9.1 to 9.3)"` — I don't know what a filter network is.
   - `"data augmentation · translation invariance · label-preserving transformations"` — These sound like heavy textbook jargon.
   - `"Its filters slide and its pooling forgives a little, but the scoring layer at the end has its own weights for every pooled square, one for each digit."` — I have no idea what "filters slide," "pooling," "scoring layer," or "weights for every pooled square" mean.
   - `"in a real study you'd choose your recipe on a separate practice set and check the held-out test only once, at the end"` — I don't really get what "held-out test" means or why looking at the scores here is bad in real life.
   - `"4 filters of 3 by 3 squares (Toy 9.1), each making an 18-by-18 map; negatives set to 0 (ReLU); 2-by-2 max pooling down to 9 by 9 (Toy 9.3); then a scoring layer that gives each digit a score from all 324 pooled numbers, and softmax. 3,290 numbers to learn in all."` — This whole paragraph lost me completely ("ReLU," "max pooling," "softmax").
   - `"works out the blame (backpropagation) and moves every number a little (Adam, with a step size that shrinks from 0.01 to 0.0005, and a gentle pull toward zero, L2 0.0001)."` — "Backpropagation," "Adam," and "L2 0.0001" sound like pure math/CS stuff.
   - `"Each part is checked on your own recipe's reader, on the run on show."` — "On the run on show" is phrased a little weirdly; it took me a second to realize it just means the current run number on the screen.

6. **In your own words, what did you learn?**
   If a computer only practices on neat, centered numbers, it gets really bad at reading them when they're shifted off to the side. You can fix that by showing it shifted copies during practice—but you have to be careful! Only use changes that don't actually change what the number is. If you flip a 6 upside down and tell the computer "this is still a 6," it's going to believe you and start mixing up 6s and 9s. And if you mirror a 3 or a 5, it looks backwards, which just confuses it.

7. **What would make you give up and close the page?**
   - If I scrolled down past the interactive part and hit the huge wall of math, textbook citations, and raw JavaScript code (`changes.js` and `cnn.js`). That stuff looks super intimidating, and if I didn't realize it was optional, I'd feel like I was in way over my head.
   - Also, in the **Try this** section, if I picked the right checkboxes for "Nudge-proof" and it didn't count because of an "unlucky run," I might get frustrated and think I did it wrong if I didn't notice the tiny note about pressing **New run**.

8. **One change that would make the goal clearer.**
   Put the **Try this** checklist ("Nudge-proof," "Only what it's shown," "Six or nine?") right next to the checkboxes and the **Teach** button—or link directly to it—so I can see the three specific goals I'm aiming for while I'm actually picking recipes, instead of having to scroll way down past the big grids to find out what the rules are.
