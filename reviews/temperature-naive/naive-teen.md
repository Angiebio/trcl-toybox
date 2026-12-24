# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to help the cat (Siggy) write a sentence one word at a time so it actually makes sense and isn't boring or super random, by changing how she picks each next word.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **4.** The big orange "Your goal" part and the little box with examples ("NOT STUCK", "NOT WILD", "JUST RIGHT") make the main idea pretty clear, even though the paragraph underneath has some weird words like "softmax" and "temperature dial" that I don't really get yet.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   You're supposed to mess with the dice, temperature, and word-cutting settings to see how a cat chatbot picks her next word, and then beat three little sentence challenges without her getting stuck in a loop or writing total nonsense.

5. **List every word or sentence that confused you, quoting it.**
   * `"softmax turns scores into shares, as in Toy 1.5"` — I didn't play Toy 1.5, so I don't know what softmax actually is.
   * `"the nucleus, or top-p"` / `"keep the fewest top words whose shares add up to at least p (the nucleus, or top-p)"` — "Nucleus" sounds like biology class, and "top-p" with a lowercase `p` just feels like math homework.
   * `"Here, as in some popular libraries, the temperature comes first and the cut second, so a hot temperature can make the nucleus hold more words."` — What's a "library" here? Like a code library? Why does the order matter?
   * `"Dice seed 3"` / `"“Start over” keeps the seed: same seed and same settings, same sentence."` — I know "seed" from Minecraft, so I kind of get it, but calling it a "dice seed" next to "New dice" is a little weird.
   * `"Finish a sentence (only a full stop counts) with no long shots in it, that always-the-top could never write."` — "Full stop" just means a period, right? And having to remember what "long shots" are (dotted/striped words under 0.05) while also figuring out what "always-the-top could never write" means took me a second.
   * `"Over a thousand dice seeds with nothing cut, only 3% of sentences at 2.5 manage it. Something on the bench changes that."` — What "bench"? Oh, the controls? Calling the buttons "the bench" threw me off.
   * `"argmax P"`, `"i ~ P"`, `"z = f(context)"`, `"Pi = softmax(z / T)i"` — The whole "IN THE TEXTBOOKS" column looks like alien math.
   * `"Deterministic"` / `"Determinism is not guaranteed"` / `"nondeterminism in LLM inference"` — Way too big of a word.

6. **In your own words, what did you learn?**
   I learned that a chatbot doesn't just "know" what to say next—it gives every word a score, turns those scores into chances (like slices of a ruler), and then either picks the biggest one or rolls a dice. If it always picks the biggest one, it can get stuck repeating itself forever. If you turn the "temperature" up, it gives weird, unlikely words a bigger slice of the ruler so it gets random and silly. To stop it from going totally crazy when it's hot, you can chop off the weird words at the end before rolling (either keeping just the top `k` words, or enough top words to hit a certain percentage).

7. **What would make you give up and close the page?**
   If I got stuck on **Step 6 ("Trim the tail")** because the instructions tell me to do two things at once (`"At temperature 3, choose 'Keep the top k' with k = 2, and finish a sentence. Then try the nucleus at 0.5."`) and the word table underneath has a bunch of negative numbers and `<0.01`s that look like a spreadsheet. Also, if I tried the **3. Hot but tidy** challenge and kept failing because I didn't realize `"Something on the bench changes that"` meant I had to turn on `top-k` or `nucleus`—I might just think it's impossible and quit.

8. **One change that would make the goal clearer.**
   In the **"Three sentences: fresh, runaway, tidy"** challenges, actually show a little hint or highlight which setting helps (like saying *"Hint: try cutting the tail!"* on #3 instead of *"Something on the bench changes that"*), and call **"the nucleus (top-p)"** something normal like **"top %"** so it doesn't sound like a science test.
