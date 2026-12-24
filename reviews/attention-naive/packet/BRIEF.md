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

Toy 12.1 · about 10 minutes · Aggarwal §12.2

Where to Look

Your goal: aim an arrow so the word “it” pays attention to the mouse in one sentence, to Siggy in another, and to both in a third.

Underneath is attention: how a network reading a sentence decides how much each word should look at every word, itself included, and what to take from each. You aim one word's arrow; the same softmax as Toy 1.5 does the sharing.

Start
Playing together? One of you reads an ending aloud and says who “it” is; the other aims the arrow.

ONE SENTENCE

Siggy chased the mouse
because it …

THREE ENDINGS: WHO'S “IT”?
… squeaked
… was hungry
… was fast
Siggy
0.03
chased
0.07
the
0.14
mouse
0.07
because
0.18
it
0.24
squeaked
0.27
query
Siggy
chased
the
mouse
because
it (own key)
squeaked
Endings
Squeaked mouse ≥ 0.70
Hungry Siggy ≥ 0.70
Fast split, 0.40–0.50 each
0 of 3
Fig. 1. The word “it” looking. Each bar is its share of attention for that word. Below, every word's key is a thin arrow from the middle; “it”'s query is the thick orange one. Drag anywhere on the square to move the query's tip.

Step 6 of 6 · Siggy says

Your turn: three endings

Same “it”, three endings: “because it squeaked”, “because it was hungry” and “because it was fast”. Who is “it” each time? Aim my query so “it” looks where it should. From here on, your finds count.

Pick each ending and aim. Squeaked: the mouse gets 0.70 or more. Hungry: Siggy gets 0.70 or more. Fast: either could be fast, so split it, 0.40 to 0.50 each.

Back
Free play
ENDING · each keeps its own query
… squeaked
… was hungry
… was fast
THE QUERY · the arrow “it” asks with
Across
0.5
Up
−0.5

Length of the query: 0.71 · put it back

WHAT “IT” TAKES AWAY · the values, mixed by share
Siggy
chased
the
mouse
because
it
squeaked
what “it” takes
Fig. 2. Each word's value is a point; spokes are as thick as “it”'s share for that word, and the star is the mix: “It” takes away (0.55, −0.40): a mix led by squeaked (0.27), pulled toward the other words (0.73 together).
SCORES AND SHARES · query · key, then softmax
Every word's key, its score (the query dot its key) and its share of attention
WORD	KEY	SCORE	SHARE
Siggy	(−1.0, 1.7)	−1.35	0.03
chased	(−1.5, −0.8)	−0.35	0.07
the	(0.3, −0.4)	0.35	0.14
mouse	(1.0, 1.7)	−0.35	0.07
because	(0.0, −1.2)	0.60	0.18
it	(1.2, −0.6)	0.90	0.24
squeaked	(1.8, −0.2)	1.00	0.27

“mouse”: query · key = (0.5 × 1.0) + (−0.5 × 1.7) = −0.35.

Shares add up to 1.00 (rounded). Tap a word to see its score worked out.

Start the tour again

Try this

Three endings, three places to look.

Pick each ending beside the compass and aim “it”'s query so it looks where it should. Shares are judged as the page prints them, to two decimals. The tour is practice; targets count from its last step on, or in free play, and stay ticked.

S

Squeaked

In “…because it squeaked”, “it” gives the mouse 0.70 or more.

now: Siggy 0.03, mouse 0.07

·

H

Hungry

In “…because it was hungry”, “it” gives Siggy 0.70 or more.

now: Siggy 0.03, mouse 0.08

·

F

Fast

In “…because it was fast”, “it” splits its attention: Siggy and the mouse each get 0.40 to 0.50.

now: Siggy 0.03, mouse 0.07

·

0 of 3 met so far.

