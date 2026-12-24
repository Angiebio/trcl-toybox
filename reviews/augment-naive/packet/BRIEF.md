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
All toys › Chapter 9: Networks that see

Toy 9.4 · about 12 minutes · Aggarwal §9.3.4

Same Cat, New Angle

Your goal: help a little reader that learned from centered digits read off-center ones: choose which changes its lessons get, press Teach, and find out which changes teach it wrong answers.

A filter network (Toys 9.1 to 9.3) that learned from 200 tidy, centered digits reads strangers' digits well, until they're nudged a square or two. The usual fix is to teach on changed copies of the lessons. Press Start, see how badly it stumbles, then choose the changes yourself, and find out which ones teach it the truth.

Start
Playing together? Before each Teach, one of you predicts which squares of the grid will light up and what happens to the 6s; the other picks the changes. Then swap.

In the textbook: data augmentation · translation invariance · label-preserving transformations

THE GOAL: READ IT OFF-CENTER, KEEP IT TRUE
a lesson: 7
nudged: still 7
a 6, upside down: 6?

Nudged copies help the reader find a 7 a square or two off-center. But that last copy says “6” and looks like a 9. Which changes keep the label true?

Plain lessons · % right · run 1
16
45
57
48
26
37
74
86
78
42
47
83
92
85
44
40
72
78
58
25
27
37
38
27
8

Outer ring: 35% · as written: 92%

Your recipe · % right · run 1
no changes
16
45
57
48
26
37
74
86
78
42
47
83
92
85
44
40
72
78
58
25
27
37
38
27
8

Outer ring: 35% · as written: 92%

Run 1 · your recipe: no changes.

