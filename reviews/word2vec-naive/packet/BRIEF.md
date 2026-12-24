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
All toys › Chapter 3: Lines, classes, squeezes and words

Toy 3.5 · about 12 minutes · Aggarwal §3.6

Words Near Words

Your goal: train a map of the words in Siggy's diary, then move a made-up word, “blorp”, into each of its three groups just by changing the company it keeps.

Underneath is word2vec, a 2013 way of turning each word into a list of numbers, learned only from which words keep it company. Here every word gets two numbers, so it can sit on a map you can watch.

Start
Playing together? One of you picks blorp's next line; the other predicts where it will land, and why. Press Play, then swap.

HER DIARY

I ate the tuna
I chased the mouse
I napped in the box
… and blorp?

BECOMES A MAP
at the start
after training
ring = 1
tuna
salmon
chicken
cream
ate
licked
sniffed
mouse
feather
yarn
ball
chased
batted
pounced
box
sofa
basket
sunbeam
napped
slept
curled
blorp

meals
play
naps
blorp
Colors and shapes are ours; the map is never told them.

pass 200
nearest neighbor from its own group: 21 of 21 words
random start no. 1

Play (200 passes)
One pass
One nudge
New random start
Blorp
meals
play
naps
0 of 3
Fig. 1. Siggy's word map. Each word sits at the tip of an arrow from the middle (the arrows show for the word you pick). Words get nudged by the company they keep in her diary; words that keep the same company end up pointing the same way.

Step 6 of 6 · Siggy says

Your turn: a word nobody knows

A brand-new word just turned up: blorp. It means nothing at all. I've parked it at the very middle of the map, with no direction, until you train it. (Real word2vec simply has no arrow for a word it has never seen.) Give it some company! Write it into my diary, train, and see where it goes. From here on, your finds count.

Add a line with the buttons just below my card, guess where blorp will go, then press Play under the map. Land it among the meal words, the play words and the nap words, one at a time: clear its lines between groups (ticks stay).

Back
Free play
BLORP'S LINES · the only company it gets

Add a line, guess where blorp will go, then press Play under the map. Between groups, clear its lines; ticks stay.

MEALS
ate
licked
sniffed

PLAY
chased
batted
pounced on

NAPS
napped in
slept on
curled up in

No lines yet. Each button adds a line like “I ate the blorp” (up to six).

Blorp sits at the very middle: no direction yet.

Clear blorp's lines

A WORD · its company and its neighbors
Pick a word
(none)
tuna
salmon
chicken
cream
ate
licked
sniffed
mouse
feather
yarn
ball
chased
batted
pounced
box
sofa
basket
sunbeam
napped
slept
curled
blorp

Pick a word to see its company.

How alike the picked word is to each group's words
GROUP	HOW ALIKE (COSINE)

THE LAST NUDGE · scores before and after (sigmoid of word · company)
The last nudge: each pair's score before and after
PAIR	SCORE	WENT
No nudge yet. Press “One nudge”.

SIGGY'S DIARY · 30 lines; gray words are left out
I ate the tuna
I ate the salmon
I ate the chicken
I licked the tuna
I licked the cream
I licked the salmon
I sniffed the chicken
I sniffed the cream
I ate the tuna and the cream
I licked the chicken and the salmon
I chased the mouse
I chased the feather
I chased the yarn
I batted the ball
I batted the mouse
I batted the yarn
I pounced on the feather
I pounced on the ball
I chased the ball and the feather
I batted the mouse and the yarn
I napped in the box
I napped on the sofa
I napped in the basket
I slept on the sofa
I slept in the sunbeam
I slept in the box
I curled up in the basket
I curled up in the sunbeam
I napped in the box and the basket
I slept on the sofa and in the sunbeam

Start the tour again

Try this

Move blorp into every group.

