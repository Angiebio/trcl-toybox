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
All toys › Chapter 1: One neuron, then a few

Toy 1.9 · Aggarwal §1.7.1

Draw a Digit

Your goal: draw every digit, 0 to 9, so the reader reads it right.

The reader is a tiny neural network that learned from other people's handwriting. On the way you'll see the 64 numbers it actually looks at, and where its guesses come from.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

DRAW EACH DIGIT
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
SO THE READER READS IT RIGHT

These ten are real, from the forms it was tested on. Yours will look different, and that's the point.

what it sees

Reads it as
?
draw a digit

Pen
Eraser
Undo
Clear
Your digit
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
0 of 10

To draw with the keyboard: arrow keys move the pen, Shift with an arrow moves four squares, Space or Enter puts the pen down or lifts it, Escape lifts it. You can also put a stranger's real digit on the pad with the example buttons, and hear what the reader reads after each stroke.

Step 6 of 7 · Siggy says

Inside the reader

Between the 64 squares and the ten shares sit 32 hidden neurons. Each is a neuron like me in Toy 1.1, but with 64 clues instead of three. Each little square shows what one looks for: orange where ink pulls it up, lilac where ink holds it back. They don't look like digits at all!

Draw a 0, then a 1, and watch which neurons light up. One never lights up, whatever you draw. Can you find it?

That quiet one went dark during training and can't come back. Toy 4.4, Dying ReLUs, is about exactly that.

Back
Skip to free play
Next
ITS GUESSES · ten shares that add to 100% (softmax)
0
–
1
–
2
–
3
–
4
–
5
–
6
–
7
–
8
–
9
–

The biggest share is its guess. A share is a score for how well your ink matches each digit, not the chance it's right.

WHAT IT SEES · 64 numbers, one per block (the inputs, x)
Fig. 1. The ink in each 4-by-4 block of the pad, counted: 0 is empty paper, 16 is a block full of ink. The reader gets these 64 numbers and nothing else.
STRANGERS' DIGITS · from people it never saw (the test set)

Put a real one on the pad:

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
One it gets wrong
SIZE AND CENTER · how the forms were tidied (preprocessing)
Size and center my drawing first
Fig. 2. What the 64 numbers are counted from. On: your drawing is redrawn with a standard pen, stretched to fill a 20-by-32 box, and centered. The dashed green box on the pad is the part that gets stretched.
INSIDE · 32 hidden neurons (the hidden layer, h)
Fig. 3. Each square is one hidden neuron's 64 pulls (its weights), laid out like the 8-by-8 grid: orange where ink pulls it up, lilac where ink holds it back. A neuron glows when its total is above zero for your drawing. Draw something to light them up.

Start the tour again

Try this

Draw all ten, read right.

Pick a digit, draw it on the pad, and lift your finger. If the reader reads it as the digit you picked, it gets a tick here and in the tracker under the pad. Strangers' example digits don't count: it has to be your own drawing.

0

The digit 0

not drawn yet

Draw this one

·

1

The digit 1

not drawn yet

Draw this one

·

2

The digit 2

not drawn yet

Draw this one

·

3

The digit 3

not drawn yet

Draw this one

·

4

The digit 4

not drawn yet

Draw this one

·

5

The digit 5

not drawn yet

Draw this one

·

6

The digit 6

not drawn yet

Draw this one

·

7

The digit 7

not drawn yet

Draw this one

·

8

The digit 8

not drawn yet

Draw this one

·

9

The digit 9

not drawn yet

Draw this one

·

0 of 10 read right so far.

Catch the reader out · 0 of 3

Find three of its mistakes.

Pick a digit, draw it so you'd read it as that digit, and get the reader to read it as a different one. Then press “Pin this mistake” under the pad. With strangers' handwriting, its most common mistakes were an 8 read as a 1 (7 times), a 7 read as a 9 (6 times), and an 8 read as a 9 (6 times).

None pinned yet.

