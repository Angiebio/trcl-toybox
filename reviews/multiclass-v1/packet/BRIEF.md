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

Toy 3.2 · Aggarwal §3.3

More Than Two Kinds

Your goal: teach Siggy to sort things three ways (chase it, nap on it, run away) and find out what one score per kind can and can't do.

On the way you'll meet the softmax classifier: one score for each kind, the biggest wins, and the map splits into territories with straight borders.

Start
Playing together? One of you puts the probe down and guesses the shares out loud; the other reads them off.

CHASE IT
laser
mouse
NAP ON IT
box
cushion
RUN AWAY
vacuum
bee
0
still
zooms
how much it moves →
silent
loud
↑ how loud it is
Step
Play
Reset
Speed
Slow
Medium
Fast
No guess yet
softmax · 0 steps
Try this
sort
tie
no island
0 of 3
Fig. 1. Siggy's three-way map. Each kind's territory is washed in its colour; the purple ink is where two kinds' scores tie. The crosshair is the probe: tap with “Read the map” on to see her shares there.
nap on it
chase it
run away
a mistake

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor, the arrow keys carry it, and G or Enter puts it down.

12 points: 4 nap on it, 4 chase it, 4 run away. 12 on the wrong side.

Step 6 of 8 · Siggy says

One piece each

Here's a limit. Each territory is one piece, with no dents and no holes: if two spots are in my nap territory, so is every spot on the straight path between them. The dashed rubber bands wrap each kind's things. So if a chase toy turns up in the middle of the nap things, inside their rubber band, I can't give it an island of its own.

With “Add chase” on, tap inside the nap things' rubber band, then press Play. Does the new toy ever get its own island?

Back
Skip to free play
Next
THE PROBE · what she thinks at one spot

Tap the map with “Read the map” on to put the probe down.

Softmax's shares

nap on it
–
chase it
–
run away
–

HER TRAINING · what the steps have done
steps downhill
0
average ouch (log loss)
–
things in the wrong territory
–
POINTS · the things (the data), and the probe
Read the map
Add chase
Add nap
Add run away
Eraser

Drag any point to move it.
Put the starting points back

RUBBER BANDS · around each kind's things

 show each kind's rubber band (dashed)

A rubber band stretched around all of one kind's things. Since every territory is one piece with no holes, a thing inside another kind's band can't be sorted right without getting some other thing wrong.

Start the tour again

Try this

Sort them, split them, stump them.

Three things to do on the map above. Each row ticks itself when you've done it, and so does the tracker under the map.

1

Sort all three kinds

With the softmax brain, press Play until every thing sits in its own territory and her average ouch is under 0.15. On the starting points that takes 335 steps; any points with all three kinds will do.

·

2

Find the three-way tie

With softmax solved, put the probe where every kind gets at least 25%. Drag it slowly and watch the bars.

·

3

No island

Put a thing inside a different kind's rubber band, then let softmax train 300 steps. It never gets that thing right. (Switch the rubber bands on to see them.)

·

0 of 3 done.

