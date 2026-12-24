# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / the goal:**
I think I'm supposed to mess up ("smudge") a picture of a number like 3, and then see if the computer's "cleaner" can fix it back so a number-reading thing can still tell what number it is.

2. **How sure I am (1–5):**
**4.** The big orange "Your goal" sentence is super clear, and the little picture on the right shows a messy 3 turning back into a normal 3, though words like "denoising autoencoder" and "network" sound a little bit like school/tech jargon.

3. **First thing I would click or touch:**
The big orange **Start** button! (Or maybe tap the giant purple `3` grid at the bottom if I thought I could draw on it right away, but **Start** is right there next to the instructions.)

## After playing

**4. Now, in one sentence: what is the goal?**
The goal is to mess up number drawings and doodle non-numbers (like a heart or cat face) to see how the computer's "cleaner" tries to turn *everything* into a neat number, and to beat the three mini-challenges (`rescue`, `tip it`, and `doodle`).

**5. List every word or sentence that confused you, quoting it.**
- `"denoising autoencoder"` / `"ordinary autoencoder"` — sounds like a car part or a robot, not a picture cleaner.
- `"its biases draw something with no ink at all"` / `"b₁ and b₂ are biases, starting values added before each step"` — I thought "bias" meant being unfair, not drawing a weird ghostly `S` on an empty pad.
- `"the twin"` / `"the twin that never saw a smudge"` — I don't know what twin means here until way down at the bottom.
- `"an outside ruler"` — sounds like a literal plastic ruler, not a way of counting squares.
- `"squeeze h = ReLU(W x̃ + b₁)"` and `"rebuild y = σ(Wᵀ h + b₂)"` — looks like algebra homework.
- `"σ, the sigmoid, turns any total into ink from 0 to 1"` — never heard "sigmoid" outside biology, and "turns any total into ink" doesn't make sense to me.
- `"tied links are a choice that saves numbers, not an inverse"` — no idea what any of that means.
- `"crossed-entropy (a penalty that grows the more confidently a square's ink is wrong)"` — way too mathy.
- `"thin 'manifold', a surface in the space of all possible pictures"` and `"project them back onto it"` — completely lost me.
- `"Gaussian"` / `"salt-and-pepper"` / `"Adam"` — why is there a guy's name and seasoning in a drawing game?

**6. In your own words, what did you learn?**
I learned that the cleaner doesn't actually *know* what a number is or have a folder of numbers to copy from—it only learned what clean handwriting looks like by fixing thousands of smudged ones. Because numbers are all it knows, it can't say "hey, that's a heart, not a number," so it just forces whatever you draw (even a blank page or a cat face) to look more like a digit.

**7. What would make you give up and close the page?**
If I accidentally scrolled past the drawing pad into the huge wall of math symbols, textbook citations, and JavaScript code—I'd think I clicked into a college textbook by mistake and close it. Also, on a tablet, trying to draw a neat heart on that tiny 16×16 grid with my finger while reading `"0 of 3 found so far"` without knowing *why* my doodle didn't count would get annoying pretty fast.

**8. One change that would make the goal clearer.**
Put the **3 challenges** (`Rescue a digit`, `Tip it into another digit`, `Make a doodle more digit-like`) right at the top or inside the main game box instead of hiding them further down the page, so it feels like 3 clear game levels right from the start.
