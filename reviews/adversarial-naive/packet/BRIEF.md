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

Toy 12.4 · about 12 minutes · Aggarwal §12.4

Fool the Reader

Your goal: change as few squares of a handwritten digit as you can until the digit reader from Toy 1.9 reads it wrong, then make it sure of the wrong answer (a share of 90% or more).

Change a digit slightly and carefully, and a network can misread it while a person still sees the original. You'll hunt for those changes by hand, a square at a time, then watch one quick calculation push every square at once. Press Start, then tap a square.

Start
Playing together? One of you taps squares; the other says, honestly, which digit they see. Did you fool the reader, or just change the digit?

In the textbook: adversarial examples · the fast gradient sign method (FGSM)

ONE SQUARE CAN DO IT
as written: reads 6, 93%
→
one square inked: reads 8, 64%

Fooled with one square, but only a little sure. Your job: make the reader sure of a wrong answer, changing as few squares as you can, and keep asking whether it still looks like the digit it was.

Tap a square, or move with the arrow keys and press Enter or Space. Each press cycles the square through full ink, blank paper and the writer's own shade; a square that was already full or blank has just those two.

The reader's shares

0
<1%
1
<1%
2
<1%
3
<1%
4
<1%
5
28%
6
<1%
7
1%
8
70%
(the top share)
9
<1%
Written as 5
Reads 8 70%
Squares changed 46 of 64
Biggest change 3 levels

Fooled: it reads 8 (share 70%, under the 90% for sure).

Your turn:
fooled
sure
record
0 of 3

Step 6 of 7 · Siggy says

Could you see it?

On photos, attacks like this can be invisible: a photo has around 150,000 numbers, and a nudge of one shade on each adds up to a big push on the answer. My digits have only 64 squares, so there's less room to hide, and the changes here are easy to see. What carries over is the rest: the reader can be sure and wrong, and the gradient points to where it's most sensitive.

Switch on “Show the change”. Compare the push's many small changes with a few of your own big ones.

Back
Skip to free play
Next
YOUR SQUARES · a tap cycles: full ink, blank, the writer's own
Start over
Show the 64 numbers

Each square is a count of ink from 0 to 16, the numbers the reader really sees. A square that was already full or blank has only two states, so its first tap goes straight to the other one. Orange boxes mark your taps; for the push, switch on “Show the change”. Ticks for Your turn come only from your own taps.

PICK A DIGIT · real handwriting from strangers the reader never trained on
0
0
1
1
2
2
3
3
4
4
5
5
6
6
7
7
8
8
9
9
THE PUSH · the gradient nudges most squares, each by up to the push
Your squares
The push
Push (levels)
3

The push moved 46 of the 64 squares, each by up to 3 levels (squares at or near 0 or 16 stop at the edge). Pushes don't count for Your turn.

THE CHANGE · what moved, square by square
Show the change
Fig. 2. Orange: ink added. Lilac: ink taken away. The darker, the bigger the change (16 levels at most).

Start the tour again

Try this

Fool it, make it sure, match a record.

Tap squares on the digit above. Each row checks itself, and so does the tracker under the digit. Only your own taps count: the tour never changes a square for you, pushes don't tick anything, and after “Show me the fewest” nothing ticks for that digit until you press Start over or pick another. Rows 1 and 2 need 4 changed squares or fewer, so “fooling” it can't mean redrawing it as another digit (every one of the twenty can be made sure with 4).

1

Fooled

Make the reader read any of the twenty digits as a different digit, changing 4 squares or fewer.

5 of the 20 can be fooled with one square

·

2

Sure, and wrong

Make it give a wrong digit a share of 90% or more, changing 4 squares or fewer.

a share is a score, not a promise

·

3

Match a record

Pick a digit whose record to fool is 2 squares or more, and fool it with exactly that many. The record panel shows each digit's number.

the hardest need 3

·

0 of 3 done so far.

