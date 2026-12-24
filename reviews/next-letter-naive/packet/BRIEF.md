You are reviewing an interactive teaching toy before it goes public. Audience: grad students outside computer science (pharmacy, medicine, nursing, business, law, policy), teens and undergrads in a nonprofit lab's seminars, and families (the test: a grandpa and his teen have fun together, and a nursing undergrad says 'that wasn't as scary as CS made it seem'). It is a free companion to Aggarwal's Neural Networks and Deep Learning (2nd ed.), not a copy of it.

You get: the page's visible text; the toy's guide for AI helpers, which holds every step of its
guided tour (only one shows at a time), its little world, the exact JavaScript it runs and its
science notes; and four screenshots (the first screen, a mid-tour step, the challenge, a phone).

Review it as a careful ML educator from outside the team. Look for:
1. Technical errors in any claim: math, code, history, neuroscience, cat facts.
2. Framing that could build a misconception a learner must unlearn later (for example about what a
   weight, a bias or an activation is; decision versus probability; what an output score means;
   what the picture shows versus what the math does; analogies that break; history).
3. Teaching: order, gaps, overload, anything a non-CS adult would trip on.
4. The goal: say in one sentence what the learner is meant to do or achieve, and whether a newcomer
   would see that goal early enough.

Write numbered findings, most important first. For each: severity (P1 must fix, P2 should fix,
P3 nice to have), the exact quoted text, why it's a problem, and a suggested rewrite. Skip praise.
Keep it under 1,200 words. Reply with the review only.

=== PAGE TEXT (as rendered, all collapsible sections opened) ===
All toys › Chapter 8: Networks with a memory

Toy 8.2 · about 15 minutes · Aggarwal §8.2.1

Guess the Next Letter

Your goal: guess the next letter of Siggy's cat stories, and try to beat a tiny model that learned to guess them.

Language models like the ones behind chatbots spend their whole time guessing what comes next. Siggy's is tiny: a memory of 64 numbers, trained on 59 short stories she wrote. Play Shannon's 1951 guessing game against it, open it up to see its memory and its bets letter by letter, then let it write and check how much it copied. A seven-step tour with Siggy, then four things to find.

Start
Playing together? Take turns at the guessing game: one of you guesses each letter, the other says what the model will guess, and keep score.

In the textbook: language modeling with a recurrent network · a character-level model · bits per character · sampling with a temperature

AN EXAMPLE: THE STORY SO FAR

…a tiny squeak came from insi?

YOU GUESS. IT GUESSES. WHO'S RIGHT MORE?

you: …
the model: d (0.79)

read
in order
memory
64 numbers
guess
at temp 0.5
start
␣
0.48
1
s
␣
0.51
2
i
g
0.95
3
g
g
>0.99
4
g
y
>0.99
5
y
␣
>0.99
6
␣
w
0.25
7
a
n
0.72
8
n
d
>0.99
9
d
␣
>0.99
10
␣
t
0.36
11
s
o
0.28
12
l
e
0.43
13
o
w
0.95
14
w
␣
0.76
15
␣
w
0.69
16
w
a
0.62
17
a
s
>0.99
18
s
␣
>0.99
19
␣
s
0.26
20
d
o
0.67
21
a
y
0.51
22
y
␣
0.94
23
␣
a
0.40
24
a
n
0.78
25
n
d
>0.99
26
d
␣
>0.99
27
␣
t
0.49
28
b
u
0.43
29
e
c
0.46
30
l
l
0.89
31
l
␣
0.98
32
␣
o
0.64
33
i
n
0.76
34
n
␣
>0.99
35
␣
t
0.92
36
t
h
>0.99
37
h
e
>0.99
38
e
␣
>0.99
39
␣
w
0.27
40
w
a
0.72
41
o
o
0.48
42
o
k
0.86
43
k
e
0.38
44
e
d
0.97
45
d
␣
>0.99
46
␣
a
0.60
47
a
t
0.92
48
t
␣
>0.99
49
␣
t
0.56
50
t
h
>0.99
51
h
e
>0.99
52
e
␣
>0.99
53
␣
w
0.26
54
s
h
0.37
55
t
o
0.66
56
e
p
0.65
57
r
n
0.93
58
n
.
0.23
59
o
w
0.73
60
w
␣
0.73
61
␣
a
0.41
62
w
a
0.68
63
i
t
0.83
64
t
h
0.92
65
h
␣
0.97
66
␣
a
0.69
67
t
h
0.89
68
h
e
>0.99
69
e
␣
>0.99
70
␣
w
0.21
71
f
l
0.92
72
l
o
>0.99
73
o
o
>0.99
74
o
r
>0.99
75
r
.
0.73
76
␣
a
0.48
77
t
h
0.51
78
o
␣
0.95
79
␣
t
0.93
80
t
h
>0.99
81
h
e
>0.99
82
e
␣
>0.99
83
␣
m
0.24
84
m
o
0.98
85
o
u
0.98
86
u
s
>0.99
87
s
e
>0.99
88
e
␣
0.98
89
␣
l
0.25
90
t
o
0.74
91
o
o
0.83
92
o
k
0.98
93
k
␣
0.98
94
␣
t
0.50
95
y
o
0.94
96
o
u
0.32
97
l
␣
0.63
98
␣
o
0.38
99
o
f
0.76
100
f
␣
0.93
101
␣
t
0.75
102
b
u
0.52
103
a
c
0.82
104
c
k
>0.99
105
k
␣
0.85
106
␣
a
0.67
107
a
t
0.56
108
t
␣
>0.99
109
␣
h
0.42
110
h
e
0.98
111
e
r
>0.99
112
r
␣
0.62
113
.
␣
>0.99
114
␣
s
0.93
115
s
h
0.62
116
h
e
>0.99
117
e
␣
>0.99
118
␣
w
0.26
119
w
a
0.58
120
a
s
0.96
121
s
␣
0.98
122
␣
s
0.25
123
a
␣
0.67
124
n
d
>0.99
125
d
␣
>0.99
126
␣
t
0.33
127
t
h
0.97
128
h
e
>0.99
129
e
␣
0.98
130
␣
w
0.29
131
m
o
0.98
132
o
u
0.98
133
u
s
>0.99
134
s
e
>0.99
135
e
␣
0.98
136
␣
l
0.27
137
t
o
0.74
138
o
o
0.83
139
o
k
0.98
140
k
␣
0.98
141
␣
t
0.51
142
b
o
0.52
143
e
t
0.50
144
t
t
0.62
145
␣
t
0.43
146
t
h
>0.99
147
h
e
>0.99
148
e
␣
0.89
149
r
e
>0.99
150
e
␣
0.94
151
␣
w
0.60
152
t
h
0.52
153
h
e
0.95
154
e
␣
0.96
155
␣
w
0.31

