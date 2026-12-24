# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to play around with the cat's four toys (probably by dragging or adjusting their scores) to figure out how to put her into four different moods—decisive, dithery, feather fan, and torn.
2. **How sure I am (1–5):** **3.** The "Your goal" sentence makes sense in a playful way, and the green "Try it" line at the bottom tells me to drag a score bar to make the yarn her favorite, so I have a rough idea—but words like "softmax," "formula at the end of many networks," and "why a share isn't the same as a chance" make me feel like there's math/AI stuff going on that I don't really get yet.
3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
I'm supposed to move the four toy score sliders, the temperature slider, and the `+1`/`-1` buttons around to hit four specific share targets (Decisive, Dithery, Feather fan, and Torn) so all four moods get checked off.

5. **List every word or sentence that confused you, quoting it.**
- `"scores (logits, z)"` — I don't know what a "logit" is or why there's a `z` in parentheses.
- `"Shares come from softmax, the formula at the end of many networks that choose between several answers."` — I don't really know what "networks" means here.
- `"why a share isn't the same as a chance"` and `"which is why a share that looks sure isn't automatically a chance you can bet on."` — If shares add up to 1.00 like 100%, I don't get how that's different from a chance or probability.
- `"it raised e (about 2.718) to the power of each score"` — Raising `2.718` to a power sounds like scary calculus/algebra, and I don't know why it's `e` instead of just adding the scores up.
- `"p = softmax(z / T)"`, `"argmax"`, `"the predicted class"`, `"shift invariance"`, and `"softmax(z + c) = softmax(z)"` — That whole "IN THE TEXTBOOKS" column looks like a foreign language.
- `"With two options, softmax is the sigmoid from Toy 1.1 in disguise: the share of the first is σ(z₁ − z₂)."` — I don't know what `σ` is, and I didn't do Toy 1.1.
- `"The function is more closely related to the arg max function than the max function."` — I don't know what `arg max` or `max` functions are.
- `"A forecaster is calibrated if, of all the days she says 30% chance of rain, it rains on about 30% of them"` / `"Modern deep networks are often overconfident"` — I don't see how weather forecasting connects to the cat's toys.

6. **In your own words, what did you learn?**
- The four toys each have a "score," and the page turns those scores into "shares" of the cat's attention that always add up to `1.00`.
- Even if a toy has a really low or negative score (like `-8`), its share never actually hits zero.
- Changing every score by the same amount (`+1` or `-1` to all of them) doesn't change the shares at all—only the gaps between the scores matter.
- The **Temperature** slider changes how spread out her attention is: cold makes her super focused on her favorite toy (decisive), and hot spreads her attention out more evenly (dithery), without ever changing which toy is her favorite.

7. **What would make you give up and close the page?**
If I accidentally scrolled past the game part into **"The science below · optional"** or **"Peek at the code"** and saw `pi = ezi/T / (ez1/T + … + ezK/T)` and JavaScript code, I'd feel like I'm in the wrong class and close the tab. Also, in the game itself, if I'm supposed to figure out *why* `+1` to every score does nothing, there's a lot of text to read just to understand what the sliders are doing.

8. **One change that would make the goal clearer.**
Put the exact numbers for the four moods (like `one toy gets 0.90 or more` and `no toy gets more than 0.30`) right on the main screen from the start, or show a tiny example of what `0.90` looks like on the colored bar, so I immediately know what I'm aiming for without having to click through six steps first.