More to try
Erase every run-away thing. Now there are two kinds. Is softmax's one border the same kind of line as Toy 3.1's logistic regression? (It is: with two kinds, softmax's share is the S-shaped curve of the difference between the two scores.)
Train softmax, then drag the bee toward the chase toys, slowly. Where does its territory let it go before something goes wrong?
Train the perceptron, then softmax, from the starting points. Do their borders land in the same places? Which one leaves more room around the things nearest a border?
Put the probe far out in a corner, deep in one territory, then train longer. Does the share keep creeping toward 100%? What would that number mean for a brand-new thing that landed there?
Make a ring: chase toys in a circle around a nap thing in the middle. How many mistakes does softmax end up making?

What just happened

One score per kind, and the map sorts itself.

A single line can only say yes or no. To say which of three, Siggy kept three scores, one per kind, each built the same way as before: a pull for each feature plus a mood. Whichever score is biggest wins the spot, and softmax turns the three scores into shares that add up to 100%. Training nudged each kind's numbers toward its own things and away from the others', by as much share as each kind had wrongly claimed.

The territories it drew have two properties that come straight from the math. Their borders are straight, because a border is where two straight-line scores tie. And each territory is one piece with no dents or holes, which is why a toy hidden in the middle of the nap things can't get an island of its own. The shares are scores, not promises: a big share means one score beat the others by a lot, not that Siggy would be right that often. The multiclass perceptron drew straight borders too, but stopped at its first working sort and gave no shares at all.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a kind	k = 0, 1, 2	a class
one score per kind	sₖ = wₖ · x + bₖ	a linear score (a logit)
the shares	e^sₖ / Σⱼ e^sⱼ	softmax outputs
a territory	where sₖ is biggest	a decision region
a border	sₖ = sⱼ	a decision boundary
ouch	−log(share of the right kind)	cross-entropy (log loss)
a rubber band		the convex hull
one piece, no dents or holes		convex
softmax, the whole brain		multinomial logistic regression

The science below · optional

For the curious: why the pieces are straight and whole.

You don't need any of this to play.

Borders are straight, territories are whole

Kind k's score is sₖ = wₖ₁x₁ + wₖ₂x₂ + bₖ. The border between kinds k and j is where sₖ = sⱼ, that is (wₖ − wⱼ) · x + (bₖ − bⱼ) = 0: one straight line. Take two spots A and B in k's territory, so sₖ beats every other score at both. Every spot on the straight path between them has scores that are a weighted average of the scores at A and B, so sₖ still beats every other score there. That's why each territory is one convex piece. Christopher Bishop's textbook puts it in a sentence: “The decision regions of such a discriminant are always singly connected and convex.”

That's also the proof behind the rubber-band challenge: if all of one kind's things are inside its territory, so is their whole rubber band, so a different kind's thing inside the band has to be wrong. (Some arrangements are impossible even without that, but the toy only claims this one.)

Why not three yes-or-no lines?

You could train one yes-or-no line per kind, “chase or not”, “nap or not”, “run or not”, and let them vote. The trouble is the spots where two lines both say yes, or none does: nobody owns them. Bishop's Figure 4.2 shows these ambiguous regions, a point he credits to Duda and Hart's 1973 textbook. One score per kind with the biggest winning has no such gaps: every spot belongs to someone (ties happen only on the borders themselves).

How softmax learns, in symbols

For a thing x of kind y, the shares are qₖ = e^sₖ / Σⱼ e^sⱼ and the ouch is −log q_y. Its slope with respect to kind k's pulls is (qₖ − [k = y]) · x, where [k = y] is 1 for the true kind and 0 otherwise. So each step moves the true kind's pulls toward the thing by (1 − q_y), and every other kind's pulls away from it by its share qₖ. The toy averages that over all twelve things, adds a small penalty (0.001 × each pull, which keeps the pulls from growing forever once everything is right), and takes steps of size 2. All numbers start at zero, so every share starts at a third.

With two kinds, softmax's share for kind 1 is e^s₁ / (e^s₀ + e^s₁) = 1 / (1 + e^−(s₁ − s₀)): the S-shaped sigmoid of the difference between the two scores. Logistic regression, from Toy 3.1, is the two-kind case.

Shares, sureness and calibration

Softmax's shares are shaped like probabilities: positive, adding up to 1. Whether they deserve to be read as chances is a separate question called calibration: of all the spots where it says 90%, is it right about 90% of the time? That depends on the training and has to be checked on new things. Deep inside a territory the shares keep creeping toward 100% as the scores pull apart, even far from any thing the toy has ever seen. A share there says how much one score beats the others, not how much anyone should trust it.

The multiclass perceptron

It keeps the same three scores. When the right kind's score isn't strictly the biggest, it adds the thing to the right kind's pulls (and 1 to its mood) and subtracts it from the kind that wrongly scored highest. Koby Crammer and Yoram Singer call this the “max update”, since it “changes only two of the prototypes on each round”. Like Rosenblatt's rule, it settles if some one-score-per-kind sort gets every thing right: Crammer and Singer prove a bound of 2R²/γ² mistakes, which shrinks to the ordinary perceptron's bound with two kinds. On the starting points it settles after 29 nudges, in 11 rounds.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §3.3 is Neural Architectures for Multiclass Models: §3.3.1 Multiclass Perceptron, §3.3.2 Weston-Watkins SVM, §3.3.3 Multinomial Logistic Regression (Softmax Classifier).
Christopher M. Bishop, Pattern Recognition and Machine Learning (Springer, 2006), free from Microsoft Research: §4.1.2 (multiple classes, convex regions, Fig. 4.2) and §4.3.4 (multiclass logistic regression).
Koby Crammer and Yoram Singer, “Ultraconservative online algorithms for multiclass problems,” Journal of Machine Learning Research 3 (2003): 951–991, free online.
Toy 1.5, Sharing Out the Certainty, for softmax itself, its temperature, and where its name comes from.
The fact packet behind this page: research/toy-3.1-3.2-3.3-facts.md.

Peek at the code

Three kinds, in 93 lines.

This is the exact code the toy runs, with no machine-learning library: the scores, the shares, one softmax step, and the multiclass perceptron. The territories, the probe and Siggy are in other files. The toy starts from makeClassifier(3) (all zeros) and calls step(c, points, 2, 0.001) over and over. You don't need it to play.

Show the code
// softmax.js: one score per kind, and the highest wins. The
// code behind "More Than Two Kinds". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// A point is { x: [x1, x2], c } where c is its kind: 0, 1 or 2.
// The classifier keeps a line's worth of numbers for EACH kind:
// pulls w[k] = [w1, w2] and a mood b[k]. Kind k's score is
//   s[k] = w[k][0] * x1 + w[k][1] * x2 + b[k]
// and the kind with the highest score wins that spot.

export function makeClassifier(kinds = 3) {
  return {
    w: Array.from({ length: kinds }, () => [0, 0]),
    b: new Array(kinds).fill(0),
  };
}

export const scores = (m, x) =>
  m.w.map((w, k) => w[0] * x[0] + w[1] * x[1] + m.b[k]);

// Softmax turns scores into shares that add up to 1: bigger
// score, bigger share. (Taking away the top score first keeps
// e^s from overflowing; it doesn't change the shares.)
export function shares(s) {
  const top = Math.max(...s);
  const e = s.map((v) => Math.exp(v - top));
  const total = e.reduce((a, v) => a + v, 0);
  return e.map((v) => v / total);
}

// The winner, or -1 on an exact tie for the top score.
export function winner(m, x) {
  const s = scores(m, x);
  const top = Math.max(...s);
  const best = s.flatMap((v, k) => (v === top ? [k] : []));
  return best.length === 1 ? best[0] : -1;
}

// Right means the true kind's score beats every other one.
export const isWrong = (m, p) => winner(m, p.x) !== p.c;
export const mistakes = (m, points) =>
  points.filter((p) => isWrong(m, p)).length;

// Ouch for one point: -log(the share it gave the right kind).
export const ouch = (m, p) =>
  -Math.log(Math.max(shares(scores(m, p.x))[p.c], 1e-300));

// ---------- softmax training: one step downhill ----------
// For every point and every kind, the blame is
//   (its share for that kind) - (1 if that's the true kind, else 0)
// so the true kind's numbers move toward the point and the
// others' move away, each in proportion to its share. lambda
// is a small penalty on big pulls (the moods are free).
export function step(m, points, rate = 1, lambda = 0) {
  const n = points.length;
  if (n === 0) return NaN;
  const K = m.b.length;
  const gw = Array.from({ length: K }, () => [0, 0]);
  const gb = new Array(K).fill(0);
  let loss = 0;
  for (const p of points) {
    const q = shares(scores(m, p.x));
    loss -= Math.log(Math.max(q[p.c], 1e-300));
    for (let k = 0; k < K; k++) {
      const blame = q[k] - (k === p.c ? 1 : 0);
      gw[k][0] += blame * p.x[0];
      gw[k][1] += blame * p.x[1];
      gb[k] += blame;
    }
  }
  for (let k = 0; k < K; k++) {
    m.w[k][0] -= rate * (gw[k][0] / n + lambda * m.w[k][0]);
    m.w[k][1] -= rate * (gw[k][1] / n + lambda * m.w[k][1]);
    m.b[k] -= rate * (gb[k] / n);
  }
  return loss / n; // the average ouch before this step
}

// ---------- the multiclass perceptron, for comparison ----------
// Look at one point. Right? Change nothing. Wrong? Raise the
// true kind's score (add the point to its pulls, 1 to its mood)
// and lower the kind that wrongly won (take them away).
export function perceptronLearn(m, p) {
  const s = scores(m, p.x);
  let rival = -1;
  for (let k = 0; k < s.length; k++) {
    if (k !== p.c && (rival < 0 || s[k] > s[rival])) rival = k;
  }
  if (s[p.c] > s[rival]) return false; // right: no change
  m.w[p.c][0] += p.x[0]; m.w[p.c][1] += p.x[1]; m.b[p.c] += 1;
  m.w[rival][0] -= p.x[0]; m.w[rival][1] -= p.x[1]; m.b[rival] -= 1;
  return true;
}

Fig. 2. softmax.js, imported into this page from the same file the map uses.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/multiclass/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 3 · Machine Learning with Shallow Neural Networks

3.1
Four Ways to Draw a Line
coming
3.2
More Than Two Kinds
you're here
3.3
Squeeze and Rebuild
coming
3.4
Recommend Me a Toy
coming
3.5
Words Near Words
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# More Than Two Kinds · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/multiclass/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 3.2, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/multiclass (MIT).

## The learner's goal

Teach Siggy to sort things three ways (chase it, nap on it, run away) with a softmax classifier, and find out what one score per kind can and can't do. Three challenges: train softmax until it sorts all three kinds; with it trained, find a spot on the map where every kind gets at least a quarter of the share; and hide a thing inside another kind's rubber band, where no territory can reach it, and watch softmax fail to fix it.

## How to help

- Ask before telling. "Where do you think all three shares would be equal?" works better than pointing at the spot.
- The core idea: each kind gets its own score, pulls × features + mood, and the biggest score wins. Softmax turns the three scores into shares that add up to 100%. A border is where two scores tie, so it's a straight line; each kind's territory is one convex piece (no dents or holes).
- Challenge 1 (sort): with the softmax brain, press Play from a fresh start until every thing is in its own territory and the average ouch (log loss) is under 0.15. On the starting points that takes 335 steps at step size 2.
- Challenge 2 (the three-way tie): with softmax solved, put the probe ("Read the map") where every kind's share is at least 25%. That's right next to where the three borders meet (exactly there, a third each). Hint: drag the probe slowly toward the meeting point and watch the bars even out.
- Challenge 3 (no island): add or move a thing so it sits inside the rubber band of a different kind (switch the rubber bands on to see them), then let softmax train 300 steps. It stays wrong, because a territory can't have a hole. Hint: a chase toy among the nap things.
- Don't call the shares probabilities or chances. They're probability-shaped scores; whether a 90% share comes true 90% of the time is calibration, which needs checking on new data. House words: a score, not a promise.
- "Inside another kind's rubber band" is enough to make a perfect sort impossible for any one-score-per-kind classifier (convexity), but it isn't the only way: some arrangements are impossible without any point inside another's band. The toy only claims the first.
- The multiclass perceptron (brain switch) uses the same scores and the same straight borders but stops at the first sort with no mistakes and gives no shares; on the probe it shows raw scores.
- Use their words: chase it, nap on it, run away; score, share, territory, border, rubber band, ouch. Textbook words: logit or score, softmax probability, decision region, decision boundary, convex hull, cross-entropy.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Mice, feathers and lasers: a softmax classifier carves the map into regions.

### The guided tour (what Siggy says, step by step)

1. **Three kinds of things.** Not everything is a toy or not a toy. Some things I chase, some I nap on, and some I run away from. Across: how much a thing moves. Up: how loud it is. Orange circles I chase, purple squares I nap on, green triangles I run away from.
   *Try it:* Find the laser pointer and the robot vacuum. They both move a lot, so why don't I treat them the same?
2. **One score per kind.** One line can only say yes or no. For three kinds I keep three scores, one per kind, each with its own pulls and its own mood, and whichever score is biggest wins. Softmax turns the three scores into shares that add up to 100%, like in Toy 1.5. Right now all my numbers are zero, so it's a three-way tie everywhere.
   *Try it:* Tap anywhere on the map to read my shares there. Is there any spot that isn't a third each?
3. **Learning three ways at once.** Each step, every thing raises its own kind's score a little and lowers the other kinds' scores, each by as much share as that kind wrongly claimed. Press Play and watch the map split into three territories, one per kind.
   *Try it:* Press Play. How many steps until every thing sits in its own kind's territory?
4. **Borders are ties.** Each purple border is where two of my scores are exactly equal: one kind wins on one side, the other kind on the other. Every score is a straight-line score, so every border is a straight line, and the three of them meet at one spot.
   *Try it:* Drag the probe slowly across a border. Watch two shares trade places.
5. **Sure isn't the same as right.** Deep inside a territory my share for that kind gets close to 100%. That's a score, not a promise: it says how far that kind's score beats the others there, not how often I'd be right about a new thing in that spot. And where the three borders meet, all three scores tie: a third each.
   *Try it:* Find a spot where every kind gets at least a quarter.
   *Note:* Whether a share of 90% comes true 90% of the time is called calibration. It has to be checked on new things.
6. **One piece each.** Here's a limit. Each territory is one piece, with no dents and no holes: if two spots are in my nap territory, so is every spot on the straight path between them. The dashed rubber bands wrap each kind's things. So if a chase toy turns up in the middle of the nap things, inside their rubber band, I can't give it an island of its own.
   *Try it:* With “Add chase” on, tap inside the nap things' rubber band, then press Play. Does the new toy ever get its own island?
7. **Another teacher.** The multiclass perceptron keeps one score per kind too. When it's wrong about a thing, it raises the right kind's score and lowers the kind that wrongly won, and it stops at the first sort with no mistakes. Its borders are straight lines as well, but it only says which kind wins, not by how much.
   *Try it:* Press Play. Do its territories end up where softmax's did?
8. **Your turn.** Three things to try, and the tracker under my map ticks each one. Train softmax until it sorts all three kinds. Find the three-way tie. Then hide a toy where no territory can reach it.
   *Try it:* The details are just below the bench, under “Try this”.

### The world

A map with two features from 0 to 1: across, how much it moves; up, how loud it is. Starting points (kind 0 nap on it, purple squares; kind 1 chase it, orange circles; kind 2 run away, green triangles):

| Thing | moves | loud | kind |
|---|---|---|---|
| a cardboard box | 0.08 | 0.10 | nap on it |
| a cushion | 0.30 | 0.24 | nap on it |
| (unnamed) | 0.10 | 0.38 | nap on it |
| (unnamed) | 0.40 | 0.06 | nap on it |
| the toy mouse | 0.68 | 0.24 | chase it |
| the feather wand | 0.56 | 0.08 | chase it |
| the laser pointer | 0.90 | 0.08 | chase it |
| (unnamed) | 0.82 | 0.34 | chase it |
| the big dog next door | 0.48 | 0.88 | run away |
| the robot vacuum | 0.76 | 0.80 | run away |
| a bee | 0.90 | 0.56 | run away |
| (unnamed) | 0.24 | 0.72 | run away |

Softmax starts with every pull and mood at zero (a three-way tie everywhere, a third each) and takes full-batch gradient-descent steps on the average log loss plus a small penalty, λ/2 times the sum of squared pulls, with λ = 0.001 and step size 2. "Solved" means every thing right and average log loss under 0.15: on the starting points, 335 steps. Then its three borders meet near (0.50, 0.36). The multiclass perceptron starts at zero too, checks things in order, and on a mistake adds the thing (and 1 to the mood) to the right kind's numbers and subtracts it from the kind that wrongly won (a tie for the top counts as a mistake); on the starting points it settles after 29 nudges in 11 rounds. Learners can add things of all three kinds, drag and erase them, read the map with the probe, and show each kind's rubber band (convex hull).

### What the glow means

Each kind's territory is washed in its colour: lilac for nap, orange for chase, green for run away. Purple ink marks the borders, where two scores tie. A dashed ring marks a thing in the wrong territory. The probe is a small crosshair; the bars beside the map show softmax's shares there (or the perceptron's raw scores). Dashed outlines in the three colours are the rubber bands, when switched on.

## The code the toy runs (exactly)

```js
// softmax.js: one score per kind, and the highest wins. The
// code behind "More Than Two Kinds". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// A point is { x: [x1, x2], c } where c is its kind: 0, 1 or 2.
// The classifier keeps a line's worth of numbers for EACH kind:
// pulls w[k] = [w1, w2] and a mood b[k]. Kind k's score is
//   s[k] = w[k][0] * x1 + w[k][1] * x2 + b[k]
// and the kind with the highest score wins that spot.

export function makeClassifier(kinds = 3) {
  return {
    w: Array.from({ length: kinds }, () => [0, 0]),
    b: new Array(kinds).fill(0),
  };
}

export const scores = (m, x) =>
  m.w.map((w, k) => w[0] * x[0] + w[1] * x[1] + m.b[k]);

// Softmax turns scores into shares that add up to 1: bigger
// score, bigger share. (Taking away the top score first keeps
// e^s from overflowing; it doesn't change the shares.)
export function shares(s) {
  const top = Math.max(...s);
  const e = s.map((v) => Math.exp(v - top));
  const total = e.reduce((a, v) => a + v, 0);
  return e.map((v) => v / total);
}

// The winner, or -1 on an exact tie for the top score.
export function winner(m, x) {
  const s = scores(m, x);
  const top = Math.max(...s);
  const best = s.flatMap((v, k) => (v === top ? [k] : []));
  return best.length === 1 ? best[0] : -1;
}

// Right means the true kind's score beats every other one.
export const isWrong = (m, p) => winner(m, p.x) !== p.c;
export const mistakes = (m, points) =>
  points.filter((p) => isWrong(m, p)).length;

// Ouch for one point: -log(the share it gave the right kind).
export const ouch = (m, p) =>
  -Math.log(Math.max(shares(scores(m, p.x))[p.c], 1e-300));

// ---------- softmax training: one step downhill ----------
// For every point and every kind, the blame is
//   (its share for that kind) - (1 if that's the true kind, else 0)
// so the true kind's numbers move toward the point and the
// others' move away, each in proportion to its share. lambda
// is a small penalty on big pulls (the moods are free).
export function step(m, points, rate = 1, lambda = 0) {
  const n = points.length;
  if (n === 0) return NaN;
  const K = m.b.length;
  const gw = Array.from({ length: K }, () => [0, 0]);
  const gb = new Array(K).fill(0);
  let loss = 0;
  for (const p of points) {
    const q = shares(scores(m, p.x));
    loss -= Math.log(Math.max(q[p.c], 1e-300));
    for (let k = 0; k < K; k++) {
      const blame = q[k] - (k === p.c ? 1 : 0);
      gw[k][0] += blame * p.x[0];
      gw[k][1] += blame * p.x[1];
      gb[k] += blame;
    }
  }
  for (let k = 0; k < K; k++) {
    m.w[k][0] -= rate * (gw[k][0] / n + lambda * m.w[k][0]);
    m.w[k][1] -= rate * (gw[k][1] / n + lambda * m.w[k][1]);
    m.b[k] -= rate * (gb[k] / n);
  }
  return loss / n; // the average ouch before this step
}

// ---------- the multiclass perceptron, for comparison ----------
// Look at one point. Right? Change nothing. Wrong? Raise the
// true kind's score (add the point to its pulls, 1 to its mood)
// and lower the kind that wrongly won (take them away).
export function perceptronLearn(m, p) {
  const s = scores(m, p.x);
  let rival = -1;
  for (let k = 0; k < s.length; k++) {
    if (k !== p.c && (rival < 0 || s[k] > s[rival])) rival = k;
  }
  if (s[p.c] > s[rival]) return false; // right: no change
  m.w[p.c][0] += p.x[0]; m.w[p.c][1] += p.x[1]; m.b[p.c] += 1;
  m.w[rival][0] -= p.x[0]; m.w[rival][1] -= p.x[1]; m.b[rival] -= 1;
  return true;
}
```

## The science, briefly

- With one linear score per class and the biggest winning, the border between two classes is where their scores tie, a straight line, and every class's region is convex: Bishop (2006, §4.1.2): "The decision regions of such a discriminant are always singly connected and convex."
- Gluing two-class lines together (one-versus-the-rest) leaves ambiguous regions; one score per class avoids them (Bishop §4.1.2, Fig. 4.2, crediting Duda and Hart 1973).
- The softmax classifier is multinomial logistic regression (Aggarwal §3.3.3's title). With two classes it reduces to the sigmoid of the score difference.
- Softmax's gradient for one point and one class is (share − 1 if that's the true class, else share) times the features.
- The multiclass perceptron's "max update" raises the true class and lowers the highest-scoring wrong class (Crammer & Singer 2003, §8); on data one-score-per-class can sort, it makes at most 2R²/γ² mistakes (their Theorem 3).
- Softmax was named by John Bridle in 1989–90 (Toy 1.5).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.3.1 multiclass perceptron, §3.3.2 Weston–Watkins SVM, §3.3.3 multinomial logistic regression).
- Bishop, Pattern Recognition and Machine Learning, Springer 2006 (§4.1.2; §4.3.4).
- Crammer & Singer, Ultraconservative online algorithms for multiclass problems, JMLR 3 (2003) 951–991.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.1-3.2-3.3-facts.md

