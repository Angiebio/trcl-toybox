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

Toy 3.2 · about 12 minutes · Aggarwal §3.3

More Than Two Kinds

Your goal: teach Siggy to sort things three ways (chase it, nap on it, run away), then try to stump her with things no straight borders can sort.

Siggy gives each kind its own straight-line score, and the biggest wins, so the map splits into territories with straight borders.

Start
Playing together? After training, one of you points near a border and guesses which kind wins there, and by how much; the other taps the spot to check. Then swap.

In the textbook: the softmax classifier (multinomial logistic regression)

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
Fig. 1. Siggy's three-way map. The shapes are the answers she was told; she sees only the two numbers. After training, each territory is washed in its kind's color, and the purple ink is where two kinds tie for the lead. The crosshair is the probe: tap with “Read the map” on to see her shares there.
nap on it
chase it
run away
a mistake

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor, the arrow keys carry it, and G or Enter puts it down.

12 points: 4 nap on it, 4 chase it, 4 run away. No guess yet.

Step 6 of 8 · Siggy says

One piece each

Here's a limit. Each territory is one piece, with no dents and no holes: if two spots are in my nap territory, so is every spot on the straight path between them. The dashed rubber bands wrap the things I was told about, wherever my guesses land. So if a chase toy turns up in the middle of the nap things, inside their rubber band, I can't give it an island of its own. Something has to stay wrong.

With “Add chase” on, tap inside the nap things' rubber band, then press Play. What do I give up?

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

A rubber band stretched around all of one kind's things, the answers she was told, wherever her guesses land. Since every territory is one piece with no holes, a thing inside another kind's band can't be sorted right without getting some other thing wrong.

Start the tour again

Try this

Sort them, split them, stump them.

Three things to do on the map above. Each row ticks itself when you've done it, and so does the tracker under the map.

1

Sort all three kinds

With the softmax brain, press Play until every thing sits in its own territory and her average ouch is under 0.15. On the starting points every thing is right after 9 steps, but she keeps going until she's sure enough: 335 steps in all. (With other points a perfect sort can be impossible.)

·

2

Find a near-tie

With softmax solved, put the probe where every kind gets between 25% and 40%. Drag it slowly and watch the bars. Can you get closer still to a third each?

·

3

No island

Put a thing inside a different kind's rubber band, then let softmax train 300 steps. Something stays wrong: the thing you hid, or a neighbor she gives up for it. (Switch the rubber bands on to see them.)

·

0 of 3 done.

