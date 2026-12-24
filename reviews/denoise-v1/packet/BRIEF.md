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
All toys › Chapter 5: Learning the lesson, not the answers

Toy 5.8 · Aggarwal §5.10.2

Clean Up the Picture

Your goal: smudge a handwritten digit, and see if the cleaner can clean it up.

The cleaner is a denoising autoencoder: a small network that learned what clean handwriting looks like by fixing thousands of smudged digits. Press Start and scribble on the digit. Later you'll catch it rescuing digits, redrawing them, and turning a heart into something like a digit.

Start
Playing together? One of you smudges; the other guesses what the cleaner will make of it, and what the digit reader will say. Then swap.

SMUDGED, THEN CLEANED
smudged
→
cleaned

A real 3 by a stranger, smudged. The digit reader reads the smudged one as 3 and the cleaned one as 3.

Your picture · smudge it
→
Cleaned · by the cleaner
Pen
Eraser
Specks
Rub out
Scribble
Undo
Original
Empty pad

Draw something, or put a stranger's digit on the pad.

Find:
rescue
·
fool it
·
doodle
·
0 of 3

To draw with the keyboard: arrow keys move the pen, Shift with an arrow moves four squares, Space or Enter puts the pen down or lifts it, Escape lifts it. Specks, Rub out and Scribble smudge the picture at random; Original puts the stranger's digit back. After each change, what the digit reader reads is read out.

Step 6 of 7 · Siggy says

Something that isn't a digit

Digits are all it knows. So what happens to a heart, or a little house? It can't say “that's not a digit”. It pulls whatever you draw toward the nearest thing it knows how to draw.

Draw a heart, a face or a house on the empty pad. Below, see how far your drawing is from the closest real digit it learned from, and how far the cleaned one is.

Back
Skip to free play
Next
STRANGERS' DIGITS · by 13 people the cleaner never saw (held-out)
0
1
2
3
4
5
6
7
8
9

Each button holds two real digits; press it again for the other. Clean again puts the cleaned picture back on the pad to clean once more.

WHAT IT CHANGED · cleaned minus yours
Fig. 2. Orange: ink the cleaner added. Lilac: ink it took away. It added ink to 44 squares and took ink away from 0 (counting changes of more than half a square).
THE CLOSEST REAL DIGIT · from the digits it learned from
Fig. 3. Draw something first. “Squares different” rounds both pictures to ink or paper and counts where they disagree.

Start the tour again

Try this

Rescue it, fool it, make one up.

Three things to find. Each checks itself, here and in the tracker under the pictures, once you've changed the picture yourself, with the cleaner trained on smudges.

1

Rescue a digit

Smudge a stranger's digit until the reader reads your picture wrong, while the cleaned picture is read right.

·

2

Fool the cleaner

Smudge a stranger's digit so the cleaned picture is read as a different digit.

·

3

Turn a doodle into a digit

On an empty pad, draw something that isn't a digit, so the cleaned picture is at least 10 squares closer to a real digit than your drawing.

·

0 of 3 found so far.

More to try
Draw a heart and press Clean again three or four times. Does it keep changing, or settle on a shape?
Put a stranger's digit on the pad and press Original, unsmudged. Does the cleaner leave it alone?
Rub out the whole bottom half of a digit. Can the cleaner guess the rest? Try a 4, then a 9.
Press Specks five times. When does the cleaner give up?
Switch to the twin that never saw a smudge and press Specks. Who copies the specks?

What just happened

A network that learned what clean looks like.

Nobody told the cleaner what a smudge is. It was shown thousands of smudged digits and asked, every time, for the clean digit back, so it learned the one thing that stays the same: what handwritten digits look like. Show it a smudged one and it redraws a digit that fits what it sees.

That makes it useful, and opinionated. On 1,797 digits by 13 people it never saw, each with a mix of smudges, the digit reader read 77.5% of the smudged digits right and 86.4% of the cleaned ones. But it redraws even clean digits, and it pulls anything you give it, a heart or a house, toward the nearest digit-like shape it knows.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
your smudged picture	x̃	the corrupted input
the original digit	x	the clean target
specks, rub-outs, stray strokes	x̃ ~ q(x̃ | x)	the corruption process (salt-and-pepper, masking, and more)
squeeze	h = ReLU(W x̃ + b₁)	the encoder, and the code h
rebuild	y = σ(Wᵀ h + b₂)	the decoder (here with tied weights)
the cleaner		a denoising autoencoder
the twin		an ordinary autoencoder
pulled toward digits		projected back toward the data manifold

