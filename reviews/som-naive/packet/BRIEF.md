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

Toy 12.6 · about 12 minutes · Aggarwal §12.6, 12.6.2

A Map That Sorts Itself

Your goal: press Train and watch a jumble of colors sort itself into a map where colors that look alike sit side by side.

Nobody tells this map where any color goes. It looks at one crayon at a time, finds the square most like it, and nudges that square's color and its neighbors'. Later you'll rush it until it twists, untwist it, and find out why there's no single right map.

Start
Playing together? Before each Train, one of you guesses which corner orange will land in; the other keeps score. Then swap.

In the textbook: a self-organizing map (Kohonen map) · competitive learning · best-matching unit · neighborhood function · topographic error

MAP NO. 12
before
→
after 3,000 steps

100 squares, 200 crayons, one rule. Alike colors end up side by side.

Map no. 10 · step 0 of 3,000

The map: 10 rows of 10 squares. Each square is named for the nearest of 27 named colors.
periwinkle.
	
periwinkle.
	
gray.
	
green.
	
sky blue.
	
orange.
	
gray.
	
periwinkle.
	
periwinkle.
	
orange.


gray.
	
gray.
	
gray.
	
gray.
	
teal.
	
green.
	
green.
	
green.
	
salmon.
	
gray.


orange.
	
periwinkle.
	
sky blue.
	
olive.
	
periwinkle.
	
olive.
	
gray.
	
periwinkle.
	
gray.
	
periwinkle.


teal.
	
green.
	
salmon.
	
olive.
	
salmon.
	
pink.
	
green.
	
periwinkle.
	
salmon.
	
green.


gray.
	
pink.
	
salmon.
	
teal.
	
pink.
	
periwinkle.
	
gray.
	
teal.
	
gray.
	
orange.


periwinkle.
	
salmon.
	
periwinkle.
	
salmon.
	
teal.
	
sky blue.
	
gray.
	
gray.
	
gray.
	
gray.


gray.
	
gray.
	
salmon.
	
green.
	
sky blue.
	
gray.
	
periwinkle.
	
teal.
	
gray.
	
teal.


sky blue.
	
pink.
	
olive.
	
periwinkle.
	
orange.
	
teal.
	
gray.
	
orange.
	
olive.
	
pink.


periwinkle.
	
olive.
	
pink.
	
gray.
	
teal.
	
teal.
	
gray.
	
olive.
	
teal.
	
gray.


gray.
	
orange.
	
periwinkle.
	
periwinkle.
	
olive.
	
teal.
	
gray.
	
orange.
	
periwinkle.
	
salmon.
Fig. 1 · the map, 10 × 10
more red →
↑ more blue
knot = square · dot = crayon
Fig. 2 · the same map as a net
Train
Step
New map

reach 5.0 · pull 0.50

Twisted crayons: 190 of 200

Map no. 10, messy: every square a random mix of red and blue. Press Train or Step.

Find:
twisted
·
untwisted
·
two right
·
0 of 3

The map is a table of 100 squares, each named for its color. Tap a square, or focus the table and use the arrow keys, to read its color as numbers and how many crayons call it home.

Step 6 of 7 · Siggy says

In a hurry

What if I rush? Squeeze the ordering into 20 steps instead of 1,000. Both the reach and the pull fade before the map has found its overall direction. It keeps learning for 2,000 more gentle steps, but some patches never line up. Of 200 maps I made like that, not one came out with no twisted crayons. On the net, a twist looks like a fold.

Drag Ordering time down to 20 steps or fewer, then press Train. How many crayons are twisted? Each dark line joins a twisted crayon's two best squares (one line can stand for several crayons; the counter has the total).

Starting with a small reach does it too. Kohonen warned that if the neighborhood is too small to start with, the map won't be ordered all over; it breaks into patches.

Back
Skip to free play
Next
READ THE MAP · tap a square

Row 5, column 5: pink (red 249, green 128, blue 230). Home to 1 crayon.

Names on the squares
Show twists

When the map is trained, its layout and its corner squares are read here.

Each square is named for the nearest of 27 named colors (red, green and blue each at 0, 128 or 255). The three-letter names: grn green, olv olive, org orange, tea teal, gry gray, sal salmon, sky sky blue, per periwinkle, pnk pink; on the messy map, others too.

