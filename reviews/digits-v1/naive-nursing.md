# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I think I'm supposed to draw numbers from 0 to 9 in that grid box at the bottom so a computer program can try to guess which number I wrote.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **4.** The big orange "Your goal" sentence makes the main point pretty clear, though the part about "64 numbers" and "moves the slider" (when I don't see a slider) makes me a little unsure if I'm missing something.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
The goal is to draw all ten numbers (0 through 9) so the computer guesses each one right, and then try to trick it into making three mistakes so I can see how it guesses.

**5. List every word or sentence that confused you, quoting it.**
* `"Playing together? One of you predicts what Siggy will do; the other moves the slider."` (I still never saw a slider on this page, so I didn't know if I missed something.)
* `"Between the 64 squares and the ten shares sit 32 hidden neurons. Each is a neuron like me in Toy 1.1, but with 64 clues instead of three."` (I don't know what a "hidden neuron" is in a computer, and I didn't do Toy 1.1.)
* `"That quiet one went dark during training and can't come back. Toy 4.4, Dying ReLUs, is about exactly that."` ("Dying ReLUs" sounds like jargon I'm supposed to know.)
* `"ten shares that add to 100% (softmax)"` ("softmax")
* `"A share is a score for how well your ink matches each digit, not the chance it's right."` (If it adds up to 100%, it feels like a percentage chance, so this is hard to wrap my head around.)
* `"the inputs, x"` / `"the hidden layer, h"`
* `"A neuron glows when its total is above zero for your drawing."` (Total of what?)
* `"a weighted sum, a bias, and an activation (here ReLU, which passes positive totals and turns negative ones into zero)."`
* `"h = max(0, W x + b)"`, `"s = V h + c"`, `"shares = softmax(s)"`, `"hⱼ = max(0, wⱼ·x + bⱼ)"`, `"sₖ = vₖ·h + cₖ"`, `"each score s is raised to es"` (The math formulas make my eyes glaze over.)
* `"learned by scikit-learn's MLPClassifier (the Adam optimizer, with a small penalty on big weights, chosen on a slice of the training digits)."`
* `"softmax regression"`
* `"32-by-32 black-and-white bitmap"`
* `"the held-out test set"` / `"logit"` / `"predicted class"`

**6. In your own words, what did you learn?**
I learned that the computer doesn't actually "see" my drawing the way I do. It shrinks and centers my number, squints at it as 64 little squares of how much ink is in each spot, and uses those numbers to score how much my drawing looks like each digit from 0 to 9. It wasn't programmed with rules like "a 7 has a flat top"—it practiced on thousands of other people's handwriting. Because of that, it's better at reading neat, centered numbers like the ones it practiced on, and it can get confused by messy handwriting, tiny numbers in the corner, or weird shapes (and if I draw a heart, it still forces itself to pick a number!).

**7. What would make you give up and close the page?**
If I kept drawing a number clearly and the computer kept guessing it wrong, I'd get frustrated. Also, if I accidentally scrolled down into the math formulas (`h = max(0, W x + b)`) or the JavaScript code and thought I was *supposed* to understand that stuff to use the page, I'd probably feel overwhelmed and close it.

**8. One change that would make the goal clearer.**
Put the **"Draw all ten, read right"** checklist (or a simple progress bar) right next to or under the drawing pad from the very beginning, instead of hiding it further down the page, and remove the mention of "moves the slider" if there isn't a slider on this page.
