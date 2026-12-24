# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I think I'm supposed to help this cat (Siggy) sort the words from her diary into three groups on a map, and then mess around with a fake word called "blorp" to see which group it ends up in based on what other words I put next to it.
2. **How sure I am (1–5):** **4.** The "Your goal" sentence makes it pretty clear, and the little "playing together" note next to the Start button tells me and Grandpa how we can take turns guessing where "blorp" will land. ("word2vec" and "two numbers" sound a little mathy, so I'm not 100% sure how the map actually works yet, but I get what we're supposed to do.)
3. **First thing I'd click or touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
Get "blorp" to land in all three word groups (meals, play, and naps) one at a time by giving it lines with words from each group, pressing Play to train the map, and clearing its lines before trying the next group.

5. **List every word or sentence that confused you, quoting it.**
- `"sigmoid of word · company"` (and `"σ is the sigmoid from Toy 1.1."`) — I've only ever heard "sigmoid" in biology, and I didn't play Toy 1.1, so I have no idea what that means.
- `"HOW ALIKE (COSINE)"` and `"would its cosine with any word change?"` — I know cosine is a math/triangle thing from school, but I don't get what it has to do with words on a map.
- `"pass 200"` / `"Play (200 passes)"` / `"One pass"` / `"One nudge"` — I don't really know what a "pass" or a "nudge" is doing until I click it, and `"One nudge"` sounds like it's just poking one dot.
- `"Each word sits at the tip of an arrow from the middle (the arrows show for the word you pick)."` — On the map I mostly just see dots, squares, and triangles, not arrows, so that threw me off.
- `"Blorp's three nearest neighbors are all meal words, and it has a meal line."` — At first I thought just putting blorp next to a meal word was enough, not that its *three nearest neighbors* had to all be from that group.
- `"clear its lines between groups (ticks stay)."` — I didn't know what "ticks" meant until I saw the little circles/checkmarks (`0 of 3`).
- `"its word vector (input vector, embedding)"`, `"its context (output) vector"`, `"logistic score, real pair versus noise"`, `"negative samples"`, `"skip-gram with negative sampling"` — That whole table and the `"The science below"` section felt like a college textbook.

6. **In your own words, what did you learn?**
The computer doesn't actually know what any word means—it doesn't know tuna is food or a sunbeam is warm. It just looks at which words show up next to each other in sentences and pulls them closer together on the map, so a completely fake word like "blorp" will act like a food word if you only put it next to food words.

7. **What would make you give up and close the page?**
If I scrolled past the game and saw all the math formulas, `"The science below"`, and the big block of JavaScript code, or if I clicked `"One nudge"` and `"Pick a word"` and saw `"sigmoid"` and `"COSINE"` and thought I had to understand all that math just to play with Grandpa.

8. **One change that would make the goal clearer.**
Put a simple "How to win" checklist right next to the **Start** button or at the top of Step 6—like: **1. Tap a meal word, 2. Press Play, 3. Check if blorp's 3 closest words are meals, 4. Tap Clear and repeat for Play and Naps**—instead of hiding the "three nearest neighbors" rule down in the `"Try this"` section.
