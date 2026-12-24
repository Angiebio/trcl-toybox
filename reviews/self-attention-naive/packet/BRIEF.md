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
All toys › Chapter 12: Attention, forgers and maps

Toy 12.2 · about 15 minutes · Aggarwal §12.2.5

Queries, Keys and Values

Your goal: set the dials so each word gives at least half its attention to the word just before it, then to the word just after it (where there is one), then both at once with two heads, in “Siggy chased the mouse” and its flip.

Underneath is self-attention, the heart of the transformer (2017): every word makes a query, a key and a value from its own numbers, using the same three recipes as every other word. You'll see why word order is invisible without positions, why scores get divided by √d, and why transformers run more than one head.

Start
Playing together? One of you sets head 1, the other head 2; then say out loud what each word ends up carrying.

ONE SENTENCE, BOTH WAYS

Siggy chased the mouse
the mouse chased Siggy

LOOK BACK · LOOK AHEAD

Head 1's row for “chased” · tap a word

Siggy
0.21
chased
0.39
the
0.15
mouse
0.25
HEAD 1
looks at →	Siggy	chased	the	mouse
Siggy	0.34	0.17	0.16	0.33
chased	0.21	0.39	0.15	0.25
the	0.22	0.17	0.42	0.19
mouse	0.33	0.20	0.14	0.33
HEAD 2
looks at →	Siggy	chased	the	mouse
Siggy	0.34	0.17	0.16	0.33
chased	0.21	0.39	0.15	0.25
the	0.22	0.17	0.42	0.19
mouse	0.33	0.20	0.14	0.33
Jobs
Look back one word back
Look ahead one word ahead
Both at once two heads, two jobs
0 of 3
Fig. 1. Self-attention on four words. Each grid is one head: a row for each word looking, a column for each word looked at, shaded by its share (each row adds up to 1). The jobs are checked on both sentences at once.

Step 6 of 6 · Siggy says

Your turn: two heads

One head can only share out each word's attention one way. So transformers run several heads side by side, each with its own recipes, and join up the blends they hand each word. Here's my second head. Your jobs: a head where every word gives 0.50 or more to the word before it, a head where every word gives 0.50 or more to the word after it, and then both at once. They have to work on both sentences. From here on, your finds count.

Set each head's dials, with places switched on. The tracker under the grids checks both sentences every time you move a dial. (The first word has no word before it and the last none after, so they're skipped.)

Back
Free play
THE SENTENCE · the same four words
Siggy chased the mouse
the mouse chased Siggy
PLACES · for both heads

 Give each word its place (a clock hand)

Place and turn do nothing until words have places: switch places on first.

HEAD 1'S RECIPE · one recipe makes every word's query
Meaning
1.0
Place
0.0
Turn
its own place
HEAD 2'S RECIPE · its own three dials
Meaning
1.0
Place
0.0
Turn
its own place
ONE WORD'S NUMBERS · tap a word to pick it
The picked word's numbers, query, key, value and what the heads hand it
its four numbers (meaning, place)	(−0.60, 0.80, 0.00, 0.00)
head 1 query	(−0.60, 0.80, 0.00, 0.00)
its key	(−0.60, 0.80, 0.00, 0.00)
its value (meaning)	(−0.60, 0.80)
head 1's blend of values	(0.18, 0.41)
head 2 query	(−0.60, 0.80, 0.00, 0.00)
head 2's blend of values	(0.18, 0.41)
both blends, joined	(0.18, 0.41, 0.18, 0.41)

Head 1's query recipe (a matrix; each row makes one number of the query):

Head 1's query recipe
1.00	0.00	0.00	0.00
0.00	1.00	0.00	0.00
0.00	0.00	0.00	0.00
0.00	0.00	0.00	0.00

Scores are divided by √4 = 2 (a key has 4 numbers).

WHY DIVIDE BY √D? · random arrows of d numbers
Length d
32

 Divide these scores by √d · New random draw (draw no. 26)

