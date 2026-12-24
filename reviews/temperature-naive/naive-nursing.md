# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. I'm supposed to help this cat named Siggy write a normal-sounding sentence one word at a time, without it getting stuck repeating itself or turning into total gibberish.
2. **4** — The big bold "Your goal" part is super clear, though the paragraph underneath has a few intimidating words like "softmax," "temperature dial," and "word table" that I don't really understand yet.
3. The bright orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
My goal is to use the controls—picking the top word or rolling the dice, adjusting the temperature, and trimming out weird words—to get Siggy to finish three specific kinds of sentences (one that breaks out of a loop, one that goes a little wild, and one that stays normal even at a high temperature).

5. **List every word or sentence that confused you, quoting it.**  
- `"softmax turns scores into shares, as in Toy 1.5"` — I don't know what softmax is, and I didn't do Toy 1.5.
- `"the long tail of unlikely words"` — I kind of get from context that it means weird/rare words, but "long tail" sounds like math jargon.
- `"keep only my top few words (top-k), or keep the fewest top words whose shares add up to at least p (the nucleus, or top-p)."` — Using letters like `k` and `p` as names for settings makes my brain freeze up a little.
- `"the temperature comes first and the cut second, so a hot temperature can make the nucleus hold more words."` — I had to read this three times and I'm still not totally sure why the order matters.
- `"Dice seed 3"` / `"“Start over” keeps the seed: same seed and same settings, same sentence."` — Why does dice have a "seed"? Like a plant?
- `"only a full stop counts"` — Does that mean a period?
- `"Over a thousand dice seeds with nothing cut, only 3% of sentences at 2.5 manage it. Something on the bench changes that."` — "On the bench" sounds like a lab or workshop term, and I wasn't sure which controls it meant.
- `"Softmax divides that 0.3 gap by the temperature, and 0.3 ÷ 0.2 is still a small gap."` — Now we're doing division with decimals and I'm lost.
- The whole `"ON THE BENCH / SYMBOL / IN THE TEXTBOOKS"` table (`z = f(context)`, `Pi = softmax(z / T)i`, `argmax P`, `i ~ P`) — This looks like a calculus exam.
- `"Pick[ing] a word, in 58 lines"` / `sampler.js` — It's nice that it says "You don't need either to play," because looking at code like `sh.map((_, i) => i)` makes me want to close the tab.

6. **In your own words, what did you learn?**  
I learned that chatbots don't actually "think" up a whole sentence—they just guess one word at a time from a list of scores. If they always pick the #1 highest-scoring word, they can get stuck in a boring loop. If you let them roll the dice, they get more variety, and "temperature" is like a knob that makes the unlikely words more or less likely to win the roll. If you turn the temperature up too high, they start picking total nonsense, so you can "trim the tail" (top-k or nucleus) to chop off the weirdest words before rolling the dice.

7. **What would make you give up and close the page?**  
If I felt like I *had* to understand the math formulas, the `k` and `p` letters, or the JavaScript code to finish the three challenges. Also, in the third challenge ("Hot but tidy"), it says "Something on the bench changes that" without saying what—if I tried a few things and couldn't get it to tick off, I'd probably assume I'm just not smart enough for this and close it.

8. **One change that would make the goal clearer.**  
Instead of calling the controls `top-k` and `nucleus (top-p)` with `k` and `p`, just call them **"Keep only the top ___ words"** and **"Keep enough top words to cover ___% of the ruler"**—and in the "Three sentences" challenge, maybe give a tiny hint on #3 like "(Hint: try cutting off the unlikely words!)" instead of "Something on the bench changes that."