REACH AND PULL · the schedule
7
0
reach
0.5
0
pull
steps → 3,000
Fig. 3. How far the pull reaches (in squares) and how strong it is (the share of its own way the best match's color goes) at every step. Step 0 of 3,000: reach 5.0 squares, pull 0.50.
THE DIALS · how the schedule starts
Starting reach
5 squares
Ordering time
1,000 steps

Ordering time is how many steps the reach takes to shrink to 1 square while the pull fades from 0.50 to 0.05; then come 2,000 steps of gentle fine-tuning. Moving a dial starts this map again from its messy start, with the same crayons in the same order.

YOUR MAPS · the last six

Map no. 1 · start 5, ordering 1,000 · none twisted
orange top right, pink top left

Map no. 1 again

Start the tour again

Try this

Twist it, untwist it, find two right answers.

Three things to find. Each one checks itself, here and in the tracker under the map, for maps you made yourself: after moving a dial or pressing New map.

1

Twist a map

Train a map that ends with at least 10 of the 200 crayons twisted: their best square and runner-up don't touch.

·

2

Untwist it

Take a map number that came out twisted and, with dials you choose, train the same map number until none of its crayons is twisted. Same number, same messy start, same crayons in the same order.

·

3

Two right answers

Make two maps with no twisted crayons whose corners are laid out differently (orange or pink in a different place).

·

0 of 3 found so far.

More to try
Set the starting reach to 1 and leave the ordering time at 1,000. That's the other way to fail that Kohonen warned about. Is it worse or better than hurrying?
On a normal run, press Pause early (somewhere around step 50), again around 200, and again around 1,000. When does the map stop looking random? When does the net stop moving much?
Find the shortest ordering time that still sorts map no. 1. Does the same time work for map no. 2?
Step through the first few crayons of a messy map with the starting reach at 7. How many squares change color in one step?
Turn on Names and read a row of a finished map aloud. Do the names change gradually, or jump?

What just happened

Order from one rule, with no teacher.

Nobody showed the map a right answer. The squares never moved; only their colors changed. Each crayon pulled the color of the square most like it a little toward itself, and the colors of that square's neighbors too, a smaller share the farther away they were. Because neighbors change together, squares that sit side by side end up holding colors that look alike, and after 3,000 draws (each crayon goes back in the box, so each was drawn about 15 times) the whole map is sorted. The reach has to start wide so the map agrees on its overall direction first; if it shrinks too soon, some patches may never line up and the map keeps its twists.

And there isn't one right map. A square can be turned four ways and flipped, eight ways in all, and nothing in the rule prefers one: in 200 maps with the usual dials, all 8 turnings and flippings showed up, each between 17 and 33 times. Even maps laid out the same way differ in their details.

Here the crayons differ in just two ways, the same number as the map's directions, so you can watch a flat sheet settle over flat data. Real uses give each item many more numbers than the map has directions (dozens of lab values for each patient, say). Then the map can keep only the strongest resemblances side by side, and it has to bend to do it.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a crayon (its red, green and blue)	x	an input vector, a data point
a square's color	mᵢ	a unit's weight vector (a prototype, a codebook vector)
the best match	c, the square whose mᵢ is nearest x	the best-matching unit, the winner
the pull	α(t)	the learning rate (Kohonen's adaptation gain)
the reach	σ(t)	the neighborhood radius (width)
the share of its own gap a square closes	α(t) · exp(−d²/2σ²)	the neighborhood function hci(t) (often written without α)
ordering time, then fine-tuning		the ordering phase, then the fine-adjustment (convergence) phase
a twisted crayon		a topographic error (counted here with corners as next door)
map no.		the random seed (the initial weights and the order of the data)
learning with no right answers given		unsupervised learning; competitive learning with neighbors

The science below · optional

For the curious: wide then narrow, twists, and eight right answers.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The map, in symbols

Each of the 100 squares holds a color mᵢ = (red, green, blue), each from 0 to 1, starting at random. A crayon x comes out of the box at random. Its best match is the square c whose color is closest in straight-line distance:

‖x − mc‖ = min over i of ‖x − mᵢ‖

Then every square moves toward the crayon, the best match most and the rest by how near they are on the grid (d is the grid distance from square i to c, in squares):

mᵢ ← mᵢ + α(t) · exp(−d² / 2σ(t)²) · (x − mᵢ)

Each square closes a share of its own gap to the crayon: the best match α of its gap, a square σ away exp(−½) ≈ 0.61 times that share of its gap, which is why the dashed circle is drawn at the reach. Beyond the circle the share keeps shrinking but never quite reaches zero. (A square on the circle can travel farther than the best match, because its color started farther from the crayon.) The schedule here: during the ordering time the reach σ shrinks in a straight line from the starting reach to 1 square and the pull α fades from 0.50 to 0.05; then for 2,000 steps the reach stays at 1 and the pull fades to 0.01. The crayon box: 200 crayons, each with green 128 of 255 and red and blue drawn at random (seed 7).

In neural-network words, each square is an output unit, and its three incoming weights store its color; learning moves those weights. That's the form Teuvo Kohonen gave in 1990. His 1982 paper picked the winner a little differently, by the largest product of the input with each unit's weights, kept at the same length (which picks the same unit as the smallest distance would), and already let the step size shrink over time: “A decreasing sequence was necessary for stabilization.”

Why wide, then narrow

Kohonen's advice in 1990: “for good global ordering, it has experimentally turned out to be advantageous to let Nc be very wide in the beginning and shrink monotonically with time” (Nc is the neighborhood around the best match c). His explanation: a wide neighborhood “first induces a rough global order,” and narrowing it later “improves the spatial resolution of the map; the acquired global order, however, is not destroyed later on.” His rule of thumb was a pull that starts close to 1 and falls over roughly the first 1,000 steps while the radius shrinks to about one unit, then small values (about 0.01 or less) for a long fine-tuning phase. This toy starts gentler (0.50) and takes far fewer steps than the up to 100,000 he used, which is plenty for 100 squares and a box of crayons that differ in only two ways.

He also wrote down what goes wrong: “If the neighborhood is too small to start with, the map will not be ordered globally. Instead various kinds of mosaic-like parcellations of the map are seen, between which the ordering direction changes discontinuously.” Those patches are the twists. And in 2013: “the final value of σ shall not go to zero, because otherwise the process loses its ordering power.” Here it stops at 1.

Measured here, with map numbers 1 to 200: with the usual dials (start 5, ordering 1,000), 200 of 200 maps came out with no twisted crayons. Squeeze the ordering into 20 steps and 0 of 200 did (on average 11 crayons were twisted); into 10 steps, 0 of 200 (on average 26). Start the reach at 1 square with the usual ordering time and 2 of 200 did (on average 22).

A mathematical result points the same way. Ed Erwin, Klaus Obermayer and Klaus Schulten proved in 1992, for a chain of units mapping a line, that with the usual bell-shaped neighborhood there's a width above which stuck in-between states can't exist; below it, such states exist and “may trap the algorithm during the learning process.”

How the twists are counted

A crayon is twisted when its best square and its runner-up (the second-closest square) don't touch. The share of twisted crayons is the topographic error that Kimmo Kiviluoto introduced in 1996. The SOM Toolbox from Kohonen's lab in Helsinki defines it as “the proportion of all data vectors for which first and second BMUs are not adjacent units.”

“Adjacent” depends on the grid. The toolbox's default grid is hexagonal, where every touching cell is next door. On a square grid it counts only the four squares that share an edge, and then a well-sorted map still scores above zero, because a crayon near a corner of its square can have a diagonal runner-up. Here, with the usual dials, half of the 200 maps had 6 or more twisted crayons by that stricter count (3% of the box), though not one had a twisted crayon with corners counted. So this toy counts all eight touching squares, corners included.

The toolbox's authors add a fair warning: “you should not trust the measures blindly.” Zero means every crayon's two closest squares touch. That's one useful check, not a proof of a sorted map: it never compares every pair of neighboring squares, so a net can cross itself somewhere no crayon's two best squares reveal it (and a map of 100 identical squares would score zero here too, by how ties are broken). It also doesn't say how closely the squares match the crayons. (For that, the quantization error: with the usual dials, a crayon's best square was 11.9 away on average, on the 0 to 255 scale.)

Eight right answers

Kohonen saw it in the first computer runs he reported: “There are eight equally probable symmetrical alternatives in which the map may be realized in the ordering process.” A square can be turned four ways and flipped, and nothing in the rule prefers one. In 1990 he added that which one you get is “mainly depending on the initial values,” and that the easiest way to favor one is an uneven start.

Here the map number sets the start. In 200 maps with the usual dials, every one came out laid out by corners, and all 8 turnings and flippings showed up, each between 17 and 33 times. The toy reads a map's layout from which way red and which way blue grow across it.

The toy reads a layout from overall trends, so a corner square itself can hold a nearby color (olive where the layout says orange, say); the readout under the map gives both.

Not a hill to roll down

Most toys in this box learn by rolling downhill on one number, a loss. The basic self-organizing map doesn't, quite. Erwin, Obermayer and Schulten proved in 1992, for a chain of units and a smooth spread of inputs, that “the learning dynamics cannot be described by a gradient descent on a single energy function.” Kohonen wrote in 2013 that this basic form “has not yet been shown to be derivable from any energy function,” though slightly modified versions have been (Heskes and Kappen, 1993, among others).

Maps in the brain, and the family tree

The idea came from the brain. Kohonen in 1982: “There are indeed many kinds of maps or images of sensory experiences in the brain; the most familiar ones are the retinotopic, somatotopic, and tonotopic projections.” Neighboring spots on the skin are mostly handled by neighboring patches of cortex, and in parts of the hearing cortex neighboring patches respond best to nearby sound frequencies. He was careful about the leap, writing that “the intention is by no means to assert that self-organization is mainly of neural origin.”

He wasn't the first to have units organize themselves. Christoph von der Malsburg's 1973 model grew orientation-sensitive cells in clusters “analogous to cortical columns”; David Willshaw and von der Malsburg showed in 1976 how ordered connections between two sheets of cells could set themselves up; Shun-ichi Amari analyzed “nerve fields” in 1980. Kohonen called their ordering power “still weak”: it was one-dimensional, or broke into small patches. What his process added was a simple rule that orders the whole map. Aggarwal's book files the map under competitive learning (§12.6), right after vector quantization (§12.6.1): the winner learns, and with Kohonen, its neighbors do too.

Sorting colors is a popular teaching demo; who used it first, we haven't established.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Competitive learning is §12.6 and the Kohonen self-organizing map §12.6.2, after vector quantization (§12.6.1). (The 1st edition numbers the map 10.5.2.)
T. Kohonen, “Self-organized formation of topologically correct feature maps,” Biological Cybernetics 43 (1982): 59–69, doi:10.1007/BF00337288.
T. Kohonen, “The self-organizing map,” Proceedings of the IEEE 78, no. 9 (1990): 1464–1480, doi:10.1109/5.58325.
T. Kohonen, “Essentials of the self-organizing map,” Neural Networks 37 (2013): 52–65, doi:10.1016/j.neunet.2012.09.018.
K. Kiviluoto, “Topology preservation in self-organizing maps,” Proceedings of ICNN'96, vol. 1 (IEEE, 1996): 294–299, doi:10.1109/ICNN.1996.548907; the definition quoted is from the SOM Toolbox's som_quality.m (github.com/ilarinieminen/SOM-Toolbox).
E. Erwin, K. Obermayer and K. Schulten, “Self-organizing maps: stationary states, metastability and convergence rate,” Biological Cybernetics 67 (1992): 35–45, doi:10.1007/BF00201800; and “Self-organizing maps: ordering, convergence properties and energy functions,” 47–55, doi:10.1007/BF00201801.
C. von der Malsburg, “Self-organization of orientation sensitive cells in the striate cortex,” Kybernetik 14 (1973): 85–100, doi:10.1007/BF00288907.
The fact packet behind this page: research/toy-12.6-3.4-facts.md.

Peek at the code

The whole map, in 104 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. The bench calls schedule and step once per crayon, the same steps as train, so you can watch them. You don't need it to play.

Show the code
// som.js · a self-organizing map that sorts colors: the code Toy 12.6
// runs, as the page shows it.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2: squares start with the crayons' green (reviews/som-v1/).
//
// Practical: the map is SIDE × SIDE squares. Each square holds a color
// as [red, green, blue], each from 0 to 1. The squares never move;
// their colors do. Training shows the map one crayon at a time. The
// square whose color is closest (the best match) changes its color a
// share of the way toward the crayon; its neighbors on the grid each
// change a smaller share of their own way, smaller the farther they
// are. Early on the pull is strong and reaches far; later it's gentle
// and reaches mostly next door (Kohonen's two phases: ordering, then
// fine-tuning).
//
// Philosophical: nobody tells the map where any color goes. The order
// comes from one small rule, applied thousands of times: be a little
// more like the crayon you matched, and bring your neighbors along.

export const SIDE = 10;
export const N = SIDE * SIDE;
export const FINE = 2000;   // steps of fine-tuning at the end
// the pull at the start, at the end of ordering, and at the very end
export const PULL = [0.5, 0.05, 0.01];
const row = (i) => Math.floor(i / SIDE);
const col = (i) => i % SIDE;

/** The messy start: red and blue at random, green as given (the
 *  crayons' green, so a square differs from them only where they
 *  differ from each other). */
export function randomMap(rand, green) {
  return Array.from({ length: N }, () => [rand(), green, rand()]);
}

/** How far apart two colors are, squared (in red, green and blue). */
export function gap2(a, b) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
}

