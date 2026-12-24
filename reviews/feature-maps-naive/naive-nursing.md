# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to look at a computer program that reads handwritten numbers, see what parts of the number it's paying attention to, and then cover up pieces of the number to see if that makes it guess the wrong number.
2. **How sure I am (1–5):** **4.** The orange "Your goal" sentence and the little box on the right with the "9" turning into a "3" make the basic idea pretty clear, even if words like "filter" and "feature maps" sound a little technical.
3. **First thing I would click:** The bright orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
I'm supposed to look at the six pattern-matching maps inside a number-reading program, cover up different spots on a handwritten number with blank paper or solid ink to see what makes its guess change, and figure out whether those maps and covers actually explain how it thinks or if they can be misleading.

---

**5. List every word or sentence that confused you, quoting it.**
* **“occlusion sensitivity (Zeiler and Fergus, 2014)”** — I don't know what "occlusion sensitivity" means.
* **“its biggest share: 98% · right ✓”** and **“ITS VOTE · a share for each digit, adding to 100%: a score, not a promise”** — Calling it a "share" and "a score, not a promise" is a little weird; I'm used to calling that a percentage or confidence, not a share.
* **“Paper and ink ask different questions.”** — I get that one is a blank square and one is a black square, but I don't really get what "different questions" they are asking.
* **“Which cover positions raise the right digit's share most (the cool ones)?”** — Why are they called "the cool ones"? Does that mean blue/purple colors on the grid, or just good spots?
* **“ReLU(x ⋆ W + b)”** and **“softmax outputs: probabilities in form; how far to trust them (calibration) is checked separately”** — The math symbols and words like `ReLU`, `softmax`, and `calibration` immediately make my eyes glaze over.
* **“a model-parameter randomization test”** — Sounds like heavy computer science jargon.
* **“come from a different distribution”** and **“introduction of artifacts outside of the original training distribution”** — I don't know what "distribution" or "artifacts" mean here.
* **“The first layer filters are a mix of extremely high and low frequency information, with little coverage of the mid frequencies,”** and **“aliasing artifacts caused by the large stride 4.”** — No idea what frequencies or aliasing artifacts have to do with reading pictures.
* **“polysemantic neurons”** — Sounds like a biology word, not a computer word, and I'm not sure what it means for a program.

---

**6. In your own words, what did you learn?**
I learned that you can't just look at the pretty purple maps or cover up part of a number and assume you know *why* the computer guessed what it did. Even a totally untrained program that gets almost everything wrong still makes purple maps that trace the shape of the number, so seeing a bright spot doesn't prove it actually learned anything useful. Also, covering up part of a number with a blank square or a solid ink square can confuse the program just because it looks weird, or because covering part of an 8 literally makes it look like a 6.

---

**7. What would make you give up and close the page?**
If I kept scrolling past the interactive part into **"The science below · optional"** and **"Peek at the code"** and thought I was supposed to understand all the math formulas (`ReLU(x ⋆ W + b)`), JavaScript code, and academic quotes, I'd feel completely lost and close it. Even in the interactive part, if I tried to do the **"Paper or ink?"** challenge and couldn't quickly find a spot where they gave different answers, I'd probably get frustrated and leave.

---

**8. One change that would make the goal clearer.**
Right at the top (or in the "Three covers, three surprises" box), add one plain sentence explaining *why* we're doing this—something like: **"You're testing whether these maps and covers actually show how the program thinks, or if they can trick you."** Right now the goal tells me *what* to click, but not really *what I'm supposed to figure out* by doing it.