Found
(the challenge's rules are under Try this)
:
Nudge-proof
Only what it's shown
Six or nine?
0 of 3

Each square: % of 500 strangers' digits read right, nudged that way; darker is more right (green box: as written; orange outline: the square shown up close; a step right in the grid is a nudge one square right, a step down one square down).
90+
80–89
60–79
40–59
under 40

Step 6 of 7 · Siggy says

Keep the label true

A change is only fair if the right answer stays the same. A nudge leaves a 6 a 6. Upside down, a 6 looks like a 9, and a mirrored 3 or 5 is a backwards shape nobody writes. Over 20 runs (the table under “The science below”), Mirror cost 3.5 percentage points on digits as written, Upside down 5.5, and all five changes at once 19.6.

Try Mirror on its own, then all five at once. Which digits suffer most?

Back
Skip to free play
Next
CHANGES TO ALLOW · each lesson gets a fresh random mix, every time
Small turns
up to 15° either way
Mirror
left ↔ right, half the time
Upside down
turned halfway round, half the time
Nudge sideways
up to 2 squares left or right
Nudge up and down
up to 2 squares up or down
Teach
Run 1
New run

Teach trains a new reader from scratch, in your browser: 1,200 steps of 20 lessons, about a second on a laptop. A run number fixes its luck: in run 3, every recipe starts from the same numbers and meets the same lessons in the same order (only the changes' dice differ), and run 3 is the same for everyone.

ONE LESSON · and versions the reader might be shown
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
lesson

With no changes allowed, the reader sees exactly this picture every time this lesson comes up (it's one of 20 lessons for 5).

Another one

DIGIT BY DIGIT · as written, right out of 50 each
Lessons
	0	1	2	3	4	5	6	7	8	9
Plain	50	44	47	42	49	48	47	45	43	45
Yours	50	44	47	42	49	48	47	45	43	45

Sixes and nines mixed up: 0 (plain lessons: 0). Most common mix-ups now: 3 read as 8: 5 · 1 read as 9: 3 · 7 read as 4: 3.

Orange: at least 5 fewer right than the plain lessons on the same run.

ONE TEST DIGIT, UP CLOSE · tap a square of either grid

A reader splits a vote among the ten digits; its answer is the digit with the biggest share. A big share is a score, not a promise: it can be wrong.

A 0 written by a stranger, nudged 2 right, 2 down. (Test digit no. 1 of 500.)

Plain lessons read it as 4 ✗ (its biggest share: 76%)

Your recipe read it as 4 ✗ (its biggest share: 76%)

Show another the plain reader gets wrong

Start the tour again

Try this

Three recipes, three lessons.

Use the changes and Teach. Each part is checked on your own recipe's reader, on the run on show. Only recipes you chose count. Even a sensible recipe sometimes falls just short on an unlucky run: keep it and press New run.

Nudge-proof

A recipe whose reader gets two-square nudges (the outer ring of the grid) at least 80% right on average, and digits as written at least 90% right.

·

Only what it's shown

A recipe whose reader gets the two-square nudges straight up and down at least 80% right, while the two-square nudges straight left and right stay under 50% (the tour does it sideways; this is the other way round).

·

Six or nine?

A recipe whose reader mixes up sixes and nines, as written, at least 4 times (a 6 read as a 9, or a 9 as a 6).

·

0 of 3 found so far.

More to try
Small turns on their own: do they help with nudged digits? Do they help with digits as written? Try three runs before you decide.
Turn on Mirror and look at the versions of a 3, a 5 and an 8. Which ones still look like themselves?
Turn on everything. Which digits suffer most, and what are they read as? Look at the versions of a 6 and a 9 to see why.
Find a test digit that the plain reader gets wrong as written. Does any recipe fix that one?
Press New run a few times with the same recipe. How much does the outer ring move from run to run?

What just happened

You told a network what doesn't matter.

Every lesson the plain reader saw was centered by a computer program, so it learned what digits look like in the middle of the card, and stumbled when they weren't. Its filters slide and its pooling forgives a little, but the scoring layer at the end has its own weights for every pooled square, one for each digit.

Teaching on nudged copies told it something true: a nudge doesn't change a digit. Sideways copies lifted the sideways squares and did nothing for up and down; nudges both ways lifted the whole ring, and left digits as written about where they were. Over 20 runs, two-square nudges went from 35.4% to 83.3% right.

Upside-down copies told it something false: that a 6 turned halfway round is still a 6, when it looks like a 9. It believed that too, and started mixing up sixes and nines. Mirror copies, backwards shapes nobody writes, made ordinary 3s and 5s harder for it. A change is only fair if it keeps the right answer true, and which changes do depends on the data: a mirrored cat is still a cat, a mirrored 3 isn't a 3.

One real-world catch: here you picked recipes by watching the strangers' scores. That's fine for exploring, but in a real study you'd choose your recipe on a separate practice set and check the held-out test only once, at the end (Toy 5.2 says why).

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
changed copies of the lessons		data augmentation
a change that keeps the right answer	x → T(x), same y	a label-preserving transformation
a nudge	(dx, dy)	a translation (shift)
upside down	180°	a 180° rotation
mirror		a horizontal flip (reflection)
“doesn't care about nudges”		invariance to translation (learned, partly)
the scoring layer at the end	W, b	a fully connected layer (weights W, biases b)
the strangers' digits		a held-out test set (other writers)

The science below · optional

For the curious: the numbers and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

Twenty runs of each recipe

One run is an anecdote: a reader's starting numbers and the order of its lessons are luck, and luck moves the grid a few points. So we taught each recipe 20 times, with the bench's own code, and averaged.

RECIPE	AS WRITTEN	ONE SQUARE	TWO SQUARES	6S AND 9S MIXED UP
No changes	92.6%	76.6%	35.4%	0.0
Nudge sideways	92.6%	80.5%	50.9%	0.0
Nudge up and down	90.3%	74.3%	40.5%	0.0
Nudges both ways	92.4%	91.2%	83.3%	0.0
Nudges + small turns	93.1%	91.6%	83.6%	0.0
Small turns	92.6%	75.7%	34.5%	0.0
Mirror	89.1%	65.1%	30.4%	0.1
Upside down	87.1%	66.6%	31.5%	12.4
Nudges + upside down	83.8%	81.3%	70.2%	12.4
All five	73.0%	68.5%	56.4%	17.6
Fig. 1. Each recipe taught 20 times (runs 1 to 20) and tested on the same 500 digits by 13 writers the lessons never came from. Averages over the runs; percentages are cut, not rounded, to one decimal. “One square” and “two squares” average the 8 and 16 nudged squares of the grid; the last column averages, per run, the sixes read as 9s plus the nines read as 6s. Made by tools/survey-augment.mjs; tests/augment.test.js re-teaches sample runs and checks them against it.

What the table says, plainly. With no changes, digits as written: 92.6%; nudged two squares: 35.4%. Nudges both ways lifted two-square nudges to 83.3%, and cleared the challenge's nudge-proof line in 17 of 20 runs (19 with small turns added); the runs that missed it fell short by less than a point, out on the ring or in the middle. Sideways nudges alone did their job sideways (two squares left or right: 89.8% on average) and nothing for up and down (34.9%). As written, sideways nudges, nudges both ways and small turns all came out within a point of no changes at all (92.6%, 92.4% and 92.6%, against 92.6%), and small turns did nothing for nudged digits. Mirror and upside down each cost about 3.5 and 5.5 points as written, worse in every run. Upside down mixed up sixes and nines 8 to 17 times a run; the label-safe recipes, at most once. Added to the nudges, upside down even undid some of their good: the outer ring fell from 83.3% to 70.2%. All five at once: 73.0% as written, with the 6s at 35.5% and the 9s at 41.0%.

A note on how this was made fair. Every setting of the toy (the 1,200 steps, the shrinking step size, the five changes and how far they go, the challenge's lines) was chosen on a separate design set: 500 more digits by the 30 people who wrote the lessons. The strangers' digits were scored once, after those choices were fixed, and the lines weren't moved afterward. That's why the strangers tell a slightly less tidy story than the design set did: there, nudges both ways cleared the nudge-proof line in all 20 runs; here, 17. On the bench, of course, you choose recipes by looking at the strangers' scores, which is fine for a toy and is exactly what you shouldn't do in real work (Toy 5.2 says why).

What the bench does, exactly

The digits. UCI's Optical Recognition of Handwritten Digits (Alpaydin and Kaynak, 1998): 32-by-32 black-and-white scans, each made into 16 by 16 gray squares (the share of ink in each 2-by-2 patch: 0, ¼, ½, ¾ or 1), with 2 squares of paper all round, so 20 by 20. The lessons: 20 of each digit, picked at random with a fixed seed from 2,880 digits by 30 writers. The test: 50 of each digit, picked the same way from 1,797 digits by 13 other writers.

The network. 4 filters of 3 by 3 squares (Toy 9.1), each making an 18-by-18 map; negatives set to 0 (ReLU); 2-by-2 max pooling down to 9 by 9 (Toy 9.3); then a scoring layer that gives each digit a score from all 324 pooled numbers, and softmax. 3,290 numbers to learn in all.

The teaching. 1,200 steps; each step picks 20 lessons at random, applies the allowed changes with fresh dice, works out the blame (backpropagation) and moves every number a little (Adam, with a step size that shrinks from 0.01 to 0.0005, and a gentle pull toward zero, L2 0.0001). The changes: a turn of up to 15° either way (each new square a blend of the four nearest old ones), a mirror or an upside-down turn half the time each, and nudges of −2 to 2 squares. Nudging a digit as written never loses ink (the digits have 2 squares of paper all round); a turned digit nudged two squares can lose a little at the edge. Two separate streams of chance, both seeded by the run number, pick the lessons and roll the changes' dice, so in a given run every recipe starts from the same numbers and meets the same lessons in the same order.

The test. Every test digit at all 25 nudges from −2 to 2 squares each way: 12,500 readings per reader. Each square of the grid counts how many of the 500 were read right at that nudge. The digit-by-digit table is the middle square, as written.

Cheap copies, not new data

The idea is old and well loved. Ian Goodfellow, Yoshua Bengio and Aaron Courville's textbook says “translating the training images a few pixels in each direction can often greatly improve generalization, even if the model has already been designed to be partially translation invariant by using the convolution and pooling techniques”. That's this toy in a sentence.

But copies aren't new observations of the world. AlexNet's authors cut random crops, and their mirror images, out of every training photo, and said plainly that this “increases the size of our training set by a factor of 2048, though the resulting training examples are, of course, highly interdependent.” Patrice Simard and colleagues, who got their best handwriting results from gently warped digits, read it as knowledge: the warps “provide additional and relevant a-priori knowledge”. What the copies add is what you already believe about which changes don't matter. Connor Shorten and Taghi Khoshgoftaar's survey makes the limit vivid: if a dog-breed dataset has no golden retrievers, no augmentation “will create a golden retriever.”

And a belief can be wrong. Shuxiao Chen, Edgar Dobriban and Jane Lee proved that, under certain mathematical conditions (roughly, when the change leaves the whole spread of examples alone, not just each label), averaging over changes reduces the variation in what's learned; when the invariance only roughly holds, “data augmentation may not always be beneficial”. Keeping the label true is necessary, not a guarantee. The upside-down 6 is the toy's case of a change that breaks it outright.

Doesn't a filter network already ignore nudges?

Partly, and less than people often say. A filter is the same nine numbers everywhere, so a nudged picture gives a nudged map. Yann LeCun and colleagues described that in 1998 and claimed “some degree of shift, scale, and distortion invariance” for convolutional networks, calling them “a partial answer”. Pooling forgives some small wiggles and not others (Toy 9.3 counts exactly which). The scoring layer at the end, though, has its own weights for every pooled square (one per digit), so a digit that lands somewhere new meets different weights. This toy's plain reader got 35.4% of two-square nudges right on average.

Teaching on nudged copies isn't a perfect fix either. Aharon Azulay and Yair Weiss, testing large modern networks, found that augmentation does not give full invariance, “because the CNNs learn to be invariant to transformations only for images that are very similar to typical images from the training set.” Here, the reader learned nudges of up to two squares, the ones it was shown, for digits like its lessons.

Which changes keep the label?

Goodfellow, Bengio and Courville give the rule with exactly this toy's examples: “One must be careful not to apply transformations that would change the correct class. For example, optical character recognition tasks require recognizing the difference between “b” and “d” and the difference between “6” and “9,” so horizontal flips and 180° rotations are not appropriate ways of augmenting datasets for these tasks.” Notice which is which: a mirror turns b into d; it's turning a 6 halfway round, upside down, that makes a 9.

Shorten and Khoshgoftaar call this an augmentation's “safety”: “its likelihood of preserving the label post-transformation. For example, rotations and flips are generally safe on ImageNet challenges such as cat versus dog, but not safe for digit recognition tasks such as 6 versus 9.” Small turns are another matter: they suggest that turns of up to about 20° “could be useful on digit recognition tasks”. Ekin Cubuk and colleagues, who let a search choose the changes, found the best ones depend on the dataset: mirror images help on CIFAR-10's photos, “but not on MNIST, due to the different symmetries present in these datasets.”

On this bench, the digits the changes hurt most are the ones you'd guess. Mirror hurt the 5s and 3s most (from 95.7% and 86.4% to 82.2% and 80.9%, averaged over 20 runs), and Upside down the 6s and 9s (from 96.9% and 93.6% to 80.0% and 78.5%). The 0s barely noticed either, being much the same shape mirrored or upside down.

What this toy doesn't show

It's one small network, 3,290 numbers, taught on 200 digits for about a second; big networks on big photo collections behave differently in detail, and the sizes of these effects are this bench's, not a law. The nudges are up to two squares on a 20-square card, far bigger, relative to the picture, than the one-pixel shifts in studies of large networks, so its numbers shouldn't be compared with theirs. A different seed for picking the lessons would give somewhat different numbers. And “mirror hurts the 3s and 5s” is a result about these digits, written by these people: a different handwriting style could change which digits suffer, though not the rule behind it.

Siggy is a cat, and the title is about cats, because the idea is the same: a cat photo nudged, turned a little, or mirrored is still a cat, so those are fair changes for cat photos. For digits, the fair changes are fewer.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Data augmentation is §9.3.4; AlexNet, whose crops and mirrors are mentioned above, is §9.4.1. (The 1st edition numbers these differently.)
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §7.4 “Dataset Augmentation”, free online.
Connor Shorten and Taghi M. Khoshgoftaar, “A survey on Image Data Augmentation for Deep Learning,” Journal of Big Data 6 (2019): 60, doi:10.1186/s40537-019-0197-0.
Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton, “ImageNet classification with deep convolutional neural networks,” NeurIPS 2012, §4.1, proceedings.neurips.cc.
Patrice Y. Simard, Dave Steinkraus and John C. Platt, “Best practices for convolutional neural networks applied to visual document analysis,” ICDAR 2003, doi:10.1109/ICDAR.2003.1227801.
Yann LeCun, Léon Bottou, Yoshua Bengio and Patrick Haffner, “Gradient-based learning applied to document recognition,” Proceedings of the IEEE 86 (1998): 2278–2324, doi:10.1109/5.726791.
Shuxiao Chen, Edgar Dobriban and Jane H. Lee, “A group-theoretic framework for data augmentation,” JMLR 21, no. 245 (2020), jmlr.org.
Ekin D. Cubuk, Barret Zoph, Dandelion Mané, Vijay Vasudevan and Quoc V. Le, “AutoAugment: Learning augmentation strategies from data,” CVPR 2019, doi:10.1109/CVPR.2019.00020.
Aharon Azulay and Yair Weiss, “Why do deep convolutional networks generalize so poorly to small image transformations?” JMLR 20, no. 184 (2019), jmlr.org.
Larry S. Yaeger, Richard F. Lyon and Brandyn J. Webb, “Effective training of a neural network character classifier for word recognition,” NIPS 9 (1996), proceedings.nips.cc.
E. Alpaydin and C. Kaynak, Optical Recognition of Handwritten Digits (UCI Machine Learning Repository, 1998), doi:10.24432/C50P49, CC BY 4.0.
The fact packet behind this page: research/toy-9.4-9.5-facts.md.

Peek at the code

The changes, the teaching and the test, in 152 lines.

This is the exact code the toy runs: the five changes, the teaching loop and the nudge test, then the little filter network itself (176 lines). Plain JavaScript, no library. You don't need it to play.

Show the changes (changes.js)
// changes.js: the changes behind "Same Cat, New Angle", and the
// lessons that use them. This is the real code the toy runs.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// (v0.2, GPT's review: lessons and dice from separate streams;
// what a nudge after a turn can lose, said.)
//
// A picture is 20 x 20 numbers, row by row from the top left
// (0 = paper, 1 = full ink). Every change makes a new picture
// and leaves the old one alone. The network is in cnn.js.

import { makeNet, makeCoach, study, look } from
  "../../widgets/pixels/cnn.js";
import { seeded } from "../../widgets/fit/rng.js";

export const SIZE = 20;

// Slide everything dx squares right and dy squares down.
// Paper slides in. The digits have 2 squares of paper all
// round, so nudging a digit as written by 2 or less never
// loses ink (a turned digit can reach the edge, and lose a
// little).
export function nudge(img, dx, dy) {
  const out = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const r0 = r - dy, c0 = c - dx;
      if (r0 >= 0 && r0 < SIZE && c0 >= 0 && c0 < SIZE) {
        out[r * SIZE + c] = img[r0 * SIZE + c0];
      }
    }
  }
  return out;
}

// Left becomes right, like a mirror.
export function mirror(img) {
  const out = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      out[r * SIZE + c] = img[r * SIZE + SIZE - 1 - c];
    }
  }
  return out;
}