More to try
Draw a cat, or a heart. The reader has no “none of these” answer, so it shares out all 100% among the digits anyway. Which digit wins?
Switch sizing off and draw a tiny digit in a corner. Then draw the same digit big and centered, still with sizing off.
Draw a 7 with a line through the middle, then one without. Draw a 4 open at the top, then closed. Does the reader care?
Draw a digit, then rub bits out with the eraser until the reader changes its mind. How little ink does it need?
Lean a digit far over to one side. Our sizing doesn't straighten slanted writing (the science below says why that matters).
Playing together? One of you draws, the other guesses what the reader will say before the shares appear.

What just happened

You wrote for a machine.

Your drawing was tidied the way the reader's lessons were (stretched to one size, centered, strokes evened out), squinted down to 64 numbers, passed through 32 hidden neurons, and turned into ten shares. Each hidden neuron is a Toy 1.1 neuron with 64 clues: a weighted sum, a bias, and an activation (here ReLU, which passes positive totals and turns negative ones into zero). The biggest share is its guess.

Nobody wrote rules for what a 7 looks like. The reader's 2,410 numbers were tuned by training on 3,823 examples until it made few mistakes on them: the job you did by hand with Siggy's sliders in Toy 1.1, done by machine. And the honest test is strangers' handwriting, digits it never saw while it learned. Yours count.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
sizing and centering		preprocessing (normalization)
the 64 squares, 0 to 16	x	the input features (pixel values)
a hidden neuron	hⱼ = max(0, wⱼ·x + bⱼ)	a hidden unit with a ReLU activation
a digit's score	sₖ = vₖ·h + cₖ	an output score (a logit)
the ten shares	softmax(s)	the softmax output
its guess	the biggest share	the predicted class
the digits it learned from	3,823	the training set
strangers' digits	1,797	the held-out test set
how often it reads strangers right	96.8%	test accuracy

The science below · optional

For the curious: the numbers and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The reader, in numbers

The 64 counts are divided by 16, so each is between 0 and 1. Then:

h = max(0, W x + b)   (32 hidden answers)
s = V h + c   (10 scores)
shares = softmax(s)

W holds 32 × 64 pulls and b 32 biases; V holds 10 × 32 and c 10. That's 2,410 numbers in all, learned by scikit-learn's MLPClassifier (the Adam optimizer, with a small penalty on big weights, chosen on a slice of the training digits). Softmax makes the shares: each score s is raised to es, and each result is divided by their total, so the shares are positive and add up to 1.

How well does it read?

It learned from 3,823 digits written by 30 people. We chose its settings using only the training writers' digits, then tested it on 1,797 digits written by other people it never saw. It read 1,739 of them right: 96.8%.

Why strangers? We trained a second copy the same way on 2,880 of the training writers' digits, then tested it on two piles: 943 more digits by those same writers, and the strangers' 1,797. It read 98.6% of its own writers' digits and 96.3% of the strangers'. The dataset's makers called the strangers' score “the actual quality measure.”

For comparison, a reader with no hidden layer at all, drawing straight lines between the digits (softmax regression), read 94.8% of the strangers' digits.

Your drawings are stranger still: a finger on glass instead of a pen on a paper form, by people the reader never met. Expect it to do worse on yours than on the strangers' digits, which at least came from the same kind of form.

Shares are scores, not chances

Ten shares that add up to 100% look like chances, but adding up to 100% doesn't make them so. The reader has no “none of these” answer: draw a heart and it still shares out the whole 100% among the digits. In our tests, a heart drawn on this pad got more than three quarters of the share for a single digit. Researchers found the same with a bigger digit reader: fed random noise, its top share averaged 91%.

On the strangers' digits, its high shares did mean something. When its top share was 90% or more (1,573 of the 1,797 digits), it was right 99.5% of the time. A low top share is a useful warning; a high one isn't a promise, least of all for a drawing unlike anything it learned from.

These aren't the MNIST digits

Aggarwal's §1.7.1 is about MNIST, the famous digit benchmark: 70,000 digits, 60,000 to learn from and 10,000 to test on, each scaled into a 20-by-20 box inside a 28-by-28 frame of grey levels. It was made in 1994 at AT&T Bell Labs by Yann LeCun, Corinna Cortes and Christopher Burges, from digits written by Census Bureau field workers and by high-school students (Rummage's drawer, below, has the story).