Blorp is a made-up word with no meaning at all: the only thing the map can know about it is the company you give it. Add lines for it (the buttons just under Siggy's card), train, and land it among the meal words, then the play words, then the nap words, clearing its lines between groups. A group counts when blorp's three nearest neighbors all come from it and blorp has a line of that kind. The tour is practice; groups count from its last step on, or in free play, and stay ticked.

Among the meals

Blorp's three nearest neighbors are all meal words, and it has a meal line.

·

Among the play words

Blorp's three nearest neighbors are all play words, and it has a play line.

·

Among the naps

Blorp's three nearest neighbors are all nap words, and it has a nap line.

·

0 of 3 jobs done so far.

More to try
Give blorp one meal line and one nap line. Where does it land? With only two numbers per word there isn't much room between groups, so a word with two kinds of company can end up somewhere surprising.
Real words have more than one sense: a "mouse" can be a toy or a snack. word2vec gives each word one arrow, so all its senses share it. What would that do to a word's neighbors?
Press "New random start" three times, training each time. Which groups always form? Does blorp land with the same words each time?
After training, compare the length of "napped"'s arrow with "ate"'s. If you doubled an arrow's length without turning it, would its cosine with any word change?
Playing together: one of you hides the map, the other reads out blorp's lines. Guess its three nearest neighbors before you look.

What just happened

You trained word vectors.

Every word started at a random spot. Training then took real pairs from the diary (two words at most two places apart), one at a time, and nudged each toward a higher score, along with a few randomly drawn words toward lower ones. Words used in the same kind of line kept getting pulled the same way, so they ended up pointing the same way: on the first random start, all 21 words had a nearest neighbor from their own group by pass 58, and 19 of the first 20 random starts got there within 200 passes.

We wrote the diary so the three kinds of line never mix, which is why the map could sort them so cleanly; real text is far messier. Then you moved a word with no meaning at all around the map, just by writing it into lines. That is the whole idea: the map knows which words keep the same company, and nothing else. It doesn't know tuna is food. It knows tuna turns up near "ate" and "licked", like salmon and chicken do. Real word2vec learns from billions of words with hundreds of numbers per word, so it catches far more patterns, including the stereotypes in the text it reads. It's still company, not understanding.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a word's spot (solid arrow)	vw	its word vector (input vector, embedding)
its company arrow (hollow)	v′w	its context (output) vector
neighbors in a line	window = 2	the context window
a real pair's score	σ(v′c · vw)	logistic score, real pair versus noise
the random words	k = 5	negative samples
how alike two words are	cos θ	cosine similarity
the whole recipe	SGNS	skip-gram with negative sampling

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history behind them.

The formula

Each word w has a word vector vw and a context vector v′w. For one real pair (w, c) and k words n₁ … nk drawn at random, training nudges the vectors to make this bigger:

log σ(v′c · vw) + log σ(−v′n₁ · vw) + … + log σ(−v′nk · vw)

σ is the sigmoid from Toy 1.1. The first term wants the real pair's score near 1; the others want each random pair's score near 0. It's a logistic regression that tells real neighbors from random draws, which is why the 2013 paper describes it as distinguishing the target word from noise. So a score says how much a pair looks like a diary pair rather than a random draw; it isn't the chance that the two words appear together.

For each pair, the code takes one small step down that slope, with a step size of 0.05. As in the original word2vec code, each company arrow moves as it's visited, and the word arrow moves once, at the end. The random words are up to 5 draws, with chances proportional to each word's count raised to the power 3/4, which Tomas Mikolov and colleagues found "outperformed significantly" plain counts and equal chances. A draw that hits the real neighbor is skipped, and a draw can even be another word that really is a neighbor: random means random, not wrong. They found 5 to 20 random words useful for small datasets.

Two papers, two ideas

The name word2vec belongs to a toolkit Google released in 2013, built on two papers. The first (Mikolov, Chen, Corrado and Dean, posted in January 2013) introduced two ways to learn word vectors: CBOW, which guesses a word from its neighbors, and skip-gram, which guesses the neighbors from the word. It used a different trick to keep training fast (a hierarchical softmax) and never mentions negative sampling.

Negative sampling came in the second paper (Mikolov, Sutskever, Chen, Corrado and Dean, NIPS 2013): "a simplified variant of Noise Contrastive Estimation". The full alternative, a softmax over every word in the vocabulary, costs time "proportional to W, which is often large (10⁵–10⁷ terms)"; a handful of random words per pair is far cheaper. In 2014 Omer Levy and Yoav Goldberg showed that, under simplifying assumptions (plain counts for the random draws, and enough numbers per word to fit exactly), skip-gram with negative sampling is quietly factorizing a table of how much more often word pairs appear together than chance would predict (the log of that ratio), shifted by log k. A tiny model like this one, with two numbers per word and the 3/4 rule, only approximates that. Aggarwal's §3.6.3 is about this connection.

word2vec is a shallow network. Its middle layer is just a lookup table of word vectors, with no bend (no activation function) before the logistic score; Mikolov and colleagues described their models as having no non-linear hidden layer. Aggarwal puts it in his chapter on shallow neural networks.

Company, not meaning

The idea is older than computers that could use it. In 1954 the linguist Zellig Harris wrote that "difference of meaning correlates with difference of distribution": words that mean different things tend to turn up in different places. In 1957 J. R. Firth put it more memorably: "You shall know a word by the company it keeps!" His own example was the word ass in "You silly ass!" and "Don't be such an ass!"

Both were careful. Harris said "correlates" and "often". A map like this one captures which words keep the same company; whether that amounts to meaning is a live argument among researchers. In this toy it plainly doesn't: the map has never seen a fish.

Vectors learned from real text also learn what the text holds. In 2016 Tolga Bolukbasi and colleagues found that word2vec vectors trained on Google News "exhibit female/male gender stereotypes to a disturbing extent", and in 2017 Aylin Caliskan, Joanna Bryson and Arvind Narayanan measured human-like biases in another set of word vectors (GloVe).

Why two numbers, and why so small

Real word vectors are long. The vectors Google released with word2vec have 300 numbers each, for 3 million words and phrases, trained on about 100 billion words of news. Pictures of them squash those 300 numbers down to 2, which loses a lot. This toy gives every word two arrows of just two numbers each, so nothing is squashed: the map shows every solid arrow exactly, and the nudge step shows the hollow company arrows.

Two numbers leave little room. Here the three groups end up as three spokes in a fan, the words in a spoke point nearly the same way (cosines near 1), and the middle spoke points fairly close to both of the others even though their words never share a line. With hundreds of numbers, a word can be like one set of words in some ways and like another in others.

Thirty lines is tiny too. On small corpora, nearest neighbors are known to be unstable and to depend on the random starting point (Maria Antoniak and David Mimno, 2018). Here 19 of the first 20 random starts sort all 21 words within 200 passes; the rest got close but hadn't finished in that time.

The directions mean nothing

Training only ever multiplies a word vector by a context vector (a dot product). Turn every word arrow and every company arrow by the same angle, or flip them all in a mirror, and every one of those products stays the same, so the training scores the turned map exactly as well. That's why a new random start gives the same groups pointing new ways: of the first 20 random starts, some come out as mirror images of others. "Up" on this map, or "dimension 1" in a real word2vec, has no meaning of its own; who sits near whom does.

King − man + woman

The most famous word-vector trick is arithmetic: the vector for "king", minus "man", plus "woman", lands near "queen". It's real, with two cautions. The 2013 paper that showed it (Mikolov, Yih and Zweig, using vectors from a different kind of network) said the result is "very close to" queen, not equal. And the usual code for these puzzles isn't allowed to answer with one of the words you put in; in 2020 Malvina Nissim and colleagues showed that when it is allowed, the answer is often just "king".

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Word2vec is §3.6, skip-gram §3.6.2, and "Word2vec (SGNS) is Logistic Matrix Factorization" §3.6.3. (The 1st edition numbers these differently.)
Tomas Mikolov, Kai Chen, Greg Corrado and Jeffrey Dean, “Efficient estimation of word representations in vector space” (2013), arXiv:1301.3781.
Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg Corrado and Jeffrey Dean, “Distributed representations of words and phrases and their compositionality,” NIPS 26 (2013), NeurIPS proceedings.
Omer Levy and Yoav Goldberg, “Neural word embedding as implicit matrix factorization,” NIPS 27 (2014), NeurIPS proceedings.
Zellig S. Harris, “Distributional structure,” Word 10 (1954): 146–162, doi:10.1080/00437956.1954.11659520; J. R. Firth, “A synopsis of linguistic theory, 1930–1955,” in Studies in Linguistic Analysis (Blackwell, 1957), p. 11.
Tolga Bolukbasi and colleagues, “Man is to computer programmer as woman is to homemaker? Debiasing word embeddings,” NIPS 29 (2016), NeurIPS proceedings; Aylin Caliskan, Joanna J. Bryson and Arvind Narayanan, “Semantics derived automatically from language corpora contain human-like biases,” Science 356 (2017): 183–186, doi:10.1126/science.aal4230.
Maria Antoniak and David Mimno, “Evaluating the stability of embedding-based word similarities,” TACL 6 (2018): 107–119, ACL Anthology.
Malvina Nissim, Rik van Noord and Rob van der Goot, “Fair is better than sensational: man is to doctor as woman is to doctor,” Computational Linguistics 46 (2020): 487–497, doi:10.1162/coli_a_00379.

Peek at the code

word2vec, in 119 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// sgns.js: word2vec's skip-gram with negative sampling, in 2D.
// This is the real code the toy runs, shown as it is. No libraries
// (shuffle is the fair shuffle from ../fit/rng.js).
import { shuffle } from "../fit/rng.js";

// Every word gets two arrows (vectors) of two numbers each:
//   word[i]  where word i sits on the map (the textbooks call
//            this its input vector), and
//   ctx[i]   what word i looks like as someone's neighbor (its
//            context, or output, vector; hollow on the map).
// The score for "a keeps company with b" is the dot product
// word[a] · ctx[b], squashed by the sigmoid into 0 to 1.
// It's a score, not a promise.
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// Split a line into words, leaving out the little ones.
export function words(line, little) {
  const all = line.toLowerCase().match(/[a-z]+/g) || [];
  return all.filter((w) => !little.has(w));
}

// Every (word, neighbor) pair: a neighbor is a word at most
// `window` places away in the same line. Lines hold word numbers.
export function pairs(lines, window) {
  const out = [];
  for (const ws of lines) {
    for (let i = 0; i < ws.length; i++) {
      const lo = Math.max(0, i - window);
      const hi = Math.min(ws.length - 1, i + window);
      for (let j = lo; j <= hi; j++) {
        if (j !== i) out.push([ws[i], ws[j]]);
      }
    }
  }
  return out;
}

// A fresh start: each word at a random spot, and every company
// arrow at zero (the original word2vec code starts them at zero).
export function start(count, rand, spread) {
  const spot = () => spread * (2 * rand() - 1);
  return {
    word: Array.from({ length: count }, () => [spot(), spot()]),
    ctx: Array.from({ length: count }, () => [0, 0]),
  };
}

// Random words are drawn more often when they're common, but not
// in proportion: by count to the power 3/4, the choice Mikolov and
// colleagues found worked best. This makes the running totals.
export function noiseTable(counts) {
  const p = counts.map((c) => c ** 0.75);
  const total = p.reduce((s, x) => s + x, 0);
  let run = 0;
  return p.map((x) => (run += x / total));
}
export function draw(table, rand) {
  const u = rand();
  const i = table.findIndex((t) => u < t);
  return i < 0 ? table.length - 1 : i;
}

// One nudge: a real pair (w, c) and some random words. One small
// step downhill on their total log loss (as in logistic regression)
// aims the real pair's score toward 1 and each random pair's toward
// 0, all at once; a pull and a push can fight, so now and then one
// score moves the wrong way. As in the original word2vec code, each
// company arrow moves as it's visited and word w's arrow moves once,
// at the end. Returns how far word w's arrow moved.
export function nudge(m, w, c, randoms, rate) {
  const me = m.word[w];
  const move = [0, 0];
  const pull = (o, target) => {
    const u = m.ctx[o];
    const g = rate * (target - sigmoid(dot(me, u)));
    move[0] += g * u[0];
    move[1] += g * u[1];
    u[0] += g * me[0]; // the company arrow moves too
    u[1] += g * me[1];
  };
  pull(c, 1);
  for (const r of randoms) pull(r, 0);
  me[0] += move[0];
  me[1] += move[1];
  return move;
}

// One pass: every pair once, in a shuffled order, each with up to
// k random words: a draw that hits the real neighbor is skipped,
// and a draw can even be another word that really is a neighbor.
export function pass(m, list, { k, rate, table, rand }) {
  for (const i of shuffle(list.length, rand)) {
    const [w, c] = list[i];
    const randoms = [];
    for (let n = 0; n < k; n++) {
      const r = draw(table, rand);
      if (r !== c) randoms.push(r);
    }
    nudge(m, w, c, randoms, rate);
  }
}

// How alike two words are: the cosine of the angle between their
// arrows. 1 = same direction, 0 = square on, −1 = opposite. Length
// doesn't count. A word still at the very middle has no direction.
export function cosine(a, b) {
  const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]);
  return la && lb ? dot(a, b) / (la * lb) : null;
}