More to try
Erase every run-away thing and train. Does “run away” still get any share, or any territory? (A whisper of share everywhere, and no territory: this softmax keeps all three scores, and nothing pulls the third one up. A softmax built with only two scores is exactly Toy 3.1's logistic regression; the science below shows why.)
Train softmax, then drag the bee toward the chase toys, slowly. Where does its territory let it go before something goes wrong?
Train the perceptron, then softmax, from the starting points. Do their borders land in the same places? Which one leaves more room around the things nearest a border?
Put the probe far out in a corner, deep in one territory, then train longer. Does the share keep creeping toward 100%? What would that number mean for a brand-new thing that landed there?
Make a ring: chase toys in a circle around a nap thing in the middle. How many mistakes does softmax end up making?

What just happened

One score per kind, and the map sorts itself.

A single line can only say yes or no. To say which of three, Siggy kept three scores, one per kind, each built the same way as before: a pull (weight) for each feature plus a mood (bias). Whichever score is biggest wins the spot, and softmax turns the three scores into shares that add up to 100%. Each training step combined every thing's ask (more share for its own kind, less for the kinds that wrongly claimed it) into one nudge.

The territories it drew have two properties that come straight from the scores being straight-line scores. Their borders are straight, because a border is where two kinds tie for the lead. And each territory is one piece with no dents or holes, which is why a thing hidden inside another kind's rubber band always costs her something: the hidden thing, or a neighbor. The shares are her estimates: a score, not a promise, until they're checked on new things. The multiclass perceptron drew straight borders too, but stopped at its first working sort and showed raw scores instead of percentages.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a kind	k = 0, 1, 2	a class
one straight-line score per kind	sₖ = wₖ · x + bₖ	a linear score (a logit)
the shares	e^sₖ / Σⱼ e^sⱼ	softmax outputs
a territory	where sₖ is biggest	a decision region
a border	sₖ = sⱼ, both ahead of the third	a decision boundary
ouch	−log(share of the right kind)	cross-entropy (log loss)
a rubber band		the convex hull
one piece, no dents or holes		convex
softmax, the whole brain		multinomial logistic regression

The science below · optional

For the curious: why the pieces are straight and whole.

You don't need any of this to play.

Borders are straight, territories are whole

Kind k's score is sₖ = wₖ₁x₁ + wₖ₂x₂ + bₖ. The border between kinds k and j is where they tie for the lead, sₖ = sⱼ with both ahead of the third kind. That's part of the straight line (wₖ − wⱼ) · x + (bₖ − bⱼ) = 0. (Scores of 8, 2 and 2 contain a tie, but not one that matters.) Take two spots A and B in k's territory, so sₖ beats every other score at both. Every spot on the straight path between them has scores that are a weighted average of the scores at A and B, so sₖ still beats every other score there. That's why each territory is one convex piece. Christopher Bishop's textbook puts it in a sentence: “The decision regions of such a discriminant are always singly connected and convex.”

That's also the proof behind the rubber-band challenge: if all of one kind's things were sorted right, their whole rubber band would be inside that kind's territory, so a different kind's thing inside the band would be sorted wrong. Either way, something is wrong: the hidden thing, or one of the things around it. (Some arrangements are impossible even without a thing inside another kind's band, but the toy only claims this one.) None of this limits networks whose scores bend: it comes from the scores being straight-line scores of these two features.

Why not three yes-or-no lines?

You could train one yes-or-no line per kind, “chase or not”, “nap or not”, “run or not”, and let them vote. The trouble is the spots where two lines both say yes, or none does: nobody owns them. Bishop's Figure 4.2 shows these ambiguous regions, a point he credits to Duda and Hart's 1973 textbook. Comparing the three yes-or-no scores and letting the biggest win removes the gaps, and with straight-line scores that's one score per kind again. Every spot then belongs to someone, except exactly on a border, where two kinds tie for the lead and the toy counts it as nobody's.

How softmax learns, in symbols

For a thing x of kind y, the shares are qₖ = e^sₖ / Σⱼ e^sⱼ and the ouch is −log q_y. Its slope with respect to kind k's pulls is (qₖ − [k = y]) · x, where [k = y] is 1 for the true kind and 0 otherwise. So each step moves the true kind's pulls toward the thing by (1 − q_y), and every other kind's pulls away from it by its share qₖ. The toy averages that over all twelve things, adds a small penalty (0.001 × each pull, which keeps the pulls from growing forever once everything is right), and takes steps of size 2. All numbers start at zero, so every share starts at a third.

With two kinds, softmax's share for kind 1 is e^s₁ / (e^s₀ + e^s₁) = 1 / (1 + e^−(s₁ − s₀)): the S-shaped sigmoid of the difference between the two scores. Logistic regression, from Toy 3.1, is the two-kind case.

Shares, sureness and calibration

Softmax's shares are its estimated chances: in statistics, multinomial logistic regression's predicted probabilities. Whether they deserve trust as chances is a separate question called calibration: of all the times it says 90%, is it right about 90% of the time? That depends on the training and has to be checked on new things. Deep inside a territory the shares keep creeping toward 100% as the scores pull apart, even far from any thing the toy has ever seen. A share there says how much one score beats the others, not how much anyone should trust it.

The multiclass perceptron

It keeps the same three scores. When the right kind's score isn't strictly the biggest, it adds the thing to the right kind's pulls (and 1 to its mood) and subtracts it from the kind that wrongly scored highest. Koby Crammer and Yoram Singer call this the “max update”, since it “changes only two of the prototypes on each round”. Like Rosenblatt's rule, it settles if some sort with one straight-line score per kind gets every thing right: Crammer and Singer prove a bound of 2R²/γ² mistakes, which shrinks to the ordinary perceptron's bound with two kinds. On the starting points it settles after 29 nudges, in 11 rounds.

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

← Previous · Toy 3.1
Four Ways to Draw a Line
Next · Toy 3.3 →
Squeeze and Rebuild

Chapter 3 · Machine Learning with Shallow Neural Networks

3.1
Four Ways to Draw a Line
3.2
More Than Two Kinds
you're here
3.3
Squeeze and Rebuild
3.4
Recommend Me a Toy
3.5
Words Near Words

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# More Than Two Kinds · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/multiclass/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 3.2, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/multiclass (MIT).

## The learner's goal

Teach Siggy to sort things three ways (chase it, nap on it, run away) with a softmax classifier, then try to stump her with things no straight borders can sort. Three challenges: train softmax until it sorts all three kinds; with it trained, find a near-tie, a spot where every kind gets between a quarter and 40% of the share; and hide a thing inside another kind's rubber band, then watch softmax train and see what stays wrong.

## How to help

- Ask before telling. "Where do you think all three shares would be equal?" works better than pointing at the spot.
- The core idea: each kind gets its own straight-line score, pulls (weights) × features + mood (bias), and the biggest score wins. Softmax turns the three scores into shares that add up to 100%. A border is where two kinds tie for the lead, so it's a straight line; each kind's territory is one convex piece (no dents or holes). The limit comes from the scores being straight-line scores of these two features, not from having one score per kind: networks with bent scores can carve much stranger territories.
- Challenge 1 (sort): with the softmax brain, press Play from a fresh start until every thing is in its own territory and the average ouch (log loss) is under 0.15. On the starting points every thing is right after 9 steps, but "solved" takes 335 (step size 2): the ouch keeps falling as the right kinds' shares grow. With other points a perfect sort can be impossible.
- Challenge 2 (a near-tie): with softmax solved, put the probe ("Read the map") where every kind's share is between 25% and 40%. That's right next to where the three borders meet (exactly there, a third each). Hint: drag the probe slowly toward the meeting point and watch the bars even out.
- Challenge 3 (no island): add or move a thing so it sits inside the rubber band of a different kind (switch the rubber bands on to see them), then let softmax train 300 steps. Something stays wrong: maybe that thing, maybe a neighbor softmax gives up for it, because a territory can't have a hole. Hint: a chase toy among the nap things.
- The shares are softmax's estimated chances (in statistics, its predicted probabilities). Whether a 90% share comes true about 90% of the time on new things is calibration, which has to be checked. House words: a score, not a promise, until it's checked.
- "Inside another kind's rubber band" is enough to make a perfect sort impossible for one straight-line score per kind (convexity), but it isn't the only way: some arrangements are impossible without any point inside another's band. The toy only claims the first.
- The multiclass perceptron (brain switch) uses the same kind of scores and straight borders but stops as soon as every answer is right (if possible); on the probe it shows raw scores, not percentages.
- Use their words: chase it, nap on it, run away; score, share, territory, border, rubber band, ouch. Textbook words: logit or score, softmax probability, decision region, decision boundary, convex hull, cross-entropy.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Chase it, nap on it or run away: a softmax classifier carves the map into territories with straight borders.

### The guided tour (what Siggy says, step by step)

1. **Three kinds of things.** Not everything is a toy or not a toy. Some things I chase, some I nap on, and some I run away from. Across: how much a thing moves. Up: how loud it is. Orange circles I chase, purple squares I nap on, green triangles I run away from. Those shapes are the answers I was told; to guess, I only get the two numbers.
   *Try it:* Find the laser pointer and the robot vacuum. They both move a lot, so why don't I treat them the same?
2. **One score per kind.** One line can only say yes or no. For three kinds I keep three scores, one per kind, each with its own pulls (weights) and its own mood (bias, a starting lean), and whichever score is biggest wins. Softmax turns the three scores into shares that add up to 100%, like in Toy 1.5. Right now all my numbers are zero, so it's a three-way tie everywhere.
   *Try it:* Tap anywhere on the map to read my shares there. Is there any spot that isn't a third each?
3. **Learning three ways at once.** Each step, every thing asks for more share for its own kind and less for the kinds that wrongly claimed it, and I combine all those asks into one nudge to my numbers. One thing can lose a little ground while the group gains. Press Play and watch the map split into three territories, one per kind.
   *Try it:* Press Play. How many steps until every thing sits in its own kind's territory? Does Play stop there?
4. **Borders are ties.** Each purple border is where two kinds tie for the lead: one kind wins on one side, the other on the other. Every score is a straight-line score, so every border is a straight line. On these points the three borders meet at one spot.
   *Try it:* Drag the probe slowly across a border. Watch two shares trade places.
5. **Sure isn't the same as right.** Deep inside a territory my share for that kind gets close to 100%. That's a score, not a promise: it says how far that kind's score beats the others there, not how often I'd be right about a new thing in that spot. And where the three borders meet, all three scores tie: a third each.
   *Try it:* Find a near-tie: a spot where every kind gets between a quarter and 40%.
   *Note:* Whether a share of 90% comes true 90% of the time is called calibration. It has to be checked on new things.
6. **One piece each.** Here's a limit. Each territory is one piece, with no dents and no holes: if two spots are in my nap territory, so is every spot on the straight path between them. The dashed rubber bands wrap the things I was told about, wherever my guesses land. So if a chase toy turns up in the middle of the nap things, inside their rubber band, I can't give it an island of its own. Something has to stay wrong.
   *Try it:* With “Add chase” on, tap inside the nap things' rubber band, then press Play. What do I give up?
7. **Another teacher.** The multiclass perceptron keeps one straight-line score per kind too. When it's wrong about a thing, it raises the right kind's score and lowers the kind that wrongly won, and it stops as soon as every answer is right, if that's possible. Its borders are straight as well, and its probe shows raw scores without turning them into percentages.
   *Try it:* Press Play. Do its territories end up where softmax's did?
8. **Your turn.** Three things to try, and the tracker under my map ticks each one. Train softmax until it sorts all three kinds. Find a near three-way tie. Then hide a thing inside another kind's rubber band and see what I give up.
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

Each kind's territory is washed in its color: lilac for nap, orange for chase, green for run away. Purple ink marks the borders, where two scores tie. A dashed ring marks a thing in the wrong territory. The probe is a small crosshair; the bars beside the map show softmax's shares there (or the perceptron's raw scores). Dashed outlines in the three colors are the rubber bands, when switched on.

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

- With one linear score per class and the biggest winning, the border between two classes is where they tie for the lead, a straight line, and every class's region is convex: Bishop (2006, §4.1.2): "The decision regions of such a discriminant are always singly connected and convex."
- Three separate yes/no votes (one-versus-the-rest, or one-versus-one) can leave ambiguous regions (Bishop §4.1.2, Fig. 4.2, crediting Duda and Hart 1973). Comparing the yes/no scores and taking the biggest removes the gaps; with straight-line scores that's one score per class again.
- The softmax classifier is multinomial logistic regression (Aggarwal §3.3.3's title). With two classes it reduces to the sigmoid of the score difference.
- Softmax's gradient for one point and one class is (share − 1 if that's the true class, else share) times the features.
- The multiclass perceptron's "max update" raises the true class and lowers the highest-scoring wrong class (Crammer & Singer 2003, §8); on data one-score-per-class can sort, it makes at most 2R²/γ² mistakes (their Theorem 3).
- Softmax was named by John Bridle in 1989–90 (Toy 1.5).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.3.1 multiclass perceptron, §3.3.2 Weston–Watkins SVM, §3.3.3 multinomial logistic regression).
- Bishop, Pattern Recognition and Machine Learning, Springer 2006 (§4.1.2; §4.3.4).
- Crammer & Singer, Ultraconservative online algorithms for multiclass problems, JMLR 3 (2003) 951–991.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.1-3.2-3.3-facts.md