This reader learned from a smaller cousin, the “Optical Recognition of Handwritten Digits” set, made by Ethem Alpaydın and Cenk Kaynak at Boğaziçi University in Istanbul (files dated 1995, shared in 1998). It holds 5,620 digits from about forty people (43 by the dataset's documentation, 44 by the authors' paper), and the sources don't say who they were. Each digit is a 32-by-32 black-and-white bitmap, counted down to 8-by-8 the same way the eye on this page does it. The popular scikit-learn library ships its 1,797-digit test set as load_digits; we checked that the two match exactly.

Why the small one? The whole reader is 2,410 numbers, small enough to train in seconds and to run in your browser with code you can read in one sitting.

Why size and center?

The reader only knows digits that were tidied by NIST's form-reading programs, and NIST describes the tidying plainly: “that box is scaled to fit exactly within a 20 by 32 pixel region, and the aspect ratio of the original character is not preserved. The resulting 20 by 32 pixel character is then centered within a 32 by 32 pixel image.” Their program also thinned strokes that were too heavy and thickened ones that were too light, and a later step straightened slanted characters.

Our sizing does its own small version: it redraws your strokes with one standard pen, stretches them to fill the 20-by-32 box and centers them, then thins or thickens the lines until the share of ink matches the range nearly all the forms fall in. Two differences: it won't stretch a very thin drawing sideways more than twice as much as up and down, so a plain 1 stays a 1, and it doesn't straighten slant. (The sources don't say whether the forms behind this dataset were straightened.)

With sizing off, the reader gets your drawing as it sits. A small digit in a corner looks like nothing it has ever seen: in our tests, small digits drawn in the top-left corner were nearly all read as 5. Nothing about a 5 is in the corner; the reader is just lost.

The quiet neuron

One hidden neuron never lights up: the last square in the top row of Fig. 3. Its bias is −0.149 and its 64 pulls are all tiny (none bigger than 0.00012). Even with every square full of ink, its total would be at most −0.1489, below zero, so ReLU keeps its answer at 0 for any drawing at all.

At some point in training its total fell below zero for every digit. After that it got no signal to change (a ReLU neuron at zero passes nothing back), and the small penalty on big weights slowly shrank its pulls to almost nothing. The reader does fine with the other 31. Toy 4.4, Dying ReLUs, is about this.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. MNIST is §1.7.1, softmax §1.3.2, multilayer networks §1.4, and judging a model on new data §5.3. (The 1st edition numbers these differently.)
E. Alpaydin and C. Kaynak, “Optical Recognition of Handwritten Digits” [dataset], UCI Machine Learning Repository (1998), doi:10.24432/C50P49, CC BY 4.0. And their paper, “Cascading classifiers,” Kybernetika 34, no. 4 (1998): 369–374, hdl:10338.dmlcz/135217.
M. D. Garris and colleagues, NIST Form-Based Handprint Recognition System, NISTIR 5469 (1994), doi:10.6028/NIST.IR.5469. The sizing and stroke steps, p. 35.
Yann LeCun, Léon Bottou, Yoshua Bengio and Patrick Haffner, “Gradient-based learning applied to document recognition,” Proceedings of the IEEE 86, no. 11 (1998): 2278–2324, doi:10.1109/5.726791. MNIST, and a check reader built on it.
Léon Bottou and colleagues, “Comparison of classifier methods: a case study in handwritten digit recognition,” ICPR 1994, doi:10.1109/ICPR.1994.576879. The first paper to use MNIST, and to call it “Modified NIST”.
R. A. Wilkinson and colleagues, The First Census Optical Character Recognition System Conference, NISTIR 4912 (1992), doi:10.6028/NIST.IR.4912.
Chhavi Yadav and Léon Bottou, “Cold Case: The Lost MNIST Digits,” NeurIPS 2019, arXiv:1905.10498. Traces every MNIST digit back to its writer.
Dan Hendrycks and Kevin Gimpel, “A baseline for detecting misclassified and out-of-distribution examples in neural networks,” ICLR 2017, arXiv:1610.02136. High shares on things that aren't digits.
The fact packet behind this page: research/toy-1.9-facts.md; the training script: tools/train-digits.py.

Peek at the code

The whole reader, in 38 lines.

These are the exact files the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. The 2,410 numbers it learned sit beside it in reader-weights.json. You don't need any of it to play.

Show the reader
// reader.js: the digit reader behind "Draw a Digit".
// This is the real code the toy runs, shown as it is. No libraries.
// The 2,410 numbers it learned are in reader-weights.json.

import weights from "./reader-weights.json";

const relu = (z) => Math.max(0, z);
const dot = (w, x) => w.reduce((sum, wi, i) => sum + wi * x[i], 0);

// Softmax turns ten scores into ten shares that add up to 1.
// (Subtracting the biggest score first changes nothing but
// keeps Math.exp from overflowing.)
export function softmax(scores) {
  const top = Math.max(...scores);
  const e = scores.map((s) => Math.exp(s - top));
  const total = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / total);
}