A random query's score with each of 6 random keys, and the softmax shares
KEY	SCORE	SHARE
key 1	
10.08	0.20
key 2	
7.65	0.02
key 3	
1.88	0.00
key 4	
−0.84	0.00
key 5	
−7.43	0.00
key 6	
11.43	0.78

Typical score size: 7.64 (√d is 5.66) · top share: 0.781 · raise the top score by 0.01 and its share rises by about 0.0017

 Divide my heads' scores by √4 = 2

Start the tour again

Try this

Build two heads that know their places.

Set the dials so every word gives 0.50 or more of its attention to the word just before it, then to the word just after it, then both at once with one head each. Every job is checked on both sentences, on the shares as printed. The tour is practice; jobs count from its last step on, or in free play, and stay ticked.

1

Look back

One head makes every word give 0.50 or more to the word just before it, in both sentences.

·

2

Look ahead

One head makes every word give 0.50 or more to the word just after it, in both sentences.

·

3

Both at once

One head looks back while the other looks ahead, at the same time.

·

0 of 3 jobs done so far.

More to try
Try to build a look-back head with places switched off. We tried all 585 settings of the three dials: none works. Can you say why, using the flipped sentence?
Build a head that looks two words back. What do the first two words do? (One clock wraps around after six ticks; real transformers mix waves of many speeds so positions don't collide.)
Set the meaning dial to −2 with places off. Who does each word look at now, and why?
In the √d box, step the length from 2 up to 512 with dividing off. Watch the typical score size and the top share. Does dividing fix every draw?
Switch off dividing in the heads (the box under the √d table). Do the jobs get easier or harder to pass 0.50? Why?

What just happened

You built self-attention.

Every word made a query, a key and a value from its own numbers, with one recipe shared by all of them, and every word looked at every word at once. With meaning alone, “the mouse chased Siggy” and “Siggy chased the mouse” gave every word the same row, only shuffled: self-attention on its own can't see order. Giving each word its place, a clock hand in two extra numbers of its own (real transformers add position waves into the word's numbers), fixed that, and turning a query's clock back one tick made a head look one word back.

Then you divided scores by √d, the square root of how many numbers a key has, which usually keeps softmax from going all-or-nothing when keys have many numbers (it helps on average; it can't promise balanced shares). And you ran two heads side by side, because one head shares out each word's attention only one way. A real transformer does all of this with recipes it learns, hundreds of numbers per word, dozens of heads and many layers. You did it by hand with four numbers, two heads and one layer.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a word's four numbers	x	its embedding (plus positional encoding)
what it's looking for	q = WQ x	the query
what it offers	k = WK x	the key
what it hands over	v = WV x	the value
a head's recipe (the dials)	WQ	a learned weight matrix
the grid	softmax(QKT/√dk)	the attention weights
a head's blend of values	softmax(QKT/√dk)V	scaled dot-product attention (a head's output)
clock hands	PE	positional encoding
both blends, joined	[head₁; head₂]	multi-head attention (before the output matrix WO)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history behind them.

The formula

Stack every word's query, key and value as rows of matrices Q, K and V. Then every word looks at every word at once:

Attention(Q, K, V) = softmax(QKT / √dk) V

QKT is the grid of every query dotted with every key; softmax works row by row; dk is how many numbers a key has (4 here). In self-attention, Q, K and V all come from the same words, through weight matrices learned in training: for each word's numbers x, its query is q = WQx (the recipe grid times x, each row of the grid making one number), and likewise k = WKx and v = WVx. (With one word per row of a matrix X, that's Q = XWQT; papers often write the grids the other way round and drop the T.) This toy's dials are a tiny, hand-made WQ; its WK copies the four numbers and its WV keeps the meaning.

Why divide by √d, exactly