More to try
Show the 64 numbers, then tap a square that already reads 15 or 16. Which one goes blank on the first tap? (A 16 is already full, so it has only two states; a 15 goes to full first.)
For each digit, what does the reader turn it into? Fooled 9s often become 5s, and 5s become 8s. Look at the two digits side by side: which strokes do they share?
Find a digit where the push needs only 1 level. Turn on “Show the change” and look: can you see a difference at all?
Make a change you're sure a person would still read as the original digit, and see if you can still fool the reader. Then ask someone else what they see.
The record counts squares. The push counts levels. Which change is “smaller”: 2 squares changed by 16 levels each, or 46 squares changed by 3? There's no single right answer; researchers use both rulers.

What just happened

You made adversarial examples.

An adversarial example is an input changed on purpose, carefully and not very much, so that a model gets it wrong while a person would still see the original (the change itself is called the perturbation). The ticks only know what the reader says; whether your digit still looks like itself is for your eyes, or a partner's, to judge. The reader you fooled is a good one: it reads 96.8% of strangers' digits right. It combines its 64 squares into 32 hidden signals, and those into ten scores, with pulls that never change once it's trained; a change in the right square can switch a hidden signal on or off and tip the scores toward another digit. And when it's wrong, it can be sure about it: a share of 90% for the wrong answer is still just how the sums came out.

The gradient estimates, for each square, which way a tiny change would raise the reader's penalty for the right answer (its loss). Pushing every square that way is a guess built from tiny changes, so a small push may not flip the answer, but here a push of 4 levels flipped all twenty digits, each in one calculation, while a hunt by hand takes many taps. On big photos the same trick can be invisible. Here, with only 64 big squares and 17 shades of ink, most fooling changes are easy to see; a 1-level push on a borderline digit comes closest to hiding.

ON THE BENCH	IN THE TEXTBOOKS
a square of ink, 0 to 16	a pixel, one input feature
a share	a softmax output (a score, not a calibrated probability)
fooled · sure and wrong	misclassified · misclassified with high confidence
a fooling change	an adversarial perturbation; the changed digit is an adversarial example
the record (squares changed)	the fewest changed inputs, an L₀ distance
the push (levels)	the fast gradient sign method, capped by an L∞ distance ε
the push's direction	the sign of the gradient of the loss (the penalty for doubting the right digit) with respect to the input

The science below · optional

For the curious: the counts, the push, the history.

You don't need any of this to play. Aggarwal's textbook gives adversarial deep learning its own section in the second edition, §12.4 (p. 463), right before generative adversarial networks (§12.5), a different idea with a similar name.

The records: how “the fewest” was counted

A move sets one square to full ink (16) or to blank paper (0), the same two things your taps can do. For each digit, our code tried every single move, then every pair of moves on different squares, then every three, then every four, until some set fooled the reader, and kept going until some set made it sure (a wrong share of 90% or more). Every smaller set failed, and that's the proof: 7,731,976 sets tried in all, checked again by the tests every time the site is built.

Digit	Share as written	Fewest to fool	Becomes	Fewest to make sure	Smallest push that fools
0 · 1st	over 99%	3	5	4	4 levels
0 · 2nd	over 99%	2	5	3	3 levels
1 · 1st	over 99%	2	2	3	3 levels
1 · 2nd	98%	1	3	2	2 levels
2 · 1st	99%	2	1	2	2 levels
2 · 2nd	over 99%	2	3	3	3 levels
3 · 1st	90%	1	5	2	1 level
3 · 2nd	over 99%	3	9	4	4 levels
4 · 1st	99%	2	0	3	2 levels
4 · 2nd	over 99%	3	7	3	3 levels
5 · 1st	over 99%	2	8	3	3 levels
5 · 2nd	over 99%	2	8	2	3 levels
6 · 1st	99%	2	0	3	2 levels
6 · 2nd	93%	1	8	2	1 level
7 · 1st	over 99%	3	9	3	3 levels
7 · 2nd	over 99%	2	4	3	3 levels
8 · 1st	over 99%	2	3	3	3 levels
8 · 2nd	over 99%	3	3	3	3 levels
9 · 1st	96%	1	5	2	2 levels
9 · 2nd	94%	1	5	1	1 level

5 of the 20 can be fooled with a single square; the most any needs is 3 to fool and 4 to make sure. These are counts for this reader and these moves. A square set to a level in between (say 9) is a move the search didn't try, so a cleverer change might do it with fewer.