// Read 64 ink counts (8 rows of 8, each 0 to 16).
export function read(counts, net = weights) {
  if (counts.length !== 64) throw new Error("It needs 64 counts");
  const [hidden, out] = net.layers;

  // 0..16 becomes 0..1
  const x = counts.map((c) => c / 16);

  // 32 hidden neurons. Each is a Toy 1.1 neuron with 64 clues:
  // a weighted sum of every square, plus a bias, then ReLU.
  const h = hidden.W.map((w, j) => relu(dot(w, x) + hidden.b[j]));

  // One score per digit: a weighted sum of the 32 hidden answers.
  const scores = out.W.map((w, k) => dot(w, h) + out.b[k]);

  const shares = softmax(scores);
  const guess = shares.indexOf(Math.max(...shares));
  return { x, hidden: h, scores, shares, guess };
}

Fig. 4. reader.js, imported into this page from the same file the bench uses.
Show the eye (36 lines)
// eye.js: how your drawing becomes the 64 numbers the reader sees.
// This is the real code the toy runs, shown as it is.

import { standardize } from "../../widgets/pixels/strokes.js";
import { blockSum } from "../../widgets/pixels/resample.js";

// The pad's pen and eraser, measured in squares of the
// 32-by-32 grid: a fat pen, because the scanned digits the
// reader learned from have fat strokes.
export const PEN = { radius: 2.5, soft: 1 };
export const ERASER = { radius: 3, soft: 1 };

// pad: what's on the drawing pad (its grid, strokes, base).
// fit: size and center the drawing first?
export function see(pad, fit = true) {
  // A digit from the forms was already sized by NIST's
  // programs, so it goes straight through. So does your
  // drawing, as it sits, when "size and center" is off.
  let sized = pad.grid;
  if (fit && !pad.base) {
    // Redraw your strokes at one standard height with this
    // same pen, stretch them to fill a 20-by-32 box in the
    // middle, and thin or thicken the lines to match the forms.
    sized = standardize(pad.strokes, pad.grid, {
      padPen: PEN,
      padEraser: ERASER,
      pen: PEN,
    }).grid;
  }

  // Squint: add up the ink in each 4-by-4 block of squares.
  // 32 by 32 becomes 8 by 8, each a whole number, 0 to 16.
  const blocks = blockSum(sized, 4);
  const counts = Array.from(blocks.v, (v) => Math.round(v));
  return { sized, counts };
}

Fig. 5. eye.js: how your drawing becomes the 64 numbers. The sizing and counting it calls live in the toy box's pixel widget, src/widgets/pixels/.

From Rummage's history drawer · 1992

The digits that came from two kinds of writers.

In 1992 the U.S. Census Bureau and NIST, the national standards lab, invited companies and labs to test their handwriting readers. The digits to learn from were written on forms by Census Bureau field workers during the 1990 census. The test digits were written by high-school students in Bethesda, Maryland, as a short exercise in class. Twenty-six of them sent in results, and most said the students' digits seemed different and harder.

NIST checked. A reader trained only on the Census workers' digits made about four times as many mistakes on the students' digits as on more Census digits (6.8% against 1.7%). NIST offered two possible reasons, not one: the Census workers may simply have been more motivated, and a different program had cut the characters out of their forms.