// A word's nearest neighbors on the map, most alike first.
export function nearest(m, w, n, skip = () => false) {
  return m.word
    .map((v, i) => ({ i, sim: cosine(m.word[w], v) }))
    .filter((x) => x.i !== w && x.sim !== null && !skip(x.i))
    .sort((a, b) => b.sim - a.sim)
    .slice(0, n);
}

Fig. 2. sgns.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2013 and 2023

One paper turned away; its sequel honored ten years on.

The first word2vec paper went to the very first ICLR conference, in 2013, and appeared there in the workshop track, not the main conference. Tomas Mikolov later wrote, in a post after the award below, that the paper "was rejected at the first ICLR conference", and that it made him think "how difficult it is for reviewers to predict future impact of research papers."

The follow-up paper, the one that added negative sampling, went to NIPS that December. Ten years later, in 2023, NeurIPS gave it the Test of Time Award, noting it had been cited over 40,000 times. Mikolov wrote that it felt like the first "best paper" type of award he'd ever received.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/word2vec/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 3.3
Squeeze and Rebuild
Next · Toy 4.2 →
The Fading Signal

Chapter 3 · Machine Learning with Shallow Neural Networks

3.1
Four Ways to Draw a Line
3.2
More Than Two Kinds
3.3
Squeeze and Rebuild
3.4
Recommend Me a Toy
coming
3.5
Words Near Words
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Words Near Words · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/word2vec/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 3.5, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/word2vec (MIT).

