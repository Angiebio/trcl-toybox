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

Toy 1.2 · Aggarwal §1.2, 1.2.2

Siggy's Perceptron

Your goal: train Siggy's line to sort the toys from the not-toys, one mistake at a time, then find the toy that breaks it.

On the way you'll meet the perceptron, a 1950s learning machine, and the rule it learns by: when you're wrong, move a little toward right.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

TOY SIDE
mouse
feather
NOT-TOY SIDE
sock
vacuum
dog
0
still
wiggly
how much it wiggles →
tiny
huge
↑ how big it is
Step
Play
Reset
Speed
Slow
Medium
Fast
9 mistakes now
0 nudges · 0 rounds
Try this
settle
squeeze
break
0 of 3
Fig. 1. Siggy's map. Each spot is a thing she's met; the line is her guess. The orange wash is where she'd say “toy”.
a toy
not a toy
on the wrong side

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point. With the hand line on, comma and period turn the line, minus and equals slide it.

11 points: 5 a toy, 6 not a toy. 9 on the wrong side.

Step 6 of 8 · Siggy says

A tight squeeze

The proof has a catch. The most mistakes I could need depends on the gap between the toys and the not-toys: the narrower the gap, the bigger that limit. The real count jumps around, because it also depends on where I start and the order I check things in.

Add a toy near the purple squares, then drag it around slowly without crossing them. Watch the number under my pulls: the nudges I'd need to settle from my first guess. Hunt for a spot where it shoots up.

Back
Skip to free play
Next
POINTS · what she's met (the training data)
Add a toy
Add a not-toy
Eraser

Drag any point to move it.
Put the starting points back
Clear the map

HER LINE · three numbers (weights w₁, w₂ and bias b)
pull of wiggle (w₁)
0.00
pull of size (w₂)
1.00
mood (bias, b)
−0.50
nudges so far
0
rounds so far
0

No nudges yet. Press Step.

THE GAP · how hard her job is

From my first guess, these points take 14 nudges to settle (the starting points take 14).

THE RULE · Rosenblatt's error correction

Check one thing. Right? Change nothing. Wrong? Nudge every number:

pull ← pull + 0.5 × answer × feature
mood ← mood + 0.5 × answer

“Answer” is the right answer as a sign: +1 for a toy, −1 for a not-toy. 0.5 is her nudge size.

Start the tour again

Try this

Train it, squeeze it, break it.

Three things to do on the map above. Each row ticks itself when you've done it, and so does the tracker under the map.

1

Train until she settles

Press Play (or Step) until a whole round goes by with no mistakes. Any points will do, as long as a line can split them.

·

2

Squeeze the gap

Add or move points so a line still fits, but she needs at least 28 nudges to settle from her first guess (the starting points take 14). The number under her pulls updates as you drag. Then press Reset and train her until she settles.

·

3

Break her

Add or move a point so that no straight line can split them, then let her train for 3 rounds. Watch her never settle.

·

0 of 3 done.

More to try
Put the starting points back and train at Fast speed. Does she need the same number of nudges? (Here she always will: the rule has no dice in it.)
Put a toy and a not-toy on exactly the same spot. Could any line ever be right about both?
Clear the map and build one where her first guess is already right. How many nudges does she need then?
After she settles, add a new toy near the line, on the wrong side. Her line fit every point she'd seen, and it's still wrong about this one. Toy 5.1, Too Good to Be True, picks this up.
Watch the last nudge closely. A wrong toy always pulls the line toward itself. Can you predict which way the line will flinch before you press Step?

What just happened

You watched a machine learn.

Siggy's line is three numbers: two pulls and a mood, the same knobs as Toy 1.1. This time nobody set them by hand. She checked one point at a time, and every time she was wrong she moved each number a little in the direction that would have made her right. That's the perceptron's whole learning rule, and on points a line can split, it always settles.