Two years later, at AT&T Bell Labs in New Jersey, Yann LeCun, Corinna Cortes and Christopher Burges mixed the two kinds of writers together, so the digits to learn from and the digits to test on would be alike. They called it Modified NIST: MNIST, the dataset in Aggarwal's §1.7.1. It's the lesson this toy keeps finding too: a reader does best on handwriting like the handwriting it learned from.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/digits/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 1 · An Introduction to Neural Networks

1.1
To Pounce or Not to Pounce
1.2
Siggy's Perceptron
coming
1.3
Why Bias?
coming
1.4
Pick Your Activation
coming
1.5
Sharing Out the Certainty
coming
1.6
The Ouch Meter
coming
1.7
Layers of Whiskers
coming
1.8
The XOR Heartbreak
coming
1.9
Draw a Digit
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Draw a Digit · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/digits/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.9, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/digits (MIT).

## The learner's goal

Draw each digit, 0 to 9, on a 32-by-32 drawing pad so that a tiny neural network ("the reader") reads it as the digit the learner picked. A tracker under the pad counts "n of 10". A bonus challenge asks them to catch the reader out: pin three drawings of a digit that the reader reads as a different one.

## How to help

- Ask before telling. "What do you think the reader sees when you draw that small?" works better than an answer.
- When a digit won't read right, point them at the 8-by-8 "what it sees" grid and the shares, not at a recipe. Good nudges: draw bigger, fill the box top to bottom, keep "Size and center" on, close or open loops, try the digit the way they'd write it on a form.
- The reader learned from 30 people's handwriting on paper forms (a dataset made at Boğaziçi University, Istanbul; files dated 1995; who the writers were isn't stated). A learner's finger-drawn digits are unlike those, so some misreadings are the reader's limit, not the learner's mistake. Say so kindly.
- Shares are scores, not chances of being right. They always add to 100% across the ten digits, and there's no "none of these" answer, so a drawing of a cat still gets shared out among the digits.
- Strangers' example digits (the buttons) don't earn ticks: a tick needs the learner's own drawing. Don't suggest loading an example to finish the challenge.
- Use their words. The toy says squares, shares, hidden neurons, pulls; the textbook words are input features, softmax outputs, hidden units, weights. Bring in the textbook words when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Draw a number and watch a tiny network read it, the way the famous MNIST benchmark began.

### The guided tour (what Siggy says, step by step)

1. **A reader for numbers.** Somebody trained a tiny network to read handwritten numbers, and I want to know what it actually sees. I can't hold a pencil with these paws, so you'll have to draw.
   *Try it:* Draw any digit, 0 to 9, big enough to fill the box. Then look beside the pad for what it reads.
2. **It squints.** Whoa. It doesn't look at your drawing, not really. It squints: it adds up the ink in each 4-by-4 block of squares (the darker lines on the pad) and gets 64 numbers, each from 0 to 16. Those 64 numbers are all it knows.
   *Try it:* Draw slowly and watch the 8-by-8 grid fill in. Could you still tell which digit it is from just those 64 squares?
3. **Ten guesses at once.** It never gives just one answer. It gives every digit a share, and the ten shares always add up to 100%. The biggest share is its guess. Like my answer in Toy 1.1, a share is a score for how well your ink matches, not the chance it's right.
   *Try it:* Draw a 3. Then close up its left side with one stroke, turning it into an 8, and watch the shares trade places.
4. **Other people's handwriting.** The reader learned from digits written by 30 people. The ones on these buttons come from people it never saw, and it reads about 97 of every 100 of theirs right. Your handwriting is new to it too. Will it do as well with yours?
   *Try it:* Tap a few example digits. Then try “one it gets wrong”: would you have read it right?
5. **Size matters (to it).** Before the reader learned a thing, every digit on the forms was stretched to the same size and centered. So I quietly do the same to your drawing before it looks. What happens if I don't?
   *Try it:* With “Size and center” off, draw a small 4 in one corner. What does it read? Then switch sizing back on.
6. **Inside the reader.** Between the 64 squares and the ten shares sit 32 hidden neurons. Each is a neuron like me in Toy 1.1, but with 64 clues instead of three. Each little square shows what one looks for: orange where ink pulls it up, lilac where ink holds it back. They don't look like digits at all!
   *Try it:* Draw a 0, then a 1, and watch which neurons light up. One never lights up, whatever you draw. Can you find it?
   *Note:* That quiet one went dark during training and can't come back. Toy 4.4, Dying ReLUs, is about exactly that.