The science below · optional

For the curious: how it learned, and what it can't promise.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The cleaner, in symbols

A picture x̃ is 256 squares, each 0 to 1. The cleaner computes

h = ReLU(W x̃ + b₁)   (64 hidden units)
y = σ(Wᵀ h + b₂)   (256 squares of ink, 0 to 1)

with one matrix W of 64 × 256 links used both to squeeze and, read the other way, to rebuild. With its two sets of biases that's 16,704 numbers. It was trained to make y close to the clean digit x, scored by cross-entropy, square by square, while it only ever saw a smudged copy x̃ of x.

How it learned, and how we tested it

Its lessons were the 3,823 training digits of the UCI handwritten-digits set, written by 30 people, shrunk from 32 by 32 to 16 by 16 squares of grey. Every round, each digit got a fresh smudge: some squares set to paper or full ink at random (specks), one or two strokes rubbed out, one or two stray pen strokes, or a mix. It studied for 120 rounds (Adam, 64 digits at a time). We tried 32, 64 and 128 hidden units on a slice of the training writers' digits and kept 64, the smallest within 3% of the best.

Then we tested it on the 1,797 digits by 13 other people, smudged with a fixed seed, using the rounded weights your browser runs. A note for the record: our first version (different hidden units, separate rebuilding links) also printed these test numbers before we settled the recipe on the training writers' slice, so the strangers' digits were seen once in development.

SMUDGE	READER RIGHT: SMUDGED → CLEANED (TWIN)	SQUARES WRONG: SMUDGED → CLEANED (TWIN)
Specks (salt and pepper)	93.6% → 95.2% (94.7%)	19.2 → 14.7 (18.6)
Rubbed-out strokes	79.5% → 88.0% (78.2%)	15.6 → 17.6 (21.9)
Stray pen strokes	87.1% → 92.2% (87.4%)	9.8 → 14.9 (17.1)
A mix of them	77.5% → 86.4% (76.9%)	27.4 → 20.2 (28.1)

The reader reads 96.8% of the unsmudged digits right. Notice the rub-outs and the stray strokes: after cleaning, more squares differ from the original than before, yet the reader reads far more of them right. The cleaner doesn't put back the exact ink you rubbed out; it redraws a tidy digit, about 12 squares different from the original even when nothing was smudged. Tidier, not truer.

Why it pulls things toward digits

Pascal Vincent and colleagues described it in 2008 with a picture: real digits lie close to a thin “manifold”, a surface in the space of all possible pictures, and “the corrupted examples will be much more likely to be outside and farther from the manifold than the uncorrupted ones.” Learning to undo the smudges, the network learns to “project them back” onto it. Guillaume Alain and Yoshua Bengio later showed that, for small amounts of a certain kind of noise and a well-trained network, the change the cleaner makes points toward where digits are likelier; they also warned that far from the training examples it can behave in “undesirable” ways.

A heart is far from every digit. We drew six things that aren't digits and measured how many squares each is from the closest of 1,000 real digits the cleaner learned from, before and after cleaning:

heart: 60 → 43 squares (closest after cleaning: a 9)
smiley face: 48 → 21 squares (closest after cleaning: a 0)
cat face: 83 → 41 squares (closest after cleaning: a 3)
house: 67 → 37 squares (closest after cleaning: a 6)
star: 53 → 32 squares (closest after cleaning: a 1)
letter A: 53 → 27 squares (closest after cleaning: a 4)

Every one moved toward a digit. Which digit, and how cleanly, it doesn't promise.

Fixing, not copying

