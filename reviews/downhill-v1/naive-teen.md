# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. I'm supposed to help a cat named Siggy get from the paw print to her cushion in 10 steps or fewer by picking how big each step is.
2. **4 out of 5** — the big "Your goal" part at the top is super clear, though the stuff at the bottom about "gain per week" and "every spot on this map is one line" is kinda confusing.
3. The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
Get Siggy from the paw print to her cushion in 10 steps or fewer by picking the right step size with the slider, and also try to check off all four "field notes" (tiny steps, zigzag, flew off, just right).

---

**5. List every word or sentence that confused you, quoting it.**
* `"Why 0.15? It's 2 divided by how sharply the hill curves across the valley."` — No idea where 2 came from or how you measure how sharply a hill curves.
* `"Each step is step size × slope, so steep ground makes long strides even when the step size stays the same."` — I thought step size was how big her step is, so it's weird that her step changes even when the slider doesn't.
* `"the learning rate, η"` — Weird symbol, don't know what it means.
* `"The hill of guesses: each spot is one line, and lower ground misses less."` — I still don't really get how a spot on a cat map is a "line."
* `"The orange line is the guess where Siggy stands: 450 g at 8 weeks, gaining 0 g a week. The grey ticks are its misses, one per weigh-in."` — Wait, is Siggy a kitten being weighed, or is she walking in the fog? Both at the same time is confusing.
* `"the ring is where this step lands: lands 92% past the bottom."` — 92% past what bottom?
* `"Lift the fog and tap the map to start her far along the valley, then far across it."` — I don't know what "Lift the fog" means or where the button for that is.
* `"People call this setting the learning rate, and they tune it on every model."` / `"gradient descent, the way neural networks learn"` — Sounds like computer science textbook stuff.
* Pretty much the whole `"The science below · optional"` section (`"∂L/∂base = 2 × average(miss)"`, `"w ← w − η∇L"`, `"curvature"`, `"oscillate"`, `"Divergence results"`) — I skipped this right away because it looks like college math.

---

**6. In your own words, what did you learn?**
If you pick a step size that's too small, Siggy takes forever and never gets to her cushion. If you pick one that's too big (over 0.15), she bounces back and forth and flies right off the map. You have to find a middle number—not too small, not too big—so she lands on the cushion in 10 steps or fewer, and apparently that's the same thing people do when they train AI.

---

**7. What would make you give up and close the page?**
If I kept reading all the math stuff at the bottom and felt dumb because I didn't understand it, or if I couldn't figure out how to get the "Just right" field note after a few tries and got bored. Also, on a tablet, having to scroll past a giant wall of text and graphs just to see what's going on makes it feel more like homework than a game.

---

**8. One change that would make the goal clearer.**
Put the four **Field notes** (`Tiny steps`, `Zigzag`, `Flew off`, `Just right`) right at the top next to the map as a little checklist to beat, instead of hiding the full explanation of what they mean way down the page under `"Try this"`.