/** The best-matching square for color x, and the runner-up. */
export function bestTwo(map, x) {
  let best = -1, second = -1, d1 = Infinity, d2 = Infinity;
  for (let i = 0; i < N; i++) {
    const d = gap2(map[i], x);
    if (d < d1) { second = best; d2 = d1; best = i; d1 = d; }
    else if (d < d2) { second = i; d2 = d; }
  }
  return { best, second, gap: Math.sqrt(d1) };
}

/** Reach and pull at step t: wide and strong, then narrow and gentle.
 *  dials.start: the reach at step 0, in squares (1 or more).
 *  dials.order: how many steps the ordering phase lasts. */
export function schedule(t, { start, order }) {
  if (t < order) {
    const f = t / order;   // 0 → 1 across the ordering phase
    return { reach: start + (1 - start) * f,
             pull: PULL[0] + (PULL[1] - PULL[0]) * f };
  }
  const f = Math.min(1, (t - order) / FINE);
  return { reach: 1, pull: PULL[1] + (PULL[2] - PULL[1]) * f };
}

/** How much of the pull reaches square i from the best match:
 *  1 at the best match, about 0.61 at `reach` squares away. */
export function nearness(i, best, reach) {
  const dr = row(i) - row(best), dc = col(i) - col(best);
  return Math.exp(-(dr * dr + dc * dc) / (2 * reach * reach));
}

