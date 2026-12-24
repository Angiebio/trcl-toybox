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

Toy 6.1 · Aggarwal §6.2–6.3

Bumps That Bend Space

Your goal: split Siggy's cozy spots from the chilly ones. First try one straight line; then drag a bump onto the warm spot and see what a straight cut can do.

First try one straight line on Siggy's map of cozy and chilly spots; it can't do it. Then drag a bump onto the warm spot. On the way you'll meet radial basis functions, the hidden layer of an RBF network, and the trick of moving data into a new space where a straight line is enough.

Start
Playing together? One of you drags the bumps on the room map; the other watches Fig. 2 and calls out when a straight cut could split the spots.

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
6 on the wrong side
2 bumps, width 0.13. With these bumps, the best any straight cut in Fig. 2 could do: 7 of 12.

On this map: orange circles are fun, lilac squares are not fun (Toy 1.8's things).

Try this
circle
two spots
XOR
0 of 3
Fig. 1. The lab floor. The purple ink is Siggy's border: “cozy” on the orange side, “chilly” on the lilac side. Each bump is a green ring with a letter: one width out (solid) and two widths out (dashed). Drag the letter to move it.
cozy
chilly
a mistake (wrong side, or right on the line)

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor, the arrow keys carry it, and G or Enter puts it down. When the line shows round knobs, comma and period turn it, and minus and equals slide it (unless it's stuck at the corner). To move a bump, put the cursor near its letter, press G, carry it with the arrow keys, and press G or Enter to put it down.

12 points: 6 fun, 6 not fun. 6 on the wrong side.

Step 6 of 7 · Siggy says

That's a network

Each bump is a helper, a hidden unit whose answer is a closeness. My cut weighs their answers and adds a mood: the output. Together they're a radial basis function network. Remember Toy 1.8's fun puzzle, XOR, that one straight line couldn't solve? Its helpers made straight cuts and bent them. Bumps make round hills instead.

Try the fun map: put a bump where you think it helps, then press Play under Fig. 2.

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

6 on the wrong side of the cut.

Fig. 2. Bump space: every spot re-plotted by its closeness to bump A (across) and to bump B (up), from 0 far away to 1 right on the bump. The purple line is a straight cut (a perceptron); Play trains it.
cozy
chilly
a mistake (wrong side, or right on the line)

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
On the cozy circle, put the bump on the radiator and make it very narrow, 0.04. Press Reset and Play under Fig. 2. A cut that splits them exists; why does mine take so long to find it? (At 0.04 it hadn't finished after 5,000 rounds; at 0.06, 73 rounds; from 0.1 on, one or two.)
On the two cozy spots, with a bump on each, widen the bumps past 0.25. What happens to the chilly spot halfway between the warm ones?
On the fun map, David Broomhead and David Lowe (Rummage's story, below) put their two bumps on the two corners that are NOT fun. Does that work too? Why?
On the cozy circle, try two bumps both near the radiator. What does Fig. 2 look like now?
In free play, add a cozy spot far out in a corner of the room. Can one bump still do it?

What just happened

You bent the space, then cut it straight.

On the room map, the cozy spots were surrounded: no straight line could split them from the chilly ones. So Siggy measured something new about every spot, its closeness to a bump: 1 right on it, fading toward 0 far away, the same in every direction. Re-plotted by closeness, the cozy spots and the chilly ones sat apart, and a straight cut split them. Back in the room, "closer than this much" is a circle.

Two warm spots needed two closenesses, so bump space became a flat map of its own, closeness to A across and to B up, and the same kind of straight cut there drew a curvy border in the room. That's a radial basis function network: the bumps are the hidden layer, each turning a spot into one number, and the cut is the output, weighing those numbers and adding a mood.

ON THE BENCH	IN THE TEXTBOOKS
a bump	a radial basis function (here a Gaussian): one hidden unit
where it sits / how wide it is	its centre (prototype, μ) / its bandwidth σ
closeness to a bump	the hidden unit's output, exp(−‖x − μ‖² / 2σ²)
bump space (Fig. 2)	the hidden layer's feature space
the straight cut there	the output layer: a linear classifier (here a perceptron)
the curved border in the room	the network's nonlinear decision boundary

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play.

The formula

A bump centred at μ with width σ gives each spot x a closeness

h = exp(−‖x − μ‖² / (2σ²))

which is Aggarwal's eq. 6.1 (he calls σ the bandwidth). With two bumps, a spot becomes the pair (h_A, h_B), and the output is the perceptron's score w_A·h_A + w_B·h_B + b: cozy above 0. With one bump, w_A·h_A + b > 0 is the same as "closer to μ than some distance", a circle. Aggarwal puts the idea this way: the hidden layer takes points “in which the class structure might not be linearly separable, and transforms them into a new space that is (often) linearly separable.”

Why no line, and no single bump, can do it

On the cozy circle, every cozy spot sits inside the outline you'd get by stretching a rubber band around the chilly spots. A straight line keeps one side's spots and that whole outline on its own side, so any line with all the chilly spots on one side has every cozy spot there too. The best a line can do is call everything chilly: 14 of 22 right (we also checked every possible line).

On the two cozy spots, one chilly spot sits exactly halfway between two cozy ones. A circle is round all the way, so a circle holding both cozy spots holds everything on the straight path between them, the chilly one included. And a circle the other way round, chilly inside and cozy out, would have to hold all the chilly spots and so their whole outline, which has every cozy spot inside it. One bump can only draw one circle, so one bump can't.

The widths matter too. With a bump on each warm spot, widths up to 0.25 split them; wider, the two bumps' warmth blurs together over the chilly spot between them. A textbook rule of thumb for one shared width, the largest distance between bumps divided by the square root of how many there are (from Aggarwal's slides for the 1st edition), gives 0.44 here: too wide for this map. His slides also suggest tuning the width on validation data: Toy 5.2's held-back checks.

Cover's theorem, said carefully

Aggarwal grounds RBF networks in “Cover's theorem on separability of patterns, which states that pattern classification problems are more likely to be linearly separable when cast into a high-dimensional space with a nonlinear transformation.” The theorem behind that slogan is a count. Thomas Cover's 1965 paper (crediting earlier proofs going back to Ludwig Schläfli) shows that for N points in general position in d dimensions, the number of ways to split them into two kinds that a flat cut through the origin can separate is

C(N, d) = 2 · Σ_(k=0…d−1) (N−1 choose k)

So when the kinds are assigned at random, and the number of points is twice the number of directions (N = 2d), exactly half the splits are possible (0.5); with many more points than that, almost none are. For four spots on a map, cut by a line that needn't pass through the corner (three numbers: two pulls and a mood), 14 of the 16 ways to label them can be split; the two that can't are XOR's.

Two cautions. The theorem is about random labels; the cozy circle isn't random, and one bump splits it because the cozy spots are the close ones. (Cover's own table includes exactly this case: add the squared distance from a centre as a new measurement, and circles become flat cuts.) And more bumps aren't free: the cut gets more ways to fit the spots you have, which is Chapter 5's overfitting all over again.

Choosing the bumps

In this toy you place the bumps by hand. Aggarwal's 1st-edition slides give the usual recipes: “The prototypes can be sampled from data or can be centroids of clusters,” learned without the labels, and then the output layer is trained with them. Broomhead and Lowe spread their centres evenly or picked a subset of the training points; John Moody and Christian Darken (1989) trained their “locally-tuned processing units” with a faster hybrid of self-organized and supervised learning. Putting a bump on every training point is possible too (Toy 6.2 does it on a line), and it ties RBF networks to kernel methods such as kernel support vector machines (Aggarwal §6.4).

Compared with Toy 1.8's network: there, each hidden unit scored a spot along a straight line and bent the score with tanh, so its answer changed across a line. Here each hidden unit's answer changes with distance from a point, the same in every direction. Both are hidden layers that move the data somewhere a straight cut works. Jooyoung Park and Irwin Sandberg proved in 1991 that RBF networks with enough bumps (even all of one width) can approximate a wide class of functions as closely as you like, much as other one-hidden-layer networks can.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Chapter 6, Radial Basis Function Networks: §6.2 Training an RBF Network, §6.3.1–6.3.3 classification and an example of linear separability promoted by RBF. (The 1st edition's Chapter 5.)
D. S. Broomhead and David Lowe, “Multivariable functional interpolation and adaptive networks,” Complex Systems 2 (1988): 321–355, free online.
Thomas M. Cover, “Geometrical and statistical properties of systems of linear inequalities with applications in pattern recognition,” IEEE Transactions on Electronic Computers EC-14 (1965): 326–334, doi:10.1109/PGEC.1965.264137.
John Moody and Christian J. Darken, “Fast learning in networks of locally-tuned processing units,” Neural Computation 1 (1989): 281–294, doi:10.1162/neco.1989.1.2.281.
J. Park and I. W. Sandberg, “Universal approximation using radial-basis-function networks,” Neural Computation 3 (1991): 246–257, doi:10.1162/neco.1991.3.2.246.
Christopher M. Bishop, Pattern Recognition and Machine Learning (Springer, 2006), §6.3 Radial Basis Function Networks.

Peek at the code

Bumps and bump space, in 32 lines.

This is the exact code the toy runs to turn a spot into closenesses and score it, with no machine-learning library. The straight cut is Toy 1.2's perceptron (perceptron.js), trained on the re-plotted spots. You don't need it to play.

Show the code
// rbf.js: bumps that bend space. This is the real code "Bumps
// That Bend Space" runs, shown as it is, with no libraries. A
// bump sits at a centre on the map. A spot's closeness to it is
// 1 right on the bump and fades toward 0 far away. Re-plot every
// spot by its closeness to each bump ("bump space"), and a
// straight line there can split spots no straight line could
// split on the map.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { score as lineScore } from "./perceptron.js";

// Closeness to one bump: a bell shape (a Gaussian), the bump
// Aggarwal writes with σ for its width.
export function closeness(spot, centre, width) {
  const dx = spot[0] - centre[0], dy = spot[1] - centre[1];
  return Math.exp(-(dx * dx + dy * dy) / (2 * width * width));
}

// A spot in bump space: its closeness to bump A, and to bump B
// (0 for everyone when there's no bump B).
export function toBumpSpace(spot, bumps, width) {
  return [0, 1].map((k) =>
    (bumps[k] ? closeness(spot, bumps[k], width) : 0));
}

// The network's score at a spot: a straight line in bump space
// (two pulls and a mood: Toy 1.2's perceptron, perceptron.js)
// applied to the spot's closenesses. Above 0 means "cozy".
// The bumps are the hidden layer; the line is the output.
export function score(spot, bumps, width, line) {
  return lineScore(line, toBumpSpace(spot, bumps, width));
}

Fig. 3. rbf.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1988

A network borrowed from map-makers.

In 1988 David Broomhead and David Lowe, at the Royal Signals and Radar Establishment in Malvern, England, noticed that a trick numerical analysts used for filling in between scattered measurements, adding up radial basis functions (Toy 6.2 has that story), had the shape of a layered network. They drew it that way: one hidden unit for each centre. Their network had a property they prized: learning “is equivalent to the solution of a set of linear equations,” so it had “a guaranteed learning rule.”

They tested it on the puzzle from Toy 1.8, exclusive-or, “a classic example of a logic function that cannot be represented by a linear perceptron.” First they put a bump on each of the four corners. Then they tried “just two radial basis function centers”, on opposite corners, the two where exclusive-or says no, and it still worked.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/bumps/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 6 · Radial Basis Function Networks

6.1
Bumps That Bend Space
you're here
6.2
Connect the Bumps
coming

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
- Common mix-ups: the border in the room is curved but the cut in bump space is straight (they're the same decision seen two ways); closeness is a number from 0 to 1, not a distance; with one bump, every spot sits on the bottom edge of Fig. 2 (only one number); width matters (too narrow and far spots all read about 0, so the cut learns very slowly; too wide and nearby spots blur together); Cover's theorem is a statement about random labels and counts, not a promise that more dimensions always separate.
- Use their words first: bump, closeness, bump space, cut, width. Bring in radial basis function, Gaussian, centre or prototype, bandwidth, hidden layer, feature space, linear separability and RBF network when they're ready.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: warmth from a radiator, or the signal strength from a cell tower, fades with distance the same in every direction.

## What the toy shows

Radial basis functions: place a few bumps and a circle becomes something a line can split.

### The guided tour (what Siggy says, step by step)

1. **The cozy circle.** Here's where I nap on the lab floor. The orange circles are cozy spots, close to the old radiator; the lilac squares are chilly ones, further away in every direction. I want a border with every cozy spot on one side and every chilly spot on the other.
   *Try it:* Drag the two round knobs to move my straight line. How many of the 22 spots can you get on the right side?
2. **Warmth is a bump.** No straight line can do it: the cozy spots are surrounded. But warmth fades the further you walk from the radiator, the same in every direction. That's a bump: closeness, 1 right on it, fading toward 0 far away. Fig. 2 re-plots every spot by its closeness to bump A, across. That's bump space.
   *Try it:* Drag bump A (the green ring with an A) onto the radiator, the faint picture among the cozy spots. Watch the spots slide across Fig. 2.
   *Note:* With one bump there's only one number per spot, so every spot sits on the bottom edge of Fig. 2.
3. **A straight cut in bump space.** In bump space the cozy spots are all on the right, close to the bump, and the chilly ones on the left. One straight cut can split them. My cut is a perceptron, just like Toy 1.2's: two pulls and a mood, nudged after every mistake.
   *Try it:* Press Play under Fig. 2 and let the cut learn. Then look at the room: what shape is my border there?
   *Note:* A straight cut on closeness is the same as 'cozy if closer than this much': a circle around the bump.
4. **How wide?** Every bump has a width: how far its warmth reaches. Too narrow, and every spot more than a little way off reads almost exactly 0, so they crowd together at the left of Fig. 2 and my cut has to squeeze between nearly equal numbers. Too wide, and everything reads nearly 1 and crowds at the right.
   *Try it:* Slide the width both ways and watch Fig. 2. Then press Reset under Fig. 2 and Play: at which widths does my cut learn fastest?
5. **Two cozy spots.** Now two warm places: the radiator and the sunny window, with chilly spots between them. One bump makes one circle, and any circle big enough for both warm spots holds the chilly spot halfway between them. So: two bumps. Fig. 2 now has two directions, closeness to A across and closeness to B up.
   *Try it:* Put one bump on each warm spot, then press Play under Fig. 2.
6. **That's a network.** Each bump is a helper, a hidden unit whose answer is a closeness. My cut weighs their answers and adds a mood: the output. Together they're a radial basis function network. Remember Toy 1.8's fun puzzle, XOR, that one straight line couldn't solve? Its helpers made straight cuts and bent them. Bumps make round hills instead.
   *Try it:* Try the fun map: put a bump where you think it helps, then press Play under Fig. 2.
7. **Your turn.** Three maps, three borders: the cozy circle with one bump, the two cozy spots with two, and the fun map with two. The tracker under the map ticks each one.
   *Try it:* The details are just below the bench, under “Try this”.

### The world

Three maps, laid out by rule (no randomness), coordinates 0 to 1:
- Cozy circle: 8 cozy spots within 0.13 of the radiator and 14 chilly spots in a ring 0.29 to 0.37 away. The best any straight line can do is 14 of 22 (all chilly): every cozy spot lies inside the chilly spots' outline.
- Two cozy spots: 10 cozy spots (5 by the radiator, 5 by the window), 12 chilly ones, one exactly halfway between the two warm spots (so no single circle, i.e. no single bump, can split them; and every cozy spot is inside the chilly spots' outline, which rules out a circle the other way round). With a bump on each warm spot, widths 0.04, 0.06, 0.08, 0.1, 0.13, 0.16, 0.2, 0.25 separate them; wider ones don't. The rule of thumb "largest distance between bumps over √(number of bumps)" gives 0.44, too wide here.
- Fun: Toy 1.8's twelve XOR things (wiggle across, noise up): fun means exactly one trick.

The room map (Fig. 1): drag the bump letters A and B (or keyboard G + arrows). Fig. 2: every spot at (closeness to A, closeness to B), closeness = exp(−distance² / (2·width²)); 0 for B when there is no bump B. The cut is a perceptron (Toy 1.2's rule, step 0.5) starting at w = (1, 0), b = -0.95, which never separates a map; Play trains it, its knobs drag it. Width stops: 0.04, 0.06, 0.08, 0.1, 0.13, 0.16, 0.2, 0.25, 0.3, 0.4, 0.5 (start 0.13).

With the bump on the radiator, the cut needs 0.04: not finished in 5,000 rounds; 0.06: 73 rounds; 0.08: 3 rounds; 0.1: 1 rounds; 0.13: 1 rounds; 0.16: 1 rounds; 0.2: 1 rounds; 0.25: 1 rounds; 0.3: 1 rounds; 0.4: 1 rounds; 0.5: 0 rounds.

### What the glow means

Fig. 1, the room: orange circles cozy (or fun), lilac squares chilly (or not fun); pictures mark the radiator and the window; each bump is a green ring (one width, solid; two widths, dashed) with its letter in a white circle; the purple ink is the border, the wash is orange where the network says cozy and lilac where it says chilly; dashed orange rings mark mistakes. Fig. 2, bump space: the same spots re-plotted; the purple line is the straight cut with two round knobs; Step, Play and Reset train it.

## The code the toy runs (exactly)

```js
// rbf.js: bumps that bend space. This is the real code "Bumps
// That Bend Space" runs, shown as it is, with no libraries. A
// bump sits at a centre on the map. A spot's closeness to it is
// 1 right on the bump and fades toward 0 far away. Re-plot every
// spot by its closeness to each bump ("bump space"), and a
// straight line there can split spots no straight line could
// split on the map.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { score as lineScore } from "./perceptron.js";

// Closeness to one bump: a bell shape (a Gaussian), the bump
// Aggarwal writes with σ for its width.
export function closeness(spot, centre, width) {
  const dx = spot[0] - centre[0], dy = spot[1] - centre[1];
  return Math.exp(-(dx * dx + dy * dy) / (2 * width * width));
}

// A spot in bump space: its closeness to bump A, and to bump B
// (0 for everyone when there's no bump B).
export function toBumpSpace(spot, bumps, width) {
  return [0, 1].map((k) =>
    (bumps[k] ? closeness(spot, bumps[k], width) : 0));
}

// The network's score at a spot: a straight line in bump space
// (two pulls and a mood: Toy 1.2's perceptron, perceptron.js)
// applied to the spot's closenesses. Above 0 means "cozy".
// The bumps are the hidden layer; the line is the output.
export function score(spot, bumps, width, line) {
  return lineScore(line, toBumpSpace(spot, bumps, width));
}
```

## The science, briefly

- Aggarwal 2nd ed. eq. 6.1: hᵢ = exp(−‖X − μᵢ‖² / (2σᵢ²)); the hidden layer takes points 'in which the class structure might not be linearly separable, and transforms them into a new space that is (often) linearly separable'; he grounds this in 'Cover's theorem on separability of patterns'.
- Cover (1965), Theorem 1: there are C(N, d) = 2 Σ_{k=0}^{d−1} (N−1 choose k) homogeneously linearly separable dichotomies of N points in general position in d dimensions (proved in different forms by many authors, the proof going back to Schläfli). With random labels, P(2d, d) = ½. His Table I includes the hypersphere case φ(x) = (1, x, ‖x‖²): circles become flat cuts. Four points in the plane: 14 of 16 labelings are line-separable; the other two are XOR.
- Broomhead & Lowe (1988, Royal Signals and Radar Establishment, Malvern): RBF interpolation drawn as a layered network, 'learning is equivalent to the solution of a set of linear equations'; they solved XOR exactly with four centres and with 'just two radial basis function centers' on the opposite corners (0,0) and (1,1).
- Aggarwal's 1st-edition slides: prototypes 'sampled from data or ... centroids of clusters'; heuristic widths d_max/√m and 2·d_ave; the width can be tuned on validation data. Moody & Darken (1989): 'locally-tuned processing units' with hybrid self-organized and supervised learning. Park & Sandberg (1991): universal approximation with RBF networks.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (Ch. 6, §6.2–6.3).
- Broomhead & Lowe, Multivariable functional interpolation and adaptive networks, Complex Systems 2:321–355 (1988), https://www.complex-systems.com/abstracts/v02_i03_a05/
- Cover, Geometrical and statistical properties of systems of linear inequalities with applications in pattern recognition, IEEE Trans. Electronic Computers EC-14:326–334 (1965), doi:10.1109/PGEC.1965.264137.
- Moody & Darken, Fast learning in networks of locally-tuned processing units, Neural Computation 1:281–294 (1989), doi:10.1162/neco.1989.1.2.281.
- Park & Sandberg, Universal approximation using radial-basis-function networks, Neural Computation 3:246–257 (1991), doi:10.1162/neco.1991.3.2.246.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.7-6.1-6.2-facts.md