Longest stretch copied from its stories: 18 letters. Words it never read: 4. Longest stretch it said twice: 16 letters. (The tour's own settings: change the temperature, the start or the dice to make a writing that counts.)

After reading siggy, its shares for the next symbol (at temperature 0.5, what the dice rolled from):

>0.999
␣
<0.001
.
<0.001
o
<0.001
s
<0.001
y
<0.001
others

The dice picked a space: it had a share of more than 0.999.

siggy and slow was day and bell in the wooked at the sternow with the floor to the mouse took yol of back at her. she was and the mouse took bet there the
The start is gray. Green underline: its longest stretch copied from its stories. Dotted: words it never read.

Fig. 1. The tape runs left to right, one symbol per column (␣ is a space). Under each symbol: the model's memory after reading it, 64 numbers drawn as a grid (orange above zero, violet below, paler near zero), carried to the next column. In Write, each column's box is its favorite next symbol, with its share at the writing temperature; the dice can pick another one, and their pick is the next column's letter. Below: its shares for the column you pick.

Step 6 of 7 · Siggy says

Copied, or new?

Did it copy my stories? The copy meter looks up every stretch of its writing in the 59 stories it studied. At 0.5, over 200 writings of 150 symbols, its longest exact match averaged 18.4 letters, and 12% of its words were new to it. The first 150 symbols of my 11 stories it never studied match 20.3 letters on average, with 11% new words. So by the meter, its writing and mine share about as much exact wording with the old stories. Read them both aloud, though: whose makes more sense?

Write with a few different dice (New dice). Find the copied stretch, underlined in green, and the words it made up, dotted.

It didn't recite a story in our tries: started on the opening words of 12 stories it studied, at cold temperatures, its longest exact match in 720 writings was 29 letters (a story is 300 or more). Big language models can recite long passages; this one is too small to hold a story.

Back
Skip to free play
Next

One symbol, up close

Look at
5 of 155

After reading symbol 5, "y", its favorite for the next symbol is a space, with a share of more than 0.999 at temperature 0.5; the dice picked a space.

LET IT WRITE · 150 symbols, seeded dice
Start it with
Temperature
0.5

Dice seed 1
New dice

It writes again whenever you change something. Same start, temperature and seed: the same writing, every time.

Copied: its longest stretch found letter for letter in its stories is 18 letters, “ back at her. she ”.
New to it: wooked, sternow, yol, bet.
Said twice: “ the mouse took ” (16 letters).

Start the tour again

Try this

Four things to find.

Each counts only for what you do yourself: your own guesses, words you type, and writing at settings you changed. The tracker under the tape keeps count, and ticks stay ticked on this device.

Go to the bench (Guess, Read, Write)

1

Beat it at its own game

In Guess, on one of the six stories it never read, guess at least 30 letters and get as many right as the model, or more. Its scores over the first 30 letters of the six run from 12 to 19.

·

2

Sure, and torn

In Read, in words you type yourself, find a place where its favorite gets 0.95 or more, and a place where its favorite gets less than 0.30.

·

3

Catch it repeating itself

In Write, at settings you changed, find a writing that says the same stretch of 12 letters (spaces count) twice. Does it go around in circles, or move on? (Of the 11 stories it never studied, 1 repeats a stretch that long in its first 150 symbols.)

·

4

Catch it inventing

In Write, at settings you changed, find a word of 5 letters or more that's in none of the 59 stories it studied. (Some made-up words are real English it happened to spell. Most aren't.)

·

0 of 4 found. Only what you do counts: your own guesses, words you type, and writing at settings you changed.

More to try
Play a studied story (A, B or C) and then a new one. Who does the model beat more easily, you or itself?
Before it reads anything, its favorite is the space (0.19), though no story starts with one. Why? (Hint: in training, every practice window started somewhere in the middle of a story, with a blank memory. Count the spaces in this sentence.)
Type a word that isn't in any story, like "zebra". Watch its favorites go wrong letter by letter, then come back after the space.
Start it writing with the first words of a studied story, at 0.2. Does it carry on with that story? (In our tries, its longest exact match was 29 letters.)
Find a temperature where it neither loops nor invents much. Then read the writing aloud.
Playing together? One of you guesses letters in the game; the other has to say the model's guess before it's revealed. Who reads the model best?

What just happened

You played against a language model, and looked inside it.

The model read Siggy's stories one symbol at a time and learned to bet on the next one. Its only knowledge of the past is its memory: 64 numbers, worked out again after every symbol from the symbol it just read and the memory before. From the memory it shares out its belief over all 28 symbols; its favorite is its guess. Training nudged its weights until its average surprise, in bits per letter, was small on the stories it studied.