/** One step: the best match and its neighbors move toward x. */
export function step(map, x, reach, pull) {
  const { best } = bestTwo(map, x);
  for (let i = 0; i < N; i++) {
    const k = pull * nearness(i, best, reach);
    for (let c = 0; c < 3; c++) map[i][c] += k * (x[c] - map[i][c]);
  }
  return best;
}

/** Train: every step draws one crayon from the box at random. */
export function train(map, box, dials, rand) {
  for (let t = 0; t < dials.order + FINE; t++) {
    const { reach, pull } = schedule(t, dials);
    step(map, box[Math.floor(rand() * box.length)], reach, pull);
  }
  return map;
}

/** Do squares i and j touch (side by side or corner to corner)? */
export function touch(i, j) {
  const dr = Math.abs(row(i) - row(j)), dc = Math.abs(col(i) - col(j));
  return Math.max(dr, dc) === 1;
}

/** The twisted crayons: their best square and runner-up don't touch. */
export function twisted(map, box) {
  const out = [];
  box.forEach((x, k) => {
    const { best, second } = bestTwo(map, x);
    if (!touch(best, second)) out.push(k);
  });
  return out;
}

Fig. 4. som.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1981

A map nobody drew.

In early 1981 Teuvo Kohonen, a professor of technical physics at the Helsinki University of Technology, was trying out ways a sheet of simple units might organize itself, and found one that, as he put it later, “seemed generally to produce globally well-organized maps.” He showed it at a Scandinavian conference on image analysis that year, and the journal version came out in Biological Cybernetics in January 1982.