7. **Your turn.** Now the real goal: draw every digit, 0 to 9, so the reader reads it right. Pick a digit under the pad, draw it, and the tracker ticks it off. My guess? Most will be easy, and one or two will be stubborn.
   *Try it:* Pick a digit under the pad, draw it, then pick the next. Ten ticks wins.

### The world

The pad is 32 by 32 squares with a fat pen (radius 2.5 squares). The heavier lines mark 4-by-4 blocks. What the reader gets: the ink in each block added up, an 8-by-8 grid of whole numbers 0 to 16 (64 inputs). With "Size and center" on (the default), the drawing is first redrawn with a standard pen, stretched to fill a 20-by-32 box, centered in 32 by 32, and its strokes thinned or thickened to the training data's range of ink, a small version of what NIST's form software did to the training digits. Off, the drawing goes in as it sits.

The reader: 64 inputs (counts divided by 16) -> 32 hidden ReLU neurons -> 10 scores -> softmax shares. 2,410 learned numbers. Trained on 3,823 digits by 30 writers (UCI optdigits.tra), with its settings chosen from those alone; tested on 1,797 digits by other writers it never saw (optdigits.tes, the same file scikit-learn ships as load_digits): 1,739 right, 96.8%. A copy trained on part of the training writers read 98.6% of those same writers' other digits but 96.3% of strangers'. A straight-line reader (softmax regression, no hidden layer) read 94.8% of strangers' digits.

Its most common mistakes on strangers' digits: 8 read as 1 (7), 7 read as 9 (6), 8 read as 9 (6). One hidden neuron is dead (it can never light up for any drawing).

A reading counts toward the challenge when a stroke ends, the pad holds the learner's own strokes with no example underneath, it has at least 40 squares' worth of ink, a target digit is picked, and the reader's top share is that digit. Mistakes are pinned with a button (target picked, own drawing, top guess different); the bonus goal is 3.

### What the glow means

The pad shows the drawing; the dashed green box on it is what gets stretched when sizing is on. The small 8-by-8 grid beside the pad and Fig. 1 show the 64 counts (darker = more ink; Fig. 1 writes the numbers). Fig. 2 shows the sized 32-by-32 drawing the counts come from. The bars are the ten shares. In Fig. 3, each of 32 tiles shows one hidden neuron's 64 weights as an 8-by-8 picture (orange: ink there pulls the neuron up; lilac: holds it back), and a tile glows when that neuron's total is above zero.

## The code the toy runs (exactly)