On stories it studied, it guesses better (1.58 bits, 67% right) than on stories it never read (2.08 bits, 58% right): part of what it learned is these particular stories, and part carries over to new ones. It also beats a counter that looks at the last 3 letters, and its memory reaches further back than that: in new story 4, the same last four symbols get two different bets (below, in the science). Most of its writing is made of short stretches that also appear in its stories; cold, it goes around in circles; hot, it makes up words. By the copy meter, its writing at 0.5 shares about as much exact wording with the old stories as Siggy's own new ones do. What the meter can't measure is sense.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a symbol it reads	xt	the input at time t (a one-hot vector over the vocabulary)
its memory	ht	the hidden state
letter pull, memory pull, guess pull (the code's names)	Wxh, Whh, Why	input, recurrent and output weights
nudges (the code's name)	bh, by	hidden and output biases
its shares for the next symbol	softmax(Whyht + by)	the predicted distribution over the next character
its favorite	argmax	the greedy prediction
surprise, in bits	−log2 p(real next symbol)	log loss (cross-entropy) in base 2
bits per letter	the average surprise	bits per character (BPC)
studied, deciding when to stop, sealed		training, validation and test sets
writing with the dice		sampling (generation) with a temperature
the copy meter		n-gram novelty (duplication) against the training set

The science below · optional

For the curious: the model, the numbers and the sources.

You don't need any of this to play. Open a section if you want the formulas, how it was trained, or the history.

The model, exactly

Each symbol goes in as a one-hot list xt (28 numbers, a 1 in its own place). With a blank memory h0 = 0, every step computes

ht = tanh(Wxhxt + Whhht−1 + bh)    pt+1 = softmax(Whyht + by)

with 64 memory numbers, so Wxh is 64 × 28, Whh is 64 × 64, bh is 64, Why is 28 × 64 and by is 28: 7,772 learned numbers in all, rounded to 3 decimals for the browser (a 49 KB file). It's the same shape as Andrej Karpathy's 2015 numpy model, min-char-rnn, and the same idea as the language-model example in Aggarwal's §8.2.1 (in his first-edition slides, the inputs are four words and the hidden state is two numbers). His slides note that the weight matrices “are shared across layers”: one set of weights, used at every step.

The first guess, before any letter, comes from the blank memory alone, so it's softmax(by): the model's sense of which symbols are common. Its favorite there is the space (0.19); spaces are 20% of the symbols in the stories it studied. No story starts with a space, but every practice window in training started somewhere in the middle of a story with a blank memory, so a blank memory learned to mean “anywhere”, not “the beginning”. Shannon's table for English, from passages picked at random in a book, says the same: with no letters known, “the most probable symbol is the space (probability .182)”.

How it was trained, and what was held back

Siggy's 70 stories (23,786 symbols, all below) were split by seeded dice: 59 to learn from (20,080 symbols), 5 for deciding when to stop, and 6 sealed. Training ran in plain numpy (tools/train-next-letter.py): random 48-letter windows from a blank memory, 32 at a time; the cross-entropy at every step; backpropagation through time over the window; Adam with a learning rate of 0.002; gradient clipping at 5. While practicing, 1 letter in 10 that it read was swapped for a random symbol (what it had to guess stayed clean), so it couldn't lean on any single letter: a cousin of dropout (Toy 5.5) and of the smudges in Toy 5.8. The memory size was chosen from 32, 48, 64 on the validation stories (32: 2.08 bits; 48: 1.94 bits; 64: 1.89 bits), and training stopped at the step where the validation bits were lowest, 14,500 (Toy 5.7).

2
3
4
best, step 14,500
training steps → 17,500
bits per letter
Fig. 2. Bits per letter while it trained. Green: the 5 validation stories, read whole. Purple: the practice windows, with their smudges, so the two lines aren't on equal terms. It kept the weights from the orange dot.

For the record: the first version used 34 stories, and on those a 32-number network overfit within 500 steps and lost to a simple counter on the validation stories. So 36 more were written, and the learning rate, the smudging and the step budget were chosen on validation numbers alone. The 6 sealed stories were opened once, by the run that wrote the weights. They're the game's six new stories. They were written by the same author in the same voice as the rest, which makes them a kind test: it says how well the model reads Siggy, not English.

Bits per letter, and some yardsticks

The surprise of a symbol is −log2 of the share the model gave it; the average over a text is its bits per letter. Alex Graves's definition: “the average value of −log2 Pr(xt+1|yt) over the whole test set”, where yt is the network's output after step t, its shares. Lower is better; guessing blindly among 28 symbols costs log2 28 = 4.81 bits. The fair question for a network is whether it beats something simpler, so here are counters, each looking only at the last few letters (with a little smoothing, chosen on the validation stories): Shannon's approximations, done by computer.

GUESSER	STUDIED	SEALED (NEW)	RIGHT FIRST TIME, NEW
blind (every symbol equal)	4.81	4.81	—
counter, last 0 letters (frequencies only)	4.11	4.11	20%
counter, last 1 letter	3.07	3.11	32%
counter, last 2 letters	2.14	2.42	49%
counter, last 3 letters	1.51	2.25	56%
counter, last 4 letters	1.18	2.39	56%
counter, last 5 letters	1.04	2.69	52%
the network (64 memory numbers)	1.58	2.08	58%

Counters that look further back get worse on new stories: there's too little text to count long patterns, so they memorize. Part of the network's edge may be smoother guessing, but its memory does reach further back. In new story 4, the last four symbols are “␣she” twice. After “… was very small. she” it bets on a space (>0.99), and after “…the books on the she” on "l" (0.76); both right. A counter that sees only the last three letters has to bet the same way both times. On the validation stories it scored 1.89 bits. For scale only: Shannon's 1951 estimates for printed English with its 27 symbols are 4.76 bits knowing nothing, 4.03 from letter frequencies, 3.32 knowing one letter and 3.1 knowing two. That's a different text and alphabet, so the numbers aren't directly comparable.

A share is a score, not a promise. Here it held up: on the sealed stories, when its favorite had 0.9 or more, it was right 320 times out of 331.

Shannon's guessing game

In “Prediction and Entropy of Printed English” (1951), Claude Shannon asked a person to guess a passage one letter at a time: “If the guess is correct he is so informed, and proceeds to guess the second letter. If not, he is told the correct first letter and proceeds to his next guess.” Spaces counted as a 27th letter. The game above is that procedure, with a model playing too. In one passage, “Of a total of 129 letters, 89 or 69% were guessed correctly.” That's one passage, not a score for English.

Word beginnings were the hard part then and are now. Shannon: “The errors, as would be expected, occur most frequently at the beginning of words and syllables where the line of thought has more possibility of branching out.” On the sealed stories, the model's favorite was right for 101 of 399 first letters of words (25%) and 686 of 1155 letters inside words (59%). Jeffrey Elman saw it in a small network in 1990: “at the onset of each new word, the error is high.”

Shannon's famous estimate, “of the order of one bit per letter” for long stretches of English, comes from a second procedure, where the subject guesses until right and the number of guesses is counted, not from this one-guess game.

Writing, temperature and the copy meter

To write, it rolls dice over its shares, takes the symbol it lands on, reads it, and goes again; the temperature divides every score before the shares are worked out (Toy 1.5, Toy 12.3). Karpathy's description: lowering it “makes the RNN more confident, but also more conservative in its samples. Conversely, higher temperatures will give more diversity but at cost of more mistakes”. The copy meter finds the longest stretch of a writing that appears letter for letter in the 59 stories it studied, and the whole words it never read. Over 200 writings of 150 symbols at each temperature, after “siggy”:

TEMPERATURE	LONGEST EXACT MATCH (AVERAGE)	WORDS IT NEVER READ	WRITINGS THAT REPEAT A 12-LETTER STRETCH
0.2	19.4 letters	3%	88%
0.5	18.4 letters	12%	19%
1	13.5 letters	45%	1%
1.5	9.9 letters	72%	0%
Siggy's 11 stories it never studied (their first 150 symbols)	20.3 letters	11%	9%

It didn't recite in our tries: started on the opening words of 12 studied stories at cold temperatures, its longest exact match in 720 writings of 150 symbols (the opening itself not counted) was 29 letters, and every story is longer than 300. Another try could do better. Big models are different: Nicholas Carlini and colleagues pulled “hundreds of verbatim text sequences” out of GPT-2, some “included in just one document in the training data”. A model of 7,772 numbers is too small to hold a story. Its writing is made mostly of short stretches that also appear in its stories, and an exact match can come from chance or from common phrasing as easily as from memory. Hotter writing copies less and invents more, which is what R. Thomas McCoy and colleagues found for big models in 2023: raising the temperature “increases novelty”, but “all modifications that increase the novelty of generated text also decrease the quality.” The meter is a simpler cousin of their method: they count word sequences found in the training text, and it finds the longest matching stretch of letters and the words it never read. Like them, it compares against held-out writing from the same source (people's writing, for them; here, the stories it never studied). Their tests are about form, “not meaning”, and so is the meter.

How this toy simplifies

Big language models, like the ones behind chatbots, read pieces of words (tokens) rather than letters, carry thousands of memory numbers in many layers, and learn from billions of words; most now use attention instead of a recurrent memory (Toys 12.1 and 12.2). This one has 28 symbols, no capitals or commas, one layer of 64 numbers, and 20,080 symbols of stories by one author, so it reads Siggy, not English. Its test stories share that author and voice. Its memory starts blank for every text, so it can't use anything before the first letter you show it. The copy meter counts letters, not ideas: a writing can be new by the meter and still be nonsense, or copied in idea and new in letters. And the guessing game pits it against people who know English, words and stories, which it doesn't: it only knows these 59 stories.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0: §8.2.1 “Language Modeling Example of RNN”, p. 270. His first-edition slides: charuaggarwal.net.
Claude E. Shannon, “Prediction and Entropy of Printed English,” Bell System Technical Journal 30, no. 1 (1951): 50–64, doi:10.1002/j.1538-7305.1951.tb01366.x.
Claude E. Shannon, “A Mathematical Theory of Communication,” Bell System Technical Journal 27, no. 3 (1948): 379–423, doi:10.1002/j.1538-7305.1948.tb01338.x.
Jeffrey L. Elman, “Finding structure in time,” Cognitive Science 14 (1990): 179–211, doi:10.1207/s15516709cog1402_1.
Andrej Karpathy, “The Unreasonable Effectiveness of Recurrent Neural Networks” (blog post, 2015), karpathy.github.io, and min-char-rnn, gist.github.com/karpathy.
Alex Graves, “Generating Sequences With Recurrent Neural Networks,” arXiv:1308.0850 (2013), arxiv.org/abs/1308.0850.
R. Thomas McCoy, Paul Smolensky, Tal Linzen, Jianfeng Gao and Asli Celikyilmaz, “How Much Do Language Models Copy From Their Training Data? Evaluating Linguistic Novelty in Text Generation Using RAVEN,” Transactions of the ACL 11 (2023): 652–670, doi:10.1162/tacl_a_00567.
Nicholas Carlini and colleagues, “Extracting Training Data from Large Language Models,” 30th USENIX Security Symposium (2021): 2633–2650, usenix.org.
Ilya Sutskever, James Martens and Geoffrey Hinton, “Generating Text with Recurrent Neural Networks,” ICML 2011, icml.cc: a character-level network writing text, with training and test bits per character side by side.

Peek at the code

The whole model, in 83 lines.

This is the exact code the toy runs, with no machine-learning library. step reads one letter, guess shares out the next, read does a whole text, and write rolls the dice. The 7,772 numbers it uses are in model-weights.json, and the Python that learned them is tools/train-next-letter.py; a test checks this file gives the same shares as the Python on stories neither trained on. You don't need it to play.

Show the code
// charrnn.js: a tiny language model that reads one letter at a
// time and guesses the next. The real code Toy 8.2 runs, with
// the numbers it learned (in the toy's model-weights.json).
// No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (comments only, after reviews)
//
// It knows 28 symbols: the letters a to z, the space and the
// period. Its memory, h, is a list of numbers, each between
// -1 and 1 (the hidden state). Three tables of weights, the
// same at every step:
//   Wxh  letter pull: how the letter it reads pulls on each
//        memory number (the input weights)
//   Whh  memory pull: how each old memory number pulls on each
//        new one (the recurrent weights)
//   Why  guess pull: how each memory number pulls on each
//        symbol's score (the output weights)
// and two lists of nudges (biases), bh and by.

import { softmax } from "../bars/softmax.js";
import { draw } from "../bars/sampler.js";
import { seeded } from "../plane/mlp.js";

// A blank memory: every number 0.
export const blank = (net) => net.bh.map(() => 0);

// Read one letter. Each new memory number is
//   tanh(letter pull for this letter
//        + memory pull x each old memory number + a nudge)
export function step(net, h, letter) {
  const c = net.alphabet.indexOf(letter);
  if (c < 0) throw new Error(`It doesn't know "${letter}"`);
  return net.bh.map((b, i) => {
    let z = b + net.Wxh[i][c];
    for (let j = 0; j < h.length; j++) z += net.Whh[i][j] * h[j];
    return Math.tanh(z);
  });
}

// Guess what comes next: a score for every symbol (the memory's
// pull plus a nudge), shared out with softmax (Toy 1.5).
export function guess(net, h, temperature = 1) {
  const scores = net.by.map((b, k) => {
    let s = b;
    for (let j = 0; j < h.length; j++) s += net.Why[k][j] * h[j];
    return s;
  });
  return softmax(scores, temperature);
}

// Read a text from a blank memory. guesses[i] is the shares it
// gave before it read symbol i (guesses[0] from the blank
// memory alone); the last one is for whatever comes after the
// text. memory[i] is its memory after reading symbol i.
export function read(net, text) {
  let h = blank(net);
  const guesses = [guess(net, h)], memory = [];
  for (const letter of text) {
    h = step(net, h, letter);
    memory.push(h);
    guesses.push(guess(net, h));
  }
  return { guesses, memory };
}

// How surprised it was by a symbol it gave a share p, in bits:
// a share of 1/2 is 1 bit, 1/4 is 2 bits, 1/8 is 3 bits.
export const surprise = (p) => -Math.log2(p);

// Write: read the start, then guess, roll the dice (the dart on
// a ruler from Toy 12.3), take that symbol, read it, and go on.
// The same seed and temperature always write the same text.
export function write(net, start, { temperature, seed, length }) {
  const roll = seeded(seed);
  let h = blank(net);
  for (const letter of start) h = step(net, h, letter);
  let text = "";
  while (text.length < length) {
    const k = draw(guess(net, h, temperature), roll());
    text += net.alphabet[k];
    h = step(net, h, net.alphabet[k]);
  }
  return text;
}

Fig. 3. charrnn.js, imported into this page from the same file the bench uses.

Everything it ever read

Siggy's 70 stories.

Written for this toy by Flame Johnson in Siggy's voice, original (not copied from anywhere), in the model's 28 symbols. 59 were studied; 5 decided when to stop; 6 were sealed until the end and are the game's new stories. When the copy meter says it copied a stretch, it's from one of the studied ones.

Read the stories
THE MOUSE HOLE · validation

siggy sat by the mouse hole all morning. she did not move a whisker. a tiny squeak came from inside. then a tiny nose. then two bright eyes. the mouse looked at siggy and siggy looked at the mouse. neither of them moved. at last the mouse sneezed and siggy jumped so high she landed in the laundry basket. the mouse laughed all the way home.

THE RED BALL · studied (A)

one morning siggy found a red ball under the sofa. she tapped it with one paw and it rolled away. she chased it past the bowl and past the door and into the kitchen. the ball hit the wall and rolled back to her. siggy was amazed. she tapped it again. the ball came back again. she played with the wall all day and decided the wall was her best friend.

THE DOG NEXT DOOR · studied (B)

the dog next door is very big and very loud. every time the mail comes he says woof woof woof. siggy used to hide under the bed when he barked. now she sits on the window sill and watches him. he wags his tail at her. she flicks her tail at him. they are not friends exactly. but they are not strangers either.

RAIN · studied (C)

it was raining. siggy pressed her nose to the window and watched the drops race down the glass. she picked a drop and cheered for it. her drop was winning. then it joined another drop and they ran down together as one big drop. siggy wrote in her notebook. drops that work together go faster. then she took a nap.

THE NOTEBOOK · studied

siggy keeps a notebook in the lab. she writes down everything she learns. today she learned that yarn is softer than string. yesterday she learned that the sun moves across the floor in the afternoon. she follows it from the rug to the chair to the bed. she writes it all down with the pencil she keeps behind her ear. the notebook is almost full.

RUMMAGE VISITS · studied

rummage came to visit on his old motorcycle. the sidecar was full of things he had found. a broken clock. a jar of buttons. a little lamp with no bulb. siggy helped him sort them on the lab floor. the clock had a spring inside. the buttons were every color. rummage fixed the lamp and it glowed like her locket. they sat in its warm light and drank tea.

THE VACUUM · studied

the vacuum lives in the closet. most days it sleeps. but on some days it wakes up and roars and rolls across the floor. siggy does not trust the vacuum. when it roars she runs to the top of the shelf and waits. from up there she can see the whole room. she can see the vacuum eat the dust and the crumbs. she is glad she is not a crumb.

THREE TREAT JARS · studied

there are three treat jars on the kitchen shelf. the blue jar has fish treats. the green jar has crunchy treats. the red jar has treats that taste like chicken. siggy does not know which jar is best. she tries the blue jar on monday and the green jar on tuesday. by friday she has tried them all twice. she writes it down. the red jar wins. but she still tries the others sometimes.

THE MOON · studied

one night siggy saw the moon in the window. it was round and white like her locket. she reached up to catch it but the window was in the way. she went outside and reached again. the moon was still too high. she climbed the garden wall. still too high. so she sat on the wall and looked at it for a long time. she decided some things are for looking at.

THE BOX · validation

a big box came to the lab. the people took out a new chair and left the box on the floor. siggy climbed in. it was the best box she had ever seen. it was dark and warm and it smelled like far away. she slept in it for three days. when the people tried to take it away she looked at them with her biggest eyes. the box stayed.

THE YARN · studied

siggy found a ball of blue yarn in a basket. she pulled one end and it came loose. she pulled more and more came out. she ran around the chair and under the table and over the sofa. soon the whole room was full of blue yarn. it looked like a spider web. siggy sat in the middle of it and felt very proud. then she could not find the way out.

THE BIRD · studied

a little bird lives in the tree by the window. every morning it sings the same song. three high notes and one low note. siggy listens from the sill. she tries to sing it back. it comes out as a squeak and a mew. the bird stops and looks at her. then it sings the song again slowly. siggy tries again. she is getting better.

THE BATH · studied

siggy fell in the bath. she did not mean to. she was walking on the edge and her paw slipped. the water was warm and full of bubbles. she climbed out as fast as she could and shook herself. bubbles went all over the floor and all over the mirror and all over the dog next door who was looking in the window. he did not bark. he looked very surprised.

THE FIRST SNOW · studied

the first snow came in the night. in the morning the garden was white and quiet. siggy stepped outside. her paw sank in and it was cold. she pulled it back and looked at it. then she tried again. soon there were little paw prints all over the garden. she looked back at them and saw that they made a circle. she had walked all the way around and come home.

THE SUNNY SPOT · studied

there is a sunny spot on the rug in the afternoon. siggy always naps there. but the sun moves and the spot moves too. every hour she has to get up and move to the new spot. by evening the spot is on the wall where she cannot lie down. she sits under it and waits. tomorrow the sun will come back to the rug. she knows because she wrote it in her notebook.

GOGGLES · studied

siggy wears her goggles pushed up on her head. she pulls them down when she does an experiment. today she mixed milk and water to see what would happen. the milk went cloudy in the water like a little storm. she watched it swirl and slow down and stop. she pushed her goggles back up and wrote it down. then she drank the experiment.

THE OWL · studied

late at night an owl landed on the garden wall. it was bigger than siggy and it had round yellow eyes. it turned its head all the way around. siggy tried to turn her head all the way around too. she got halfway and fell over. the owl blinked at her. siggy decided the owl was showing off. she went inside and turned around three times on her pillow instead.

THE CHEESE · studied

the mouse from the mouse hole had a piece of cheese. it was too big to carry. siggy watched the mouse push it and pull it and roll it across the floor. it got stuck by the door. siggy gave it a little tap with her paw. the cheese rolled right to the mouse hole. the mouse looked back at her and squeaked. siggy thinks it said thank you.

THE TEA PARTY · studied

rummage brought a tiny tea set from his sidecar. there were four cups and a teapot with a crack. siggy set the table on the lab floor. one cup for rummage. one cup for siggy. one cup for the mouse. and one cup for the dog next door who could not fit through the door but put his nose in the window. the tea was cold but everyone said it was lovely.

THE DREAM · studied

siggy had a dream. in her dream she was a big cat as tall as the house. she stepped over the garden wall and the dog next door looked up at her and said woof very quietly. she could reach the moon. she put it in her pocket. when she woke up she was small again and the moon was back in the sky. she checked her pocket just in case.

THE LAMP · studied

the lab has a lamp with a green shade. when siggy thinks very hard her locket glows. at night she turns off the lamp and thinks about a hard problem. her locket glows a little. she thinks harder. it glows more. soon the whole lab is lit by her thinking. she solves the problem and the glow goes soft. then she goes to bed.

THE PAPER AIRPLANE · studied

siggy folded a paper airplane from a page of her notebook. she threw it from the top of the shelf. it flew over the sofa and around the lamp and landed in the bowl of water. she folded another one and made the wings bigger. this one flew all the way to the door. she wrote down what she learned. bigger wings fly farther. wet planes do not fly at all.

THE KITTEN IN THE MIRROR · studied

there is another black kitten in the mirror. she has goggles and a pencil and a white locket just like siggy. when siggy waves the kitten waves. when siggy jumps the kitten jumps. siggy tried to surprise her by jumping very fast. the kitten was just as fast. siggy has decided the kitten is very clever and they should do experiments together.

THE LEAF · studied

a leaf blew in through the open door. it was red and gold and it danced across the floor. siggy chased it. every time she pounced the wind picked it up again. she chased it around the chair and under the table and out the door. outside there were a hundred leaves. siggy sat down in the middle of them. she did not know which one was hers.

THE CLOCK · sealed (new 1)

the clock in the hall says tick tock all day. siggy wanted to know where the tick comes from. she climbed up and looked behind it. there were little wheels going around. one wheel pushed the next wheel and that wheel pushed the next. siggy watched them for a long time. she wrote in her notebook. every wheel helps the next one. then the clock said ding and she fell off.

SHARING THE BOWL · studied

the mouse came out when siggy was eating. it looked at her bowl. siggy looked at the mouse. she pushed one piece of fish to the edge of the bowl. the mouse took it and ran. the next day it came back. siggy pushed another piece. now the mouse comes every day at lunch. siggy says it is an experiment about sharing. the mouse says it is lunch.

THE TREASURE MAP · studied

rummage showed siggy an old map he found in a box. it had a river and three hills and a big x. they followed it out the door and down the road. the river was a puddle. the hills were three flower pots. under the x was a button shaped like a star. rummage said it was the best treasure he had ever found. siggy agreed.

COUNTING STARS · studied

siggy and the mouse sat on the roof and counted stars. siggy counted one hundred. the mouse counted one hundred and one. they argued about the extra star. then they saw it was moving. it was an airplane with a little blinking light. they both laughed. siggy said they should count airplanes next time. the mouse said there would be fewer.

THE SHY FISH · studied

there is a fish in a bowl in the lab. it is orange and it is shy. when siggy comes close it hides behind a rock. siggy sat very still for a long time. slowly the fish came out. it swam to the glass and looked at her. siggy did not try to catch it. she just looked back. now they look at each other every morning and nobody gets wet.

THE LOST PENCIL · studied

siggy lost her pencil. it was not behind her ear. it was not in her notebook. it was not on the shelf. she looked under the sofa and found a button and a sock and the red ball. she looked in the box and found nothing at all. she sat down to think and her tail touched something. the pencil was in her tail the whole time.

THUNDER · studied

there was thunder in the night. it was so loud the windows shook. siggy hid under the blanket. the dog next door hid under his porch. even the mouse came out of the mouse hole and sat next to siggy. they listened to the rain together. after a while the thunder went far away. the mouse went home. siggy stayed under the blanket because it was warm.

SPROUT · studied

siggy planted a seed in a cup of dirt. every day she watered it and every day she looked at it. nothing happened. she wrote in her notebook. day one nothing. day two nothing. day three nothing. on day seven a tiny green leaf came up. siggy was so happy she ran around the lab twice. she named the plant sprout and she tells it about her experiments.

A SONG FOR THE DOG · validation

siggy wanted to be friends with the dog next door. she wrote him a song. it had three notes. she sang it from the window. the dog tilted his head. she sang it again. the dog said woof on the last note. siggy sang it a third time and the dog said woof on the last note again. now they sing it together every evening. the mouse thinks it is very loud.

BEDTIME · studied

at the end of the day siggy puts away her notebook. she hangs her goggles on the hook. she puts her pencil in the cup. she turns off the lamp. her locket glows soft and white. she curls up on her pillow with her tail around her nose. outside the moon comes up over the garden wall. siggy closes her eyes and dreams about tomorrow.

THE CARDBOARD TUBE · studied

siggy found a cardboard tube from the end of a roll of paper towels. she looked through it at the lamp. the lamp was round and bright. she looked through it at the mouse hole. the mouse was looking back through a tiny tube of its own. siggy put down her tube. the mouse put down its tube. they both laughed and went back to work.

THE GRAY SOCK · studied

there is a sock that lives under the bed. it is gray with a hole in the toe. siggy found it one morning and carried it around the lab all day. she put it in her bowl. she put it on the shelf. she put it in the box. at night she curled up with it on her pillow. nobody knows where the other sock is. siggy says it is on an adventure.

THE WIND · studied

one day the wind blew so hard the trees bent over. siggy watched from the window. a hat flew past. then a newspaper. then a very surprised bird. siggy held on to the sill with all four paws even though she was inside. the dog next door barked at the wind but the wind did not listen. by evening it was calm again and the bird came back to the tree.

THE COUNTING GAME · studied

siggy taught the mouse a counting game. she tapped the floor once and the mouse squeaked once. she tapped twice and the mouse squeaked twice. she tapped three times and the mouse squeaked four times. siggy wrote it down. then she tapped again and the mouse ran off to get a snack. siggy decided the game needs more cheese.

THE UMBRELLA · studied

rummage brought an umbrella with a broken handle. he opened it in the lab and it was full of holes. the light came through the holes and made little stars on the floor. siggy chased the stars. when rummage turned the umbrella the stars moved. siggy chased them around and around until she was dizzy. rummage said it was the best umbrella he ever found because it rains stars.

THE SNAIL · sealed (new 2)

a snail came across the garden path very slowly. siggy lay down to watch it. it took a long time to cross one stone. it left a shiny line behind it. siggy followed the line back to the flower pot. then she followed it forward to the snail. the snail had only gone a little farther. siggy wrote in her notebook. slow is still going.

THE COLD NOSE · sealed (new 3)

siggy woke up the mouse with her cold nose. she did not mean to. she was only sniffing to see if the mouse was home. the mouse squeaked and jumped and bumped its head on the top of the mouse hole. siggy said sorry. the mouse rubbed its head and said it was fine. the next morning siggy knocked on the wall first.

THE BELL · studied

siggy found a little bell in the sidecar. when she shook it it rang. when she walked with it in her mouth it rang with every step. the mouse heard her coming all the way from the kitchen. the bird heard her from the tree. even the dog next door heard her and said woof. siggy put the bell down. she is a scientist and scientists need to be quiet sometimes.

THE MILK · studied

there was a drop of milk on the kitchen floor. siggy licked it up. then she saw another drop. she licked that one too. there was a line of drops all the way to the table. at the end of the line was a cup that had tipped over. siggy looked at the cup. the cup looked at siggy. she decided not to write this one in her notebook.

THE PHOTOGRAPH · studied

there is a photograph on the shelf of a cat siggy has never met. it is a big gray cat with a long tail. siggy asked rummage who it was. rummage said it was a cat who lived in the lab long ago and liked to sit in the sun. siggy looked at the photograph for a long time. then she went and sat in the sun.

THE HICCUPS · studied

siggy had the hiccups. every few seconds she went hic and jumped a little. she tried holding her breath. hic. she tried drinking water. hic. she tried standing on her head. hic. the mouse came out and said boo very loudly. siggy jumped so high she hit the lamp. when she came down the hiccups were gone. she wrote down the cure in her notebook.

THE PUDDLE · studied

after the rain there was a big puddle in the garden. siggy looked into it and saw the sky. there were clouds in the puddle. there was a tree in the puddle. there was a black kitten in the puddle looking back at her. she touched it with her paw and everything wiggled. when the water was still again the kitten was back. siggy decided puddles are a kind of mirror that you can step in.

THE LONG NAP · studied

siggy took a nap after lunch. she meant to sleep for a little while. when she woke up the sun was gone and the moon was out. she had slept all afternoon. she checked her notebook. she had missed the sunny spot and the bird song and the mail. the dog next door had barked without her. she decided it had still been a very good nap.

THE BIG BOOK · validation

rummage left a big book on the lab table. siggy sat on it. it was warm from the lamp and just the right size for a kitten. rummage came back and asked if she was reading it. siggy said she was reading it from the outside. rummage laughed and read it to her out loud. it was about the stars. she fell asleep on the part about the moon.

THE WOBBLY CHAIR · studied

one chair in the lab has a short leg. when siggy jumps on it it rocks. she jumped on it again to see if it would rock the same way. it did. she jumped on the other side and it rocked the other way. rummage put a folded paper under the short leg and the chair stopped rocking. siggy was a little sad. she liked the wobble.

THE LOST BUTTON · studied

the mouse lost a button. it was the button from its tiny coat. siggy helped look for it. they looked under the rug and behind the clock and inside the sock. at last siggy remembered the treasure map. under the x there had been a button shaped like a star. it was the very same button. rummage gave it back and the mouse sewed it on.

THE COOKIE · studied

rummage brought a cookie and broke it in half. one half for him and one half for siggy. siggy does not eat cookies so she gave her half to the mouse. the mouse could not eat a whole half so it gave a crumb to the bird. the bird took the crumb to the tree. nobody knows who the bird gave it to. siggy thinks the cookie is still going around.

THE FIRST DAY · sealed (new 4)

on her first day at the lab siggy was very small. she hid behind the books on the shelf. she watched the people work. they wrote in notebooks and looked at numbers. they did not see her. on the second day she came out and sat on a notebook. a person gave her a pencil to play with. she kept it behind her ear. she has been a scientist ever since.

THE SHADOW · studied

siggy found her shadow on the wall. when she raised a paw the shadow raised a paw. when she jumped the shadow jumped. she tried to pounce on it but it was always already there. at night the lamp made it big. in the morning the sun made it long. at noon it hid under her feet. siggy wrote that shadows are shy at lunch time.

THE TOY MOUSE · studied

rummage gave siggy a toy mouse made of gray cloth. it had a long string tail. she batted it across the floor. she tossed it in the air. she carried it to the mouse hole to show the real mouse. the real mouse looked at the toy mouse for a long time. then it took the toy inside. siggy did not mind. she said every mouse needs a friend.

THE SLIDE · studied

rummage built a slide from an old board and a box. siggy climbed to the top and slid down. she went so fast that she slid right off the end and across the floor. she climbed up and slid again. the mouse tried it too. the mouse was so light it stopped halfway and sat there. siggy gave it a gentle push and it zoomed to the bottom squeaking with joy.

THE KNOT · studied

siggy got her tail tied in a knot with the blue yarn. she turned around to look at it and the knot got tighter. she turned the other way and it got looser. she turned that way again and again until the yarn fell off. she wrote it down. to undo a knot go back the way you came. then she took the yarn to bed so it would not get lost.

THE CRICKET · studied

a cricket got into the lab. it sang all night from somewhere under the shelf. siggy could not sleep. she looked under the shelf but the cricket stopped singing. when she went back to bed it started again. at last she sat very still in the dark and listened. the cricket was in a slipper. she carried it outside and it sang a thank you song from the garden.

THE WARM LAUNDRY · studied

the laundry came out of the dryer warm and soft. the people put it in the basket and went to get a cup of tea. siggy climbed in. she was buried in warm towels. it was like being inside a cloud that smelled like soap. when the people came back they could not find her. they folded every towel until they got to the bottom. there was siggy fast asleep.

THE BALL OVER THE WALL · studied

the dog next door threw his ball over the garden wall. it landed by siggy. it was big and wet and it smelled like dog. siggy looked at it. the dog looked at her over the wall with hopeful eyes. siggy pushed the ball with her head. it rolled to the wall but it could not go over. rummage came and threw it back. the dog wagged so hard he fell over.

THE SCALE · sealed (new 5)

there is a scale in the lab for weighing things. siggy sat on it. it said she weighed as much as two books. she put the mouse on it. the mouse weighed as much as a spoon. she put the mouse and herself on it together. it said two books and a spoon. siggy was very pleased. she wrote down that numbers add up.

THE BUBBLE · validation

rummage blew a soap bubble with a little ring. it floated across the lab and shone like the moon. siggy watched it go over the table and past the lamp. she reached up very slowly and touched it with one claw. it popped and was gone. siggy looked at her paw. it was a little wet. she asked rummage to make another one and she watched that one without touching.

THE NOISE IN THE WALL · studied

there was a scratching noise in the wall. siggy put her ear on the wall and listened. scratch scratch. then a little thump. then a squeak. it was the mouse moving its furniture. the mouse had found a new spoon and a new button and it was making room. siggy knocked on the wall to say hello. the mouse knocked back twice.

THE PUMPKIN · sealed (new 6)

in the fall the people put a pumpkin by the door. it was orange and round and taller than siggy. she walked all the way around it. she patted it with her paw. it made a hollow sound. at night they put a little light inside and it glowed. siggy sat beside it all evening. she said the pumpkin was thinking very hard about something.

THE FOG · studied

one morning the garden was full of fog. siggy could not see the garden wall. she could not see the tree. the bird was singing but she could not see where. she stepped outside very carefully. the fog was cool on her whiskers. she walked to where the tree should be and there it was. she walked to where the wall should be and there it was. she decided fog only hides things. it does not take them away.

THE MUSIC BOX · studied

rummage brought a music box from his sidecar. when he turned the key a tiny tune came out. siggy sat in front of it with her ears up. the tune went slower and slower and then it stopped. siggy patted the box. nothing happened. rummage showed her how to turn the key. she turned it with her paw and the tune came back. she played it nine times before bed.

THE MOUSE HAS A COLD · studied

the mouse had a cold. it sneezed all morning and stayed in the mouse hole. siggy brought it a piece of warm toast. she brought it a sock to use as a blanket. she sat by the mouse hole and told it about her experiments so it would not be bored. by evening the mouse felt better. it said siggy was the best doctor in the whole lab.

THE GOLD STAR · studied

rummage gave siggy a sticker shaped like a gold star. she did not know where to put it. she put it on her notebook. then she took it off and put it on the box. then she put it on the fish bowl so the shy fish could see it. the fish swam up to the star and looked at it all day. siggy said the fish needed it most.

THE STAIRS · studied

siggy is learning the stairs. going up is easy. she jumps from one step to the next all the way to the top. going down is hard. the steps look very far apart from above. she sat at the top for a long time. then she went down one step. then another. at the bottom she looked back up and wrote it down. going down is just going up backward.

THE KITE · studied

rummage and siggy flew a kite in the garden. it was red with a long tail. the wind took it up and up until it was smaller than the bird. siggy held the string in her teeth. the kite pulled and pulled. the bird flew up to look at it. then the wind stopped and the kite came down slowly and landed in the tree. the bird sat on it like a nest.

THANK YOU · studied

siggy wrote a thank you note to everyone in the lab. thank you rummage for the lamp and the stories. thank you mouse for sharing lunch. thank you dog next door for the song. thank you bird for the morning. thank you shy fish for looking back. she folded the note and put it on the shelf. then she wrote one more. thank you notebook for remembering.

From Rummage's history drawer · 1951

The twin who could read the dashes.

In 1951 Claude Shannon, at Bell Labs, turned guessing into an experiment. He chose a passage the person had never seen and asked for it one letter at a time, giving the right letter whenever they missed. Under the passage he wrote a second line: a dash for every letter guessed right, and the real letter wherever the guess went wrong. In one passage of 129 letters, 89 were dashes. He thanked “Mrs. Mary E. Shannon” and “Dr. B. M. Oliver” for help with the experimental work.

You'd think the line of dashes holds much less than the passage. Shannon said no: “both lines contain the same information in the sense that it is possible, at least in principle, to recover the first line from the second. To accomplish this we need an identical twin of the individual who produced the sequence.”

Siggy's model can be that twin. Given the same letters it makes the same guess every time, so a second copy of it can read the dashes back into the story: a dash means “write your own favorite”, a letter means “write this”. The six new stories make 1,998 symbols; their line holds 1,151 dashes and 847 letters, and the twin turns it back into all six stories, letter for letter (a test on this page's code checks it).

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/next-letter/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 8.1
Remember the Last Squeak
Next · Toy 8.3 →
The Forgetting Problem

