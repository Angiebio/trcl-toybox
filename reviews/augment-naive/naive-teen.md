# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / the goal:** I think we're supposed to help a little number-reading computer program learn how to still recognize numbers (like 7s and 6s) even when they're shifted around or flipped, and figure out which changes mess it up and make it guess wrong (like thinking an upside-down 6 is a 9).
2. **How sure I am (1 to 5):** 4 — the big "Your goal:" sentence and the little box with the 7s and 6/9 on the right make it pretty clear, though some of the words like "filter network" and "data augmentation" sound like school/textbook stuff.
3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   The goal is to test different combinations of image changes (like nudging, turning, or flipping) to teach the number-reading program to read off-center numbers without accidentally teaching it wrong answers (like mixing up 6s and 9s), and to find the three specific "recipes" in the challenge.

5. **List every word or sentence that confused you, quoting it.**
   * `"data augmentation · translation invariance · label-preserving transformations"` — sounds like a college textbook, not a game.
   * `"Each square: % of 500 strangers' digits read right, nudged that way; darker is more right (green box: as written; orange outline: the square shown up close; a step right in the grid is a nudge one square right, a step down one square down)."` — I had to read this three times to figure out what the 5x5 grid of numbers actually means.
   * `"Its filters slide and its pooling forgives a little, but the scoring layer at the end has its own weights for every pooled square, one for each digit."` — I don't know what "pooling," "pooled square," or "weights" mean.
   * `"in a real study you'd choose your recipe on a separate practice set and check the held-out test only once, at the end (Toy 5.2 says why)."` — "held-out test" and "separate practice set" sound like test-prep jargon.
   * `"The science below"` section: words like `"ReLU"`, `"2-by-2 max pooling"`, `"softmax"`, `"backpropagation"`, `"Adam, with a step size that shrinks from 0.01 to 0.0005, and a gentle pull toward zero, L2 0.0001"` — way over my head.

6. **In your own words, what did you learn?**
   I learned that if a computer program only practices on neat, centered numbers, it gets confused when those same numbers are shifted a little to the side or up and down. You can fix that by showing it shifted copies during practice—*as long as* the change doesn't turn the number into a different number or something nobody writes. Turning a 6 upside down makes it look like a 9, and mirroring a 3 or 5 makes it backwards, so those changes actually make the program worse! (Whereas flipping a cat photo sideways still gives you a cat.)

7. **What would make you give up and close the page?**
   * **Too much reading before getting to play:** Having to read through dense paragraphs and textbook terms ("label-preserving transformations", "outer ring", "as written") just to understand what the 5x5 grid is showing.
   * **The "Teach" button being grayed out or slow/confusing:** In the screenshot (`sigmoid-step.png`), the **Teach** button looks faded out during the tour step, and if I'm on a tablet with my grandpa, it's not super obvious when I'm supposed to tap **Next** vs. check the boxes vs. tap **Teach**.
   * **Luck making my right answer fail:** Reading `"Even a sensible recipe sometimes falls just short on an unlucky run: keep it and press New run."` — if I got the right idea and it still didn't count because of bad luck, I'd think I did it wrong and get frustrated.

8. **One change that would make the goal clearer.**
   Put a simple, visual **"3 Challenges to Beat"** checklist right at the top next to the **Start** button (instead of hiding the rules down under `"Try this"`), and show a quick before-and-after picture of a 7 and a 6/9 right next to the checkboxes so you immediately see *why* you're picking them.
