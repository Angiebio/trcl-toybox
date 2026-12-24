# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to help this cartoon cat named Siggy add shortcuts to a tall stack of layers so a signal can actually make it to the bottom, and then figure out when that trick stops working.
2. **How sure I am (1–5):** **3** — I get that there's a 7-step tour and 4 missions, and it's about making a signal stronger with shortcuts, but words like "layer," "residual networks," and "pull" don't really mean anything to me yet, so I'm just trusting the game will explain it as I go.
3. **First thing I'd click:** The orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   Move the sliders (`Layers`, `Bend`, `Pull`, `Mood`, `Clue`) to see how adding shortcuts around each layer keeps the signal from fading out—and then try to break that trick in four missions by making the signal stay normal, hit `1`, drop near `0`, or blow up past `1,000`.

5. **List every word or sentence that confused you, quoting it.**
   * `"Each dot is the signal at that layer's output: how much the top answer moves per tiny nudge there, 1 at the top. Sizes like “1 in a million” are shares of that 1, not chances."` — What does "how much the top answer moves per tiny nudge there" even mean?
   * `"A hollow dot is negative (a nudge there moves the top the other way)"` — Why would nudging something move it the other way, and what is "the top"?
   * `"Each layer: pull × the answer from below, plus mood, makes its total; the bend turns the total into its answer. With a skip, the layer hands on its answer plus its own input."` — That's a lot of math words (`pull`, `mood`, `total`, `bend`, `answer`, `input`) all at once, and I don't know what any of them actually are in real life.
   * `"ReLU"` — No idea what this stands for or why it's next to `S curve`.
   * `"The layer's own road (pull × the bend's slope) is added to that 1."` — Why is a math multiplication called a "road," and what is a "slope"?
   * `"A road of exactly −1 would cancel the skip."`
   * `"With 5 or more layers, make the size of the signal through the skip stack less than 1/1000 anyway (either sign)."` — What does "(either sign)" mean here?
   * `"10 skips make 1,024 roads from the top to the clue. The bars add them up by how many layers they pass through."`
   * `"residual networks (ResNets)"`, `"identity shortcut"`, `"residual branch's derivative"`, `"unrolled residual network"` — Total textbook jargon.

6. **In your own words, what did you learn?**
   Normally, if you stack a bunch of layers together, the signal gets way too tiny by the time it reaches the bottom. Adding a shortcut ("skip") around each layer gives the signal an extra path that just passes `1` straight through, so it doesn't shrink away to nothing. But it's not magic—if a layer's own number is negative (like `-1`), it can cancel the shortcut out, and if it's big and positive, the signal explodes and gets huge.

7. **What would make you give up and close the page?**
   In `Step 6 of 7`, Siggy's speech bubble throws decimals like `0.1966`, `-0.3932`, and `0.6068` at me and asks me to `"Find a pull and mood where a layer's own road is exactly −1"`—if I'm just guessing with sliders on a tablet and can't tell which slider changes the slope versus the pull, I'd get frustrated and quit. Also, scrolling past all the tiny-dot charts and textbook math (`∂F/∂x`, `2ⁿ paths`) makes it feel like homework instead of a game.

8. **One change that would make the goal clearer.**
   Show what the "clue" and "top answer" actually are with a simple real example (like guessing if a picture is a cat or not) instead of just dots and numbers, so I know what I'm actually trying to get to the bottom.