// Turned halfway round: the squares, read backward.
export const upsideDown = (img) => Float64Array.from(img).reverse();

// Turned `deg` degrees about the middle. Each new square takes
// a blend of the four old squares nearest the spot it came from.
export function turn(img, deg) {
  const out = new Float64Array(SIZE * SIZE);
  const t = (deg * Math.PI) / 180, cos = Math.cos(t), sin = Math.sin(t);
  const mid = SIZE / 2;
  const at = (r, c) =>
    r < 0 || c < 0 || r >= SIZE || c >= SIZE ? 0 : img[r * SIZE + c];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const x = c + 0.5 - mid, y = r + 0.5 - mid;
      const sx = cos * x + sin * y + mid - 0.5;
      const sy = -sin * x + cos * y + mid - 0.5;
      const c0 = Math.floor(sx), r0 = Math.floor(sy);
      const fx = sx - c0, fy = sy - r0;
      out[r * SIZE + c] =
        at(r0, c0) * (1 - fx) * (1 - fy) + at(r0, c0 + 1) * fx * (1 - fy) +
        at(r0 + 1, c0) * (1 - fx) * fy + at(r0 + 1, c0 + 1) * fx * fy;
    }
  }
  return out;
}

// The changes you can allow. Each time a lesson comes up, each
// allowed change rolls its own dice, so the network sees a
// fresh version of the lesson almost every time.
export const CHANGES = {
  turns: { name: "Small turns", roll: (img, rand) =>
    turn(img, -15 + 30 * rand()) },          // up to 15 degrees
  mirror: { name: "Mirror", roll: (img, rand) =>
    (rand() < 0.5 ? mirror(img) : img) },     // half the time
  upside: { name: "Upside down", roll: (img, rand) =>
    (rand() < 0.5 ? upsideDown(img) : img) }, // half the time
  sideways: { name: "Nudge sideways", roll: (img, rand) =>
    nudge(img, Math.floor(5 * rand()) - 2, 0) }, // -2 to 2
  updown: { name: "Nudge up and down", roll: (img, rand) =>
    nudge(img, 0, Math.floor(5 * rand()) - 2) },
};