Then you broke it. When no straight line can split the points, every round has at least one mistake in it, so the rule keeps nudging forever. That's not a bug in the code. It's the limit of a single straight line, and getting past it takes a bend: Toy 1.8, The XOR Heartbreak.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a thing on the map	x = (x₁, x₂)	an example (its features)
toy or not	y = +1 or −1	the label (the class)
pull of wiggle, of size	w₁, w₂	the weights
mood	b	the bias
her line	w₁x₁ + w₂x₂ + b = 0	the decision boundary
a nudge	w ← w + α·y·x	the perceptron update (error correction)
nudge size	α = 0.5	the learning rate
a round		an epoch
settled		converged
a line can split them		linearly separable

The science below · optional

For the curious: the theorem and its catch.

You don't need any of this to play. Open a section if you want the math or the history.

The rule, in symbols

Write a point as x = (x₁, x₂) with label y = +1 (toy) or −1 (not). Siggy's score is w₁x₁ + w₂x₂ + b, and she says “toy” when it's above zero. A point is a mistake when y × score ≤ 0, so sitting exactly on the line counts as wrong. On a mistake:

w ← w + α·y·x
b ← b + α·y

Textbooks write this in a few equivalent ways; one common version uses (y − ŷ) in place of y, which is 0 when the guess ŷ is right and ±2 when it's wrong: the same rule, scaled. The bias is just a weight on an extra input that's always 1, which is how most proofs handle it.

The convergence theorem

If some line puts every point strictly on its own side, the rule makes only a limited number of mistakes, from any starting line, and then stops changing. Albert Novikoff's version, from a 1962 talk written up as a 1963 report, has a neat bound: starting from zero, the number of mistakes is at most (R/γ)², where R is the length of the longest point and γ is the widest gap any line can leave (both measured with the bias counted as an extra feature fixed at 1). In his words, “a finite number of corrections will teach the perceptron to perform any given dichotomy of signals, if the dichotomy is within the capacity of the perceptron at all.”

Novikoff didn't claim to be first. He called it “among the first theorems proved by Rosenblatt and his collaborators” and “one of the most often re-proved results in the field”; his contribution was a short, clear proof.

Two catches. The bound grows as the gap shrinks: halve γ and it goes up four times. It's a ceiling, not a forecast: the real count also depends on the starting line and the order of the points, which is why the squeeze read-out jumps around as you drag. And the rule stops at the first line that works, not the best one: nothing in it prefers a line with room to spare. Picking the line with the widest gap is the job of the support vector machine (Toy 3.1).

When no line can do it

If no line can split the points, every line gets at least one wrong, so every round makes at least one nudge, and the line never settles. It doesn't fly off, though: its numbers stay bounded while it wanders (Block and Levin proved this in 1970). The toy's “no line can split these” is computed, not guessed: an optimal line can always be slid and turned until it touches two of the points without changing which side any other point is on, so the toy checks every line through every pair.

Euphoria, then disappointment

Aggarwal's preface sums up the history in one sentence: Rosenblatt's perceptron “was seen as a fundamental cornerstone of neural networks, which caused an initial period of euphoria — it was soon followed by disappointment as the initial successes were somewhat limited.” One straight line can't do everything. What it can't do, and what fixed it, is the story of Toy 1.8.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. The perceptron is §1.2, its bias §1.2.1, and what it optimizes §1.2.2; it comes back in §3.2.1.
Frank Rosenblatt, “The perceptron: a probabilistic model for information storage and organization in the brain,” Psychological Review 65, no. 6 (1958): 386–408, doi:10.1037/h0042519.
Albert B. J. Novikoff, On Convergence Proofs for Perceptrons, Stanford Research Institute report for the Office of Naval Research, January 1963, DTIC AD0298258. “Substantially the same as a talk given at the Brooklyn Polytechnic Institute Symposium on Automata, in April 1962.”
H. D. Block, “The perceptron: a model for brain functioning. I,” Reviews of Modern Physics 34 (1962): 123–135, doi:10.1103/RevModPhys.34.123.
H. D. Block and S. A. Levin, “On the boundedness of an iterative procedure for solving a system of linear inequalities,” Proceedings of the American Mathematical Society 26 (1970): 229–235, doi:10.1090/S0002-9939-1970-0265383-5.
Kilian Weinberger, “The Perceptron,” lecture notes for Cornell CS4780, free online. A clear walk through the proof.
The fact packet behind this page, with quotes and what we couldn't check: research/toy-1.2-1.3-1.8-facts.md.