More to try
Point the query straight down. Which word wins now, and why? (Look at which key points down.)
Make the query as short as you can. What happens to the shares? (At zero every word gets exactly the same share; a few print 0.01 apart only because we round so the total is exactly 1.00.) What does “it” take away?
In “… was hungry”, find a query where “it” looks mostly at itself. Now try in “… squeaked”: why can't it get past half there? (Look for a key that points almost the same way as “it”'s, and is longer.)
The split for “fast” is narrow: only 24 of the 3,721 slider settings land it. Why does the query have to point almost exactly between Siggy and the mouse?
Playing together: one of you makes up a new ending (“because it was sleepy”), the other decides who “it” is and aims.

What just happened

You aimed attention.

The word “it” asked a question, an arrow called a query. Every word answered with its key, and each answer got a score: the dot product of query and key, big when they point the same way. Softmax, the same as in Toy 1.5, shared the scores out into shares that add up to 1. Then “it” took away a mix of every word's value, each counted by its share. When it looked at the mouse, it took away mostly the mouse.

The same word needed a different query in each ending, and you had to set it by hand, because you knew who was hungry. In a network, queries, keys and values are computed from each word's numbers by recipes it learned in training (that's self-attention, Toy 12.2), and one layer would give “it” the same query in all three sentences. Earlier layers can mix the surrounding words into “it”'s numbers, so a later layer can ask a different question. Here you supplied that context yourself.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the arrow “it” asks with	q	the query
a word's arrow	ki	its key
what a word hands over	vi	its value
how well they match	q · ki	the score (dot-product attention)
its share of attention (softmax of the scores)	wi	the attention weight
what “it” takes away	Σ wivi	the attention output (context vector)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history behind them.

The formula

For a query q and words with keys k₁ … kn and values v₁ … vn:

scorei = q · ki
weighti = escorei / (escore1 + … + escoren)
output = weight₁ v₁ + … + weightn vn

The weights are all above 0 and add up to 1, so the output is a weighted average of the values: it always lands inside their outline, pulled toward the heavy ones. Doubling the query doubles every score (positive ones rise, negative ones fall), which does exactly what halving the temperature did in Toy 1.5: in “squeaked”, doubling the query (0.6, 1.0) to (1.2, 2.0) takes the mouse's share from 0.56 to 0.85.

Here every word's key and value are two numbers we chose by hand:

WORD	KEY	VALUE
Siggy	(−1.0, 1.7)	(−1.4, 1.2)
chased	(−1.5, −0.8)	(−1.2, −1.2)
the	(0.3, −0.4)	(0.2, −0.3)
mouse	(1.0, 1.7)	(1.4, 1.2)
because	(0.0, −1.2)	(0.6, −1.4)
it	(1.2, −0.6)	(0.0, 0.1)
squeaked	(1.8, −0.2)	(1.6, −0.6)
was	(−0.4, −0.6)	(−0.3, −0.7)
hungry	(−1.6, −0.4)	(−1.6, −0.5)
fast	(1.4, 0.4)	(1.1, −0.1)
Where attention came from

In 2014, a popular kind of translation network (an encoder–decoder) read a whole sentence into one fixed-length list of numbers and then wrote the translation from it. Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio “conjecture[d] that the use of a fixed-length vector is a bottleneck”, and let the network, as it wrote each word, look back over every word of the source sentence instead, with softmax weights for how much to use each one. Their paper says this “implements a mechanism of attention in the decoder.” It was posted in September 2014 and published at ICLR in 2015.

Their scores didn't come from a plain dot product. They came from a small network of their own, trained along with everything else (today it's called additive attention). In 2015 Minh-Thang Luong, Hieu Pham and Christopher Manning compared three ways to score, including the plain dot product this toy uses. Softly weighting where to look was in the air: Bahdanau and colleagues credit Alex Graves's 2013 handwriting network, and 2014 also brought attention for images (Volodymyr Mnih and colleagues) and Neural Turing Machines.

