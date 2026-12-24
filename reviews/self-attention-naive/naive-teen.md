# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What you're supposed to do / the goal:** I think we're supposed to turn some dials to make the words in "Siggy chased the mouse" pay attention to the words next to them, kind of like a two-player puzzle where Grandpa and I each control one "head."
2. **How sure I am (1 to 5):** **2.** I can see there's a "Your goal" section and a cat named Siggy, which is cool, but I don't really know what "dials," "heads," "queries, keys and values," or "√d" mean yet.
3. **First thing I would click or touch:** The big orange **Start** button!

## After playing

4. **Now, in one sentence: what is the goal?**
Turn on the "places" checkbox and move the Meaning, Place, and Turn sliders for Head 1 and Head 2 until one head makes every word give at least 0.50 to the word before it and the other head makes every word give at least 0.50 to the word after it, in both "Siggy chased the mouse" and "the mouse chased Siggy."

5. **List every word or sentence that confused you, quoting it.**
- `"every word makes a query, a key and a value from its own numbers, using the same three recipes as every other word"`
- `"why scores get divided by √d"`
- `"Give each word its place (a clock hand)"` (I don't get why a word's place is a clock hand.)
- `"Every job is checked on both sentences, on the shares as printed."`
- `"A random query's score with each of 6 random keys, and the softmax shares"` (and `"Typical score size: 7.64 (√d is 5.66) · top share: 0.781 · raise the top score by 0.01 and its share rises by about 0.0017"`)
- `"Divide my heads' scores by √4 = 2"`
- `"Head 1's query recipe (a matrix; each row makes one number of the query)"`
- `"its four numbers (meaning, place) (−0.60, 0.80, 0.00, 0.00)"` and `"head 1's blend of values (0.18, 0.41)"`
- `"softmax(QKT/√dk)V"` / `"permutation equivariance"` / `"sine and cosine waves"` / `"rotary position embeddings"` (in the "science below" part)

6. **In your own words, what did you learn?**
If you only use a word's meaning, the computer can't tell "Siggy chased the mouse" apart from "the mouse chased Siggy" because the words are the same, just in a different order. Giving each word a "place" fixes that, and having two "heads" lets the computer look backward and forward at the same time instead of just one way.

7. **What would make you give up and close the page?**
If I'm scrolling down on a tablet and hit that huge wall of numbers and math—like the 4×4 matrix, the `(-0.60, 0.80, 0.00, 0.00)` lists, the `√d` random-draw table, and all the textbook stuff—before I even finish the three jobs, I'd feel like I'm doing homework and close it.

8. **One change that would make the goal clearer.**
Put a simple "How to win" box right next to the sliders that says: "1. Check 'Give each word its place.' 2. Set Head 1 to look 1 word back. 3. Set Head 2 to look 1 word ahead," instead of burying the instructions in two different paragraphs and a "Try this" section further down.