Ashish Vaswani and colleagues gave their reason in 2017, and they hedged it: “We suspect that for large values of dk, the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients.” Small gradients mean small learning steps (Toys 2.3 and 4.2). A footnote explains why the products grow: if each number in a query and a key is random, independent, with average 0 and spread 1, their dot product has average 0 and variance dk, so a typical size of about √dk. Dividing by √dk brings it back to about 1.

The √d box shows this with 6 random keys. Over 200 random draws at d = 512, the typical score size is about 21.5 without dividing (√512 ≈ 22.6), the top share is 1.000 (rounded), and nudging the top score barely moves it; with dividing, the typical size is about 0.95 and the top share about 0.40 (medians). That's the footnote's assumption at work: trained networks' numbers aren't random, so it's a reason of thumb, not a proof. The paper also notes, citing earlier work, that without scaling the older additive attention did better for larger dk.

Dividing every score by √d is the same as using a softmax temperature of √d: Toy 1.5's dial, set for you.

Why order is invisible, and positions

Shuffle the words and self-attention shuffles its answers the same way: each word gets exactly the same output as before, just in a new place (mathematicians call this permutation equivariance). So “Siggy chased the mouse” and “the mouse chased Siggy” look the same to it. The transformer paper says so directly: “Since our model contains no recurrence and no convolution, in order for the model to make use of the order of the sequence, we must inject some information about the relative or absolute position of the tokens.”

They added sine and cosine waves of many different frequencies to each word's numbers. They chose waves because, for any fixed offset, the waves at one position are a fixed linear transformation of the waves at another, which they “hypothesized” would let a model easily learn to attend by relative position. Our clock hand is one such sine and cosine pair, and “turn” is exactly that fixed transformation. They also tried learned positions and “found that the two versions produced nearly identical results.” The original transformer added its waves into the same numbers as the word; later designs do it differently, for example by turning each query and key according to its position (rotary position embeddings, Jianlin Su and colleagues, 2021). We keep the places in two numbers of their own so you can read them. And our clock repeats after six ticks: fine for four words, but it would mix up positions 1 and 7.

One caution: models that read strictly left to right (each word looking only at itself and earlier words) can pick up some sense of position even without positional encodings, as Adi Haviv and colleagues found in 2022. The order-blindness here is for self-attention that lets every word look at every word, like this toy.

More than one head

“Multi-head attention allows the model to jointly attend to information from different representation subspaces at different positions,” the 2017 paper says. Each head has its own recipes; their outputs are joined end to end and mixed by one more learned matrix (which this toy leaves out). The original transformer used 8 heads of 64 numbers each. In their tests one head did noticeably worse, but so did too many: more heads isn't automatically better.

How big the real ones are

This toy: four numbers per word, two heads, one layer, three dials per head. The original base transformer (2017): 512 numbers per word, 8 heads of 64 numbers each, 6 encoder and 6 decoder layers, about 65 million learned numbers. BERT-base (2019): 768 numbers per word, 12 heads, 12 layers, 110 million. GPT-3 (2020): 12,288 numbers per word, 96 heads of 128, 96 layers, 175 billion. The idea is the same; everything else is vastly larger, and learned rather than set by hand.

Does a grid like this explain what a big model is doing? It shows where each head looked. The 2017 paper said self-attention “could yield more interpretable models”, and researchers still argue about how far attention weights explain a model's decisions (see Toy 12.1).

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Transformer networks are §12.2.5: the self-attention module §12.2.5.2, positional information §12.2.5.3, multihead attention §12.2.5.5.
Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser and Illia Polosukhin, “Attention is all you need,” NIPS 30 (2017), NeurIPS proceedings.
Chulhee Yun and colleagues, “Are transformers universal approximators of sequence-to-sequence functions?”, ICLR 2020, arXiv:1912.10077. Shows a transformer block without positions is permutation equivariant.
Adi Haviv, Ori Ram, Ofir Press, Peter Izsak and Omer Levy, “Transformer language models without positional encodings still learn positional information,” Findings of EMNLP 2022, arXiv:2203.16634.
Jacob Devlin, Ming-Wei Chang, Kenton Lee and Kristina Toutanova, “BERT,” NAACL 2019, ACL Anthology; Tom Brown and colleagues, “Language models are few-shot learners” (2020), arXiv:2005.14165.

