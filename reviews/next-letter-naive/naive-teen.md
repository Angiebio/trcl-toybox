# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** It's a guessing game where Grandpa and I take turns guessing the next letter in a cat story, and we're trying to beat a computer at guessing it right.
2. **How sure I am:** 4 out of 5 — the big "Your goal" sentence and the example box make the game part super clear, even if some of the smaller text about "bits per character" and "recurrent network" sounds like school stuff.
3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
   You're supposed to play a letter-guessing game against a tiny computer model (and beat it), peek inside its 64-number "memory" to see how it guesses, and then let it write its own cat stories to see if it's just copying or making up gibberish—all while trying to complete the four "things to find" challenges.

5. **List every word or sentence that confused you, quoting it.**  
   * *"bits per character"*, *"recurrent network"*, *"sampling with a temperature"* — sounds like a high school math or coding textbook.
   * *"its shares for the next symbol (at temperature 0.5, what the dice rolled from)"* — I don't know what "shares" or "temperature" have to do with letters or dice.
   * *"The start is gray. Green underline: its longest stretch copied from its stories. Dotted: words it never read."* — Looking at the picture (`sigmoid-step.png`), I had to squint to figure out what the little colored squares and underlines meant.
   * *"64 numbers drawn as a grid (orange above zero, violet below, paler near zero)"* — I don't really get what "above zero" or "below zero" means for a letter, or why it's a grid.
   * *"In Write, each column's box is its favorite next symbol, with its share at the writing temperature"* — "share at the writing temperature" is super confusing.
   * *"Dice seed 1"* / *"seeded dice"* — I know what dice are, but what's a "seed"?
   * *"1.58 bits, 67% right"* / *"2.08 bits, 58% right"* — I get the percentages, not the "bits."
   * *"xt"*, *"ht"*, *"softmax(Whyht + by)"*, *"argmax"*, *"−log2 p(real next symbol)"* — total math-class alien language (even though it says "optional").

6. **In your own words, what did you learn?**  
   I learned that a computer doesn't actually "know" the story—it just reads one letter at a time, updates a little grid of 64 numbers in its head, and uses that to guess what letter comes next. When you let it write on its own, it kind of sounds like a cat story at first, but then it writes nonsense words like *"wooked"* and *"sternow"* or repeats itself, because it's too small to remember the whole story.

7. **What would make you give up and close the page?**  
   All the tiny text and numbers crammed together—like that giant wall of columns at the top (`read in order`, `memory`, `guess at temp 0.5`) and the long paragraphs about *"18.4 letters"* and *"720 writings"*. On a tablet, scrolling through that with Grandpa would feel like doing homework instead of playing a game, especially when words like *"temperature"* and *"shares"* aren't explained simply.

8. **One change that would make the goal clearer.**  
   Put the **four challenges** (*"Four things to find"*) right at the top or right after the first game, and use normal words instead of *"temperature"* and *"shares"*—like calling it **"creativity"** (or **"how wild its guesses are"**) and **"how sure it is"**—so you know what you're actually supposed to do without reading a textbook first.