Chapter 8 · Recurrent Neural Networks

8.1
Remember the Last Squeak
8.2
Guess the Next Letter
you're here
8.3
The Forgetting Problem
8.4
Gates for Remembering

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Guess the Next Letter · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/next-letter/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 8.2, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/next-letter (MIT).

## The learner's goal

Guess the next letter of Siggy's cat stories (Siggy is a cartoon black kitten), and try to beat a tiny language model that learned to guess them. The model is a character-level recurrent neural network: it reads one symbol at a time (28 symbols: a to z, the space and the period), keeps 64 numbers as its memory (the hidden state), and gives a share (a softmax probability) to every symbol for what comes next. It was trained on 59 short original stories Siggy "wrote" (20,080 symbols). The page has three modes: Guess (Shannon's 1951 guessing game against the model on a story), Read (any words, with the memory, the favorite guess and the surprise in bits under every symbol), and Write (it writes 150 symbols with a temperature dial and seeded dice; a copy meter checks how much was copied). The challenge: four things to find.

## How to help

- Ask before telling. "Why do you think it was so sure after 'sigg'?" works better than the answer.
- The four things to find, and hints if they ask: (1) beat the model in the guessing game on one of the six stories it never read, after at least 30 letters (you right at least as often as it is). Its first-30-letter scores on the six new stories range from 12 to 19; hint: it's weakest at the starts of words, where people can use the story's sense. (2) In Read mode, in words they type themselves, a place where its favorite gets 0.95 or more (hint: the middle of a word it knows well, like "sigg") and a place where its favorite gets less than 0.30 (hint: right after a space). (3) In Write mode, at settings they changed, a writing that repeats itself, saying a stretch of 12 letters twice (hint: turn the temperature down to 0.2 or 0.3 and try a few dice). (4) A word of 5+ letters it never read (hint: turn the temperature up to 1).
- Shares are probabilities in form: its bets, not promises. On the stories it never read, when its favorite had 0.9 or more it was right 320 of 331 times; that's a measured check on these stories, not a guarantee.
- Bits: the surprise of a symbol is −log2(the share it gave that symbol). The average over a text is bits per letter, the cross-entropy that training made small. Studied stories: 1.58 bits, 67% of first guesses right. Stories it never read: 2.08 bits, 58% right. The gap is overfitting.
- Writing: at each step it rolls seeded dice over its shares (sharpened or flattened by the temperature) and reads what it picked. Measured over 200 writings per temperature: cold (0.2) it loops (88% of writings repeat a 12-letter stretch); at 1, 45% of its words are words it never read; at 0.5 its longest exact match with the studied stories averages 18.4 letters per 150-symbol writing, close to the 20.3 that the first 150 symbols of the 11 stories it never studied share with them. It didn't recite a story in our tries: started on the opening words of 12 studied stories at cold temperatures, its longest exact match in 720 writings was 29 letters (big models can recite long passages; Carlini et al. 2021). The copy meter measures exact wording, not where it came from and not meaning: its writing at 0.5 matches about as much as Siggy's unseen stories do and still doesn't make much sense.
- The memory (64 numbers) changes with every letter; the weights stay fixed while they play. We haven't checked what any single memory number tracks (in big models some units do track things, like quotes), so don't label cells; read the grid as a whole. Evidence that the memory reaches back further than a few letters: in new story 4, the same last four symbols " she" get two different bets (a space and l).
- Toy words first: memory (hidden state h), letter pull (input weights Wxh), memory pull (recurrent weights Whh), guess pull (output weights Why), shares (softmax probabilities), favorite (the argmax), surprise in bits (log loss in base 2), bits per letter (cross-entropy per character), studied / never read (training / test). The learners are often outside computer science; keep math optional.