Peek at the code

Places and heads, in 52 lines.

This is the exact code the toy runs, with no machine-learning library. The attention itself (selfAttend) is in attention.js, shown on Toy 12.1's page. You don't need it to play.

Show the code
// heads.js: self-attention with places, and more than one head.
// This is the real code the toy runs, shown as it is. No libraries
// (selfAttend is in ../../widgets/attention/attention.js).
import { selfAttend } from "../../widgets/attention/attention.js";

// Each word's place is a clock hand: word 1 points at 12 o'clock,
// word 2 at 2, word 3 at 4, word 4 at 6 (a tick is 60 degrees).
export const TICK = Math.PI / 3;
export const clockHand = (t) => [Math.sin(TICK * t), Math.cos(TICK * t)];

// A word's four numbers: two for its meaning, two for its place
// (zeros when places are switched off). Real models add places
// into the same numbers as the meaning; we keep them apart so you
// can read them.
export function wordNumbers(meanings, places) {
  return meanings.map((m, t) =>
    [...m, ...(places ? clockHand(t) : [0, 0])]);
}

// A head's recipe for queries, from three dials:
//   meaning  how much a query asks about meaning (can be negative),
//   place    how much it asks about places,
//   turn     which place it asks for: its own hand turned this many
//            ticks (−1 = one word back, +1 = one word ahead).
export function queryRecipe({ meaning, place, turn }) {
  const c = place * Math.cos(TICK * turn);
  const s = place * Math.sin(TICK * turn);
  return [
    [meaning, 0, 0, 0],
    [0, meaning, 0, 0],
    [0, 0, c, s],
    [0, 0, -s, c],
  ];
}
// Keys are the word's own four numbers; values are its meaning.
export const KEY_RECIPE = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
export const VALUE_RECIPE = [[1, 0, 0, 0], [0, 1, 0, 0]];

// One head: every word looks at every word, with this recipe.
export function head(meanings, { dials, places, scaled }) {
  return selfAttend(wordNumbers(meanings, places), {
    q: queryRecipe(dials), k: KEY_RECIPE, v: VALUE_RECIPE, scaled,
  });
}

// Several heads side by side, each with its own recipe. Each word
// ends up with every head's mix, one after another (concatenated).
export function heads(meanings, { dials, places, scaled }) {
  const out = dials.map((d) => head(meanings, { dials: d, places, scaled }));
  const joined = meanings.map((_, t) => out.flatMap((h) => h.rows[t].mix));
  return { heads: out, joined };
}

Fig. 2. heads.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2017

Twelve hours on one machine.

In June 2017 eight researchers posted a paper with a cheeky title, “Attention Is All You Need”. It proposed “a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.” Recurrent networks, then common in translation, read a sentence one word at a time; the transformer let every word look at every word at once.

Their base model trained “for a total of 100,000 steps or 12 hours” on “one machine with 8 NVIDIA P100 GPUs.” Three years later GPT-3 used the same kind of design, attention with places and many heads, with about 2,700 times as many learned numbers as that base model.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/self-attention/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 12.1
Where to Look
Next · Toy 12.3 →
Next Word, Please

Chapter 12 · Advanced Topics in Deep Learning

12.1
Where to Look
12.2
Queries, Keys and Values
you're here
12.3
Next Word, Please
12.4
Fool the Reader
coming
12.5
Forger and Detective
coming
12.6
A Map That Sorts Itself
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Queries, Keys and Values · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/self-attention/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 12.2, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/self-attention (MIT).

## The learner's goal

