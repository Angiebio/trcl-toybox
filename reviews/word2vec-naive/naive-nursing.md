# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to organize the words from a cat's diary onto a map so they group together, and then figure out how to move a made-up word called "blorp" into different groups by changing which words are around it.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **4.** The big "Your goal:" text and the little before/after map picture make the main idea pretty clear, even though "word2vec" and "turning each word into a list of numbers" sound a little intimidating.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   I'm supposed to give the made-up word "blorp" different sentences in the cat's diary, hit Play to train the map, and get it to land inside each of the three word groups (meals, play, and naps) one by one.

5. **List every word or sentence that confused you, quoting it.**
   * `"sigmoid of word · company"` (and `"σ(v′c · vw)"`) — I have no idea what a sigmoid is or what the little dot between "word" and "company" means.
   * `"HOW ALIKE (COSINE)"` — I vaguely remember cosine from high school triangles, so seeing it used for how alike two words are threw me off.
   * `"pass 200"` / `"One pass"` / `"One nudge"` — I wasn't totally sure what a "pass" or a "nudge" meant at first, or which button I was supposed to press.
   * `"clear its lines between groups (ticks stay)"` — "ticks" confused me for a second until I realized it probably meant checkmarks for the 3 groups.
   * `"skip-gram with negative sampling"` / `"SGNS"` — Sounds like pure computer science jargon.
   * `"logistic regression that tells real neighbors from random draws"` — Too much math/stats language.
   * `"factorizing a table of how much more often word pairs appear together than chance would predict (the log of that ratio), shifted by log k"` — My brain completely glazed over reading this.
   * `"hierarchical softmax"` / `"non-linear hidden layer"` / `"dot product"` — I don't know what any of these mean.
   * `"random start no. 1"` / `"New random start"` — Why would I want a new random start, and what is it starting?

6. **In your own words, what did you learn?**
   I learned that a computer doesn't actually know what words *mean*—like it doesn't know tuna is food or a mouse is a toy. It just looks at which words show up near each other in sentences ("the company it keeps") and nudges them closer together on a map. So if you take a nonsense word like "blorp" and put it in sentences with "ate" or "licked," the map will put "blorp" next to food words like "tuna" and "salmon."

7. **What would make you give up and close the page?**
   If I clicked into **"The science below"** or **"Peek at the code"** by accident and thought I actually needed to understand the formulas (like `log σ(v′c · vw)`) or the JavaScript code to finish the activity. Also, if I didn't realize I had to click **"Clear blorp's lines"** between groups and kept adding lines, watching "blorp" get stuck in the middle between two groups without knowing why.

8. **One change that would make the goal clearer.**
   Right in **Step 6 of 6** (and under **Try this**), spell out the exact button order as a simple 1-2-3 checklist—for example: *1. Click a MEALS button, 2. Click **Play (200 passes)**, 3. Click **Clear blorp's lines**, then repeat for PLAY and NAPS*—instead of saying "ticks stay" and "train" without naming the exact Play button.
