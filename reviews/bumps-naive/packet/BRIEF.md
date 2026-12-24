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
All toys › Chapter 6: Bumps that bend space

Toy 6.1 · about 12 minutes · Aggarwal §6.2–6.3

Bumps That Bend Space

Your goal: split Siggy's cozy spots from the chilly ones. First try one straight line; then drag a bump onto the warm spot and see what a straight cut can do.

On the way you'll meet radial basis functions, the hidden layer of an RBF network, and see how measuring something new about every spot can let a straight cut split a pattern that no straight line could.

Start
Playing together? One of you moves the line, and later the bumps; the other calls out how many spots are on the wrong side.

THE GOAL
Split the cozy spots from the chilly ones.
One straight line can't.
A bump can.

0
still
wiggly
how much it wiggles →
quiet
noisy
↑ how much noise it makes
A
B
6 on the wrong side (6 of 12 right)
2 bumps, width 0.13. With these bumps, the best any straight cut in Fig. 2 could get: 7 of 12 right.

The fun map (Toy 1.8's things): fun means it wiggles or makes noise, but not both (XOR). Orange circles are fun, lilac squares are not.

Try this
circle
two spots
XOR
0 of 3
Fig. 1. Siggy's map. The purple ink is her border: the orange kind on the orange side, the lilac kind on the lilac side. Each bump is a green letter in rings: closeness is 1 at the letter, about 0.61 at the solid ring and 0.14 at the dashed one, and keeps fading beyond. Drag the letter to move the bump.
fun
not fun
a mistake (wrong side, or right on the border)

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor, the arrow keys carry it, and G or Enter puts it down. When the line shows round knobs, comma and period turn it, and minus and equals slide it (unless it's stuck at the corner). To move a bump, put the cursor near its letter, press G, carry it with the arrow keys, and press G or Enter to put it down.

12 points: 6 fun, 6 not fun. 6 on the wrong side.

Step 6 of 7 · Siggy says

That's a network

Each bump is a helper, a hidden unit whose answer is a closeness. My output weighs those answers with its pulls, adds its mood, and gives a score; the cut, and my border in the room, is where that score is exactly 0. Together they're a radial basis function network. Remember Toy 1.8's fun puzzle? A thing is fun if it wiggles or makes noise, but not both: exclusive-or, XOR. Its helpers turned a straight-line score into a smooth reading between −1 and 1; mine give a reading that fades in every direction from a center.

On the fun map, drag bumps A and B to two corners you think will help, then press Play under Fig. 2.

Play moves only the cut, never your bumps. If the status under Fig. 2 says no cut can split them, move the bumps.

Back
Skip to free play
Next
0
far
on it
closeness to bump A →
on it
↑ closeness to bump B
Step
Play
Reset
Speed
Slow
Medium
Fast

Drag a round knob to move the line yourself.
Flip sides

With these bumps no straight cut can get every spot (the best gets 7 of 12): spots of both kinds land too close together, sometimes on top of each other. Move the bumps; Play only moves the cut.

Fig. 2. Bump space: every spot re-plotted by its closeness to bump A (across) and to bump B (up), from 0 far away to 1 right on the bump; with no bump B, everyone sits on the bottom edge. The purple line is the cut, where the score is exactly 0. Play trains it (a perceptron); it never moves the bumps.
fun
not fun
a mistake (wrong side, or right on the border)

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor, the arrow keys carry it, and G or Enter puts it down. When the line shows round knobs, comma and period turn it, and minus and equals slide it (unless it's stuck at the corner). Comma and period turn the cut, minus and equals slide it.

12 points: 6 fun, 6 not fun. 6 on the wrong side.

BUMPS · the hidden layer: where each sits, and how far it reaches
One bump (A)
Two bumps (A and B)
Width
0.13

narrow
wide

bump A at 0.50 across, 0.50 up; bump B at 0.50 across, 0.15 up.

MAP · which spots to split
Cozy circle
Two cozy spots
Fun (Toy 1.8)

Start the tour again

Try this

Three borders, one straight cut.

Three things to do on the maps above. Each row ticks itself when you've done it, and so does the tracker under the room map. Your own moves count, even during the tour; the tour's starting bumps never solve a map.

1

One bump, one circle

On the cozy circle, with one bump, get every spot on its own side.

·

2

Two warm spots

On the two cozy spots, with two bumps, get every spot on its own side.

·

3

Bumps beat XOR

On Toy 1.8's fun map, with two bumps, get every thing on its own side.

·

0 of 3 done.

More to try
On the cozy circle, put the bump on the radiator and make it very narrow, 0.04. Press Reset and Play under Fig. 2. A cut that splits them exists; why does mine take so long to find it? (In our run, at 0.04 it hadn't finished after 5,000 rounds; at 0.06 it took 82; from 0.1 to 0.5, 1 round each.) Hint: each mistake nudges the mood by a full step, but the pull only by the spot's closeness, which here is tiny.
On the two cozy spots, with a bump on each, widen the bumps to 0.3 or more. What happens to the chilly spot halfway between the warm ones?
On the fun map, David Broomhead and David Lowe (Rummage's story, below) put their two bumps on the two corners that are NOT fun. Does that work here too? What does the mood have to do?
On the cozy circle, try two bumps both near the radiator. What does Fig. 2 look like now?
In free play, add a cozy spot far out in a corner of the room. Can one bump still do it?

What just happened

You bent the space, then cut it straight.

On the room map, the cozy spots were surrounded: no straight line could split them from the chilly ones. So Siggy measured something new about every spot, its closeness to a bump: 1 right on it, fading toward 0 far away, the same in every direction. Re-plotted by closeness, the cozy spots and the chilly ones sat apart, and a cutoff split them. Back in the room, "closer than this much" is a circle.

Two warm spots needed two closenesses, so bump space became a flat map of its own, closeness to A across and to B up, and a straight cut there drew a border of two loops in the room. That's a radial basis function network. The bumps are the hidden layer, each turning a spot into one number. The output multiplies each number by a pull (a weight), adds a mood (the bias), and gives a score: above 0, cozy; below, chilly. The cut, and the border, is where the score is exactly 0. The score is a strength, not a probability.

ON THE BENCH	IN THE TEXTBOOKS
a bump	a radial basis function (here a Gaussian): one hidden unit
where it sits / how wide it is	its center (prototype, μ) / its bandwidth σ
closeness to a bump	the hidden unit's output, exp(−‖x − μ‖² / 2σ²)
bump space (Fig. 2)	the hidden layer's feature space
pull / mood	an output weight / the output bias
the score (above 0: cozy)	the output unit's weighted sum, thresholded at 0
the straight cut there	the output layer's decision boundary: a linear classifier (here a perceptron)
the curved border in the room	the network's nonlinear decision boundary

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play.

The formula

A bump centered at μ with width σ gives each spot x a closeness

h = exp(−‖x − μ‖² / (2σ²))

which is Aggarwal's eq. 6.1 (he calls σ the bandwidth). With two bumps, a spot becomes the pair (h_A, h_B), and the output is the perceptron's score w_A·h_A + w_B·h_B + b: cozy above 0, chilly below 0, and exactly 0 (on the border) counted as a mistake. With one bump, the border is where h_A = −b/w_A. When that cutoff lies between 0 and 1 it's a circle around μ, with cozy inside if the pull w_A is positive and outside if it's negative; otherwise there's no border in the room at all, and every spot gets the same answer. Aggarwal puts the idea this way: the hidden layer takes points “in which the class structure might not be linearly separable, and transforms them into a new space that is (often) linearly separable.”

Why no line, and no single bump, can do it

On the cozy circle, every cozy spot sits inside the outline you'd get by stretching a rubber band around the chilly spots. A straight line keeps one side's spots and that whole outline on its own side, so any line with all the chilly spots on one side has every cozy spot there too. The best a line can do is call everything chilly: 14 of 22 right (we also checked every possible line).

On the two cozy spots, one chilly spot sits exactly halfway between two cozy ones. A circle is round all the way, so a circle holding both cozy spots holds everything on the straight path between them, the chilly one included. And a circle the other way round, chilly inside and cozy out, would have to hold all the chilly spots and so their whole outline, which has every cozy spot inside it. One bump can only draw one circle, so one bump can't.

The widths matter too. With a bump on each warm spot, every width on the slider through 0.25 allows a perfect cut, and at 0.3, 0.4 and 0.5 none does: the two bumps' readings blur together over the chilly spot between them. A textbook rule of thumb for one shared width, the largest distance between bumps divided by the square root of how many there are (from Aggarwal's slides for the 1st edition), gives 0.44 here: too wide for this map. His slides also suggest tuning the width on validation data: Toy 5.2's held-back checks.

Cover's theorem, said carefully

Aggarwal grounds RBF networks in “Cover's theorem on separability of patterns, which states that pattern classification problems are more likely to be linearly separable when cast into a high-dimensional space with a nonlinear transformation.” The theorem behind that slogan is a count. Thomas Cover's 1965 paper (crediting earlier proofs going back to Ludwig Schläfli) shows that for N points in general position in d dimensions, the number of ways to split them into two kinds that a flat cut through the origin can separate is

C(N, d) = 2 · Σ_(k=0…d−1) (N−1 choose k)

That's a count, not a guess. The chances come in if you imagine giving each point its kind by a fair coin toss: when the number of points is twice the number of directions (N = 2d), exactly half of all the labelings can be split (0.5); with many more points than that, almost none can. For the four corners of a square, cut by a line that needn't pass through the corner of the map (three numbers: two pulls and a mood), 14 of the 16 labelings can be split; the two that can't are the alternating diagonals, XOR's. (That needs the four spots in a convex shape with no three in a line; other layouts fail differently.)

Three cautions. The cozy circle isn't a coin toss: one bump splits it because the cozy spots are the close ones. Our bumps didn't even add dimensions: one bump turned two numbers into one, two bumps into two. What made the difference is that you aimed them. Cover's own table has the dimension-adding version: keep both coordinates and add the squared distance as a third, and any circle becomes a flat cut. And more bumps aren't free: the cut gets more ways to fit the spots you have, which is Chapter 5's overfitting all over again.

Choosing the bumps

In this toy you place the bumps by hand. Aggarwal's 1st-edition slides give the usual recipes: “The prototypes can be sampled from data or can be centroids of clusters,” learned without the labels, and then the output layer is trained with them. Broomhead and Lowe spread their centers evenly or picked a subset of the training points; John Moody and Christian Darken (1989) trained their “locally-tuned processing units” with a faster hybrid of self-organized and supervised learning. Putting a bump on every training point is possible too (Toy 6.2 does it on a line), and it ties RBF networks to kernel methods such as kernel support vector machines (Aggarwal §6.4).

Compared with Toy 1.8's network: there, each hidden unit scored a spot along a straight line and squeezed that score with tanh into a smooth reading between −1 and 1, so its reading changed across a line (and stayed the same along it). Here each hidden unit's answer changes with distance from a point, the same in every direction. Both are hidden layers that move the data somewhere a straight cut works. Jooyoung Park and Irwin Sandberg proved in 1991 that RBF networks with enough bumps (even all of one width) can approximate a wide class of functions as closely as you like, much as other one-hidden-layer networks can.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Chapter 6, Radial Basis Function Networks: §6.2 Training an RBF Network, §6.3.1–6.3.3 classification and an example of linear separability promoted by RBF. (The 1st edition's Chapter 5.)
D. S. Broomhead and David Lowe, “Multivariable functional interpolation and adaptive networks,” Complex Systems 2 (1988): 321–355, free online.
Thomas M. Cover, “Geometrical and statistical properties of systems of linear inequalities with applications in pattern recognition,” IEEE Transactions on Electronic Computers EC-14 (1965): 326–334, doi:10.1109/PGEC.1965.264137.
John Moody and Christian J. Darken, “Fast learning in networks of locally-tuned processing units,” Neural Computation 1 (1989): 281–294, doi:10.1162/neco.1989.1.2.281.
J. Park and I. W. Sandberg, “Universal approximation using radial-basis-function networks,” Neural Computation 3 (1991): 246–257, doi:10.1162/neco.1991.3.2.246.
Christopher M. Bishop, Pattern Recognition and Machine Learning (Springer, 2006), §6.3 Radial Basis Function Networks.

Peek at the code

Bumps and bump space, in 34 lines.

This is the exact code the toy runs to turn a spot into closenesses and score it, with no machine-learning library. The straight cut is Toy 1.2's perceptron (perceptron.js), trained on the re-plotted spots. You don't need it to play.

Show the code
// rbf.js: bumps that bend space. This is the real code "Bumps
// That Bend Space" runs, shown as it is, with no libraries. A
// bump sits at a center on the map. A spot's closeness to it is
// 1 right on the bump and fades toward 0 far away. Re-plot every
// spot by its closeness to each bump ("bump space"), and a
// straight line there can split spots no straight line could
// split on the map.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { score as lineScore } from "./perceptron.js";

// Closeness to one bump: a bell shape (a Gaussian), the bump
// Aggarwal writes with σ for its width.
export function closeness(spot, center, width) {
  const dx = spot[0] - center[0], dy = spot[1] - center[1];
  return Math.exp(-(dx * dx + dy * dy) / (2 * width * width));
}

// A spot in bump space: its closeness to bump A, and to bump B
// (0 for everyone when there's no bump B).
export function toBumpSpace(spot, bumps, width) {
  return [0, 1].map((k) =>
    (bumps[k] ? closeness(spot, bumps[k], width) : 0));
}

// The network's score at a spot: each closeness times its pull
// (a weight), plus a mood (the bias), as in Toy 1.2's perceptron
// (perceptron.js). Above 0 means "cozy", below 0 "chilly"; exactly
// 0, on the border, counts as a mistake. The bumps are the hidden
// layer, this score is the output, and the cut in bump space (or
// the border on the map) is where the score crosses 0.
export function score(spot, bumps, width, line) {
  return lineScore(line, toBumpSpace(spot, bumps, width));
}

Fig. 3. rbf.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1988

A network borrowed from map-makers.

In 1988 David Broomhead and David Lowe, at the Royal Signals and Radar Establishment in Malvern, England, noticed that a trick numerical analysts used for filling in between scattered measurements, adding up radial basis functions (Toy 6.2 has that story), had the shape of a layered network. They drew it that way: one hidden unit for each center. Their network had a property they prized: learning “is equivalent to the solution of a set of linear equations,” so it had “a guaranteed learning rule.”

They tested it on the puzzle from Toy 1.8, exclusive-or, “a classic example of a logic function that cannot be represented by a linear perceptron.” First they put a bump on each of the four corners. Then they tried “just two radial basis function centers”, on opposite corners, the two where exclusive-or says no. On their own, the two bumps' sum “does not reproduce the required qualitative details of the exclusive-OR function.” Adding a constant at the output, a bias like Siggy's mood, let the whole surface be “floated” to the right level, and two bumps were enough. They found their weights by solving equations; Siggy's cut learns by being nudged after each mistake.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/bumps/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 5.8
Clean Up the Picture
Next · Toy 6.2 →
Connect the Bumps

Chapter 6 · Radial Basis Function Networks

6.1
Bumps That Bend Space
you're here
6.2
Connect the Bumps

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Bumps That Bend Space · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/bumps/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 6.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/bumps (MIT).

## The learner's goal

Siggy, a cartoon black kitten, has a map of the lab floor: cozy spots near a radiator, chilly spots in a ring around them. The learner's goal: split Siggy's cozy spots from the chilly ones. First try one straight line; then drag a bump onto the warm spot and see what a straight cut can do. One bump (a Gaussian radial basis function) re-plots every spot by its closeness to the bump; in that "bump space" a straight cut (a perceptron) splits them, and in the room that cut is a circle. Two bumps handle two warm spots; the same idea solves Toy 1.8's XOR. Bumps = hidden layer, straight cut = output layer: a radial basis function network.

## How to help

- Ask before telling: "Is there any straight line with every chilly spot on one side and every cozy spot on the other?" works better than the answer.
- Don't hand over placements. The warm spots are marked by pictures: the radiator at (0.55, 0.45) on the cozy circle; the radiator at (0.27, 0.3) and the window at (0.73, 0.72) on the two-spot map. On the fun map, bumps on the two fun corners work, and so do bumps on the two not-fun corners.
- Try this (three borders): One bump, one circle: On the cozy circle, with one bump, get every spot on its own side. Two warm spots: On the two cozy spots, with two bumps, get every spot on its own side. Bumps beat XOR: On Toy 1.8's fun map, with two bumps, get every thing on its own side. Credit needs the learner's own moves (dragging a bump, changing the width or the bump count, training or dragging the cut) on the map's own spots since its preset; the tour's starting bumps never separate a map.
- Common mix-ups: the output is a score (each closeness times a pull, the weight, plus a mood, the bias); above 0 is cozy, below 0 chilly, exactly 0 counts as a mistake; the cut in bump space and the curved border in the room are both where the score is 0, the same decision seen two ways; the score is a strength, not a probability; closeness is a number from 0 to 1 (about 0.61 at a bump's solid ring, 0.14 at the dashed one), not a distance; with one bump, every spot sits on the bottom edge of Fig. 2 (only one number) and the border is a circle only when the cutoff lies between 0 and 1 (a negative pull puts cozy outside it); width matters (too narrow and far spots all read about 0, so the cut learns very slowly; too wide and the two warm spots' readings blur together); Play moves only the cut, never the bumps; Cover's theorem is a count of separable labelings (a probability only if labels are fair coin tosses), not a promise that more dimensions always separate.
- Use their words first: bump, closeness, bump space, cut, width. Bring in radial basis function, Gaussian, center or prototype, bandwidth, hidden layer, feature space, linear separability and RBF network when they're ready.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: warmth from a radiator, or the signal strength from a cell tower, fades with distance the same in every direction.

## What the toy shows

Radial basis functions: place a few bumps and a circle becomes something a line can split.

### The guided tour (what Siggy says, step by step)

1. **The cozy circle.** Here's where I nap on the lab floor. The orange circles are cozy spots, close to the old radiator; the lilac squares are chilly ones, further away in every direction. I want a border with every cozy spot on one side and every chilly spot on the other.
   *Try it:* Drag the two round knobs to move my straight line. How many of the 22 spots can you get onto their own side?
2. **Warmth is a bump.** No straight line can do it: the cozy spots are surrounded. But warmth fades the further you walk from the radiator, the same in every direction, and a bump does that too: a closeness reading, 1 right on it, about 0.61 at its solid ring, 0.14 at the dashed one, fading toward 0 beyond, in a bell shape. (Real heat fades its own way; the bump just borrows the idea.) Fig. 2 re-plots every spot by its closeness to bump A, across. That's bump space.
   *Try it:* Drag bump A (the green ring with an A) onto the radiator, the faint picture among the cozy spots. Watch the spots slide across Fig. 2.
   *Note:* With one bump there's only one number per spot, so every spot sits on the bottom edge of Fig. 2.
3. **A straight cut in bump space.** With only bump A, every spot has one number, so they all sit along the bottom edge of Fig. 2: the cozy ones on the right, close to the bump, the chilly ones on the left. A cutoff in the gap splits them. My cut finds it like Toy 1.2's perceptron: each closeness times a pull (a weight), plus a mood (the bias), gives a score; above 0 means cozy, below means chilly, and after every mistake the pull and mood get a nudge.
   *Try it:* Press Play under Fig. 2 and let the cut learn. Then look at the room: what shape is my border there?
   *Note:* Cozy when closeness is above the cutoff means cozy when closer than some distance: a circle around the bump. (If the pull is flipped, cozy is outside the circle instead; and a cutoff off the 0-to-1 scale draws no border at all.)
4. **How wide?** Every bump has a width: how gently its closeness fades. Too narrow, and every spot more than a little way off reads almost exactly 0, so they crowd together at the left of Fig. 2 and my cut has to squeeze between nearly equal numbers. Very wide, and everything reads close to 1 and crowds at the right. On this map that still works; on the next one it won't.
   *Try it:* Slide the width both ways and watch Fig. 2. Then press Reset under Fig. 2 and Play: at which widths does my cut learn slowly?
5. **Two cozy spots.** Now two warm places: the radiator and the sunny window, with chilly spots between them. One bump makes one circle, and any circle big enough for both warm spots holds the chilly spot halfway between them. So: two bumps. Fig. 2 now has two directions, closeness to A across and closeness to B up.
   *Try it:* Put one bump on each warm spot, then press Play under Fig. 2.
6. **That's a network.** Each bump is a helper, a hidden unit whose answer is a closeness. My output weighs those answers with its pulls, adds its mood, and gives a score; the cut, and my border in the room, is where that score is exactly 0. Together they're a radial basis function network. Remember Toy 1.8's fun puzzle? A thing is fun if it wiggles or makes noise, but not both: exclusive-or, XOR. Its helpers turned a straight-line score into a smooth reading between −1 and 1; mine give a reading that fades in every direction from a center.
   *Try it:* On the fun map, drag bumps A and B to two corners you think will help, then press Play under Fig. 2.
   *Note:* Play moves only the cut, never your bumps. If the status under Fig. 2 says no cut can split them, move the bumps.
7. **Your turn.** Three maps, three borders: the cozy circle with one bump, the two cozy spots with two, and the fun map with two. The tracker under the map ticks each one.
   *Try it:* The details are just below the bench, under “Try this”.

### The world

Three maps, laid out by rule (no randomness), coordinates 0 to 1:
- Cozy circle: 8 cozy spots within 0.13 of the radiator and 14 chilly spots in a ring 0.29 to 0.37 away. The best any straight line can do is 14 of 22 (all chilly): every cozy spot lies inside the chilly spots' outline.
- Two cozy spots: 10 cozy spots (5 by the radiator, 5 by the window), 12 chilly ones, one exactly halfway between the two warm spots (so no single circle, i.e. no single bump, can split them; and every cozy spot is inside the chilly spots' outline, which rules out a circle the other way round). With a bump on each warm spot, widths 0.04, 0.06, 0.08, 0.1, 0.13, 0.16, 0.2, 0.25 separate them; wider ones don't. The rule of thumb "largest distance between bumps over √(number of bumps)" gives 0.44, too wide here.
- Fun: Toy 1.8's twelve things (wiggle across, noise up): fun means it wiggles or makes noise but not both, exclusive-or (XOR).

The room map (Fig. 1): drag the bump letters A and B (or keyboard G + arrows). Fig. 2: every spot at (closeness to A, closeness to B), closeness = exp(−distance² / (2·width²)); 0 for B when there is no bump B. The cut is a perceptron (Toy 1.2's rule, step 0.5) starting at w = (1, 0), b = -0.99, which never separates a map; Play trains it, its knobs drag it. Width stops: 0.04, 0.06, 0.08, 0.1, 0.13, 0.16, 0.2, 0.25, 0.3, 0.4, 0.5 (start 0.13).

With the bump on the radiator, the cut needs 0.04: not finished in 5,000 rounds; 0.06: 82 rounds; 0.08: 4 rounds; 0.1: 1 rounds; 0.13: 1 rounds; 0.16: 1 rounds; 0.2: 1 rounds; 0.25: 1 rounds; 0.3: 1 rounds; 0.4: 1 rounds; 0.5: 1 rounds.

### What the glow means

Fig. 1, the room: orange circles cozy (or fun), lilac squares chilly (or not fun); pictures mark the radiator and the window; each bump is a green ring (one width, solid; two widths, dashed) with its letter in a white circle; the purple ink is the border, the wash is orange where the network says cozy and lilac where it says chilly; dashed orange rings mark mistakes. Fig. 2, bump space: the same spots re-plotted; the purple line is the straight cut with two round knobs; Step, Play and Reset train it.

## The code the toy runs (exactly)

```js
// rbf.js: bumps that bend space. This is the real code "Bumps
// That Bend Space" runs, shown as it is, with no libraries. A
// bump sits at a center on the map. A spot's closeness to it is
// 1 right on the bump and fades toward 0 far away. Re-plot every
// spot by its closeness to each bump ("bump space"), and a
// straight line there can split spots no straight line could
// split on the map.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { score as lineScore } from "./perceptron.js";

// Closeness to one bump: a bell shape (a Gaussian), the bump
// Aggarwal writes with σ for its width.
export function closeness(spot, center, width) {
  const dx = spot[0] - center[0], dy = spot[1] - center[1];
  return Math.exp(-(dx * dx + dy * dy) / (2 * width * width));
}

// A spot in bump space: its closeness to bump A, and to bump B
// (0 for everyone when there's no bump B).
export function toBumpSpace(spot, bumps, width) {
  return [0, 1].map((k) =>
    (bumps[k] ? closeness(spot, bumps[k], width) : 0));
}

// The network's score at a spot: each closeness times its pull
// (a weight), plus a mood (the bias), as in Toy 1.2's perceptron
// (perceptron.js). Above 0 means "cozy", below 0 "chilly"; exactly
// 0, on the border, counts as a mistake. The bumps are the hidden
// layer, this score is the output, and the cut in bump space (or
// the border on the map) is where the score crosses 0.
export function score(spot, bumps, width, line) {
  return lineScore(line, toBumpSpace(spot, bumps, width));
}
```

## The science, briefly

- Aggarwal 2nd ed. eq. 6.1: hᵢ = exp(−‖X − μᵢ‖² / (2σᵢ²)); the hidden layer takes points 'in which the class structure might not be linearly separable, and transforms them into a new space that is (often) linearly separable'; he grounds this in 'Cover's theorem on separability of patterns'.
- Cover (1965), Theorem 1: there are C(N, d) = 2 Σ_{k=0}^{d−1} (N−1 choose k) homogeneously linearly separable dichotomies of N points in general position in d dimensions (proved in different forms by many authors, the proof going back to Schläfli). With random labels, P(2d, d) = ½. His Table I includes the hypersphere case φ(x) = (1, x, ‖x‖²): circles become flat cuts. Four points in the plane: 14 of 16 labelings are line-separable; the other two are XOR.
- Broomhead & Lowe (1988, Royal Signals and Radar Establishment, Malvern): RBF interpolation drawn as a layered network, 'learning is equivalent to the solution of a set of linear equations'; they solved XOR exactly with four centers, then tried 'just two radial basis function centers' on the opposite corners (0,0) and (1,1): without an output bias the sum 'does not reproduce the required qualitative details of the exclusive-OR function'; with a bias the surface could be 'floated' to the right level. They solved for weights; this toy's perceptron learns by mistake-driven nudges.
- Aggarwal's 1st-edition slides: prototypes 'sampled from data or ... centroids of clusters'; heuristic widths d_max/√m and 2·d_ave; the width can be tuned on validation data. Moody & Darken (1989): 'locally-tuned processing units' with hybrid self-organized and supervised learning. Park & Sandberg (1991): universal approximation with RBF networks.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (Ch. 6, §6.2–6.3).
- Broomhead & Lowe, Multivariable functional interpolation and adaptive networks, Complex Systems 2:321–355 (1988), https://www.complex-systems.com/abstracts/v02_i03_a05/
- Cover, Geometrical and statistical properties of systems of linear inequalities with applications in pattern recognition, IEEE Trans. Electronic Computers EC-14:326–334 (1965), doi:10.1109/PGEC.1965.264137.
- Moody & Darken, Fast learning in networks of locally-tuned processing units, Neural Computation 1:281–294 (1989), doi:10.1162/neco.1989.1.2.281.
- Park & Sandberg, Universal approximation using radial-basis-function networks, Neural Computation 3:246–257 (1991), doi:10.1162/neco.1991.3.2.246.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.7-6.1-6.2-facts.md