## The learner's goal

Train a map of the words in Siggy's diary, then move a made-up word, “blorp”, into each of its three groups just by changing the company it keeps. The map is word2vec's skip-gram with negative sampling, trained in the browser on 30 short diary lines, with two numbers per word so the vectors can be drawn directly. The challenge: give blorp lines (“I ate the blorp”, “I chased the blorp”, “I napped in the blorp” and so on), train, and make it among the meals, then among the play words, then among the naps.

## How to help

- Ask before telling: "which words keep blorp company now? which words keep tuna company?"
- Don't hand over a recipe for the jobs unless they ask outright. Each job needs blorp's three nearest neighbors (by cosine, among the 21 diary words) to all come from one group, and at least one blorp line of that kind. Lines add up, so mixing kinds can land blorp between groups: clearing its lines between groups is the easy way. Blorp is parked at the very middle with no direction (our choice: real word2vec has no vector at all for an unseen word), so nothing counts until a training pass has moved it. Jobs count only in the tour's last step or free play, from the learner's own lines.
- Keep the word "meaning" careful. The map learns only which words keep the same company in 30 lines. It doesn't know tuna is food. Real word2vec learns from billions of words, and picks up whatever the text holds, stereotypes included (Bolukbasi et al. 2016; Caliskan et al. 2017, who measured GloVe vectors).
- Similarity here is the cosine of the angle between two arrows from the middle, as word2vec's own tools use; tip distance is shown too, and isn't the same thing. Within a group every cosine prints about 1.000; between groups it's lower.
- The directions on the map mean nothing by themselves: the training only compares arrows by dot products, so a turned or mirrored map scores the same. A new random start usually gives the same groups pointing new ways.
- The diary was written so the three kinds of line never mix (all 84 training pairs stay inside a group); that's why the map sorts them so cleanly. Neighbors are counted after the little words are removed, either way round, so word order inside the window is invisible.
- Every word has two arrows: the solid one drawn on the map (the input vector) and a hollow company arrow (the context, or output, vector), shown during the nudge step. The score for a pair is sigmoid(word · company): how much the pair looks like a diary pair rather than a random draw, not the chance the words co-occur. A score, not a promise. One nudge is one gradient step on the real pair and its random words together, so it usually raises the real pair's score and lowers the random ones', but not every time.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.