In 2017 Ashish Vaswani and colleagues built the transformer around attention, with no recurrence: attention layers plus simple feed-forward layers, with each dot product divided by the square root of how many numbers a key has. That's Toy 12.2.

Where queries and keys come from

Here you set the query by hand and we set the keys. In a real network nobody does: each word's query, key and value are computed from its numbers (like the word vectors of Toy 3.5) by multiplying them by grids of numbers the network learned in training. One layer would give the same word the same query every time its numbers are the same. Different questions in different sentences come from stacking layers: an earlier one mixes the neighboring words into each word's numbers, and the next computes its queries from those. (A model that writes left to right can't use an ending it hasn't read yet.) Toy 12.2 opens up one layer.

Does attention explain a model?

It's tempting to read the weights as the model's reasons: “it looked at the mouse, so it knew.” Researchers disagree about how far that goes. In 2019 Sarthak Jain and Byron Wallace found that attention weights were “frequently uncorrelated” with other measures of which words mattered, and that quite different weights could give the same predictions. Sarah Wiegreffe and Yuval Pinter replied that whether that rules attention out “depends on one's definition of explanation”. Both studied older, recurrent models with a single attention step; big models have many. A fair reading: the weights show where a layer looked and what it mixed together. That's a clue, not a full explanation.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Attention mechanisms are §12.2, and attention for machine translation §12.2.4.
Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio, “Neural machine translation by jointly learning to align and translate,” ICLR 2015, arXiv:1409.0473.
Minh-Thang Luong, Hieu Pham and Christopher D. Manning, “Effective approaches to attention-based neural machine translation,” EMNLP 2015, ACL Anthology.
Ashish Vaswani and colleagues, “Attention is all you need,” NIPS 30 (2017), arXiv:1706.03762.
Sarthak Jain and Byron C. Wallace, “Attention is not explanation,” NAACL 2019, ACL Anthology; Sarah Wiegreffe and Yuval Pinter, “Attention is not not explanation,” EMNLP 2019, ACL Anthology.

Peek at the code

Attention, in 47 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. This toy uses dot and attend; Toy 12.2 uses the rest. You don't need it to play.

Show the code
// attention.js: one word looks at every word in a sentence.
// This is the real code the toy runs, shown as it is. No libraries
// (softmax is Toy 1.5's, from ../bars/softmax.js).
import { softmax } from "../bars/softmax.js";