## What the toy shows

A tiny language model trained on Siggy's cat stories guesses the next letter. Play Shannon's guessing game against it, then catch it repeating itself and inventing words.

### The guided tour (what Siggy says, step by step)

1. **Guess the next letter.** I wrote 70 little stories about my days in the lab, and a tiny model read 59 of them, one letter at a time, until it got good at guessing what comes next. This story is one it has never read. Let's play: you guess the next letter, it guesses too, and then we see the real one. You go first, so its guess can't sway you. Spaces (shown as ␣) and periods count as letters.
   *Try it:* Guess the first 10 letters: tap a key below, or type. Who's ahead?
2. **It reads one letter at a time.** Here's what's inside. It reads one symbol at a time, and under each one is its memory after reading it: 64 numbers, drawn as a little grid, warm above zero and cool below. The memory is carried from each letter to the next, and it's all the model knows about what came before. Look at "siggy": after the first g, its favorite for the next letter is another g (0.98). After the second g, it's y (more than 0.99). Same letter, different memory, different guess.
   *Try it:* Tap the two g's on the tape (or slide to them) and compare the guesses under them.
   *Note:* While you play, the memory changes with every letter, but the weights it learned in training stay put. We haven't worked out what any one square tracks, so read the grid as a whole.
3. **Shares, not just one guess.** Under each letter the tape shows only its favorite. Really it shares its belief out over all 28 symbols, and the shares add up to 1 (softmax, from Toy 1.5). After "sigg" it gives y more than 0.99. After "siggy" and a space it's torn: its favorite, w, gets only 0.14. A share is its bet, not a promise. Still, on the stories it never read, when its favorite had 0.9 or more, it was right 320 times out of 331.
   *Try it:* Type your own words in the box. Where is it nearly sure? Where is it torn?