Peek at the code

The whole perceptron, in 47 lines.

This is the exact code the toy runs, with no machine-learning library. The map, the buttons and Siggy's face are in other files; the learning is all here. You don't need it to play.

Show the code
// perceptron.js: Rosenblatt's perceptron, the code behind
// "Siggy's Perceptron" and "Why Bias?". No libraries.
//
// A point is { x: [wiggle, size], c } where c is 1 for a toy
// and 0 for not a toy. Siggy's line is { w: [w1, w2], b, bias },
// and `bias` says whether her mood is allowed to change.

// Her score for a point: each feature times its pull, plus her
// mood (the bias). Above zero means "toy".
export function score(line, x) {
  const raw = line.w[0] * x[0] + line.w[1] * x[1] + line.b;
  // Computers add decimals with tiny errors. Rounding them away
  // keeps a point that sits exactly on the line on the line.
  return Math.round(raw * 1e9) / 1e9;
}

// The right answer as a sign: +1 for a toy, -1 for not.
export const sign = (point) => (point.c === 1 ? 1 : -1);

// Wrong means on the wrong side, or right on the line.
export const isWrong = (line, point) =>
  sign(point) * score(line, point.x) <= 0;

// Rosenblatt's rule. Look at one point. If she got it right,
// change nothing. If she got it wrong, nudge each pull by
// (rate x right answer x feature), so the line moves toward
// putting that point on its own side.
export function learn(line, point, rate = 1) {
  if (!isWrong(line, point)) return false; // right: no change
  const y = sign(point);
  line.w[0] += rate * y * point.x[0];
  line.w[1] += rate * y * point.x[1];
  if (line.bias) line.b += rate * y; // the mood learns too
  return true; // wrong: the line flinched
}

// One pass: show her every point once, in order. Returns how
// many she got wrong along the way (each one a nudge).
export function pass(line, points, rate = 1) {
  let nudges = 0;
  for (const p of points) if (learn(line, p, rate)) nudges++;
  return nudges;
}

// How many points are on the wrong side right now.
export const mistakes = (line, points) =>
  points.filter((p) => isWrong(line, p)).length;

Fig. 2. perceptron.js, imported into this page from the same file the map uses.

From Rummage's history drawer · 1958 to 1960

The perceptron's memory was a wall of knobs.

In 1958 Frank Rosenblatt's perceptron was shown off as a program on an IBM 704 computer. Then he and his colleagues built a machine for it at the Cornell Aeronautical Laboratory in Buffalo, New York, with funding from the Office of Naval Research and the Rome Air Development Center: the Mark I Perceptron.

Its eye was a camera fitted with 400 light sensors in a 20 by 20 grid. Its pulls, the numbers Siggy has been nudging, were knobs: potentiometers, the same part as an old volume control, each one turned by its own small electric motor. During training the motors turned the knobs, and slowly. At full power, the operators' manual says, a knob turned about a sixteenth of a revolution per minute.

The Mark I has been at the Smithsonian's National Museum of American History since 1967, though it isn't on display right now. Aggarwal's textbook shows a photograph of it as Figure 1.5.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/perceptron/agents.md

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
you're here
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
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Siggy's Perceptron · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/perceptron/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.2, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/perceptron (MIT).

## The learner's goal

Train Siggy's line (a perceptron) to put every toy on one side and every not-toy on the other, by pressing Step or Play and watching Rosenblatt's rule correct one mistake at a time. Then do two harder things: make the gap between the kinds narrow enough that she needs twice as many nudges, and add a point that no straight line can get right, so she never settles.

## How to help

