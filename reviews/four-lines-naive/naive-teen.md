# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. I'm supposed to drag the little ball of yarn onto the map below to see which of the four colored lines moves and guess which one will jump with my grandpa.
2. **4** — it literally says "Your goal" in big orange letters and has a cute cat explaining the map, though the weird math-sounding names ("perceptron", "logistic regression", "SVM") make it feel a little like school.
3. The big orange **Start** button (or maybe I'd try to drag the **yarn** right away, since it says "DRAG THIS" next to it).

## After playing

4. **Now, in one sentence: what is the goal?**
The goal is to drag the yarn and other toys around the map to see how the four different line-drawing rules react, and beat the three little challenges ("trip", "ignored", and "bad apple") by tricking them or making them move.

5. **List every word or sentence that confused you, quoting it.**
- `"The four rules are the perceptron, least squares, the support vector machine and logistic regression."` (These names sound like hard math or college stuff, not a game.)
- `"The SVM's street is 0.183 wide. The perceptron settled after 15 rounds."`
- `"A wider halo means that teacher's ouch for the point is more sensitive to the point's score, right now: the point tugs harder on the thick line."` ("ouch" and "score" and "sensitive" together are weird, and I don't really get what "tugs harder" means.)
- `"An arrow means least squares is pulling its line toward that point, because the point is past +1 or −1, too far on its own side."` (What is +1 or -1? There are no numbers like that on the map.)
- `"Exactly: one drag of at least 0.25 across the map; the SVM's line never moves 0.005; least squares' moves at least 0.05."` (Too many decimals!)
- `"The SVM's price for each trespass is set by one number, C = 100; a smaller C would let trespassers in sooner."`
- `"With the SVM's line thick and halos on, drag a support vector (a point with a halo) off the street's edge, deeper into its own side."`
- Pretty much all of **"The science below · optional"** and the **"ON THE BENCH / SYMBOL / IN THE TEXTBOOKS"** table—things like `"m = y · s"`, `"hinge loss: the soft-margin SVM"`, `"|dℓ/dm|; for the SVM, αᵢ/C"`, and `"Σ (y − s)² = Σ (1 − m)²"`.

6. **In your own words, what did you learn?**
Even though all four lines are trying to separate "toys" from "not toys," they care about different things:
- **Least squares** tries too hard to make every point land at an exact spot, so if you drag a super-obvious toy way into the corner, it actually pulls its line toward it and can mess up other points.
- **SVM** only cares about the points right near the middle ("the street"), so if you drag a point far away, its line doesn't move at all.
- **Logistic regression** barely moves when you drag a point far away, and **Perceptron** just stops as soon as it gets zero mistakes.

7. **What would make you give up and close the page?**
If I scrolled past the map and saw all the giant walls of math symbols, Greek letters, and code (`linear.js`), I'd think I accidentally clicked into a college textbook and close it. Also, trying to read the tiny decimals like `0.005` and `0.183` in the challenges feels like homework.

8. **One change that would make the goal clearer.**
Put the **3 challenges ("Try this: trip, ignored, bad apple")** right at the top or inside Siggy's speech bubble as the main game, and hide all the decimals and "+1 / -1" math talk unless you click a "nerdy details" button.