Set the dials so each word gives at least half its attention to the word just before it, then to the word just after it (where there is one), then both at once with two heads, in “Siggy chased the mouse” and its flip. Each head has three dials (meaning, place, turn); places (clock hands) can be switched on; scores are divided by √4 = 2 unless switched off. Jobs: Look back (one head makes every word give 0.50 or more to the word just before it, in both sentences); Look ahead (one head makes every word give 0.50 or more to the word just after it, in both sentences); Both at once (one head looks back while the other looks ahead, at the same time).

## How to help

- Ask before telling: "what would a word need to know to find the word before it? does its meaning tell it that?"
- Don't hand over dial settings unless they ask outright. Without places no setting can do either job: the flipped sentence has the same words, so "chased" has the same row in both, and it can't give 0.50 to "Siggy" (before it in one sentence) and to "mouse" (before it in the other). We also tried all 585 dial settings: none works without places. With places, 32 settings look back and 42 look ahead (dividing on); the turn has to point the right way and the place dial has to be high enough.
- Jobs are judged on both sentences at once, on the shares as printed (two decimals, rounded to total exactly 1.00), for every word that has a word before (or after) it. They count only in the tour's last step or free play, and stay ticked.
- Keep the claims modest: the meanings are hand-made, the recipes are three dials rather than learned matrices, the heads have no output mixing (no W_O), and there's one layer. Real transformers learn all of these from data, with far more numbers.
- On √d: Vaswani et al. wrote that they "suspect" large dot products push softmax into regions with extremely small gradients, and gave a variance argument assuming independent components with mean 0 and variance 1. It's a stated reason plus a back-of-envelope argument, not a proof. Dividing by √d is the same as using a softmax temperature of √d (Toy 1.5).
- Without positional information, (unmasked) self-attention is permutation-equivariant: reorder the words and each word's output is the same, just reordered (Yun et al. 2020; Lee et al. 2019). Causal (left-to-right) models can recover some order without explicit positions (Haviv et al. 2022).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.

## What the toy shows

Every word asks, offers and hands over by the same three recipes. Add places and a second head to tell "Siggy chased the mouse" from its flip.

### The guided tour (what Siggy says, step by step)

1. **Everyone looks at once.** In Toy 12.1 only “it” looked. In this kind of self-attention every word looks at every word, itself included, all at the same time. Each row of this grid is one word looking: how it shares out its attention, adding up to 1. With this first recipe, each word looks most at itself and at words with numbers like its own: I look at myself and the mouse about equally.
   *Try it:* Tap a word to see its own row. Which word does “chased” look at most?
2. **One recipe for every word.** Every word makes three small lists from its own four numbers: a query (what it's looking for), a key (what it offers anyone looking) and a value (what it hands over). Every word uses the same three recipes, little grids of numbers called matrices. Your dials change the query recipe; keys copy all four numbers, and values keep the two meaning numbers (which we invented). Each query is compared with every key, softmax turns those scores into the shares in the grid, and each share says how much of that word's value goes into the mix.
   *Try it:* Turn the meaning dial down to −1. Now where does each word look? Why did every row change together?
   *Note:* A negative meaning dial flips which matches a query favors: each word now looks most at the word least like it.
3. **Why divide by √d?** Before softmax turns my scores into the shares in the grid, I divide every score by 2, the square root of 4, because my queries and keys have 4 numbers each. In 2017 Vaswani and colleagues did this in their transformer. Their reason: with d numbers in each, a dot product of random arrows is typically about √d in size, and they “suspect” big scores push softmax into regions where it has extremely small gradients, so learning crawls. Dividing by √d usually brings typical scores back to about 1. It helps on average; it can't promise balanced shares.
   *Try it:* In the box below, set the length to 512 and switch dividing off. How big is the top share? How much does it move for a tiny nudge? Now switch dividing back on.
4. **Who chased whom?** Flip my sentence to “the mouse chased Siggy”. The grid's rows and columns move, but look at the row for “chased”: it gives each word exactly the same share as before, only in a new order. Every word does. Without help, self-attention can't tell who chased whom. Word order is invisible to it.
   *Try it:* Flip the sentence back and forth and compare the row for “chased”. Does any number change?
5. **Clock hands for places.** The fix: give each word its place. Word 1 gets a clock hand pointing at 12, word 2 at 2 o'clock, word 3 at 4, word 4 at 6. Those two place numbers join each word's own numbers, so its query and its key can both use them. The place dial sets how much a query cares about places, and the turn says which place to ask for. With no turn, each word asks for its own place.
   *Try it:* Switch places on, set meaning to 0 and place to 4: each word looks at its own place. Move the turn one tick each way: which stripe darkens? Then set the turn back to 0, flip the sentence and follow “chased”: how much does it give “mouse” each time?
   *Note:* With places on, the pattern stays in the same squares when you flip, but different words sit in them. That's word order, visible at last.
6. **Your turn: two heads.** One head can only share out each word's attention one way. So transformers run several heads side by side, each with its own recipes, and join up the blends they hand each word. Here's my second head. Your jobs: a head where every word gives 0.50 or more to the word before it, a head where every word gives 0.50 or more to the word after it, and then both at once. They have to work on both sentences. From here on, your finds count.
   *Try it:* Set each head's dials, with places switched on. The tracker under the grids checks both sentences every time you move a dial. (The first word has no word before it and the last none after, so they're skipped.)