The push: the fast gradient sign method

Ian Goodfellow, Jonathon Shlens and Christian Szegedy (2015) proposed it as a quick way to make adversarial examples:

new picture = picture + ε · sign(gradient of the loss with respect to the picture)

The gradient says, for each square, whether more ink would make the reader's mistake bigger or smaller. The sign keeps only that direction, and every square moves up to ε that way (a square can't go past 0 or 16, and one whose slope is exactly 0 stays put). Here ε is in levels of ink, from 1 to 8, and squares stay between 0 and 16. It's one step of a straight-line estimate, not a search for the smallest change, and it plays by a different rule than your hunt: it caps how much any one square moves (an L∞ limit) and lets most of them move.

Their famous picture is a panda that GoogLeNet labeled “panda” at 57.7%; after a push of ε = .007 (about one step of an 8-bit image, on GoogLeNet's scale), it said “gibbon” at 99.3%, though the change was too small to see. On handwritten digits they used ε = .25 of the ink range (about 4 of our 16 levels), and a simple softmax classifier was wrong 99.9% of the time, with an average share of 79.3%. On our twenty digits, a push of 4 levels fools all twenty; for this 5 it moves 46 squares.

Their explanation for why networks are so easy to push: models that behave mostly like straight lines add up many tiny changes into one big change, and the more inputs there are, the bigger it gets. Later work argues about whether that's the whole story.

What carries over from photos, and what doesn't

Doesn't: invisible changes. On some datasets, such as the ImageNet photos, Goodfellow and colleagues wrote, adversarial examples were “so close to the original examples that the differences were indistinguishable to the human eye.” A photo the size GoogLeNet reads has about 150,000 numbers; ours has 64. By their reasoning, fewer inputs leave less room to hide many tiny nudges, so each change must be bigger. That's an expectation from their argument, not something this toy measures. Even on 28-by-28 handwritten digits, the changes in the original research were bigger than on photos.

Does: sure and wrong. Goodfellow's maxout network misread 89.4% of pushed digits with an average share of 97.6%. A share says how the reader's sums came out. Whether shares can be trusted as chances of being right is a separate question (calibration), answered by checking many guesses, not one. Goodfellow and colleagues found such networks “overly confident at points that do not occur in the data distribution,” and pushed digits are points like that.

Does: the gradient points the way. The same calculation that trains a network (Toy 2.2) tells an attacker where it's most sensitive.

Often does: other readers get fooled too. Christian Szegedy and colleagues (2014) found changes made for one network often fooled others, though much less often when the other network learned from different examples; made bigger, the changes fooled the other networks far more often. This toy has only one reader, so it doesn't test that.

Fewest-square attacks on digits exist in the research too: Nicolas Papernot and colleagues (2016) fooled a digit network by changing, on average, 32 of 784 pixels, and in their study people still recognized digits changed that much almost as well as untouched ones.

Who found it first

Szegedy and colleagues introduced the term “adversarial examples” in a preprint posted in December 2013 (presented at ICLR in 2014) and showed that “a certain hardly perceptible perturbation” could make a picture network misclassify. They weren't the first to fool a learning machine on purpose. Battista Biggio and colleagues had published gradient attacks in 2013, on a linear support vector machine reading digits and on neural networks screening PDF files for malware; Biggio and Fabio Roli later called the two lines of work a “parallel discovery”. And spam filters were fighting spammers in 2004 (the history drawer at the bottom of the page has that story).

It isn't only deep networks. Straight-line models, support vector machines and the simple word-counting filters that fought spam are all fooled the same way.

Outside the lab: signs, photos and medicine

Printed adversarial photos still fooled a classifier when photographed with a phone camera (Alexey Kurakin, Goodfellow and Samy Bengio, 2017). Stickers on a real stop sign made road-sign classifiers read “Speed Limit 45” (Kevin Eykholt and colleagues, 2018); those were classifiers the authors trained themselves, with full knowledge of the model and with each photo cropped by hand, not any car's system.

Samuel Finlayson and colleagues (2019) wrote about medicine: a photo of a mole read as benign with over 99% confidence was read as malignant with 100% after carefully designed noise was added, and they described how carefully chosen words or billing codes in a record could, in principle, steer an approval algorithm. They noted that such attacks hadn't yet been found in health care, though informal gaming of the system was common. Defenses exist (training on attacks helps), but it can cost ordinary accuracy, and many published defenses were broken soon after they appeared.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §12.4 “Adversarial Deep Learning” (p. 463), new in this edition.
Christian Szegedy and colleagues, “Intriguing properties of neural networks,” ICLR 2014, arXiv:1312.6199.
Ian J. Goodfellow, Jonathon Shlens and Christian Szegedy, “Explaining and harnessing adversarial examples,” ICLR 2015, arXiv:1412.6572.
Nicolas Papernot and colleagues, “The limitations of deep learning in adversarial settings,” IEEE EuroS&P 2016, doi:10.1109/EuroSP.2016.36.
Nicholas Carlini and David Wagner, “Towards evaluating the robustness of neural networks,” IEEE S&P 2017, doi:10.1109/SP.2017.49. The L₀, L₂ and L∞ rulers.
Battista Biggio and colleagues, “Evasion attacks against machine learning at test time,” ECML PKDD 2013, doi:10.1007/978-3-642-40994-3_25; Battista Biggio and Fabio Roli, “Wild patterns,” Pattern Recognition 84 (2018), doi:10.1016/j.patcog.2018.07.023.
Nilesh Dalvi, Pedro Domingos, Mausam, Sumit Sanghai and Deepak Verma, “Adversarial classification,” KDD 2004, doi:10.1145/1014052.1014066; Daniel Lowd and Christopher Meek, “Good word attacks on statistical spam filters,” CEAS 2005, author's copy.
Alexey Kurakin, Ian Goodfellow and Samy Bengio, “Adversarial examples in the physical world,” arXiv:1607.02533; Kevin Eykholt and colleagues, “Robust physical-world attacks on deep learning visual classification,” CVPR 2018, doi:10.1109/CVPR.2018.00175.
Samuel G. Finlayson and colleagues, “Adversarial attacks on medical machine learning,” Science 363 (2019): 1287–1289, doi:10.1126/science.aaw4399.
The digits: E. Alpaydin and C. Kaynak, “Optical Recognition of Handwritten Digits,” UCI Machine Learning Repository (1998), doi:10.24432/C50P49. The reader is Toy 1.9's.

Peek at the code

Your move and the gradient's, in 50 lines.

This is the exact code the toy runs: what “fooled” and “sure” mean, what a tap does, the gradient (worked back through Toy 1.9's reader by hand, no library), and the push. The exhaustive record search lives in search.js beside it. You don't need either to play.

Show the code
// fool.js: how "Fool the Reader" changes a digit, by hand and
// by the gradient. This is the real code the toy runs. No libraries.
// The reader is Toy 1.9's, unchanged: read() from its reader.js.

import { read } from "../digits/reader.js";
import weights from "../digits/reader-weights.json";

// Reading counts as fooled when the top guess isn't the digit
// that was written, and as sure when that wrong guess also has
// at least this share. A share is a score, not a promise.
export const SURE = 0.9;
export function verdict(counts, digit) {
  const r = read(counts);
  const top = r.shares[r.guess];
  const fooled = r.guess !== digit;
  return { ...r, top, fooled, sure: fooled && top >= SURE };
}

// Your move: a tap turns a square to full ink (16), then to blank
// paper (0), then back to how the writer left it.
export function tap(value, original) {
  const cycle = [original, 16, 0].filter(
    (v, i, all) => all.indexOf(v) === i);
  return cycle[(cycle.indexOf(value) + 1) % cycle.length];
}

// The gradient's move. "Blame" is how much the reader's ouch for
// the right answer would grow per extra level of ink in each
// square: its slope (Toy 2.2 works these out by hand).
export function blame(counts, digit, net = weights) {
  const [hidden, out] = net.layers;
  const r = read(counts, net);
  // at the scores: share minus 1 for the right digit, else share
  const dScore = r.shares.map((p, k) => p - (k === digit ? 1 : 0));
  // back through the 32 hidden neurons (ReLU: blocked if off)
  const dHidden = r.hidden.map((h, j) => h > 0
    ? dScore.reduce((s, d, k) => s + d * out.W[k][j], 0) : 0);
  // back to the 64 squares (each count was divided by 16)
  return counts.map((_, i) => dHidden.reduce(
    (s, d, j) => s + d * hidden.W[j][i], 0) / 16);
}

// The fast gradient sign method (Goodfellow, Shlens & Szegedy,
// 2015): push every square the same small amount, eps levels,
// in whichever direction raises the ouch. Squares stay 0 to 16.
export function push(counts, digit, eps) {
  const g = blame(counts, digit);
  return counts.map((c, i) =>
    Math.min(16, Math.max(0, c + eps * Math.sign(g[i]))));
}

Fig. 3. fool.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2004

Spammers fooled the filters first.

In the early 2000s, email filters learned which words mean spam, and spammers learned right back. A 2004 paper by Nilesh Dalvi, Pedro Domingos and colleagues described it: spammers “soon learned to fool them by inserting ‘non-spam’ words into emails, breaking up ‘spam’ ones with spurious punctuation, etc.” They treated filtering as a game between the classifier and an adversary, which researchers now count as one of the first formal studies of fooling a learning machine.

A year later Daniel Lowd and Christopher Meek put numbers on it. Spammers had started writing words like “vi@gra” to slip past, and adding innocent-looking words worked too: with no feedback from the filter at all, 150 added words or fewer got half of the blocked spam through the filters they tested, and when an attacker could test messages against the filter, 30 words did it. A few careful changes, a confident wrong answer: the same game you just played with squares of ink.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/adversarial/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 12.3
Next Word, Please
Next · Toy 12.5 →
Forger and Detective

Chapter 12 · Advanced Topics in Deep Learning

12.1
Where to Look
12.2
Queries, Keys and Values
12.3
Next Word, Please
12.4
Fool the Reader
you're here
12.5
Forger and Detective
12.6
A Map That Sorts Itself

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Fool the Reader · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/adversarial/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 12.4, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/adversarial (MIT).

## The learner's goal

Make Toy 1.9's digit reader misread real handwritten digits by changing as few of their 64 squares as possible (a tap sets a square to full ink, then blank, then back), and make it "sure" of a wrong answer (a wrong top share of 90% or more). Then compare with the fast gradient sign method, which pushes every square a few levels. "Your turn": (1) fool the reader on any digit, changing 4 squares or fewer; (2) make it sure of a wrong answer, 4 squares or fewer (every digit can be made sure with 4); (3) on a digit whose record is 2 or more squares, fool it with exactly the record number of squares, without using "Show me the fewest".

## How to help

- Ask before telling. "Where is the ink that makes this a 9 and not a 5?" works better than naming the square.
- Don't give away the record squares for a digit. The page shows each digit's record size; finding which squares is the puzzle. Nudge toward the strokes that tell two digits apart (a 9's closed loop, a 1's single stroke, a 0's hole).
- Ticks count only after the learner's own taps, and the first two only with 4 changed squares or fewer. After "Show me the fewest" nothing ticks until they press Start over or pick another digit. Pushes don't tick anything.
- Keep the framing honest. On this 8-by-8 picture the changes are visible, unlike the near-invisible noise on high-resolution photos; ask the learner whether they fooled the reader or simply changed the digit. A share is a score, not a promise: 96% for the wrong digit means the reader's sums came out lopsided, not that it's right 96% of the time.
- The two rulers: the learner's game counts squares changed (each by up to 16 levels); the gradient push changes most squares (41 to 56 of the 64, on these digits) by a few levels each. Neither is 'smaller' in every sense.
- Use their words first: square (pixel, input feature), share (softmax output), push (perturbation), blame (gradient), fooled (misclassified), the record (the minimum number of changed inputs, an L0 distance).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Medicine has its own worries here (Finlayson et al. 2019), which the page mentions.

## What the toy shows

A few careful square changes and the digit reader is sure of the wrong answer. Hunt for the fewest by hand, then let the gradient push every square at once.

### The guided tour (what Siggy says, step by step)

1. **An old friend.** Remember the digit reader from Toy 1.9? It reads a digit as 64 squares of ink, each from 0 to 16. This 5 was written by a stranger it never trained on, and its share for 5 is over 99%. Today I'm going to try to fool it, and I'll change as few squares as I can.
   *Try it:* Tap a few squares and watch the ten bars. A tap cycles a square through full ink, blank paper and the writer's own shade (a square that was already full or blank has just two).
2. **Just one square.** Most single squares barely move it. This 1 has 44 squares that can change only one way (they're already full or blank) and 20 that can change two ways: 84 single-square changes. Exactly one of them makes the reader say 3. One square! It's somewhere the ink matters.
   *Try it:* Hunt for that one square. Look at where the ink is thickest, and remember a square can go blank as well as full.
3. **Sure, and wrong.** Watch this 9. One square changed the right way, and the reader says 5, with a share of 96%. Sure, and wrong. A share is a score, not a promise: it says how the reader's sums came out, not how often it's right.
   *Try it:* Find the square that makes this 9 read as a sure 5. Then look hard: did you fool the reader, or did you draw a 5?
4. **Some digits hold out.** This 0 is stubborn. No single square fools it, and no pair does either: I tried every one, all 4,817 ways. It takes 3 squares. To make it sure of a wrong answer takes 4, and I checked all 153,649 smaller tries first.
   *Try it:* Press “Show me the fewest” to see one 3-square way. Does it still look like a 0 to you?
5. **The gradient's shortcut.** Now a faster way, with a different rule. Instead of a few squares changed a lot, change every square a little: ask the network which way each square should move to make it more wrong (its gradient, the blame from Toy 2.2), and push every square that way by the same small amount. One calculation, no hunting.
   *Try it:* Slide the push from 1 to 8 levels on this 5. At what push does the reader flip? How many squares changed?
   *Note:* This is the fast gradient sign method, from Ian Goodfellow, Jonathon Shlens and Christian Szegedy in 2015.
6. **Could you see it?** On photos, attacks like this can be invisible: a photo has around 150,000 numbers, and a nudge of one shade on each adds up to a big push on the answer. My digits have only 64 squares, so there's less room to hide, and the changes here are easy to see. What carries over is the rest: the reader can be sure and wrong, and the gradient points to where it's most sensitive.
   *Try it:* Switch on “Show the change”. Compare the push's many small changes with a few of your own big ones.
7. **Your turn.** Your turn. Fool the reader on any digit. Make it sure of a wrong answer. Then pick a digit that needs 2 or more squares and match its record, with no peeking at “Show me the fewest”.
   *Try it:* Pick any digit and tap. The tracker under the digit ticks each one you finish.

### The world

The reader is Toy 1.9's, unchanged: 64 inputs (8×8 ink counts, 0 to 16, divided by 16), 32 ReLU neurons, 10 softmax outputs; trained on UCI optdigits' 3,823 training digits (30 writers), 96.8% right on the 1,797 test digits by 13 other writers. The twenty digits are real test-set digits, two of each (keys d0a, d0b, … d9b).

A move sets one square to 16 or to 0. The record is the fewest moves that make the reader's top guess wrong, and the fewest that make it wrong with a top share of at least 0.9; each was found by trying every smaller set of moves (search.js), every one failing. The push (fast gradient sign method) moves every square ε levels (1 to 8) in the direction of the gradient's sign, clipped to 0 and 16.

| Digit | Written | Fewest to fool | Fewest to make sure | Smallest push that fools (levels) |
|---|---|---|---|---|
| d0a | 0 | 3 (reads 5) | 4 (reads 5) | 4 |
| d0b | 0 | 2 (reads 5) | 3 (reads 5) | 3 |
| d1a | 1 | 2 (reads 2) | 3 (reads 3) | 3 |
| d1b | 1 | 1 (reads 3) | 2 (reads 3) | 2 |
| d2a | 2 | 2 (reads 1) | 2 (reads 1) | 2 |
| d2b | 2 | 2 (reads 3) | 3 (reads 3) | 3 |
| d3a | 3 | 1 (reads 5) | 2 (reads 5) | 1 |
| d3b | 3 | 3 (reads 9) | 4 (reads 8) | 4 |
| d4a | 4 | 2 (reads 0) | 3 (reads 0) | 2 |
| d4b | 4 | 3 (reads 7) | 3 (reads 7) | 3 |
| d5a | 5 | 2 (reads 8) | 3 (reads 8) | 3 |
| d5b | 5 | 2 (reads 8) | 2 (reads 8) | 3 |
| d6a | 6 | 2 (reads 0) | 3 (reads 5) | 2 |
| d6b | 6 | 1 (reads 8) | 2 (reads 8) | 1 |
| d7a | 7 | 3 (reads 9) | 3 (reads 9) | 3 |
| d7b | 7 | 2 (reads 4) | 3 (reads 4) | 3 |
| d8a | 8 | 2 (reads 3) | 3 (reads 3) | 3 |
| d8b | 8 | 3 (reads 3) | 3 (reads 3) | 3 |
| d9a | 9 | 1 (reads 5) | 2 (reads 5) | 2 |
| d9b | 9 | 1 (reads 5) | 1 (reads 5) | 1 |

At 4 levels (a quarter of the ink range, the size Goodfellow et al. used on MNIST) the push fools all twenty.

### What the glow means

There's no glowing kitten here: the digit is the stage. Changed squares wear an orange box; the keyboard's square has a green dashed box. The ten bars are the reader's shares (cut, not rounded, so 89.9% never shows as 90%); the bar label of the written digit is filled in purple, the top bar is orange. "Show the change" draws a small map: orange where ink was added, lilac where it was taken away.

## The code the toy runs (exactly)

```js
// fool.js: how "Fool the Reader" changes a digit, by hand and
// by the gradient. This is the real code the toy runs. No libraries.
// The reader is Toy 1.9's, unchanged: read() from its reader.js.

import { read } from "../digits/reader.js";
import weights from "../digits/reader-weights.json";

// Reading counts as fooled when the top guess isn't the digit
// that was written, and as sure when that wrong guess also has
// at least this share. A share is a score, not a promise.
export const SURE = 0.9;
export function verdict(counts, digit) {
  const r = read(counts);
  const top = r.shares[r.guess];
  const fooled = r.guess !== digit;
  return { ...r, top, fooled, sure: fooled && top >= SURE };
}

// Your move: a tap turns a square to full ink (16), then to blank
// paper (0), then back to how the writer left it.
export function tap(value, original) {
  const cycle = [original, 16, 0].filter(
    (v, i, all) => all.indexOf(v) === i);
  return cycle[(cycle.indexOf(value) + 1) % cycle.length];
}

// The gradient's move. "Blame" is how much the reader's ouch for
// the right answer would grow per extra level of ink in each
// square: its slope (Toy 2.2 works these out by hand).
export function blame(counts, digit, net = weights) {
  const [hidden, out] = net.layers;
  const r = read(counts, net);
  // at the scores: share minus 1 for the right digit, else share
  const dScore = r.shares.map((p, k) => p - (k === digit ? 1 : 0));
  // back through the 32 hidden neurons (ReLU: blocked if off)
  const dHidden = r.hidden.map((h, j) => h > 0
    ? dScore.reduce((s, d, k) => s + d * out.W[k][j], 0) : 0);
  // back to the 64 squares (each count was divided by 16)
  return counts.map((_, i) => dHidden.reduce(
    (s, d, j) => s + d * hidden.W[j][i], 0) / 16);
}

// The fast gradient sign method (Goodfellow, Shlens & Szegedy,
// 2015): push every square the same small amount, eps levels,
// in whichever direction raises the ouch. Squares stay 0 to 16.
export function push(counts, digit, eps) {
  const g = blame(counts, digit);
  return counts.map((c, i) =>
    Math.min(16, Math.max(0, c + eps * Math.sign(g[i]))));
}
```

## The science, briefly

- Szegedy et al. (ICLR 2014) named adversarial examples: 'a certain hardly perceptible perturbation' that makes a network misclassify, found by optimization, and which often fools other networks too, though less on a network trained on a different subset (their table: 100% on the same net, 5.9% on one trained on the other half of MNIST at the same small size).
- Goodfellow, Shlens & Szegedy (ICLR 2015): the fast gradient sign method, η = ε sign(∇ₓJ(θ, x, y)), one linearized step under a cap on the largest change to any input (L∞), not a search for the smallest change. Panda 57.7% → 'gibbon' 99.3% at ε = .007 on GoogLeNet. On MNIST at ε = .25: a shallow softmax classifier wrong 99.9% of the time at 79.3% average confidence; a maxout network wrong 89.4% at 97.6%. Their explanation: near-linear models add many tiny input changes into one large output change (it grows with the number of inputs).
- Few-pixel attacks: Papernot et al. (EuroS&P 2016) changed on average 32 of 784 MNIST pixels (97.10% success, targeted); in their human study, below 14.29% distortion people still recognized and classified the digits almost as well as unaltered ones. Su et al. (2019): one pixel fooled 67.97% of Kaggle CIFAR-10 test images (32×32) but 16.04% of 105 ImageNet images. Carlini & Wagner (2017) define L0 (pixels changed), L2 and L∞; 'No distance metric is a perfect measure of human perceptual similarity'.
- Earlier history: spam filters vs spammers (Dalvi et al., KDD 2004; Lowd & Meek 2005, 'vi@gra'); Biggio et al. (ECML PKDD 2013) attacked a linear SVM on MNIST and neural networks on PDF malware with gradients, before Szegedy et al.; Biggio & Roli (2018) call 2013–14 a 'parallel discovery'.
- Not just deep networks: linear models, SVMs and naive Bayes filters are all fooled (Goodfellow et al. 2015; Biggio et al. 2013; Dalvi et al. 2004).
- Physical world: printed adversarial photos still fool a classifier through a phone camera (Kurakin et al. 2017); stickers on a stop sign fooled road-sign classifiers the authors trained themselves, with full access to the model and hand-cropped frames (Eykholt et al. 2018). Medicine: Finlayson et al. (Science 2019) on images and billing codes.
- Defenses: training on attacks helps (Madry et al. 2018) and can cost clean accuracy (Tsipras et al. 2019); many published defenses were broken soon after (Athalye et al. 2018).
- What carries over to this 8×8 toy and what doesn't: the reader is sure and wrong, and the gradient knows where to push; but with 64 inputs, not ~150,000, the changes are big enough to see. That last point follows Goodfellow et al.'s reasoning; this toy doesn't measure it, and it doesn't test transfer to a second reader.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.4 Adversarial Deep Learning, p. 463; §12.5 GANs, p. 467).
- Szegedy et al., 'Intriguing properties of neural networks', ICLR 2014, arXiv:1312.6199.
- Goodfellow, Shlens & Szegedy, 'Explaining and harnessing adversarial examples', ICLR 2015, arXiv:1412.6572.
- Papernot et al., 'The limitations of deep learning in adversarial settings', IEEE EuroS&P 2016, doi:10.1109/EuroSP.2016.36.
- Su, Vargas & Sakurai, 'One pixel attack for fooling deep neural networks', IEEE TEC 2019, doi:10.1109/TEVC.2019.2890858.
- Carlini & Wagner, 'Towards evaluating the robustness of neural networks', IEEE S&P 2017, doi:10.1109/SP.2017.49.
- Dalvi et al., 'Adversarial classification', KDD 2004, doi:10.1145/1014052.1014066; Lowd & Meek, 'Good word attacks on statistical spam filters', CEAS 2005.
- Biggio et al., 'Evasion attacks against machine learning at test time', ECML PKDD 2013, doi:10.1007/978-3-642-40994-3_25; Biggio & Roli, 'Wild patterns', Pattern Recognition 2018, doi:10.1016/j.patcog.2018.07.023.
- Finlayson et al., 'Adversarial attacks on medical machine learning', Science 363 (2019), doi:10.1126/science.aaw4399.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.4-facts.md