What he was after was the brain's habit of keeping neighbors together, the way touch from neighboring fingers mostly lands in neighboring patches of cortex. The map turned out to be most useful somewhere else: as a way for people to look at piles of data, laid out flat with like near like. By 2001 his book counted “some 4000” papers on it. Finland's research council called it “one of the most famous neurocomputing algorithms” when he died in December 2021, at 87. Aggarwal's preface says he kept a few “forgotten” architectures in the book, this map among them, for their potential in many applications.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/som/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 12.5
Forger and Detective
That's the last toy in the book
Back to all toys

Chapter 12 · Advanced Topics in Deep Learning

12.1
Where to Look
12.2
Queries, Keys and Values
12.3
Next Word, Please
12.4
Fool the Reader
12.5
Forger and Detective
12.6
A Map That Sorts Itself
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# A Map That Sorts Itself · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/som/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 12.6, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/som (MIT).

## The learner's goal

Press Train and watch a jumble of colors sort itself into a map where colors that look alike sit side by side. The map is a self-organizing map (Kohonen) of 100 squares (10 by 10), each holding a color; it learns from a box of 200 crayons that all have the same green (128 of 255) and differ in red and blue. The challenge then asks for three finds: twist a map (at least 10 of the 200 crayons twisted), untwist it (the same map number, no twisted crayons, with dials the learner chose), and two maps with no twisted crayons that are laid out differently.