4. **Surprise, counted in bits.** When the real letter comes, I count how surprised it was, in bits: a share of 1/2 costs 1 bit, 1/4 costs 2, 1/64 costs 6, and a sure, right bet costs 0. So two misses aren't equal, and training is just making the average, its bits per letter, small on the stories it reads (guessing blind would cost 4.81). On the 59 it studied it averages 1.58 bits, with its favorite right 67% of the time. On the 6 it never read: 2.08 bits, 58% right. It knows its own stories best.
   *Try it:* This is studied story A, "the red ball". Put new story 1, "the clock", on the tape and compare the bits and the right guesses.
   *Note:* Word starts are its hardest letters: on the new stories it got 25% of them right, against 59% of letters inside words.
5. **Let it write.** It can write, too: it guesses, rolls the dice to pick a symbol by its shares (the dart on a ruler, from Toy 12.3), reads what it picked, and goes again. The temperature dial reshapes the shares before each roll: below 1 (cold) the big shares get bigger, above 1 (hot) they even out. Cold, it plays safe until it goes around in circles: at 0.2, 88% of its writings say a stretch of 12 letters twice. At 1, the shares just as it learned them, 45% of its words are words it never read.
   *Try it:* Turn the temperature down to 0.2, then up to 1 and 1.5. Watch the words.