// The dot product: multiply the matching numbers, then add them.
// Arrows pointing the same way give a positive score, at right
// angles 0, opposite ways a score below zero. Length counts too:
// a longer arrow pushes a score farther from zero, either way.
export function dot(a, b) {
  if (a.length !== b.length) {
    throw new Error("A query and a key need as many numbers each");
  }
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

// Attention for one looking word:
//   1. compare its query with every key: a score each,
//   2. share the scores out with softmax: shares that add up to 1,
//   3. mix the values in those shares: what the word takes away.
// `scale` divides every score first. Toy 12.1 uses 1 (no dividing);
// Toy 12.2 divides by the square root of how many numbers a key has.
export function attend(query, keys, values, scale = 1) {
  const scores = keys.map((k) => dot(query, k) / scale);
  const shares = softmax(scores);
  const mix = values[0].map((_, j) =>
    values.reduce((sum, v, i) => sum + shares[i] * v[j], 0));
  return { scores, shares, mix };
}

// A recipe is a small grid of numbers (a matrix). Each row makes
// one number of the result: the dot product of that row with x.
export const times = (grid, x) => grid.map((row) => dot(row, x));

// Self-attention: every word makes a query, a key and a value from
// its own numbers, with the same three recipes for every word, and
// then every word looks at every word (itself included).
export function selfAttend(xs, { q, k, v, scaled = true }) {
  const Q = xs.map((x) => times(q, x));
  const K = xs.map((x) => times(k, x));
  const V = xs.map((x) => times(v, x));
  const scale = scaled ? Math.sqrt(K[0].length) : 1;
  const rows = Q.map((query) => attend(query, K, V, scale));
  return { Q, K, V, scale, rows };
}

Fig. 3. attention.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2014

A cursor for the eyes.

Dzmitry Bahdanau came to Yoshua Bengio's lab in Montreal as an intern. Years later, in an email that Andrej Karpathy shared in 2024, he remembered where the idea came from: the translation exercises of his school days learning English. “Your gaze shifts back and forth between source and target sequence as you translate.” He wanted the network to “learn to search where to put the cursor in the source sequence”, wrote it as a softmax and a weighted average, and found it “worked great from the very first try”.

He called it RNNSearch. “As it later turned out, the name was not great,” he wrote. The better name, attention, was added by Bengio late, in one of the final passes over the paper.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/attention/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 11.4
The Loophole
Next · Toy 12.2 →
Queries, Keys and Values

Chapter 12 · Advanced Topics in Deep Learning

12.1
Where to Look
you're here
12.2
Queries, Keys and Values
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
# Where to Look · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/attention/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 12.1, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/attention (MIT).

## The learner's goal

Aim an arrow so the word “it” pays attention to the mouse in one sentence, to Siggy in another, and to both in a third. The sentence is "Siggy chased the mouse because it …" with three endings: "squeaked", "was hungry" and "was fast". The learner drags (or uses two sliders to set) the query of the word "it"; every word has a fixed key and value. Targets: Squeaked (in “…because it squeaked”, “it” gives the mouse 0.70 or more); Hungry (in “…because it was hungry”, “it” gives Siggy 0.70 or more); Fast (in “…because it was fast”, “it” splits its attention: Siggy and the mouse each get 0.40 to 0.50).

## How to help

- Ask before telling: "which key is your query pointing closest to? what happens to the scores if you make the query longer?"
- Don't hand over a query for a target unless they ask outright. Many settings work for squeaked (416 of 3721 slider settings) and hungry (459); the split for fast is narrow (24), because Siggy's and the mouse's keys are mirror images, so the query has to point almost straight between them and be the right length.
- Targets are judged on the shares as printed: two decimals, largest-remainder rounded so they add up to exactly 1.00. A target counts only in the tour's last step or free play, from the learner's own aiming, and stays ticked. Each ending keeps its own query.
- Keep the claims modest. The keys, values and queries here are hand-made; in a real network they're computed from the words by learned weights (Toy 12.2). Attention weights show where a layer mixed information from; whether they explain a model's decision is debated (Jain & Wallace 2019; Wiegreffe & Pinter 2019).
- History: Bahdanau, Cho and Bengio (arXiv Sept 2014, ICLR 2015) introduced attention to neural machine translation. Their score was a small learned network (additive attention), not the plain dot product used here; Luong, Pham and Manning (2015) compared dot, general and concat scores. Don't say attention was invented in 2017.
- Shares come from Toy 1.5's softmax. Doubling the query doubles every score (positive ones rise, negative ones fall), which is exactly halving the softmax temperature. Direction and length both matter: keys have different lengths. Equal shares can print 0.01 apart because printed shares are rounded to total exactly 1.00.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.

## What the toy shows

How much should a word look at each word in its sentence, itself included? Aim one word's query and find out.

### The guided tour (what Siggy says, step by step)

1. **Who is “it”?** Read my sentence: “Siggy chased the mouse because it squeaked.” Who squeaked? You know it's the mouse. But how could a network reading “it” know where to look? With attention. “It” sends out a question, an arrow called a query. Every word has its own arrow too, a key, and the better a key matches the query, the more “it” looks at that word.
   *Try it:* Drag the orange arrow (the query) toward the mouse's key. Watch the bar above “mouse” grow.
2. **How well do two arrows match?** Each match is a score called the dot product. Multiply the two across numbers, multiply the two up numbers, and add. Arrows pointing the same way score above zero, at right angles they score 0, and pointing opposite ways they score below zero. Length counts too: a long key pointing almost your way can beat a short key pointing exactly your way.
   *Try it:* Tap “mouse” in the sentence to see its score worked out. Then point the query the opposite way from the mouse's key. What happens to its score?
3. **Scores into shares.** Scores can be any number, so I share them out with softmax, exactly as in Toy 1.5: every word gets a share, a bigger score gets a bigger share, and the shares add up to 1. Even a word I barely look at keeps a sliver. (The page rounds shares to two decimals, so a sliver can show as 0.00.)
   *Try it:* Make the mouse's score the biggest. Does the mouse get all of my attention, or just the most?
4. **A longer arrow is pickier.** Keep the query pointing the same way but make it longer, and every score doubles: the ones above zero go up, the ones below zero go further down, and the gaps between them stretch. The shares get sharper, and the favorite takes more. Doubling the query does exactly what halving the temperature (softmax's sharpness dial) did in Toy 1.5.
   *Try it:* Point the query toward the mouse, then drag its tip farther out in the same direction. Watch the shares sharpen.
5. **What “it” takes away.** Looking isn't the point; taking is. Every word also has a value: what it hands over. “It” ends up with a mix of all the values, each counted by its share. We gave “it” a value near the middle, so the star starts out muddled and you can watch it move toward whoever “it” looks at. Keys and values are separate: what a word offers a search needn't be what it hands over.
   *Try it:* Watch the orange star in the mix while you aim the query at the mouse, then at Siggy.
6. **Your turn: three endings.** Same “it”, three endings: “because it squeaked”, “because it was hungry” and “because it was fast”. Who is “it” each time? Aim my query so “it” looks where it should. From here on, your finds count.
   *Try it:* Pick each ending and aim. Squeaked: the mouse gets 0.70 or more. Hungry: Siggy gets 0.70 or more. Fast: either could be fast, so split it, 0.40 to 0.50 each.

### The world

Words and their (key; value), hand-made on a 0.1 grid: Siggy (-1, 1.7; -1.4, 1.2), chased (-1.5, -0.8; -1.2, -1.2), the (0.3, -0.4; 0.2, -0.3), mouse (1, 1.7; 1.4, 1.2), because (0, -1.2; 0.6, -1.4), it (1.2, -0.6; 0, 0.1), squeaked (1.8, -0.2; 1.6, -0.6), was (-0.4, -0.6; -0.3, -0.7), hungry (-1.6, -0.4; -1.6, -0.5), fast (1.4, 0.4; 1.1, -0.1). The looking word is "it". Its query runs from -3 to 3 each way in steps of 0.1, and starts at (0.5, -0.5) in every ending, which in "squeaked" gives shares 0.03, 0.07, 0.14, 0.07, 0.18, 0.24, 0.27 (most to "squeaked"), meeting no target. Scores are dot products (no dividing); shares are softmax at temperature 1; the mix is the share-weighted average of the values.

### What the glow means

The sentence shows a bar under every word, as tall as "it"'s share of attention for that word, with the share printed. The compass shows every key as a thin arrow and the query as a thick orange one. The mix shows every value as a point, spokes as thick as the shares, and a star where the mix lands.

## The code the toy runs (exactly)

```js
// attention.js: one word looks at every word in a sentence.
// This is the real code the toy runs, shown as it is. No libraries
// (softmax is Toy 1.5's, from ../bars/softmax.js).
import { softmax } from "../bars/softmax.js";

// The dot product: multiply the matching numbers, then add them.
// Arrows pointing the same way give a positive score, at right
// angles 0, opposite ways a score below zero. Length counts too:
// a longer arrow pushes a score farther from zero, either way.
export function dot(a, b) {
  if (a.length !== b.length) {
    throw new Error("A query and a key need as many numbers each");
  }
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

// Attention for one looking word:
//   1. compare its query with every key: a score each,
//   2. share the scores out with softmax: shares that add up to 1,
//   3. mix the values in those shares: what the word takes away.
// `scale` divides every score first. Toy 12.1 uses 1 (no dividing);
// Toy 12.2 divides by the square root of how many numbers a key has.
export function attend(query, keys, values, scale = 1) {
  const scores = keys.map((k) => dot(query, k) / scale);
  const shares = softmax(scores);
  const mix = values[0].map((_, j) =>
    values.reduce((sum, v, i) => sum + shares[i] * v[j], 0));
  return { scores, shares, mix };
}

// A recipe is a small grid of numbers (a matrix). Each row makes
// one number of the result: the dot product of that row with x.
export const times = (grid, x) => grid.map((row) => dot(row, x));

// Self-attention: every word makes a query, a key and a value from
// its own numbers, with the same three recipes for every word, and
// then every word looks at every word (itself included).
export function selfAttend(xs, { q, k, v, scaled = true }) {
  const Q = xs.map((x) => times(q, x));
  const K = xs.map((x) => times(k, x));
  const V = xs.map((x) => times(v, x));
  const scale = scaled ? Math.sqrt(K[0].length) : 1;
  const rows = Q.map((query) => attend(query, K, V, scale));
  return { Q, K, V, scale, rows };
}
```

## The science, briefly

- score_i = q · k_i (a dot product); share_i = softmax(score)_i; mix = Σ share_i v_i. Shares are positive and add to 1, so the mix is a weighted average of the values and always lands inside their outline.
- Bahdanau, Cho & Bengio (2014/2015): "we conjecture that the use of a fixed-length vector is a bottleneck" in encoder–decoder translation; they let the decoder "(soft-)search" the source sentence. Their weights were a softmax of scores from a feedforward "alignment model", v_aᵀ tanh(W_a s + U_a h); the context vector was the weighted sum. The paper says this "implements a mechanism of attention in the decoder".
- Luong, Pham & Manning (EMNLP 2015) compared three score functions, dot, general and concat. Vaswani et al. (2017) used dot products divided by √d_k (Toy 12.2) and called Bahdanau's version additive attention.
- Earlier or parallel ways of focusing: Graves 2013 (a learned soft window for handwriting, which Bahdanau et al. credit), Mnih et al. 2014 (recurrent visual attention, which samples glimpses rather than averaging softly), Graves, Wayne & Danihelka 2014 (Neural Turing Machines, which compare a key vector with memory using cosine similarity and a softmax). Attention didn't begin in 2014; it came to machine translation then.
- One layer of self-attention gives the same word the same query whenever its input numbers are the same. Different queries for "it" in different sentences come from earlier layers mixing context into its numbers (and a left-to-right model can't see an ending it hasn't read). In this toy the learner supplies that context by hand.
- Attention as explanation: Jain & Wallace (2019) found attention weights often uncorrelated with gradient-based importance and alternative weightings giving the same predictions; Wiegreffe & Pinter (2019) argued that depends on what counts as an explanation. Both studied RNN models.

## Sources

- Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.2 Attention Mechanisms; §12.2.4 Attention Mechanisms for Machine Translation).
- Bahdanau, Cho & Bengio, Neural Machine Translation by Jointly Learning to Align and Translate, arXiv:1409.0473 (2014), ICLR 2015.
- Luong, Pham & Manning, Effective Approaches to Attention-based Neural Machine Translation, EMNLP 2015, https://aclanthology.org/D15-1166/
- Vaswani et al., Attention Is All You Need, NIPS 30 (2017), arXiv:1706.03762.
- Jain & Wallace, Attention is not Explanation, NAACL 2019, https://aclanthology.org/N19-1357/; Wiegreffe & Pinter, Attention is not not Explanation, EMNLP 2019, https://aclanthology.org/D19-1002/
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.5-12.1-12.2-facts.md