## How to help

- Ask before telling. "Which corner do you think orange will land in?" or "What do you think happens if the reach shrinks right away?" works better than an explanation.
- The finds check themselves but only for maps the learner made: after moving a dial or pressing New map since the last tour step. If a tick doesn't come, check that.
- For "twist a map", squeezing the ordering time to 10 or 20 steps, or setting the starting reach to 1, works: with ordering 10, 186 of 200 maps had at least 10 twisted crayons; with starting reach 1, 164 of 200.
- For "untwist it", the usual dials (starting reach 5, ordering 1,000) and the same map number do it: with those dials, 200 of 200 maps had no twisted crayons. Train doesn't change the map number; New map does.
- For "two right answers", New map then Train, a couple of times: the layout (which corner orange and pink land in) changes with the map number.
- Use their words: square, crayon, best match, pull, reach, twisted crayon, map number. The textbook words are unit (weight vector), input, best-matching unit, learning rate, neighborhood radius, topographic error, random seed.
- Learners are often outside computer science. Keep the math optional; the net view (Fig. 2) shows a twist as a fold.

## What the toy shows

A self-organizing map arranges colors so that similar ones end up neighbors. Rush it and it twists; sort it again and there's more than one right answer.

### The guided tour (what Siggy says, step by step)

1. **A messy map.** This is my crayon box: 200 crayons. Every one has the same amount of green; they differ in how much red and how much blue they have. And this is my map: 100 squares, each holding a random mix of red and blue. Nobody tells the map where any color goes. Can it sort itself so that colors that look alike end up side by side?
   *Try it:* Press Train and watch.
2. **One crayon at a time.** Here's the whole trick. I take one crayon out of the box at random (it goes back in afterward) and find the square whose color is closest to it: the best match. The squares never move; their colors do. The best match changes its color half of the way toward the crayon. Its neighbors on the grid change too, each a smaller share of its own way, smaller the farther it is. Then the next crayon.
   *Try it:* Press Step a few times. The orange box is the best match and the dashed circle shows the reach: a square on the circle goes about 61% as large a share of its way as the best match does. The line under the map gives the numbers.
3. **Wide, then narrow.** At first the pull is strong and reaches far, about 5 squares: half the map. Whole regions change together, so the map gets its rough order first. Over the first 1,000 steps the reach shrinks to 1 square and the pull fades from half the way (0.50) to a twentieth (0.05). Then 2,000 gentle steps tidy up the detail.
   *Try it:* Press Train and watch the net spread out over the crayons. Press Pause early, somewhere around step 200: is the rough order already there?
   *Note:* The net (Fig. 2) is the same map drawn another way: each knot is a square, placed by how much red (across) and blue (up) it holds, and tied to its neighbors on the grid. The dots are the crayons.
4. **Did it sort?** How can I check that the map sorted itself? Here's one test. For every crayon, find its best square and its runner-up. On a sorted map those two touch, side by side or corner to corner. If they're far apart, the map has a twist there: two separate places that both look right for the same crayon. On this map, none of my 200 crayons is twisted. That's a good sign, not a proof; the net and the colors tell you more.
   *Try it:* Tap a few squares to read their colors and how many crayons call each one home, or turn on Names.
5. **No single right map.** Here's what surprised me. Map no. 1 put orange toward its top-right corner. Press New map: same crayons, same rules, but a different random start and a different order of crayons. A square can be turned four ways and flipped, eight ways in all, and Teuvo Kohonen, who introduced this kind of map, saw in 1982 that his maps came out in any of the eight. Which one is right? Every one that keeps alike colors together.
   *Try it:* Press New map, then Train. Where did orange land this time? Make a few maps and compare them on the shelf.
6. **In a hurry.** What if I rush? Squeeze the ordering into 20 steps instead of 1,000. Both the reach and the pull fade before the map has found its overall direction. It keeps learning for 2,000 more gentle steps, but some patches never line up. Of 200 maps I made like that, not one came out with no twisted crayons. On the net, a twist looks like a fold.
   *Try it:* Drag Ordering time down to 20 steps or fewer, then press Train. How many crayons are twisted? Each dark line joins a twisted crayon's two best squares (one line can stand for several crayons; the counter has the total).
   *Note:* Starting with a small reach does it too. Kohonen warned that if the neighborhood is too small to start with, the map won't be ordered all over; it breaks into patches.