6. **Copied, or new?** Did it copy my stories? The copy meter looks up every stretch of its writing in the 59 stories it studied. At 0.5, over 200 writings of 150 symbols, its longest exact match averaged 18.4 letters, and 12% of its words were new to it. The first 150 symbols of my 11 stories it never studied match 20.3 letters on average, with 11% new words. So by the meter, its writing and mine share about as much exact wording with the old stories. Read them both aloud, though: whose makes more sense?
   *Try it:* Write with a few different dice (New dice). Find the copied stretch, underlined in green, and the words it made up, dotted.
   *Note:* It didn't recite a story in our tries: started on the opening words of 12 stories it studied, at cold temperatures, its longest exact match in 720 writings was 29 letters (a story is 300 or more). Big language models can recite long passages; this one is too small to hold a story.
7. **Your turn: four things to find.** Four things to find, with your own hands. Beat my model at the guessing game on a story it never read (30 letters or more). In words you type yourself, find a place where it's nearly sure (a share of 0.95 or more) and one where it's torn (its favorite gets less than 0.30). Catch it repeating itself (a stretch of 12 letters said twice). And catch it inventing a word of 5 letters or more that it never read.
   *Try it:* Find all four. The tracker under the tape counts them; switch between Guess, Read and Write above the controls.

### The world