## What the toy shows

Train word2vec on Siggy's tiny diary and watch words that keep the same company end up pointing the same way.

### The guided tour (what Siggy says, step by step)

1. **My diary, as a map.** This is my diary: thirty short lines about my day, written so that meals, play and naps never share a line. Every word gets a spot on this map, and right now the spots are random. The colors and shapes are mine, so you can follow along; the map is never told them. When I train, each word gets nudged by the company it keeps. Can the map find my three kinds of line on its own?
   *Try it:* Press Play under the map and watch. Do words of the same color find each other?
2. **Who keeps company with whom.** Here's all the map ever learns from: which words stand near each other in a line. First I leave out little words like “I”, “the” and “in”, because they stand next to everything. Then any two words up to two places apart, either way round, keep company. So “I ate the tuna” only says that “ate” and “tuna” keep company. Funny thing: “salmon” and “tuna” never share a line, and they still ended up side by side.
   *Try it:* Pick “salmon” in the word picker. Which words keep it company in my diary? Now pick “tuna”. What do the two have in common?
3. **One nudge at a time.** Training is lots of tiny nudges. Here's my secret: every word has two arrows. The solid one is its spot on the map. The hollow one, its company arrow, is how it looks as someone else's neighbor. A pair's score multiplies one word's solid arrow by the other's hollow arrow (a dot product) and squashes that into 0 to 1: how much the pair looks like a real diary pair rather than a random draw. A nudge takes a real pair and up to five random draws, and takes one small step that tries to raise the real pair's score and lower the random ones'. All in one step, so a pull and a push can fight: most nudges do what they aim for, not every one.
   *Try it:* Press “One nudge” a few times. Green rings mark the real neighbor's hollow arrow, orange rings the random draws'. The green arrow is the word's move, drawn 40 times longer so you can see it. Does the real pair's score usually go up? Do the random ones always go down?