- Ask before telling. "Which way do you think the line will move if she gets the mouse wrong?" works better than the answer.
- The three challenges: (1) train until a whole round passes with no mistakes; (2) change the points so a line still fits but settling from her first guess takes at least 28 nudges (the starting points take 14), then train to settle; (3) make the points unsplittable and let her train 3 rounds.
- For the squeeze, a hint if they're stuck: drag one toy close to the not-toys without crossing over. The narrower the gap, the more nudges she tends to need.
- For breaking her, a hint: put a toy deep among the not-toys (or a not-toy among the toys). The page says when no line can split the points; that check is exact.
- If they ask why she never settles: with no line that gets everything right, every round has a mistake, and every mistake causes a nudge. It's the limit of one straight line (Toy 1.8 picks it up).
- Use their words. The toy says pull, mood, nudge, round and settled; the textbook words are weight, bias, update, epoch and converged.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Drop toys and not-toys on a map and watch a line learn to split them, one mistake at a time.

### The guided tour (what Siggy says, step by step)

1. **A map of everything.** I put every thing I've met on one map. Across: how much it wiggles. Up: how big it is. Orange circles are toys, purple squares are not. The mouse is wiggly and tiny, way down in the corner. The dog is huge.
   *Try it:* Find the mouse and the big dog. Then tap an empty spot to add a toy of your own.
2. **My guess is a line.** To sort a new thing, I draw one straight line. Everything on the orange side I call a toy; the lilac side, not a toy. My first line says big things are toys. That's exactly backwards, so the dashed rings are everywhere: each one is a mistake.
   *Try it:* Count the dashed rings. How many things does my line get wrong?
3. **One mistake at a time.** Frank Rosenblatt gave machines a rule for learning in the late 1950s. Check one thing. Got it right? Change nothing. Got it wrong? Nudge the line toward getting it right. That's the whole rule.
   *Try it:* Press Step a few times. Watch my face hop from point to point, and watch the line flinch whenever I'm wrong.
4. **What a nudge does.** My line is made of three numbers: how hard wiggling pulls me toward “toy”, how hard size does, and my mood. When I get a toy wrong, I add half of its wiggle and half of its size to my pulls, and half a point to my mood. A wrong not-toy, I take them away. That “half” is my nudge size.
   *Try it:* Keep pressing Step until a mistake happens. Check which numbers changed, and by how much.
5. **Let it run.** Now let me go round and round the points, checking each in turn, until one whole round goes by with no mistakes at all. Then I stop flinching. I've settled. Around 1962, a mathematician named Albert Novikoff wrote a short proof that this always happens, as long as some line that works exists.
   *Try it:* Press Play. How many nudges did it take me to settle?
6. **A tight squeeze.** The proof has a catch. The most mistakes I could need depends on the gap between the toys and the not-toys: the narrower the gap, the bigger that limit. The real count jumps around, because it also depends on where I start and the order I check things in.
   *Try it:* Add a toy near the purple squares, then drag it around slowly without crossing them. Watch the number under my pulls: the nudges I'd need to settle from my first guess. Hunt for a spot where it shoots up.
7. **The toy that breaks me.** What if a toy turns up right in the middle of the not-toys? No straight line could put it on the orange side without dragging purple squares along. And my rule never gives up: every round, something's wrong, so I flinch, and flinch, and flinch.
   *Try it:* Add a toy among the purple squares, then press Play. Does the line ever settle?
   *Note:* If a line can split the points, the rule is guaranteed to settle. If none can, it's guaranteed never to.
8. **Your turn.** Three things to try, and the tracker under my map ticks each one off. Train me until I settle. Squeeze the gap until I need twice as many nudges. Then break me for real.
   *Try it:* The full list is just below the bench, under “Try this”.

### The world

A map with two features from 0 to 1: across, how much it wiggles; up, how big it is. Starting points:

| Thing | wiggle | size | label |
|---|---|---|---|
| the toy mouse | 0.84 | 0.14 | toy |
| the feather wand | 0.92 | 0.30 | toy |
| (a toy) | 0.70 | 0.20 | toy |
| (a toy) | 0.78 | 0.42 | toy |
| (a toy) | 0.62 | 0.08 | toy |
| a sock | 0.16 | 0.22 | not a toy |
| the robot vacuum | 0.58 | 0.68 | not a toy |
| the big dog next door | 0.40 | 0.92 | not a toy |
| (a not-toy) | 0.30 | 0.50 | not a toy |
| (a not-toy) | 0.18 | 0.72 | not a toy |
| (a not-toy) | 0.46 | 0.38 | not a toy |