```js
// reader.js: the digit reader behind "Draw a Digit".
// This is the real code the toy runs, shown as it is. No libraries.
// The 2,410 numbers it learned are in reader-weights.json.

import weights from "./reader-weights.json";

const relu = (z) => Math.max(0, z);
const dot = (w, x) => w.reduce((sum, wi, i) => sum + wi * x[i], 0);

// Softmax turns ten scores into ten shares that add up to 1.
// (Subtracting the biggest score first changes nothing but
// keeps Math.exp from overflowing.)
export function softmax(scores) {
  const top = Math.max(...scores);
  const e = scores.map((s) => Math.exp(s - top));
  const total = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / total);
}

// Read 64 ink counts (8 rows of 8, each 0 to 16).
export function read(counts, net = weights) {
  if (counts.length !== 64) throw new Error("It needs 64 counts");
  const [hidden, out] = net.layers;

  // 0..16 becomes 0..1
  const x = counts.map((c) => c / 16);

  // 32 hidden neurons. Each is a Toy 1.1 neuron with 64 clues:
  // a weighted sum of every square, plus a bias, then ReLU.
  const h = hidden.W.map((w, j) => relu(dot(w, x) + hidden.b[j]));

  // One score per digit: a weighted sum of the 32 hidden answers.
  const scores = out.W.map((w, k) => dot(w, h) + out.b[k]);

  const shares = softmax(scores);
  const guess = shares.indexOf(Math.max(...shares));
  return { x, hidden: h, scores, shares, guess };
}

// ---- eye.js ----
// eye.js: how your drawing becomes the 64 numbers the reader sees.
// This is the real code the toy runs, shown as it is.

import { standardize } from "../../widgets/pixels/strokes.js";
import { blockSum } from "../../widgets/pixels/resample.js";

// The pad's pen and eraser, measured in squares of the
// 32-by-32 grid: a fat pen, because the scanned digits the
// reader learned from have fat strokes.
export const PEN = { radius: 2.5, soft: 1 };
export const ERASER = { radius: 3, soft: 1 };

// pad: what's on the drawing pad (its grid, strokes, base).
// fit: size and center the drawing first?
export function see(pad, fit = true) {
  // A digit from the forms was already sized by NIST's
  // programs, so it goes straight through. So does your
  // drawing, as it sits, when "size and center" is off.
  let sized = pad.grid;
  if (fit && !pad.base) {
    // Redraw your strokes at one standard height with this
    // same pen, stretch them to fill a 20-by-32 box in the
    // middle, and thin or thicken the lines to match the forms.
    sized = standardize(pad.strokes, pad.grid, {
      padPen: PEN,
      padEraser: ERASER,
      pen: PEN,
    }).grid;
  }

  // Squint: add up the ink in each 4-by-4 block of squares.
  // 32 by 32 becomes 8 by 8, each a whole number, 0 to 16.
  const blocks = blockSum(sized, 4);
  const counts = Array.from(blocks.v, (v) => Math.round(v));
  return { sized, counts };
}
```

## The science, briefly

- h = max(0, W x + b); s = V h + c; shares = softmax(s). W is 32x64, V is 10x32.
- Held-out accuracy on new writers: 96.8% (1739/1797). When its top share was 90% or more (1573 digits) it was right 99.5% of the time; that says nothing about drawings unlike the forms.
- Data: UCI "Optical Recognition of Handwritten Digits" (Alpaydin & Kaynak 1998, doi:10.24432/C50P49, CC BY 4.0): 5,620 digits, 32x32 bitmaps counted in 4x4 blocks to 8x8 integers 0..16. The documentation says 43 writers (30 train, 13 test); the authors' paper says 44 (30 and 14). Who they were isn't stated.
- This is not MNIST. MNIST (Aggarwal 2nd ed. §1.7.1): 60,000 + 10,000 digits, scaled into 20x20 inside 28x28 grey frames, made at AT&T Bell Labs in 1994 by LeCun, Cortes and Burges from NIST digits by Census Bureau field workers and Bethesda high-school students.
- NIST's normalizer (NISTIR 5469): ink box stretched to exactly 20x32, aspect not preserved, centered in 32x32; strokes eroded or dilated; slant removed by shearing. The toy's sizing does a version of the first three, caps sideways stretch at twice the vertical, and doesn't shear.
- Softmax shares are not calibrated chances; with no "none of these" class, non-digits still get high shares (Hendrycks & Gimpel 2017 found a 91% average top share on noise for an MNIST network).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.7.1 MNIST, §1.3.2 softmax, §1.4 multilayer networks, §5.3 generalization).
- Alpaydin & Kaynak, Optical Recognition of Handwritten Digits [dataset], UCI 1998, doi:10.24432/C50P49; Cascading classifiers, Kybernetika 34(4):369-374, 1998, hdl:10338.dmlcz/135217.
- Garris et al., NIST Form-Based Handprint Recognition System, NISTIR 5469, 1994, doi:10.6028/NIST.IR.5469.
- LeCun, Bottou, Bengio & Haffner 1998, doi:10.1109/5.726791; Bottou et al., ICPR 1994, doi:10.1109/ICPR.1994.576879.
- Wilkinson et al., The First Census OCR System Conference, NISTIR 4912, 1992, doi:10.6028/NIST.IR.4912.
- Yadav & Bottou, Cold Case: The Lost MNIST Digits, NeurIPS 2019, arXiv:1905.10498. Hendrycks & Gimpel, ICLR 2017, arXiv:1610.02136.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.9-facts.md ; the training script: https://github.com/Angiebio/trcl-toybox/blob/main/tools/train-digits.py