4. **Close, or alike?** There are two ways to be near on my map. Two tips can be close together, or two solid arrows can point the same way. To find a word's neighbors, word2vec's tools go by the second: the cosine of the angle between the arrows. It's 1 for the same direction, 0 at right angles and −1 for opposite. How long an arrow is doesn't count here (in training's scores it does).
   *Try it:* Pick “ate”. How alike is it to the meal words? To the nap words? To the play words? Which word's tip is closest?
   *Note:* With only two numbers per word there's little room: here the nap words' spoke ends up between the other two, so it points fairly close to both, though nap words never share a line with them.
5. **Spin the map.** Here's a puzzle. Start me over from a new random start and train again. The groups usually form again, but pointing in new directions, sometimes mirror-flipped. The directions on my map mean nothing by themselves. Training only ever compares arrows with each other, so spinning every solid and hollow arrow together would score exactly the same. What counts is who ends up near whom.
   *Try it:* Press “New random start”, then Play. Do the same words end up together? Which way do the groups point this time?
6. **Your turn: a word nobody knows.** A brand-new word just turned up: blorp. It means nothing at all. I've parked it at the very middle of the map, with no direction, until you train it. (Real word2vec simply has no arrow for a word it has never seen.) Give it some company! Write it into my diary, train, and see where it goes. From here on, your finds count.
   *Try it:* Add a line with the buttons just below my card, guess where blorp will go, then press Play under the map. Land it among the meal words, the play words and the nap words, one at a time: clear its lines between groups (ticks stay).

### The world

Siggy's diary (30 lines, written for this toy): "I ate the tuna", "I ate the salmon", "I ate the chicken", "I licked the tuna", "I licked the cream", "I licked the salmon", "I sniffed the chicken", "I sniffed the cream", "I ate the tuna and the cream", "I licked the chicken and the salmon", "I chased the mouse", "I chased the feather", "I chased the yarn", "I batted the ball", "I batted the mouse", "I batted the yarn", "I pounced on the feather", "I pounced on the ball", "I chased the ball and the feather", "I batted the mouse and the yarn", "I napped in the box", "I napped on the sofa", "I napped in the basket", "I slept on the sofa", "I slept in the sunbeam", "I slept in the box", "I curled up in the basket", "I curled up in the sunbeam", "I napped in the box and the basket", "I slept on the sofa and in the sunbeam". Little words left out: I, the, a, and, in, on, up. That leaves 21 words: meals (tuna, salmon, chicken, cream, ate, licked, sniffed), play (mouse, feather, yarn, ball, chased, batted, pounced) and naps (box, sofa, basket, sunbeam, napped, slept, curled). The groups, colors and shapes are for the picture only; the model is never told them. Blorp's possible lines: "I ate the blorp" (meal), "I licked the blorp" (meal), "I sniffed the blorp" (meal), "I chased the blorp" (play), "I batted the blorp" (play), "I pounced on the blorp" (play), "I napped in the blorp" (nap), "I slept on the blorp" (nap), "I curled up in the blorp" (nap); up to six at once. Training: window 2 (words up to two places apart are neighbors), 5 random words per real pair drawn by count to the power 3/4, a fixed step of 0.05, random starts within 2 of the middle, company arrows starting at zero. Play runs 200 passes. On the first random start (seed 1), 8 of 21 words start with a nearest neighbor from their own group; all 21 do by pass 58. Of the first 20 random starts, 19 have all 21 by pass 200. At the nudge step's preset (30 passes), 200 of 200 sampled nudges raised the real pair's score and 83% of random pairs' scores went down.

### What the glow means

Each word is a shape at the tip of its arrow from the middle (orange circles for meals, purple squares for play, green triangles for naps, a gold diamond for blorp). The picked word and its three nearest neighbors get arrows drawn from the middle. Faint trails show where words have been. In the nudge step, the green ring is the real neighbor's company arrow, orange rings are the random words', and the green arrow is the move, drawn 40 times longer.

## The code the toy runs (exactly)

```js
// sgns.js: word2vec's skip-gram with negative sampling, in 2D.
// This is the real code the toy runs, shown as it is. No libraries
// (shuffle is the fair shuffle from ../fit/rng.js).
import { shuffle } from "../fit/rng.js";

// Every word gets two arrows (vectors) of two numbers each:
//   word[i]  where word i sits on the map (the textbooks call
//            this its input vector), and
//   ctx[i]   what word i looks like as someone's neighbor (its
//            context, or output, vector; hollow on the map).
// The score for "a keeps company with b" is the dot product
// word[a] · ctx[b], squashed by the sigmoid into 0 to 1.
// It's a score, not a promise.
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// Split a line into words, leaving out the little ones.
export function words(line, little) {
  const all = line.toLowerCase().match(/[a-z]+/g) || [];
  return all.filter((w) => !little.has(w));
}

// Every (word, neighbor) pair: a neighbor is a word at most
// `window` places away in the same line. Lines hold word numbers.
export function pairs(lines, window) {
  const out = [];
  for (const ws of lines) {
    for (let i = 0; i < ws.length; i++) {
      const lo = Math.max(0, i - window);
      const hi = Math.min(ws.length - 1, i + window);
      for (let j = lo; j <= hi; j++) {
        if (j !== i) out.push([ws[i], ws[j]]);
      }
    }
  }
  return out;
}

// A fresh start: each word at a random spot, and every company
// arrow at zero (the original word2vec code starts them at zero).
export function start(count, rand, spread) {
  const spot = () => spread * (2 * rand() - 1);
  return {
    word: Array.from({ length: count }, () => [spot(), spot()]),
    ctx: Array.from({ length: count }, () => [0, 0]),
  };
}

// Random words are drawn more often when they're common, but not
// in proportion: by count to the power 3/4, the choice Mikolov and
// colleagues found worked best. This makes the running totals.
export function noiseTable(counts) {
  const p = counts.map((c) => c ** 0.75);
  const total = p.reduce((s, x) => s + x, 0);
  let run = 0;
  return p.map((x) => (run += x / total));
}
export function draw(table, rand) {
  const u = rand();
  const i = table.findIndex((t) => u < t);
  return i < 0 ? table.length - 1 : i;
}

// One nudge: a real pair (w, c) and some random words. One small
// step downhill on their total log loss (as in logistic regression)
// aims the real pair's score toward 1 and each random pair's toward
// 0, all at once; a pull and a push can fight, so now and then one
// score moves the wrong way. As in the original word2vec code, each
// company arrow moves as it's visited and word w's arrow moves once,
// at the end. Returns how far word w's arrow moved.
export function nudge(m, w, c, randoms, rate) {
  const me = m.word[w];
  const move = [0, 0];
  const pull = (o, target) => {
    const u = m.ctx[o];
    const g = rate * (target - sigmoid(dot(me, u)));
    move[0] += g * u[0];
    move[1] += g * u[1];
    u[0] += g * me[0]; // the company arrow moves too
    u[1] += g * me[1];
  };
  pull(c, 1);
  for (const r of randoms) pull(r, 0);
  me[0] += move[0];
  me[1] += move[1];
  return move;
}

// One pass: every pair once, in a shuffled order, each with up to
// k random words: a draw that hits the real neighbor is skipped,
// and a draw can even be another word that really is a neighbor.
export function pass(m, list, { k, rate, table, rand }) {
  for (const i of shuffle(list.length, rand)) {
    const [w, c] = list[i];
    const randoms = [];
    for (let n = 0; n < k; n++) {
      const r = draw(table, rand);
      if (r !== c) randoms.push(r);
    }
    nudge(m, w, c, randoms, rate);
  }
}

// How alike two words are: the cosine of the angle between their
// arrows. 1 = same direction, 0 = square on, −1 = opposite. Length
// doesn't count. A word still at the very middle has no direction.
export function cosine(a, b) {
  const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]);
  return la && lb ? dot(a, b) / (la * lb) : null;
}

// A word's nearest neighbors on the map, most alike first.
export function nearest(m, w, n, skip = () => false) {
  return m.word
    .map((v, i) => ({ i, sim: cosine(m.word[w], v) }))
    .filter((x) => x.i !== w && x.sim !== null && !skip(x.i))
    .sort((a, b) => b.sim - a.sim)
    .slice(0, n);
}
```

## The science, briefly

- Skip-gram (Mikolov, Chen, Corrado & Dean 2013a, arXiv:1301.3781, with CBOW) predicts the words around each word. Negative sampling came in a second paper (Mikolov, Sutskever, Chen, Corrado & Dean 2013b, NIPS 26), as a simplified variant of noise contrastive estimation; that paper also added subsampling of frequent words and phrases, and won the NeurIPS 2023 Test of Time Award. 2013a used a hierarchical softmax and doesn't mention negative sampling.
- The objective for one real pair: log σ(v'_c · v_w) + Σ over k random words of log σ(−v'_n · v_w). The 2013b paper found k = 5–20 useful for small datasets and drew random words by count^(3/4).
- Levy & Goldberg (2014) showed SGNS implicitly factorizes a word–context matrix of PMI shifted by log k, assuming plain unigram noise and enough dimensions for exact reconstruction; this toy (2D, count^(3/4), skipped collisions) only approximates that. Aggarwal §3.6.3 is titled "Word2vec (SGNS) is Logistic Matrix Factorization".
- Each nudge updates each company vector as it is visited and the word vector once at the end, as the original word2vec C code does; up to k draws, skipping one that hits the true context.
- Rotating (or reflecting) every word and company vector leaves every dot product, so the loss, unchanged: axes carry no fixed meaning (cf. Hamilton, Leskovec & Jurafsky 2016, who align separate runs by orthogonal Procrustes).
- Real vectors are big: Google's released word2vec vectors are 300-dimensional for 3 million words and phrases, trained on about 100 billion words of Google News. Pictures of them are 2D projections; this toy trains 2D vectors directly so nothing is projected.
- The idea is older than the code: Harris (1954) wrote that "difference of meaning correlates with difference of distribution"; Firth (1957, p. 11): "You shall know a word by the company it keeps!"
- On a tiny corpus, nearest neighbors are unstable and depend on the random seed (Antoniak & Mimno 2018).
- "King − man + woman ≈ queen" (Mikolov, Yih & Zweig 2013, with RNN language-model vectors) is "close to", and the usual analogy code excludes the input words; allowed, the answer is often "king" (Nissim, van Noord & van der Goot 2020).

## Sources

- Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.6 Text Embedding with Word2vec; §3.6.2 skip-gram; §3.6.3 SGNS as logistic matrix factorization).
- Mikolov, Chen, Corrado & Dean 2013a, arXiv:1301.3781; Mikolov, Sutskever, Chen, Corrado & Dean 2013b, NIPS 26, arXiv:1310.4546.
- Levy & Goldberg 2014, NIPS 27, https://papers.nips.cc/paper_files/paper/2014/file/b78666971ceae55a8e87efb7cbfd9ad4-Paper.pdf
- Harris 1954, Word 10(2–3):146–162, doi:10.1080/00437956.1954.11659520; Firth 1957, A Synopsis of Linguistic Theory 1930–1955, Studies in Linguistic Analysis, p. 11.
- Antoniak & Mimno 2018, TACL 6:107–119, https://aclanthology.org/Q18-1008/; Hamilton, Leskovec & Jurafsky 2016, ACL, https://aclanthology.org/P16-1141/
- Bolukbasi et al. 2016, NIPS 29; Caliskan, Bryson & Narayanan 2017, Science 356:183–186, doi:10.1126/science.aal4230; Nissim, van Noord & van der Goot 2020, Computational Linguistics 46(2):487–497, doi:10.1162/coli_a_00379.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.5-12.1-12.2-facts.md