### The world

Sentences: "Siggy chased the mouse" and its flip "the mouse chased Siggy". Meanings (two hand-made numbers each): Siggy (1, 0.4), mouse (0.8, 0.7), chased (-0.6, 0.8), the (0.1, -1). Each word's four numbers are its meaning and, when places are on, its clock hand: word 1 at 12 o'clock, 2 at 2, 3 at 4, 4 at 6 (a tick is 60°; the hand is (sin, cos) of 60° × position). Query recipe per head: meaning × the meaning part, and place × the clock hand turned by "turn" ticks; keys are the four numbers; values are the meaning. Dials: meaning -2 to 2 in 0.5s, place 0 to 6 in 0.5s, turn -2 to 2. Every step starts with places off, dividing on, both heads at meaning 1, place 0, turn 0, and no step's preset does a job. The √d box opens at d = 32. The √d box draws one query and 6 keys of d random numbers (mean 0, spread 1) for d in 2, 8, 32, 128, 512, starting on draw no. 26 (a typical one at d = 512; New random draw shows the spread); over 200 draws at d = 512, the median top share is 1.000 without dividing and 0.40 with it; the median typical score size is 21.5 (√512 ≈ 22.6) without dividing and 0.95 with.

### What the glow means

Each grid is one head: a row per looking word, a column per word looked at, shaded by share (the share printed in each cell). The sentence chips show the picked word's row for head 1. Clock faces under the words show their places when places are on. The √d box shows six random scores as bars from zero and their shares.

## The code the toy runs (exactly)