Her first guess is the line 0·wiggle + 1·size − 0.5 = 0 ("big things are toys"), which is backwards. The nudge size (learning rate) is 0.5. Points are checked in order, round and round. A point exactly on the line counts as wrong. From that start the starting points need 14 nudges over 7 rounds to settle. Learners can add, drag and erase points.

### What the glow means

The orange wash is where her line says "toy", the lilac wash "not a toy". A dashed ring marks a point on the wrong side. Siggy's face hops to the point being checked: happy when she got it right (no change), puzzled when she got it wrong (the line flinches, and the old line stays faintly dashed).

## The code the toy runs (exactly)

```js
// perceptron.js: Rosenblatt's perceptron, the code behind
// "Siggy's Perceptron" and "Why Bias?". No libraries.
//
// A point is { x: [wiggle, size], c } where c is 1 for a toy
// and 0 for not a toy. Siggy's line is { w: [w1, w2], b, bias },
// and `bias` says whether her mood is allowed to change.

// Her score for a point: each feature times its pull, plus her
// mood (the bias). Above zero means "toy".
export function score(line, x) {
  const raw = line.w[0] * x[0] + line.w[1] * x[1] + line.b;
  // Computers add decimals with tiny errors. Rounding them away
  // keeps a point that sits exactly on the line on the line.
  return Math.round(raw * 1e9) / 1e9;
}

// The right answer as a sign: +1 for a toy, -1 for not.
export const sign = (point) => (point.c === 1 ? 1 : -1);

// Wrong means on the wrong side, or right on the line.
export const isWrong = (line, point) =>
  sign(point) * score(line, point.x) <= 0;

// Rosenblatt's rule. Look at one point. If she got it right,
// change nothing. If she got it wrong, nudge each pull by
// (rate x right answer x feature), so the line moves toward
// putting that point on its own side.
export function learn(line, point, rate = 1) {
  if (!isWrong(line, point)) return false; // right: no change
  const y = sign(point);
  line.w[0] += rate * y * point.x[0];
  line.w[1] += rate * y * point.x[1];
  if (line.bias) line.b += rate * y; // the mood learns too
  return true; // wrong: the line flinched
}

// One pass: show her every point once, in order. Returns how
// many she got wrong along the way (each one a nudge).
export function pass(line, points, rate = 1) {
  let nudges = 0;
  for (const p of points) if (learn(line, p, rate)) nudges++;
  return nudges;
}

// How many points are on the wrong side right now.
export const mistakes = (line, points) =>
  points.filter((p) => isWrong(line, p)).length;
```

## The science, briefly

- Score = w1·x1 + w2·x2 + b; she says toy when the score is above 0. On a mistake (y·score ≤ 0, y = ±1): w ← w + α·y·x and b ← b + α·y.
- Convergence theorem: if some line splits the points, the rule makes finitely many mistakes from any start. Novikoff's bound from zero: at most (R/γ)², R the longest point, γ the widest margin (bias as a constant feature). Novikoff (1962 talk, 1963 SRI report) said it was among the first theorems of Rosenblatt's group and often re-proved.
- The rule stops at the first line that works, not the widest-gap one (that's the SVM, Toy 3.1).
- If no line can split the points, every round has a mistake, so it never settles; the weights stay bounded (Block & Levin 1970).
- The Mark I Perceptron (Cornell Aeronautical Laboratory, funded by ONR and Rome Air Development Center) stored its weights as motor-driven potentiometers; it's at the Smithsonian's NMAH (not on view as of Dec 2026). The 1958 public demonstration ran on an IBM 704.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.2 perceptron, §1.2.1 bias, §1.2.2 its objective, §3.2.1 revisited).
- Rosenblatt 1958, doi:10.1037/h0042519.
- Novikoff, On Convergence Proofs for Perceptrons, SRI report, Jan 1963, DTIC AD0298258.
- Block 1962, doi:10.1103/RevModPhys.34.123; Block & Levin 1970, doi:10.1090/S0002-9939-1970-0265383-5.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.2-1.3-1.8-facts.md

