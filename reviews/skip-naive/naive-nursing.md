# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
I'm supposed to go through a seven-step guided activity (and then four missions) with the cartoon cat, Siggy, to learn how adding "shortcuts" to a stack helps a signal get from the top to the bottom without fading away.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
**3.** I can tell it's an interactive lesson and that I'm supposed to add shortcuts and watch what happens to a number, but words like "residual networks (ResNets)," "learning signal," and that graph with "millionth / billionth / quadrillionth" make me feel like I'm about to get hit with hard math or computer stuff I don't know yet.

3. **What is the first thing you would click or touch?**
The orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
The goal is to play with the sliders to see how adding a shortcut around each layer lets a signal reach the bottom of a tall stack, and then to test the four missions to see when that shortcut still fails or blows up.

---

**5. List every word or sentence that confused you, quoting it.**
- `"the bend's slope"` / `"the S's slope is 0.25 at its middle; ReLU's is 1 when on"` — I don't really know what "ReLU" is, why it's "on" or "off," or what a "bend's slope" means in plain English.
- `"how much the top answer moves per tiny nudge there, 1 at the top"` — I had to read this three times and still don't really picture what is being nudged or what "the top answer" is.
- `"A hollow dot is negative (a nudge there moves the top the other way)"` — How can a signal be negative?
- `"The layer's own road (pull × the bend's slope) is added to that 1."` — Calling a math multiplication a "road" and then adding `1` to it made my brain stall a little.
- `"Each layer: pull × the answer from below, plus mood, makes its total; the bend turns the total into its answer."` — "Pull," "mood," "clue," "total," and "answer" are all everyday words, but put together like this it feels like a riddle.
- `"2ⁿ paths"` / `"10 skips make 1,024 roads from the top to the clue."` — I don't understand where 1,024 came from or why we're counting roads.
- `"dy/dx = 1 + w · f′(w·x + b)"` and `"∏ (1 + w · f′(zk))"` — I know the page says "You don't need any of this to play," but seeing calculus symbols like `∂F/∂x` and `dy/dx` still made my stomach drop.
- `"make the size of the signal through the skip stack less than 1/1000 anyway (either sign)"` — "(either sign)" threw me off until I remembered the hollow dots could be negative.

---

**6. In your own words, what did you learn?**
I learned that if you stack a bunch of layers on top of each other, a signal trying to travel from the top to the bottom normally shrinks down to almost nothing. If you give each layer a shortcut that just passes the input straight around it (which adds `+ 1`), the signal can still get through even if the layer itself isn't passing much. But it's not magic—if a layer's own number is negative (like `-1`), it can still cancel out the shortcut and block the signal, and if it's positive, the signal can actually grow huge instead of staying steady.

---

**7. What would make you give up and close the page?**
Getting stuck on **Mission 3** ("The +1 is no promise") or **Step 6**. In Step 6, Siggy asks me to *"Find a pull and mood where a layer's own road is exactly −1"*, and I don't know how to figure that out without just randomly dragging the `Pull (w)` and `Mood (b)` sliders until I get lucky. If I'm dragging sliders back and forth for two minutes and nothing hits `-1`, I'd feel dumb and close the tab.

---

**8. One change that would make the goal clearer.**
Give a plain-English, 10-second explanation of what the **clue**, **pull**, **mood**, and **signal** actually represent (for example, using a simple real-world analogy like a game of telephone or passing a note down a line of people) *before* asking me to multiply `pull × slope` or hit exact numbers like `-1`.