7. **Your turn.** Three things to find. Twist a map, so that at least 10 crayons are twisted. Untwist it: the same map number with no twisted crayons, by dials you choose. And make two maps with no twisted crayons that are laid out differently. A map counts once you've moved a dial or pressed New map yourself.
   *Try it:* The tracker under the map ticks each one. Your map from the last step is still here. The same map number means the same messy start and the same crayons in the same order, so only your dials change; the shelf can bring back an earlier map number.

### The world

A 10 by 10 map of squares, each holding a color [red, green, blue] from 0 to 1. Each starts with random red and blue and the crayons' green. The squares never move; their colors change. The crayon box: 200 crayons, green fixed at 128 of 255, red and blue drawn at random (seed 7). Each step draws one crayon at random and puts it back. A map number (the seed) fixes the random start and the order of the draws; changing a dial replays the same map number from its start.

Controls: Train (animates the whole run; Pause and Keep going), Step (one crayon), New map (the next map number), Starting reach (1 to 7 squares, default 5), Ordering time (10, 20, 50, 100, 200, 500, 1000, 2000 steps, default 1000), Names on the squares, Show twists, a Squares/Net switch on narrow screens, and a shelf of the last six finished maps (each with a "Map no. N again" button that reloads that map number with the current dials). Tapping a square (or arrow keys on the map) reads its color as numbers and how many crayons call it home.

The schedule: during the ordering time the reach shrinks in a straight line from the starting reach to 1 square and the pull fades from 0.5 to 0.05; then 2000 steps of fine-tuning with reach 1 and the pull fading to 0.01.

### What the glow means