```js
// heads.js: self-attention with places, and more than one head.
// This is the real code the toy runs, shown as it is. No libraries
// (selfAttend is in ../../widgets/attention/attention.js).
import { selfAttend } from "../../widgets/attention/attention.js";

// Each word's place is a clock hand: word 1 points at 12 o'clock,
// word 2 at 2, word 3 at 4, word 4 at 6 (a tick is 60 degrees).
export const TICK = Math.PI / 3;
export const clockHand = (t) => [Math.sin(TICK * t), Math.cos(TICK * t)];

// A word's four numbers: two for its meaning, two for its place
// (zeros when places are switched off). Real models add places
// into the same numbers as the meaning; we keep them apart so you
// can read them.
export function wordNumbers(meanings, places) {
  return meanings.map((m, t) =>
    [...m, ...(places ? clockHand(t) : [0, 0])]);
}

// A head's recipe for queries, from three dials:
//   meaning  how much a query asks about meaning (can be negative),
//   place    how much it asks about places,
//   turn     which place it asks for: its own hand turned this many
//            ticks (−1 = one word back, +1 = one word ahead).
export function queryRecipe({ meaning, place, turn }) {
  const c = place * Math.cos(TICK * turn);
  const s = place * Math.sin(TICK * turn);
  return [
    [meaning, 0, 0, 0],
    [0, meaning, 0, 0],
    [0, 0, c, s],
    [0, 0, -s, c],
  ];
}
// Keys are the word's own four numbers; values are its meaning.
export const KEY_RECIPE = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
export const VALUE_RECIPE = [[1, 0, 0, 0], [0, 1, 0, 0]];

// One head: every word looks at every word, with this recipe.
export function head(meanings, { dials, places, scaled }) {
  return selfAttend(wordNumbers(meanings, places), {
    q: queryRecipe(dials), k: KEY_RECIPE, v: VALUE_RECIPE, scaled,
  });
}

// Several heads side by side, each with its own recipe. Each word
// ends up with every head's mix, one after another (concatenated).
export function heads(meanings, { dials, places, scaled }) {
  const out = dials.map((d) => head(meanings, { dials: d, places, scaled }));
  const joined = meanings.map((_, t) => out.flatMap((h) => h.rows[t].mix));
  return { heads: out, joined };
}
```

## The science, briefly

- Attention(Q, K, V) = softmax(QKᵀ/√d_k) V (Vaswani et al. 2017, §3.2.1). Self-attention: queries, keys and values all come from the same words, through learned matrices W_Q, W_K, W_V.
- Why √d_k: "We suspect that for large values of d_k, the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients." Footnote 4: with independent components of mean 0 and variance 1, q · k has mean 0 and variance d_k. They also note additive attention outperformed unscaled dot-product attention for larger d_k (Britz et al. 2017).
- Positions: "Since our model contains no recurrence and no convolution, in order for the model to make use of the order of the sequence, we must inject some information about the relative or absolute position of the tokens." Sinusoidal encodings at many frequencies were added to the embeddings; learned positions gave "nearly identical results". This toy's clock hand is a single sine/cosine pair, kept in its own two numbers.
- Multi-head: "Multi-head attention allows the model to jointly attend to information from different representation subspaces at different positions." The base transformer used 8 heads of 64 numbers each, outputs concatenated and projected by W_O; in their ablation one head was 0.9 BLEU worse than the best setting, and too many heads also hurt.
- Scale: transformer base about 65 million parameters (6 layers, d_model 512); BERT-base 12 layers, hidden size 768, 12 heads, 110M parameters; GPT-3 175 billion parameters, 96 layers, d_model 12,288, 96 heads of 128. This toy: 4 numbers per word, 2 heads, 1 layer.
- Attention weights as explanations are debated (Jain & Wallace 2019; Wiegreffe & Pinter 2019, both on RNN models). Vaswani et al. wrote that self-attention "could yield more interpretable models".

## Sources

- Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.2.5 Transformer Networks; §12.2.5.2 The Self-Attention Module; §12.2.5.3 Incorporating Positional Information; §12.2.5.5 Multihead Attention).
- Vaswani et al., Attention Is All You Need, NIPS 30 (2017), https://papers.nips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf (arXiv:1706.03762).
- Yun, Bhojanapalli, Rawat, Reddi & Kumar, Are Transformers universal approximators of sequence-to-sequence functions?, ICLR 2020, arXiv:1912.10077; Lee et al., Set Transformer, ICML 2019, arXiv:1810.00825; Haviv et al., Transformer Language Models without Positional Encodings Still Learn Positional Information, Findings of EMNLP 2022, arXiv:2203.16634.
- Devlin, Chang, Lee & Toutanova, BERT, NAACL 2019, https://aclanthology.org/N19-1423/; Brown et al., Language Models are Few-Shot Learners, arXiv:2005.14165.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.5-12.1-12.2-facts.md