// One version of a lesson, with the allowed changes applied in
// this order: turn, mirror, upside down, then the nudges.
export function vary(img, allowed, rand) {
  let out = img;
  for (const key of Object.keys(CHANGES)) {
    if (allowed.includes(key)) out = CHANGES[key].roll(out, rand);
  }
  return out;
}

// Teach a new network from the lessons: `steps` times, pick 20
// lessons at random, vary each, and study them. The step size
// shrinks from 0.01 to 0.0005 along the way (Toy 2.4), so the
// last lessons fine-tune instead of shoving.
// The run number seeds two separate streams of chance: one for
// the starting numbers and the order of the lessons, one for
// the changes' dice. So run 3 of any recipe starts from the
// same numbers and meets the same lessons in the same order;
// only the changes differ, and run 3 is the same everywhere.
export const STEPS = 1200, BATCH = 20, FILTERS = 4;
export function* teach(lessons, allowed, run, steps = STEPS) {
  const rand = seeded(9400 + run), dice = seeded(94000 + run);
  const net = makeNet({ size: SIZE, filters: FILTERS, rand });
  const coach = makeCoach(net);
  for (let s = 1; s <= steps; s++) {
    coach.rate = 0.01 * 0.05 ** (s / steps);
    const imgs = [], digits = [];
    for (let n = 0; n < BATCH; n++) {
      const lesson = lessons[Math.floor(rand() * lessons.length)];
      imgs.push(vary(lesson.img, allowed, dice));
      digits.push(lesson.digit);
    }
    study(net, coach, imgs, digits);
    if (s % 50 === 0 || s === steps) yield { step: s, net };
  }
  return net;
}

// The test: every test digit nudged by every (dx, dy) from -2 to
// 2. right[dy + 2][dx + 2] counts the digits read right there;
// `mixups[d][e]` counts digit d read as e, as written (0, 0).
// (teach and test pause now and then, so the page can show how
// far along they are: `done` drains one in a single go.)
export function* test(net, digits) {
  const right = [0, 1, 2, 3, 4].map(() => [0, 0, 0, 0, 0]);
  const mixups = [...Array(10)].map(() => Array(10).fill(0));
  let seen = 0;
  for (const { img, digit } of digits) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const { guess } = look(net, nudge(img, dx, dy));
        if (guess === digit) right[dy + 2][dx + 2]++;
        if (dx === 0 && dy === 0) mixups[digit][guess]++;
      }
    }
    if (++seen % 50 === 0) yield { seen };
  }
  return { right, mixups, n: digits.length };
}

export function done(walk) {
  let r = walk.next();
  while (!r.done) r = walk.next();
  return r.value;
}

Fig. 2. changes.js, imported into this page from the same file the bench uses.
Show the network (cnn.js)
// cnn.js: a tiny filter network for 20 x 20 pictures of digits.
// v0.3 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// (v0.3: what Adam's step is, said carefully; v0.2: blame's
// comment says which way it points.)
// This is the real code Toys 9.4 and 9.5 run. No libraries.
//
// The recipe, in four moves:
//   1. a few filters, 3 x 3 each, slide over the picture
//      (Toy 9.1); each makes an 18 x 18 map
//   2. negative numbers become 0 (ReLU)
//   3. 2 x 2 max pooling shrinks each map to 9 x 9 (Toy 9.3)
//   4. a scoring layer gives each digit a score: a weighted sum
//      of every pooled square, plus a bias; softmax turns the
//      ten scores into ten shares that add up to 1
// Toy 9.4 trains it in your browser; Toy 9.5 opens one up.