Fig. 1 is the map as squares (a table; each square's name is its text). The orange box marks the last crayon's best match and the dashed circle the reach: the best match closes the pull's share of its own color gap to the crayon, a square on the circle about 0.61 times that share of its own gap (so it can travel farther, if it started farther away). When the map is still, a dark line joins each twisted crayon's best square to its runner-up. A line can stand for several crayons; the counter gives the total. Fig. 2 draws each square as a knot at its red (across) and blue (up) amounts (all squares and crayons share the same green, so nothing is hidden), tied to its grid neighbors, over the crayons; twisted crayons get a ring. Fig. 3 is the schedule. Siggy's face turns puzzled at a twisted map and bleps at a new find.

## The code the toy runs (exactly)

```js
// som.js · a self-organizing map that sorts colors: the code Toy 12.6
// runs, as the page shows it.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2: squares start with the crayons' green (reviews/som-v1/).
//
// Practical: the map is SIDE × SIDE squares. Each square holds a color
// as [red, green, blue], each from 0 to 1. The squares never move;
// their colors do. Training shows the map one crayon at a time. The
// square whose color is closest (the best match) changes its color a
// share of the way toward the crayon; its neighbors on the grid each
// change a smaller share of their own way, smaller the farther they
// are. Early on the pull is strong and reaches far; later it's gentle
// and reaches mostly next door (Kohonen's two phases: ordering, then
// fine-tuning).
//
// Philosophical: nobody tells the map where any color goes. The order
// comes from one small rule, applied thousands of times: be a little
// more like the crayon you matched, and bring your neighbors along.

export const SIDE = 10;
export const N = SIDE * SIDE;
export const FINE = 2000;   // steps of fine-tuning at the end
// the pull at the start, at the end of ordering, and at the very end
export const PULL = [0.5, 0.05, 0.01];
const row = (i) => Math.floor(i / SIDE);
const col = (i) => i % SIDE;

/** The messy start: red and blue at random, green as given (the
 *  crayons' green, so a square differs from them only where they
 *  differ from each other). */
export function randomMap(rand, green) {
  return Array.from({ length: N }, () => [rand(), green, rand()]);
}

/** How far apart two colors are, squared (in red, green and blue). */
export function gap2(a, b) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
}

/** The best-matching square for color x, and the runner-up. */
export function bestTwo(map, x) {
  let best = -1, second = -1, d1 = Infinity, d2 = Infinity;
  for (let i = 0; i < N; i++) {
    const d = gap2(map[i], x);
    if (d < d1) { second = best; d2 = d1; best = i; d1 = d; }
    else if (d < d2) { second = i; d2 = d; }
  }
  return { best, second, gap: Math.sqrt(d1) };
}

/** Reach and pull at step t: wide and strong, then narrow and gentle.
 *  dials.start: the reach at step 0, in squares (1 or more).
 *  dials.order: how many steps the ordering phase lasts. */
export function schedule(t, { start, order }) {
  if (t < order) {
    const f = t / order;   // 0 → 1 across the ordering phase
    return { reach: start + (1 - start) * f,
             pull: PULL[0] + (PULL[1] - PULL[0]) * f };
  }
  const f = Math.min(1, (t - order) / FINE);
  return { reach: 1, pull: PULL[1] + (PULL[2] - PULL[1]) * f };
}

/** How much of the pull reaches square i from the best match:
 *  1 at the best match, about 0.61 at `reach` squares away. */
export function nearness(i, best, reach) {
  const dr = row(i) - row(best), dc = col(i) - col(best);
  return Math.exp(-(dr * dr + dc * dc) / (2 * reach * reach));
}

/** One step: the best match and its neighbors move toward x. */
export function step(map, x, reach, pull) {
  const { best } = bestTwo(map, x);
  for (let i = 0; i < N; i++) {
    const k = pull * nearness(i, best, reach);
    for (let c = 0; c < 3; c++) map[i][c] += k * (x[c] - map[i][c]);
  }
  return best;
}

/** Train: every step draws one crayon from the box at random. */
export function train(map, box, dials, rand) {
  for (let t = 0; t < dials.order + FINE; t++) {
    const { reach, pull } = schedule(t, dials);
    step(map, box[Math.floor(rand() * box.length)], reach, pull);
  }
  return map;
}

/** Do squares i and j touch (side by side or corner to corner)? */
export function touch(i, j) {
  const dr = Math.abs(row(i) - row(j)), dc = Math.abs(col(i) - col(j));
  return Math.max(dr, dc) === 1;
}

/** The twisted crayons: their best square and runner-up don't touch. */
export function twisted(map, box) {
  const out = [];
  box.forEach((x, k) => {
    const { best, second } = bestTwo(map, x);
    if (!touch(best, second)) out.push(k);
  });
  return out;
}
```

## The science, briefly

- Best match: c = argmin_i ‖x − m_i‖. Update: m_i ← m_i + α(t) exp(−d²/2σ(t)²)(x − m_i), d the grid distance from i to c (Kohonen 1990's form; Kohonen 1982 used the largest inner product with re-normalized weights).
- A twisted crayon: its best and second-best squares don't touch (any of the 8 surrounding squares counts as touching). Zero twisted crayons is one useful check, not a proof of a sorted map: it doesn't test every pair of neighboring squares. The share of twisted crayons is a version of the topographic error (Kiviluoto 1996); the SOM Toolbox counts only edge-sharing squares on a rectangular grid (its default grid is hexagonal). With the edge-only rule, half the default maps here had 6 or more of 200; with corners counted, all had 0.
- Measured on maps 1–200: usual dials, 200/200 with no twisted crayons; ordering 20 steps, 0/200 (mean 11.1 twisted); ordering 10, 0/200 (mean 25.7); starting reach 1, 2/200 (mean 21.7).
- A square has eight turnings and flippings; Kohonen (1982) saw his maps come out in "eight equally probable symmetrical alternatives". Here, all 8 layouts appeared among 200 default maps, each 17 to 33 times; the layout is read from which way red and blue grow, so a corner square itself may hold a nearby color.
- Kohonen (1990): start the neighborhood wide and shrink it; "If the neighborhood is too small to start with, the map will not be ordered globally". Erwin, Obermayer & Schulten (1992) proved for a 1D chain that the basic SOM is not gradient descent on a single energy function, and that a Gaussian neighborhood above a threshold width has no metastable states.
- History: Kohonen found the process in early 1981 (2nd Scandinavian Conference on Image Analysis); the journal paper is Biological Cybernetics, January 1982. Competitive learning and topographic self-organization came earlier (von der Malsburg 1973; Willshaw & von der Malsburg 1976; Amari 1980). Don't say Kohonen invented competitive learning.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.6 Competitive Learning; §12.6.2 Kohonen Self-Organizing Map).
- Kohonen 1982, Biological Cybernetics 43:59–69, doi:10.1007/BF00337288.
- Kohonen 1990, Proceedings of the IEEE 78(9):1464–1480, doi:10.1109/5.58325.
- Kohonen 2013, Neural Networks 37:52–65, doi:10.1016/j.neunet.2012.09.018.
- Kiviluoto 1996, Proc. ICNN'96 vol. 1:294–299, doi:10.1109/ICNN.1996.548907.
- Erwin, Obermayer & Schulten 1992, Biological Cybernetics 67:35–45, doi:10.1007/BF00201800, and 67:47–55, doi:10.1007/BF00201801.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.6-3.4-facts.md