The twin is the same network trained on the same digits to copy them, never shown a smudge: an ordinary autoencoder, like Toy 3.3's but with a bend in it. Given smudged digits, it mostly copies the smudges too: with a mix of smudges, the reader reads 76.9% of its pictures right, about the same as the 77.5% for the smudged pictures themselves. Vincent and colleagues' idea was that asking a network to undo damage makes it learn more useful features than asking it to copy. They used one kind of damage: “a fixed number νd of components are chosen at random, and their value is forced to 0”; specks and other noises came later.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. De-noising autoencoders are §5.10.2; autoencoders first appear in §3.4. (The 1st edition numbers this 4.10.2.)
P. Vincent, H. Larochelle, Y. Bengio and P.-A. Manzagol, “Extracting and composing robust features with denoising autoencoders,” ICML 2008, pp. 1096–1103, doi:10.1145/1390156.1390294.
P. Vincent, H. Larochelle, I. Lajoie, Y. Bengio and P.-A. Manzagol, “Stacked denoising autoencoders,” Journal of Machine Learning Research 11 (2010): 3371–3408, jmlr.org.
G. Alain and Y. Bengio, “What regularized auto-encoders learn from the data-generating distribution,” Journal of Machine Learning Research 15 (2014): 3743–3773, jmlr.org.
E. Alpaydin and C. Kaynak, “Optical Recognition of Handwritten Digits” [dataset], UCI (1998), doi:10.24432/C50P49, CC BY 4.0.
The fact packet behind this page: research/toy-7.1-7.2-5.8-facts.md; the training script: tools/train-denoise.py.

Peek at the code

The whole cleaner, in 34 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. The 16,704 numbers it learned sit beside it in cleaner-weights.json; a test checks it gives the same answers as the Python that trained it, on strangers' smudged digits. You don't need any of it to play.

Show the code
// cleaner.js: the cleaner behind "Clean Up the Picture", a
// denoising autoencoder. This is the real code the toy runs,
// shown as it is. No libraries. The 16,704 numbers it learned
// are in cleaner-weights.json.

import weights from "./cleaner-weights.json";

const relu = (z) => Math.max(0, z);
const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// Clean a picture: 256 squares (16 by 16), each from 0
// (paper) to 1 (full ink).
export function clean(x, net = weights) {
  if (x.length !== 256) throw new Error("It needs 256 squares");
  const { W, b1, b2 } = net;

  // Squeeze: 64 hidden units. Each is a weighted sum of all
  // 256 squares, plus a bias, then ReLU (below zero is 0).
  const hidden = W.map((w, j) => {
    let z = b1[j];
    for (let i = 0; i < 256; i++) z += w[i] * x[i];
    return relu(z);
  });

  // Rebuild: each square adds up the hidden units through the
  // same links, read the other way, plus its own bias. The
  // sigmoid turns that into ink, 0 to 1.
  const cleaned = b2.map((b, i) => {
    let z = b;
    for (let j = 0; j < hidden.length; j++) z += hidden[j] * W[j][i];
    return sigmoid(z);
  });
  return { hidden, cleaned };
}

Fig. 4. cleaner.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1987

The cleaner started out as a memory.

In 1987, in Paris, Yann LeCun's doctoral thesis and a paper by Patrick Gallinari, LeCun, Sylvie Thiria and Françoise Fogelman-Soulié, “Mémoires associatives distribuées” (distributed associative memories), trained networks by backpropagation to fix damaged patterns. They were built, Vincent and colleagues later wrote, “as an alternative method to learn an (auto-)associative memory similar to how Hopfield Networks … were understood,” on patterns with a fraction of their bits flipped at random. That's Toy 7.1's job, learned a different way.

Twenty-one years later, Pascal Vincent, Hugo Larochelle, Yoshua Bengio and Pierre-Antoine Manzagol gave the idea its name, the denoising autoencoder, and a new purpose. They weren't after a better picture cleaner; their “objective however is fundamentally different from that of developing a competitive image denoising algorithm.” They wanted a network to learn good features by learning to repair: “robust to partial corruption of the input pattern.”

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/denoise/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 5 · Teaching Deep Learners to Generalize

5.1
Too Good to Be True
5.2
Hide Some Answers
5.3
Judging a Model
5.4
Shrink the Weights
5.5
Practice with Missing Whiskers
5.6
Ask the Whole Litter
coming
5.7
Know When to Stop
coming
5.8
Clean Up the Picture
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Clean Up the Picture · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/denoise/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.8, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/denoise (MIT).