const K3 = 3; // filters are 3 x 3

// The sizes that follow from the picture's width.
export function shapeOf(size, filters) {
  const map = size - K3 + 1;      // 20 - 3 + 1 = 18
  const pool = Math.floor(map / 2); // 18 / 2 = 9
  return { size, filters, map, pool, flat: filters * pool * pool };
}

// A new network with small random numbers in it.
// `rand` is a seeded random number maker, so run no. 3
// starts from the same numbers for everyone.
export function makeNet({ size = 20, filters = 4, rand }) {
  const s = shapeOf(size, filters);
  const bell = () => {
    let u = 0;
    while (u === 0) u = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const fill = (n, spread) =>
    Float64Array.from({ length: n }, () => bell() * spread);
  return {
    ...s,
    F: fill(filters * 9, Math.sqrt(2 / 9)), // the filters
    fb: new Float64Array(filters),          // a bias each
    W: fill(10 * s.flat, Math.sqrt(1 / s.flat)), // scoring layer
    b: new Float64Array(10),                // a bias per digit
  };
}

// Look at one picture (size x size numbers, 0 = paper,
// 1 = full ink). Returns every step, so a toy can show them.
export function look(net, img) {
  const { size, filters, map, pool, flat, F, fb, W, b } = net;
  if (img.length !== size * size) {
    throw new Error(`cnn.js: a picture is ${size * size} numbers`);
  }
  // 1 and 2: each filter's map, with negatives set to 0.
  // f is the filter's first number; p, q, s start the three
  // rows of the 3 x 3 window, one line per row.
  const maps = new Float64Array(filters * map * map);
  for (let k = 0; k < filters; k++) {
    const f = k * 9;
    for (let r = 0; r < map; r++) {
      for (let c = 0; c < map; c++) {
        const p = r * size + c, q = p + size, s = q + size;
        const sum = fb[k] +
          F[f] * img[p] + F[f + 1] * img[p + 1] + F[f + 2] * img[p + 2] +
          F[f + 3] * img[q] + F[f + 4] * img[q + 1] + F[f + 5] * img[q + 2] +
          F[f + 6] * img[s] + F[f + 7] * img[s + 1] + F[f + 8] * img[s + 2];
        maps[(k * map + r) * map + c] = sum > 0 ? sum : 0;
      }
    }
  }
  // 3: keep the biggest of each 2 x 2 window, and where it was
  const pooled = new Float64Array(flat);
  const from = new Int32Array(flat);
  for (let k = 0; k < filters; k++) {
    for (let r = 0; r < pool; r++) {
      for (let c = 0; c < pool; c++) {
        // the window's four squares: top left, its right
        // neighbor, the one below, and below-right
        const a = (k * map + 2 * r) * map + 2 * c;
        let at = a;
        if (maps[a + 1] > maps[at]) at = a + 1;
        if (maps[a + map] > maps[at]) at = a + map;
        if (maps[a + map + 1] > maps[at]) at = a + map + 1;
        pooled[(k * pool + r) * pool + c] = maps[at];
        from[(k * pool + r) * pool + c] = at;
      }
    }
  }
  // 4: one score per digit, then softmax (subtracting the top
  // score first changes nothing but keeps exp from overflowing)
  const scores = new Float64Array(10);
  let guess = 0;
  for (let d = 0; d < 10; d++) {
    let sum = b[d];
    for (let i = 0; i < flat; i++) sum += W[d * flat + i] * pooled[i];
    scores[d] = sum;
    if (sum > scores[guess]) guess = d;
  }
  const shares = new Float64Array(10);
  let total = 0;
  for (let d = 0; d < 10; d++) {
    shares[d] = Math.exp(scores[d] - scores[guess]);
    total += shares[d];
  }
  for (let d = 0; d < 10; d++) shares[d] /= total;
  return { maps, pooled, from, scores, shares, guess };
}

// How far the ouch (cross-entropy) would move for a tiny nudge
// of each number: its gradient, worked out backward through the
// network (backpropagation, Chapter 2), added into `g`. study()
// then takes a small step meant to lower the ouch.
export function blame(net, img, digit, g) {
  const { size, map, flat, W } = net;
  const seen = look(net, img);
  const dS = seen.shares.map((p, d) => p - (d === digit ? 1 : 0));
  const dPool = new Float64Array(flat);
  for (let d = 0; d < 10; d++) {
    g.b[d] += dS[d];
    for (let i = 0; i < flat; i++) {
      g.W[d * flat + i] += dS[d] * seen.pooled[i];
      dPool[i] += dS[d] * W[d * flat + i];
    }
  }
  // only the square that won each window passes blame back,
  // and only if ReLU let it through
  for (let i = 0; i < flat; i++) {
    const at = seen.from[i];
    if (seen.maps[at] <= 0 || dPool[i] === 0) continue;
    const k = Math.floor(at / (map * map));
    const r = Math.floor(at / map) % map, c = at % map;
    g.fb[k] += dPool[i];
    for (let a = 0; a < 3; a++) {
      for (let q = 0; q < 3; q++) {
        g.F[k * 9 + a * 3 + q] +=
          dPool[i] * img[(r + a) * size + c + q];
      }
    }
  }
  return seen;
}

// A study partner that remembers which way each number has
// been moving, and steps by recent slopes, not just this one
// batch's (Adam: Kingma & Ba 2015, Toy 4.6).
export function makeCoach(net, { rate = 0.01, l2 = 1e-4 } = {}) {
  const keys = ["F", "fb", "W", "b"];
  const zeros = () =>
    Object.fromEntries(keys.map((k) => [k, net[k].map(() => 0)]));
  return { rate, l2, t: 0, m: zeros(), v: zeros(), zeros, keys };
}

// One lesson step: blame on a small batch of pictures, then
// move every number a little the other way.
export function study(net, coach, imgs, digits) {
  const g = coach.zeros();
  let right = 0;
  imgs.forEach((img, n) => {
    if (blame(net, img, digits[n], g).guess === digits[n]) right++;
  });
  coach.t++;
  const { rate, l2, t, m, v } = coach;
  // early on, the running averages start near 0: scale them up
  const m1 = 1 - 0.9 ** t, v1 = 1 - 0.999 ** t;
  for (const key of coach.keys) {
    const p = net[key];
    for (let i = 0; i < p.length; i++) {
      const gi = g[key][i] / imgs.length + l2 * p[i];
      m[key][i] = 0.9 * m[key][i] + 0.1 * gi;
      v[key][i] = 0.999 * v[key][i] + 0.001 * gi * gi;
      const step = m[key][i] / m1 / (Math.sqrt(v[key][i] / v1) + 1e-8);
      p[i] -= rate * step;
    }
  }
  return right;
}

Fig. 3. widgets/pixels/cnn.js: filters, ReLU, pooling, the reader, and how it learns.

From Rummage's history drawer · 1996

Warped letters, checked by eye.

In 1996 a team at Apple, Larry Yaeger, Richard Lyon and Brandyn Webb, described the handwriting reader they built for the Newton MessagePad. One trick they called stroke warping: “During training (but not during recognition), we produce random variations in stroke data, consisting of small changes in skew, rotation, and x and y linear and quadratic scalings.” Their figure shows one handwritten “m” warped several ways.

Two details make it a good story for this toy. They chose how much to warp by experiment, “just the amount needed to yield optimum generalization.” And then they looked: “We also examined a number of such samples by eye to verify that they represent a natural range of variation.” That's the label rule, done by hand: make your copies, then look at them to be sure they still look like real handwriting of the same letter.

The idea is older than that, too. Their paper names relatives from earlier in the 1990s, and LeCun's team added 540,000 distorted digits to their 60,000 a couple of years later. Rummage says the warps were the easy part. The looking was the work.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/augment/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 9.3
Pool It Down
Next · Toy 9.5 →
What the Filters Saw

Chapter 9 · Convolutional Neural Networks

9.1
Sliding Filters
9.2
Padding and Strides
9.3
Pool It Down
9.4
Same Cat, New Angle
you're here
9.5
What the Filters Saw

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Same Cat, New Angle · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/augment/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 9.4, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/augment (MIT).

## The learner's goal

The page's goal: "help a little reader that learned from centered digits read off-center ones: choose which changes its lessons get, press Teach, and find out which changes teach it wrong answers." The challenge has three parts ("n of 3"): Nudge-proof (a recipe whose reader gets two-square nudges (the outer ring of the grid) at least 80% right on average, and digits as written at least 90% right); Only what it's shown (a recipe whose reader gets the two-square nudges straight up and down at least 80% right, while the two-square nudges straight left and right stay under 50% (the tour does it sideways; this is the other way round)); Six or nine? (a recipe whose reader mixes up sixes and nines, as written, at least 4 times (a 6 read as a 9, or a 9 as a 6)). Each is checked on the learner's own recipe's reader, on the run on show; tour presets never earn credit.

## How to help

- Ask before telling. "Before you press Teach, which squares of the grid do you think will light up?" works better than the answer.
- The problem: every lesson was centered and stretched to the same height by a computer program (NIST's normalizer) before anyone used it. So the plain reader reads digits as written well (run 1: 460 of 500, 92%) and nudged ones badly (one square: 77% on average; two squares: 35%).
- Why a filter network still minds nudges: filters slide (a nudged picture gives a nudged map) and 2-by-2 max pooling forgives some small wiggles, but the scoring layer at the end has separate weights for every pooled square and every digit, so a digit landing somewhere new meets different weights. (On the page, “the reader” means the whole network.) Don't say convolutional networks are shift-invariant; say they're partly tolerant.
- The three parts: nudges both ways make it nudge-proof (over 20 runs, two-square nudges 35.4% → 83.3%, as written 92.6% → 92.4%); the tour shows that sideways nudges alone help much more sideways than up and down (two squares left or right 89.8%, up or down 34.9%, against 43.7% and 49.3% with no changes), and the challenge asks for the same the other way round, with up-and-down nudges only (up or down 83.4%, left or right 28.7%); upside down mixes up sixes and nines (8 to 17 times a run; label-safe recipes at most once). Let them find each.
- The rule to land: a change is only fair if the right answer stays the same. A nudge or a small turn leaves a 6 a 6. Turning it halfway round (upside down) makes it look like a 9; that's a 180° rotation, not a mirror. A mirror turns b into d, and a mirrored 3 or 5 is a backwards shape people don't write; teaching on those made ordinary 3s and 5s harder for this reader.
- Don't overclaim. Copies aren't new handwriting: they carry an idea about which changes don't matter, true or false. A reader's share for its answer is a score, not a promise. Nudging a digit as written by up to two squares never loses ink; a turned digit nudged can lose a little. Small turns didn't reliably help here (as written 92.6% vs 92.6%, better in 11 of 20 runs). Every result moves a few points from run to run; encourage pressing New run before concluding anything.
- The lesson strip shows versions the reader might be shown under the current recipe, each still labeled with the lesson's digit. Asking "does each one still look like its label?" is the whole skill.
- Use their words first: lessons, changes, nudge, upside down, mirror, Teach, run. The textbook words: data augmentation, label-preserving transformation, translation, 180° rotation, horizontal flip, (partial) translation invariance, held-out test set.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Teach a small network on nudged, turned and flipped copies of its lessons. It learns to ignore the changes you show it, and learns wrong answers from changes that turn one digit into another.

### The guided tour (what Siggy says, step by step)

1. **Off-center.** This little reader learned digits from 200 lessons, 20 of each, written by real people. Then it read 500 digits by 13 strangers. The middle square of the grid is those digits as written: 460 of 500 right, 92%. Every other square slides the same 500 digits first (the far right column: two squares right; the bottom row: two squares down). One square over, it gets 77% on average. Two squares over, 35%. Same digits!
   *Try it:* Find the worst square (nudged 2 right, 2 down, 8%) and look at the digit shown up close below. What did the reader call it?
2. **Every lesson in the middle.** Here's why, I think. Every lesson sits right in the middle of its card, stretched to the same height: a computer program did that to every form before anyone used them. Its little pattern-spotters slide across the card (filters, Toy 9.1), and shrinking their maps forgives a few small wiggles (pooling, Toy 9.3). But the scoring layer at the end has its own weights for every pooled square and every digit, so it learned where digits usually sit, too.
   *Try it:* Pick a few digits under “One lesson” and press “Another one”. Can you find a lesson that isn't in the middle?
3. **Nudged lessons.** So here's a cheap trick: change the lessons. Each time a lesson comes up, nudge it first, a different way each time. Let's allow sideways nudges only, up to two squares left or right. My guess: it gets better at nudged digits. All of them?
   *Try it:* Turn on “Nudge sideways” and press Teach. Which squares of the Your recipe grid light up?
4. **Up and down, too.** Sideways practice helped with sideways nudges and did nothing for up-and-down ones: over 20 runs, two squares up or down went from 49.3% to 34.9%. A nudge down is still new to it. So let's show it up and down as well.
   *Try it:* Add “Nudge up and down” and press Teach. Can you get the outer ring to 80% on average, with the middle still at 90% or more?
5. **Same digit, upside down?** More changes, better reader? Let me turn some lessons upside down too. Same digit, new angle! Before I teach, though, I want to see what the lessons will look like.
   *Try it:* Turn on “Upside down” and look at this 6's versions: would you still call every one a 6? Then press Teach and check Digit by digit: how many sixes and nines get mixed up now?
6. **Keep the label true.** A change is only fair if the right answer stays the same. A nudge leaves a 6 a 6. Upside down, a 6 looks like a 9, and a mirrored 3 or 5 is a backwards shape nobody writes. Over 20 runs (the table under “The science below”), Mirror cost 3.5 percentage points on digits as written, Upside down 5.5, and all five changes at once 19.6.
   *Try it:* Try Mirror on its own, then all five at once. Which digits suffer most?
7. **What I learned.** I didn't collect anyone else's handwriting. Changed copies are an idea of mine, written as examples: “a nudge doesn't change a digit, so don't let it change your answer.” Tell it something false, like “an upside-down 6 is still a 6”, and it learns that too. And one run is one run: some luck is in every result.
   *Try it:* Find the recipe you'd trust most, then press New run and teach it again. Does it hold up?

### The world

Data: UCI Optical Recognition of Handwritten Digits (Alpaydin & Kaynak 1998, doi:10.24432/C50P49, CC BY 4.0), 32x32 scans made into 16x16 gray squares (share of ink per 2x2 patch) with 2 squares of paper all round (20x20). Lessons: 20 of each digit (200) from 2880 digits by 30 writers. Test: 50 of each digit (500) from 1797 digits by 13 other writers. Network (cnn.js): 4 filters 3x3 → ReLU → 2x2 max pooling (9x9 each) → a fully connected scoring layer → softmax; 3,290 numbers. The page calls the whole network “the reader”. Teach trains it from scratch in the browser: 1200 steps of 20 lessons, Adam with the step size shrinking from 0.01 to 0.0005, L2 0.0001, about a second on a laptop. Changes (each lesson gets fresh dice every time it comes up): Small turns, Mirror, Upside down, Nudge sideways, Nudge up and down: turns up to 15 degrees either way; mirror and upside down half the time each; nudges of -2 to 2 squares. The two grids: each of 25 squares is the share of the 500 test digits read right after a nudge of (dx, dy), dx and dy from -2 to 2 (center: as written). The plain grid is the reader taught with no changes on the same run. Digit by digit: right out of 50 for each digit, as written, plain vs yours; orange marks a drop of 5 or more. Up close: one test digit at the chosen nudge and what each reader called it. Runs are seeded (run n is the same for everyone); New run moves to the next.

### What the glow means

No kitten glow on this page. The grids use five color bands (90%+, 80–89, 60–79, 40–59, under 40); the green box marks digits as written; an orange outline marks the square shown up close. A meter under the grids shows which reader is studying and how far along it is.

## The code the toy runs (exactly)

```js
// changes.js: the changes behind "Same Cat, New Angle", and the
// lessons that use them. This is the real code the toy runs.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// (v0.2, GPT's review: lessons and dice from separate streams;
// what a nudge after a turn can lose, said.)
//
// A picture is 20 x 20 numbers, row by row from the top left
// (0 = paper, 1 = full ink). Every change makes a new picture
// and leaves the old one alone. The network is in cnn.js.

import { makeNet, makeCoach, study, look } from
  "../../widgets/pixels/cnn.js";
import { seeded } from "../../widgets/fit/rng.js";

export const SIZE = 20;

// Slide everything dx squares right and dy squares down.
// Paper slides in. The digits have 2 squares of paper all
// round, so nudging a digit as written by 2 or less never
// loses ink (a turned digit can reach the edge, and lose a
// little).
export function nudge(img, dx, dy) {
  const out = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const r0 = r - dy, c0 = c - dx;
      if (r0 >= 0 && r0 < SIZE && c0 >= 0 && c0 < SIZE) {
        out[r * SIZE + c] = img[r0 * SIZE + c0];
      }
    }
  }
  return out;
}

// Left becomes right, like a mirror.
export function mirror(img) {
  const out = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      out[r * SIZE + c] = img[r * SIZE + SIZE - 1 - c];
    }
  }
  return out;
}

// Turned halfway round: the squares, read backward.
export const upsideDown = (img) => Float64Array.from(img).reverse();

// Turned `deg` degrees about the middle. Each new square takes
// a blend of the four old squares nearest the spot it came from.
export function turn(img, deg) {
  const out = new Float64Array(SIZE * SIZE);
  const t = (deg * Math.PI) / 180, cos = Math.cos(t), sin = Math.sin(t);
  const mid = SIZE / 2;
  const at = (r, c) =>
    r < 0 || c < 0 || r >= SIZE || c >= SIZE ? 0 : img[r * SIZE + c];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const x = c + 0.5 - mid, y = r + 0.5 - mid;
      const sx = cos * x + sin * y + mid - 0.5;
      const sy = -sin * x + cos * y + mid - 0.5;
      const c0 = Math.floor(sx), r0 = Math.floor(sy);
      const fx = sx - c0, fy = sy - r0;
      out[r * SIZE + c] =
        at(r0, c0) * (1 - fx) * (1 - fy) + at(r0, c0 + 1) * fx * (1 - fy) +
        at(r0 + 1, c0) * (1 - fx) * fy + at(r0 + 1, c0 + 1) * fx * fy;
    }
  }
  return out;
}

// The changes you can allow. Each time a lesson comes up, each
// allowed change rolls its own dice, so the network sees a
// fresh version of the lesson almost every time.
export const CHANGES = {
  turns: { name: "Small turns", roll: (img, rand) =>
    turn(img, -15 + 30 * rand()) },          // up to 15 degrees
  mirror: { name: "Mirror", roll: (img, rand) =>
    (rand() < 0.5 ? mirror(img) : img) },     // half the time
  upside: { name: "Upside down", roll: (img, rand) =>
    (rand() < 0.5 ? upsideDown(img) : img) }, // half the time
  sideways: { name: "Nudge sideways", roll: (img, rand) =>
    nudge(img, Math.floor(5 * rand()) - 2, 0) }, // -2 to 2
  updown: { name: "Nudge up and down", roll: (img, rand) =>
    nudge(img, 0, Math.floor(5 * rand()) - 2) },
};

// One version of a lesson, with the allowed changes applied in
// this order: turn, mirror, upside down, then the nudges.
export function vary(img, allowed, rand) {
  let out = img;
  for (const key of Object.keys(CHANGES)) {
    if (allowed.includes(key)) out = CHANGES[key].roll(out, rand);
  }
  return out;
}

// Teach a new network from the lessons: `steps` times, pick 20
// lessons at random, vary each, and study them. The step size
// shrinks from 0.01 to 0.0005 along the way (Toy 2.4), so the
// last lessons fine-tune instead of shoving.
// The run number seeds two separate streams of chance: one for
// the starting numbers and the order of the lessons, one for
// the changes' dice. So run 3 of any recipe starts from the
// same numbers and meets the same lessons in the same order;
// only the changes differ, and run 3 is the same everywhere.
export const STEPS = 1200, BATCH = 20, FILTERS = 4;
export function* teach(lessons, allowed, run, steps = STEPS) {
  const rand = seeded(9400 + run), dice = seeded(94000 + run);
  const net = makeNet({ size: SIZE, filters: FILTERS, rand });
  const coach = makeCoach(net);
  for (let s = 1; s <= steps; s++) {
    coach.rate = 0.01 * 0.05 ** (s / steps);
    const imgs = [], digits = [];
    for (let n = 0; n < BATCH; n++) {
      const lesson = lessons[Math.floor(rand() * lessons.length)];
      imgs.push(vary(lesson.img, allowed, dice));
      digits.push(lesson.digit);
    }
    study(net, coach, imgs, digits);
    if (s % 50 === 0 || s === steps) yield { step: s, net };
  }
  return net;
}

// The test: every test digit nudged by every (dx, dy) from -2 to
// 2. right[dy + 2][dx + 2] counts the digits read right there;
// `mixups[d][e]` counts digit d read as e, as written (0, 0).
// (teach and test pause now and then, so the page can show how
// far along they are: `done` drains one in a single go.)
export function* test(net, digits) {
  const right = [0, 1, 2, 3, 4].map(() => [0, 0, 0, 0, 0]);
  const mixups = [...Array(10)].map(() => Array(10).fill(0));
  let seen = 0;
  for (const { img, digit } of digits) {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const { guess } = look(net, nudge(img, dx, dy));
        if (guess === digit) right[dy + 2][dx + 2]++;
        if (dx === 0 && dy === 0) mixups[digit][guess]++;
      }
    }
    if (++seen % 50 === 0) yield { seen };
  }
  return { right, mixups, n: digits.length };
}

export function done(walk) {
  let r = walk.next();
  while (!r.done) r = walk.next();
  return r.value;
}
```

## The science, briefly

- The survey (20 runs of each recipe, tools/survey-augment.mjs, same 500 test digits): no changes, as written 92.6%, two-square nudges 35.4%; nudges both ways 92.4% and 83.3%; plus small turns 93.1% and 83.6%; sideways only 92.6% (left/right two squares 89.8%, up/down 34.9%); small turns only 92.6% and 34.5%; mirror 89.1%; upside down 87.1% (sixes and nines mixed up 12.4 a run on average); all five 73.0%.
- Goodfellow, Bengio & Courville (2016, §7.4): translating training images "a few pixels in each direction can often greatly improve generalization, even if the model has already been designed to be partially translation invariant"; and OCR must tell "b" from "d" and "6" from "9", "so horizontal flips and 180° rotations are not appropriate".
- Shorten & Khoshgoftaar (2019): an augmentation's "safety" is "its likelihood of preserving the label post-transformation"; flips are safe for cat vs dog, "not safe for digit recognition tasks such as 6 versus 9". AlexNet (Krizhevsky et al. 2012, §4.1): crops and mirror images increase the training set "by a factor of 2048, though the resulting training examples are, of course, highly interdependent." Simard et al. (2003): distortions "provide additional and relevant a-priori knowledge".
- LeCun et al. (1998): convolutional networks give "some degree of shift, scale, and distortion invariance", "a partial answer". Azulay & Weiss (2019): augmentation doesn't give invariance because networks learn it "only for images that are very similar to typical images from the training set". Chen, Dobriban & Lee (2020): when the invariance is only approximate, augmentation "may not always be beneficial".
- History: Yaeger, Lyon & Webb (NIPS 9, 1996) warped handwriting at random during training for Apple's Newton recognizer ("stroke warping") and "examined a number of such samples by eye"; LeCun et al. (1998) added 540,000 distorted digits to MNIST's 60,000 (test error 0.95% → 0.8%). Augmentation wasn't invented by any one of these.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.3.4 data augmentation; §9.4.1 AlexNet).
- Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §7.4, deeplearningbook.org.
- Shorten & Khoshgoftaar 2019, J. Big Data 6:60, doi:10.1186/s40537-019-0197-0; Krizhevsky, Sutskever & Hinton 2012, NeurIPS; Simard, Steinkraus & Platt 2003, ICDAR, doi:10.1109/ICDAR.2003.1227801.
- LeCun et al. 1998, Proc. IEEE 86:2278-2324, doi:10.1109/5.726791; Azulay & Weiss 2019, JMLR 20(184); Chen, Dobriban & Lee 2020, JMLR 21(245); Cubuk et al. 2019, CVPR, doi:10.1109/CVPR.2019.00020.
- Yaeger, Lyon & Webb 1996, NIPS 9; Alpaydin & Kaynak 1998, UCI, doi:10.24432/C50P49.
- The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.4-9.5-facts.md

