# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to adjust two knobs to help Siggy (the cat?) remember whether the last sound she heard was a squeak or a woof, even after a bunch of quiet moments.
2. **How sure I am:** **3 out of 5.** The big orange "Your goal" sentence makes sense on its own, but the paragraph underneath ("keeps a single number as her memory," "five tapes," "recurrent neural network") and the faded diagram with `u 1.00` and `w 0.00` at the bottom make me feel like I'm about to have to do math or figure out something technical I don't know yet.
3. **First thing I would click:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   I need to slide two knobs—"Memory pull (w)" and "Ear pull (u)"—to one single setting that makes Siggy remember the last sound she heard (squeak or woof) across all five tapes at the same time, without changing the knobs between tapes.

5. **List every word or sentence that confused you, quoting it.**
   - `"Her new memory is tanh(total), squashed to between −1 and 1."` — I don't know what `tanh` is, and seeing a math function name makes me feel like I'm missing a prerequisite.
   - `"The sketch shows where that total sits on the S."` — Why is it called "the S" and why do I need to look at a curve?
   - `"Each chip is one knob, a multiplier: u, the ear pull, on every arrow down from a sound; w, the memory pull, on every arrow from one step to the next. The chips of a kind always match."` — "chip," "multiplier," and `u` / `w` on arrows all sound like circuit diagrams or algebra.
   - `"(Settings found by learning don't count: this one's for your hands.)"` — What does "found by learning" mean here?
   - `"It's recurrent because each step feeds its memory into the next."` and `"using the same weights at every step is called weight sharing"` and `"backpropagation through time"` — These all sound like heavy computer science terms, especially `"each step's copy of the unit added its own share of the blame to the same knob."`
   - The whole `"ON THE BENCH / SYMBOL / IN THE TEXTBOOKS"` table (`xt`, `ht`, `Whh`, `Wxh`, `ht = tanh(w·ht−1 + u·xt)`, `∂L/∂w = Σt ∂L/∂w(t)`) — Seeing `∂L/∂w` and `Σt` immediately makes my eyes glaze over.

6. **In your own words, what did you learn?**
   I learned that Siggy's memory is just one number that goes up toward squeak or down toward woof, and if it's past her middle line (±0.5) she can tell me which one she heard. If the "memory pull" knob is too low, her memory fades away during quiet moments; if it's high enough, she holds onto it, but then the "ear pull" knob has to be strong enough so a new sound can actually overwrite the old one. And I learned that a "recurrent neural network" is basically doing that same two-knob calculation over and over at every step, using the exact same knob settings every time.

7. **What would make you give up and close the page?**
   If I got stuck trying to find the right knob settings for all five tapes and couldn't tell why tape 4 ("Three squeaks, then a woof") wasn't working, and then I scrolled down for help and hit `tanh(total)`, `ht = tanh(w·ht−1 + u·xt)`, and `∂L/∂w = Σt ∂L/∂w(t)`. Even though it says "optional," seeing all that calculus-looking math right below the game makes me feel like I'm not smart enough for this and should just close the tab.

8. **One change that would make the goal clearer.**
   In the "Your turn: five tapes" box, add one plain-English hint about the trade-off—something like: *"Tip: Memory pull keeps a sound from fading during quiet steps, and Ear pull lets a new sound overwrite the old one."* Right now it says *"A memory has to hold through the quiet, and let go when a new noise comes,"* which is poetic, but I didn't immediately connect "hold" to Memory pull and "let go" to Ear pull until I read "What just happened" at the bottom.