## The learner's goal

Smudge a handwritten digit and see if the cleaner can clean it up. The cleaner is a denoising autoencoder (256 squares, 16 by 16, squeezed into 64 hidden units and rebuilt through the same links) trained on smudged digits to give back the clean ones. The challenge: rescue a digit (the reader misreads your smudged picture but reads the cleaned one right), fool the cleaner (the cleaned picture reads as a different digit), and turn a doodle into a digit (on an empty pad, the cleaned picture is at least 10 squares closer to a real digit than the drawing).

## How to help

- Ask before telling. "What do you think it will do with a stroke right across the middle?" works better than an explanation.
- Hints if stuck: on the challenge's 3, a line down its left side makes the reader see an 8 (try the cleaner); a line down the right side of a stranger's 5 gets cleaned into a 9.
- The honest numbers: with a mix of smudges on 1,797 digits by 13 strangers, the reader read 77.5% of smudged digits right and 86.4% of cleaned ones. With rub-outs, more squares differ from the original after cleaning (15.6 to 17.6) though far more are read right (79.5% to 88.0%): it redraws a tidy digit rather than restoring the original.
- The twin ("never shown a smudge") is the same network trained to copy; it mostly copies smudges too. That contrast is the point of denoising.
- Use their words: smudge, squeeze, rebuild, cleaner, twin; the textbook words are corruption, encoder, decoder, denoising autoencoder, ordinary autoencoder, data manifold.

## What the toy shows

A denoising autoencoder learns what a clean picture looks like by fixing smudged ones.

### The guided tour (what Siggy says, step by step)

1. **Spoil a digit.** This 3 was written by someone the cleaner never met. The cleaner is a small network that learned what clean handwriting looks like by fixing thousands of smudged digits. Mess this one up, and let's see what it makes of the mess.
   *Try it:* Scribble on the 3 with the pen, rub bits out with the eraser, or press Specks. Watch the cleaned picture on the right, and what the digit reader makes of each.
2. **How it learned.** Its lessons were 3,823 digits written by 30 people. Every round, each one was smudged afresh, with specks, rubbed-out strokes or stray pen strokes, and the cleaner was asked for the clean digit back. The digits on these buttons come from 13 other people it never saw.
   *Try it:* Try a few strangers' digits from the buttons and smudge each one. Does the reader read the cleaned one right more often than the smudged one?
3. **Squeeze, then rebuild.** Inside, 256 squares are squeezed into 64 hidden units, and then the picture is rebuilt from those 64, through the very same links read the other way. Like the autoencoder in Toy 3.3, except this one was never asked to copy. It was asked to fix.
   *Try it:* Smudge the digit and watch the tiles: each is one hidden unit's links, and the ones lit up are what the cleaner is using to rebuild your picture.
4. **It redraws, it doesn't restore.** Here's something sneaky. The cleaner doesn't know what your digit looked like before you smudged it. It draws its best guess of a tidy digit. Even an unsmudged digit gets redrawn: on the strangers' digits, it changed about 12 squares of each, on average. Sometimes that's more readable than the original, sometimes not.
   *Try it:* Press Original to take your smudges off, and look at the difference map: orange where the cleaner added ink, lilac where it took ink away.
5. **What if it had never seen a smudge?** Here's a twin: the same network, the same digits, but trained to copy clean digits and never shown a smudge. Switch to it. A copier is happy to copy your smudges too.
   *Try it:* Smudge the digit, then switch between the two cleaners. Which one gets rid of the mess?
6. **Something that isn't a digit.** Digits are all it knows. So what happens to a heart, or a little house? It can't say “that's not a digit”. It pulls whatever you draw toward the nearest thing it knows how to draw.
   *Try it:* Draw a heart, a face or a house on the empty pad. Below, see how far your drawing is from the closest real digit it learned from, and how far the cleaned one is.