**The model:** 28 symbols in (a–z, space, period), 64 memory numbers, 28 shares out; 7,772 learned numbers (weights rounded to 3 decimals). Trained by tools/train-next-letter.py in numpy: random 48-letter windows from a blank memory, backpropagation through time, Adam (learning rate 0.002), gradient clipping at 5, 1 letter in 10 it read swapped at random while practicing, early stopping on the validation stories (best at step 14,500); memory size chosen from 32, 48, 64 on validation.
**The stories:** 70 original stories (23,786 symbols), split by seeded dice: 59 studied, 5 for deciding when to stop, 6 sealed until the end (opened once).
**The game's stories:** new 1–6 (never read): "the clock", "the snail", "the cold nose", "the first day", "the scale", "the pumpkin"; studied A–C: "the red ball", "the dog next door", "rain".
**Controls:** a Guess / Read / Write switch (in the last tour step and free play). Guess: story buttons (1–6 new, A–C studied), a 28-key keyboard (or typing), Start this story again, the score. Read: a box for their own words (capitals are lowercased; ! ? ; : become periods; other symbols are skipped), a menu to put a whole story on the tape. Look: a slider to pick a symbol (or tap the tape), shown with its shares. Write: a start box (default "siggy"), a temperature slider (0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3), the dice seed with New dice; it writes 150 symbols whenever a setting changes. Not every control shows on every tour step.

### What the glow means

The tape runs left to right: column "start" (a blank memory), then one column per symbol read. In each column: the symbol (a space shows as ␣), then the memory after reading it as a grid of 64 small cells (orange above zero, violet below, paler near zero; an arrow carries it to the next column), then a box with its favorite bet for the NEXT column's symbol and that bet's share (">0.99" above 0.99). A green box with ✓ means the bet turned out right, an orange box with ✗ wrong. In the game, a second box under it holds the learner's own guess for that same next letter, marked the same way, and the newest bet shows "?" until they've guessed. In Write mode the shares are at the writing temperature. In Read mode a row of green bars shows each symbol's surprise in bits. Under the tape: Siggy's face and a sentence about what just happened, then the shares for the picked column (top five and the rest together, the real next symbol in green), and in Write mode the writing with its longest copied stretch underlined green and the words it never read dotted orange.

## The code the toy runs (exactly)

```js
// charrnn.js: a tiny language model that reads one letter at a
// time and guesses the next. The real code Toy 8.2 runs, with
// the numbers it learned (in the toy's model-weights.json).
// No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (comments only, after reviews)
//
// It knows 28 symbols: the letters a to z, the space and the
// period. Its memory, h, is a list of numbers, each between
// -1 and 1 (the hidden state). Three tables of weights, the
// same at every step:
//   Wxh  letter pull: how the letter it reads pulls on each
//        memory number (the input weights)
//   Whh  memory pull: how each old memory number pulls on each
//        new one (the recurrent weights)
//   Why  guess pull: how each memory number pulls on each
//        symbol's score (the output weights)
// and two lists of nudges (biases), bh and by.

import { softmax } from "../bars/softmax.js";
import { draw } from "../bars/sampler.js";
import { seeded } from "../plane/mlp.js";

// A blank memory: every number 0.
export const blank = (net) => net.bh.map(() => 0);

// Read one letter. Each new memory number is
//   tanh(letter pull for this letter
//        + memory pull x each old memory number + a nudge)
export function step(net, h, letter) {
  const c = net.alphabet.indexOf(letter);
  if (c < 0) throw new Error(`It doesn't know "${letter}"`);
  return net.bh.map((b, i) => {
    let z = b + net.Wxh[i][c];
    for (let j = 0; j < h.length; j++) z += net.Whh[i][j] * h[j];
    return Math.tanh(z);
  });
}

// Guess what comes next: a score for every symbol (the memory's
// pull plus a nudge), shared out with softmax (Toy 1.5).
export function guess(net, h, temperature = 1) {
  const scores = net.by.map((b, k) => {
    let s = b;
    for (let j = 0; j < h.length; j++) s += net.Why[k][j] * h[j];
    return s;
  });
  return softmax(scores, temperature);
}

// Read a text from a blank memory. guesses[i] is the shares it
// gave before it read symbol i (guesses[0] from the blank
// memory alone); the last one is for whatever comes after the
// text. memory[i] is its memory after reading symbol i.
export function read(net, text) {
  let h = blank(net);
  const guesses = [guess(net, h)], memory = [];
  for (const letter of text) {
    h = step(net, h, letter);
    memory.push(h);
    guesses.push(guess(net, h));
  }
  return { guesses, memory };
}

// How surprised it was by a symbol it gave a share p, in bits:
// a share of 1/2 is 1 bit, 1/4 is 2 bits, 1/8 is 3 bits.
export const surprise = (p) => -Math.log2(p);

// Write: read the start, then guess, roll the dice (the dart on
// a ruler from Toy 12.3), take that symbol, read it, and go on.
// The same seed and temperature always write the same text.
export function write(net, start, { temperature, seed, length }) {
  const roll = seeded(seed);
  let h = blank(net);
  for (const letter of start) h = step(net, h, letter);
  let text = "";
  while (text.length < length) {
    const k = draw(guess(net, h, temperature), roll());
    text += net.alphabet[k];
    h = step(net, h, net.alphabet[k]);
  }
  return text;
}
```

## The science, briefly

- The network: h_t = tanh(Wxh·x_t + Whh·h_{t−1} + b_h), shares = softmax(Why·h_t + b_y), with x_t a one-hot letter and h_0 = 0 (the same shape as Karpathy's 2015 min-char-rnn and Aggarwal's §8.2.1 language-model example). Aggarwal's slides: the weight matrices "are shared across layers".
- Bits per character: "the average value of −log2 Pr(x_{t+1}|y_t) over the whole test set" (Graves 2013), where y_t is the network's output (its shares) after step t.
- Yardsticks on the sealed stories: guessing blindly costs log2 28 = 4.8074 bits; a counter of letter frequencies 4.1125 bits; the best counter of the last 3 letters (chosen on validation) 2.2484 bits; the network 2.08 bits. Shannon's 1951 table for printed English (27 symbols): 4.76 bits blind, then 4.03, 3.32 and 3.1 bits knowing 0, 1 and 2 letters (letter frequencies, then one and two letters of context); a different text and alphabet, so not directly comparable.
- Shannon (1951): a person guessed a passage one letter at a time and was told the right letter after each guess; in one passage, 89 of 129 letters were guessed right (69%), with errors most often "at the beginning of words and syllables". His bounds (about 0.6 to 1.3 bits per letter with 100 letters of context) come from a second procedure, guessing until right.
- Temperature (Karpathy 2015): lower is "more confident, but also more conservative"; higher gives "more diversity but at cost of more mistakes". McCoy et al. (2023) measured copying with a more careful cousin of the copy meter (word sequences found in the training text) and found that raising the temperature "increases novelty", but "all modifications that increase the novelty of generated text also decrease the quality."

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §8.2.1 "Language Modeling Example of RNN" (p. 270); first-edition slides: http://www.charuaggarwal.net/Chap7slides.pdf
- Shannon, "Prediction and Entropy of Printed English", Bell System Technical Journal 30(1) (1951) 50–64, doi:10.1002/j.1538-7305.1951.tb01366.x
- Carlini et al., "Extracting Training Data from Large Language Models", USENIX Security 2021, 2633–2650, https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting
- Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal 27(3) (1948) 379–423, doi:10.1002/j.1538-7305.1948.tb01338.x
- Elman, "Finding structure in time", Cognitive Science 14 (1990) 179–211, doi:10.1207/s15516709cog1402_1
- Karpathy, "The Unreasonable Effectiveness of Recurrent Neural Networks" (2015), https://karpathy.github.io/2015/05/21/rnn-effectiveness/ ; min-char-rnn: https://gist.github.com/karpathy/d4dee566867f8291f086
- Graves, "Generating Sequences With Recurrent Neural Networks", arXiv:1308.0850 (2013)
- McCoy, Smolensky, Linzen, Gao & Celikyilmaz, "How Much Do Language Models Copy From Their Training Data?", TACL 11 (2023) 652–670, doi:10.1162/tacl_a_00567
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-8-facts.md (section 4)