7. **Your turn.** Three things to find. Rescue a digit: smudge it until the reader gets it wrong, and the cleaned one right. Fool the cleaner: smudge a digit so it cleans it into a different digit. And turn a doodle into a digit: draw something on an empty pad that the cleaner moves at least 10 squares closer to a real digit.
   *Try it:* The tracker under the pictures ticks each one. Stuck? Rub out the bottom stroke of this 2 with the eraser. Or press the 5 button and draw a line down the right side of that 5.

### The world

Pictures are 16 by 16 squares of grey (0 paper to 1 ink). Strangers' digits: two of each digit by the 13 writers the cleaner never saw (UCI optdigits test set, shrunk from 32 by 32). Tools: Pen, Eraser, Specks (15% of squares set to paper or ink), Rub out (two eraser strokes), Scribble (two pen strokes), Undo, Original (the stranger's digit unsmudged), Empty pad, Clean again (put the cleaned picture back on the pad). Panels: strangers' digits, the 64 hidden units' links (lit when on), what it changed (cleaned minus yours), which cleaner, and the closest of 1,000 real training digits to the cleaned picture. Under the pictures: what Toy 1.9's digit reader reads for yours and the cleaned one, and squares wrong from the original or distance to the closest real digit.

### What the glow means

A hidden-unit tile glows when that unit is on (its total above zero) for the current picture. In the difference map, orange is ink the cleaner added and lilac ink it took away.

## The code the toy runs (exactly)

```js
// cleaner.js: the cleaner behind "Clean Up the Picture", a
// denoising autoencoder. This is the real code the toy runs,
// shown as it is. No libraries. The 16,704 numbers it learned
// are in cleaner-weights.json.

import weights from "./cleaner-weights.json";

const relu = (z) => Math.max(0, z);
const sigmoid = (z) => 1 / (1 + Math.exp(-z));

// Clean a picture: 256 squares (16 by 16), each from 0
// (paper) to 1 (full ink).
export function clean(x, net = weights) {
  if (x.length !== 256) throw new Error("It needs 256 squares");
  const { W, b1, b2 } = net;

  // Squeeze: 64 hidden units. Each is a weighted sum of all
  // 256 squares, plus a bias, then ReLU (below zero is 0).
  const hidden = W.map((w, j) => {
    let z = b1[j];
    for (let i = 0; i < 256; i++) z += w[i] * x[i];
    return relu(z);
  });

  // Rebuild: each square adds up the hidden units through the
  // same links, read the other way, plus its own bias. The
  // sigmoid turns that into ink, 0 to 1.
  const cleaned = b2.map((b, i) => {
    let z = b;
    for (let j = 0; j < hidden.length; j++) z += hidden[j] * W[j][i];
    return sigmoid(z);
  });
  return { hidden, cleaned };
}
```

## The science, briefly

- h = ReLU(W x̃ + b1), y = σ(Wᵀ h + b2), W of 64 × 256 (tied weights), 16,704 numbers, trained by cross-entropy between y and the clean digit x, with x̃ a fresh smudge of x every round (120 rounds, Adam). Hidden size chosen on a validation slice of the training writers (32, 64, 128 tried).
- Held-out (1,797 digits, 13 writers): the unsmudged digits are read right 96.8% of the time; the cleaner changes about 12 squares of an unsmudged digit on average.
- Vincent et al. (2008) used masking noise (a fixed number of inputs set to 0) and the manifold picture: corrupted points lie farther from where data live, and the DAE learns to project them back. Alain & Bengio (2014): for small Gaussian noise and a well-fitted model, r(x) − x points toward higher data density; far from the training data there are no promises.
- History: LeCun (1987) and Gallinari, LeCun, Thiria & Fogelman-Soulié (1987) trained backprop networks to fix corrupted binary patterns as an associative memory, like Hopfield networks; Vincent et al. (2008) named the denoising autoencoder and used denoising to learn features.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.10.2 de-noising autoencoders; §3.4 autoencoders).
- Vincent, Larochelle, Bengio & Manzagol 2008, ICML, doi:10.1145/1390156.1390294; Vincent et al. 2010, JMLR 11:3371–3408.
- Alain & Bengio 2014, JMLR 15:3743–3773.
- UCI Optical Recognition of Handwritten Digits, doi:10.24432/C50P49 (CC BY 4.0).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-7.1-7.2-5.8-facts.md

