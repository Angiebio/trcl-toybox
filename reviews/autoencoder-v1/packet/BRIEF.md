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

Toy 3.3 · Aggarwal §3.4

Squeeze and Rebuild

Your goal: squeeze each thing's two numbers into one, rebuild them, and use the misses to find the odd one out.

On the way you'll meet the autoencoder, a network that learns to copy its input through a narrow gap, and find out which line it learns: one a statistician described in 1901.

Start
Playing together? One of you guesses which thing will be rebuilt worst; the other presses Play and taps it to check.

SQUEEZE

big + heavy
→ one number →
big + heavy, rebuilt

FIND THE ODD ONE
box?
0
tiny
huge
how big it is →
light
heavy
↑ how heavy it is
PCA
Step
Play
Reset
Speed
Slow
Medium
Fast
First guess
0 steps · average squared miss 0.0623
Try this
squeeze
odd one
swing
0 of 3
Fig. 1. Siggy's things, by size and weight. The purple line is where every rebuild lands; each hollow orange dot is a thing's rebuild, and the orange gap is how far it missed.
a thing
a rebuild
its miss
Pearson's line

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point; G picks up the point nearest the cursor, the arrow keys carry it, and G or Enter puts it down.

12 points. Average rebuild ouch 0.0623.

Step 6 of 7 · Siggy says

A crowd can hide

A catch. Squared misses let far things pull hard. One odd thing only tilts my line a little. But a crowd of odd things off on the other diagonal can swing my line right over to them. Then they rebuild nicely and ordinary things look odd instead. Statisticians call that masking.

With “Add a thing” on, add odd things near the top-left and bottom-right corners, then press Play. How many does it take to swing my line over?

Back
Skip to free play
Next
ONE THING, SQUEEZED · two numbers in, one in the middle, two out

Tap a thing on the map to read it.

big
heavy
big
heavy
one number

in –, –
→ – →
out –, –

The one number's size means nothing on its own: double what the squeezer gives and halve what the rebuilder uses, and every rebuild stays put.

MY SQUEEZE · what training has done
steps downhill
0
average squared miss (ouch)
0.0623
angle from Pearson's line
44.1°
share of the spread along Pearson's line
89.7%
PEARSON'S LINE · PCA's first line, worked out directly

 show Pearson's line (green, dashed)

The line through the middle of the things with the smallest total of squared straight-across gaps. Statistics finds it in one go, from the spread of the points; my squeezer has to find it by training.

THINGS · the data
Read a thing
Add a thing
Eraser

Drag any thing to move it.
Put the starting things back
Start the squeezer over

Start the tour again

Try this

Squeeze it, stump it, swing it.

Three things to do on the map above. Each row ticks itself when you've done it, and so does the tracker under the map.

1

Squeeze it

From a fresh start, press Play until the status says Settled, within 1° of Pearson's line. On the starting things that takes 788 steps and ends 0.02° away.

·

2

Make a new odd one

Add or move a thing so that, once I've settled, it's the one I rebuild worst. It has to beat the box.

·

3

Swing the line

Add odd things until my settled line sits at least 45° from where it settles on the starting things. Then look at who I rebuild worst.

·

0 of 3 done.

More to try
Drag the box onto the line of things and train again. Who's the odd one now? How long is its gap?
Make a round cloud: things scattered evenly in a circle. How much of the spread lies along Pearson's line now? (Close to half: there's no good single direction, so one number can't rebuild much.) Training creeps here, because every direction is nearly as good as every other.
Read the same thing before and after training: its one number changes, and so does its rebuild. Now imagine doubling every number in the squeezer and halving the rebuilder's pulls: each one number would double, and not a single rebuild would move. (The tests check it.) That's why the one number's size never matters on its own.
The crowd: in our test, adding 3 odd things near the other diagonal's corners swung the line only 8°, and 4 swung it 82°. Can you swing it with fewer, by putting them in better places?
Erase every thing but two. Where does the line go? How big are the misses?

What just happened

One number told the pattern, and the misses told the rest.

Siggy squeezed each thing's two numbers into one and rebuilt the two from it. Training nudged the squeezer and the rebuilder together to shrink the average squared miss, and the line every rebuild lands on turned until it ran along the cloud. Trained until it settled, it ended 0.02° from the line Karl Pearson described in 1901 as closest to all the points, the first line of what's now called PCA, and it rebuilt each thing at the foot of a straight-across line to it. That isn't luck for this kind of network: a linear squeezer trained on squared misses has Pearson's line as its one best answer.

Things that fit the pattern rebuilt well. The cardboard box didn't: big but light, it missed by 0.38, 7.5 times as far as the next worst, which is why a long miss is a good first hint that something's odd. But squared misses let far things pull hard. A crowd of odd things swung the line over to themselves, until the big dog next door looked like the odd one instead. Statisticians call that masking.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the squeezer	h = e₁x₁ + e₂x₂ + c	the encoder
the one number	h	the code (a hidden layer one unit wide)
the rebuilder	x′ = d · h + a	the decoder
a miss	‖x′ − x‖	the reconstruction error
ouch	average of ‖x′ − x‖²	mean squared error
Pearson's line		the first principal component (PCA)
share of the spread along it	λ₁ / (λ₁ + λ₂)	explained variance ratio
the odd one	the biggest miss	an outlier, by reconstruction error
a crowd that hides		masking

The science below · optional

For the curious: why it finds Pearson's line, and when it won't.

You don't need any of this to play.

The network, in symbols

The squeezer is h = e₁x₁ + e₂x₂ + c and the rebuilder is x′ = (d₁h + a₁, d₂h + a₂). No bends anywhere: it's linear. Every rebuild is a + h · d, so every rebuild lies on the line through a in direction d. Training is plain gradient descent on the average of ‖x′ − x‖², all things at once, step size 0.3, starting from the guess h = big − 0.5, rebuilt as (h + 0.5, 0.5): keep the size, guess a middling weight. That first guess rebuilds the big dog next door and the toy mouse worst.

“Settled” means ten steps in a row that each lower the average squared miss by less than a ten-millionth of itself (or by less than 10⁻¹²). If 6,000 steps go by after the things last changed without that, the toy pauses and says it's still creeping. (A step size of 0.5 is at the edge of stable here: the ouch sometimes rises for a step, so the toy uses 0.3.)

Why it lands on Pearson's line

In 1989 Pierre Baldi and Kurt Hornik mapped the whole landscape for linear networks trained on squared error: “We show that E has a unique minimum corresponding to the projection onto the subspace generated by the first principal vectors of a covariance matrix associated with the training patterns. All the additional critical points of E are saddle points.” With one number in the middle, that subspace is Pearson's line. Hervé Bourlard and Yves Kamp had reached the best answer a year earlier by linear algebra, with the singular value decomposition.

“Unique” means the rebuilds, not the weights. As Baldi and Hornik put it, the weight matrices “are never unique since they can always be multiplied by appropriate invertible matrices”. Here that means doubling the squeezer and halving the rebuilder changes nothing you can see. And “its one best answer” is about where training can end up, not how fast: when the cloud is nearly round, the best line is barely better than any other, and descent creeps. On the starting things, the toy's squeezer settles 0.02° from Pearson's line, and its rebuilds sit at the perpendicular feet; the tests check both. On a round cloud the toy's “settled” can stop a degree or so short.

Two conditions matter. The network needs its offsets (c and a): without them the best line would be pinned through the corner of the map, the same pin Toy 1.3 shows for a line with no bias. And it has to be linear: with bends and more layers, autoencoders can learn curved squeezes (Aggarwal §3.4.2), and the link to PCA no longer holds.

Pearson's line, and PCA

Karl Pearson's 1901 paper starts from a practical worry: the usual regression line depends on which number you treat as the one to predict. His fix was to measure each point's gap straight across to the line, not up or down: “a good fit will clearly be obtained if we make the sum of the squares of the perpendiculars from the system of points upon the line or plane a minimum.” He showed the best line “goes through the centroid of the system” and runs along the long axis of the cloud. Harold Hotelling's 1933 paper, with “principal components” in its title, took the other view: the direction along which the points spread the most. The two views give the same line.

Misses as an alarm, and how a crowd hides

Using the rebuild miss to spot the unusual is an old, practical idea. In 1995 Nathalie Japkowicz, Catherine Myers and Mark Gluck trained an autoencoder on normal examples and flagged the ones it rebuilt badly, testing it on helicopter gearbox fault detection. Their reason: in machine fault diagnosis, normal recordings are plentiful, while examples of failures would mean “causing the machine to break down in each manner in which future failure is possible”. Aggarwal's §3.4.4 is about exactly this use.

The catch is the square. Squared misses let a far point pull the line toward itself, shrinking its own miss. One odd thing barely tilts the line here, but a crowd can swing it: statisticians have long warned that classical PCA's components “are often attracted toward outlying points, and may not capture the variation of the regular observations” (Hubert, Rousseeuw and Vanden Branden, 2005). When the fitted line hides the very points that bent it, that's masking; robust methods exist to resist it. In the toy, 3 odd things swung the line 8° and 4 swung it 82°, after which the big dog next door was the worst rebuilt.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §3.4 is Unsupervised Learning with Autoencoders: §3.4.1 Linear Autoencoder with a Single Hidden Layer, §3.4.1.1 Connections with Singular Value Decomposition, §3.4.2 Nonlinear Activation Functions and Depth, §3.4.4 Application to Outlier Detection.
Pierre Baldi and Kurt Hornik, “Neural networks and principal component analysis: learning from examples without local minima,” Neural Networks 2 (1989): 53–58, doi:10.1016/0893-6080(89)90014-2.
Hervé Bourlard and Yves Kamp, “Auto-association by multilayer perceptrons and singular value decomposition,” Biological Cybernetics 59 (1988): 291–294, doi:10.1007/BF00332918.
Karl Pearson, “On lines and planes of closest fit to systems of points in space,” Philosophical Magazine 2 (1901): 559–572, doi:10.1080/14786440109462720.
Nathalie Japkowicz, Catherine Myers and Mark Gluck, “A novelty detection approach to classification,” IJCAI-95, 518–522, free online.
Mia Hubert, Peter J. Rousseeuw and Karlien Vanden Branden, “ROBPCA: a new approach to robust principal component analysis,” Technometrics 47 (2005): 64–79, doi:10.1198/004017004000000563.
The fact packet behind this page: research/toy-3.1-3.2-3.3-facts.md.

Peek at the code

Squeeze and rebuild, in 77 lines.

This is the exact code the toy runs, with no machine-learning library: the squeezer, the rebuilder, one step downhill, and PCA for comparison. The toy starts from { e: [1, 0], c: -0.5, d: [1, 0], a: [0.5, 0.5] } and calls step(ae, points, 0.3) over and over. You don't need it to play.

Show the code
// autoencoder.js: squeeze two numbers into one and rebuild
// them. The code behind "Squeeze and Rebuild". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// A point is { x: [x1, x2] }. The network has two halves:
//   squeeze (encoder):  h = e1 * x1 + e2 * x2 + c
//   rebuild (decoder):  x1' = d1 * h + a1,  x2' = d2 * h + a2
// One number, h, is all that gets through the middle. Every
// rebuilt point lands on one line: the point (a1, a2) plus
// h steps of (d1, d2). Training moves that line to rebuild the
// points as closely as it can. No bends anywhere: it's linear.

import { seeded } from "./mlp.js";

export function makeAutoencoder(seed = 1) {
  const rnd = seeded(seed);
  const r = () => 2 * rnd() - 1; // between -1 and 1
  return { e: [r(), r()], c: r(), d: [r(), r()], a: [r(), r()] };
}

export const squeeze = (ae, x) =>
  ae.e[0] * x[0] + ae.e[1] * x[1] + ae.c;
export const unsqueeze = (ae, h) =>
  [ae.d[0] * h + ae.a[0], ae.d[1] * h + ae.a[1]];
export const rebuild = (ae, x) => unsqueeze(ae, squeeze(ae, x));

// Ouch: the squared distance from a point to its rebuild.
export function ouch(ae, x) {
  const y = rebuild(ae, x);
  return (y[0] - x[0]) ** 2 + (y[1] - x[1]) ** 2;
}

// One step downhill on the average ouch, every point at once.
export function step(ae, points, rate = 0.5) {
  const n = points.length;
  if (n === 0) return NaN;
  const g = { e: [0, 0], c: 0, d: [0, 0], a: [0, 0] };
  let loss = 0;
  for (const p of points) {
    const h = squeeze(ae, p.x), y = unsqueeze(ae, h);
    const r = [y[0] - p.x[0], y[1] - p.x[1]]; // rebuild minus truth
    loss += r[0] ** 2 + r[1] ** 2;
    // blame on the rebuild half, then passed back through h
    for (let k = 0; k < 2; k++) { g.d[k] += 2 * r[k] * h; g.a[k] += 2 * r[k]; }
    const gh = 2 * (r[0] * ae.d[0] + r[1] * ae.d[1]);
    g.e[0] += gh * p.x[0]; g.e[1] += gh * p.x[1]; g.c += gh;
  }
  for (let k = 0; k < 2; k++) {
    ae.e[k] -= (rate * g.e[k]) / n;
    ae.d[k] -= (rate * g.d[k]) / n;
    ae.a[k] -= (rate * g.a[k]) / n;
  }
  ae.c -= (rate * g.c) / n;
  return loss / n; // the average ouch before this step
}

// ---------- PCA, the statisticians' answer, for comparison ----------
// Karl Pearson's line of closest fit (1901): through the middle
// of the points, along the direction they spread the most.
// Returns its middle, its direction, and the share of the
// spread that lies along it (1 = a perfect line, 0.5 = round).
export function pca(points) {
  const n = points.length;
  const m = [0, 1].map((k) => points.reduce((s, p) => s + p.x[k], 0) / n);
  let sxx = 0, sxy = 0, syy = 0;
  for (const p of points) {
    const u = p.x[0] - m[0], v = p.x[1] - m[1];
    sxx += u * u; sxy += u * v; syy += v * v;
  }
  // the bigger eigenvalue of [[sxx, sxy], [sxy, syy]], and its vector
  const half = (sxx + syy) / 2;
  const root = Math.hypot((sxx - syy) / 2, sxy);
  const big = half + root;
  const ang = Math.atan2(2 * sxy, sxx - syy) / 2;
  const kept = sxx + syy > 0 ? big / (sxx + syy) : 1;
  return { mean: m, dir: [Math.cos(ang), Math.sin(ang)], kept };
}

Fig. 2. autoencoder.js, imported into this page from the same file the map uses.

From Rummage's history drawer · 1901

Legs, height, and the line in between.

In 1901 Karl Pearson noticed something awkward about the regression lines everyone used. Fit height from leg length and you get one line; fit leg length from height and you get another. His example: “the most probable stature of a man with a given length of leg l being s, the most probable length of leg for a man of stature s will not be l.” In biology, he pointed out, the “independent” number is often measured with just as much error as the other.

So he asked for a different line, one that treats both numbers fairly: the line that makes “the sum of the squares of the perpendiculars from the system of points upon the line” as small as possible. It's the line Siggy's squeezer found by trial and error, long before anyone proved that a network like hers would land there. The statistician Jan de Leeuw, writing its history, put the usual credit to Hotelling plainly: PCA “is often attributed to Hotelling [1933], but that is surely incorrect.”

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/autoencoder/agents.md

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
coming
3.3
Squeeze and Rebuild
you're here
3.4
Recommend Me a Toy
coming
3.5
Words Near Words
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Squeeze and Rebuild · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/autoencoder/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 3.3, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/autoencoder (MIT).

## The learner's goal

Squeeze each thing's two numbers (size and weight) into one number, rebuild the two from it, and use the misses to find the odd one out. The squeezer is a linear autoencoder with one hidden number, trained by gradient descent. Three challenges: train it until it settles on Pearson's line (PCA's first line); make a new odd one of your own; and swing its line over with a crowd of odd things (masking).

## How to help

- Ask before telling. "Which thing do you think one number can't describe well?" works better than pointing at the box.
- The idea: the squeezer turns (big, heavy) into one number h; the rebuilder turns h back into two numbers. Every rebuild lands on one line. The orange gap from each thing to its rebuild is its miss; training shrinks the average squared miss.
- Challenge 1 (squeeze it): from a fresh start, press Play until the status says Settled, within 1° of Pearson's line. On the starting points that's 788 steps, ending 0.02° from it.
- Challenge 2 (a new odd one): after the squeezer settles, the thing it rebuilds worst must be one the learner added or moved. Hint: add a thing far from the line, like a big light thing or a tiny heavy one, then press Play. A far top-left or bottom-right corner works.
- Challenge 3 (swing the line): after settling, the line must sit at least 45° from where it settles on the starting points. Hint: one odd thing only tilts it a little; a crowd of odd things near the other diagonal's corners swings it. In our test, 3 odd things swung it 8°, and 4 swung it 82°.
- Precise wording matters here. It's a linear squeezer trained on squared misses, so at its best it lands on Pearson's line (PCA's first principal component) and rebuilds each thing at the foot of a perpendicular. Its weights aren't unique (double the squeezer, halve the rebuilder: same rebuilds), so the one number's scale means nothing by itself. With bends and more layers, autoencoders can learn curves; this one can't.
- Masking: squared misses let far things pull the line toward themselves. A crowd of odd things can swing it so they rebuild well and ordinary things look odd. Rebuild error doesn't always flag outliers.
- Settling: on a nearly round cloud the best line is barely better than its neighbours, so gradient descent creeps; the toy's 'settled' rule can stop a degree or so short there, and after a long creep it pauses and says so.
- Use their words: squeeze, rebuild, miss, the one number, Pearson's line. Textbook words: encoder, decoder, code or hidden unit, reconstruction error, first principal component.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

An autoencoder squeezes data through a narrow gap; what it can't rebuild is often the odd one out.

### The guided tour (what Siggy says, step by step)

1. **Two numbers each.** Every thing on this map has two numbers. Across: how big it is. Up: how heavy it is. Mostly, bigger things weigh more, so the things line up from the corner. That makes me wonder: could I get by with just one number for each thing?
   *Try it:* Find the cardboard box. What's odd about it?
2. **Squeeze, then rebuild.** My squeezer turns a thing's two numbers into one number. My rebuilder turns that one number back into two. So every rebuilt thing lands somewhere on one line, the purple one, and each orange gap shows how far a rebuild missed. My first try just keeps the size and guesses a middling weight for everything.
   *Try it:* Tap a thing to read it: its one number, its rebuild, its miss. Which things does my first try rebuild worst?
3. **Learning to squeeze.** Each step nudges both halves at once, the squeezer and the rebuilder, to shrink the average squared miss. Nobody tells me which line to use. Press Play and watch the line turn.
   *Try it:* Press Play. Where does my line end up?
4. **Pearson's line.** In 1901 the statistician Karl Pearson asked for the line that comes closest to a cloud of points, measuring each gap straight across, at right angles to the line. It's the first line of what's now called principal component analysis, PCA. Nobody told my squeezer about it.
   *Try it:* Switch on Pearson's line (green, dashed). How far apart are the two lines? The angle is under “My squeeze”.
5. **The odd one out.** Here's what a squeeze is good for. Things that fit the pattern rebuild well. The box doesn't: it's big but light, far from my line, so its gap is long. The thing I rebuild worst is my best guess at what's odd. The ring marks it.
   *Try it:* How much longer is the ringed thing's gap than the next longest? Tap them to compare.
6. **A crowd can hide.** A catch. Squared misses let far things pull hard. One odd thing only tilts my line a little. But a crowd of odd things off on the other diagonal can swing my line right over to them. Then they rebuild nicely and ordinary things look odd instead. Statisticians call that masking.
   *Try it:* With “Add a thing” on, add odd things near the top-left and bottom-right corners, then press Play. How many does it take to swing my line over?
7. **Your turn.** Three things to try, and the tracker under my map ticks each one. Train me until I settle on Pearson's line. Make a new odd one of your own. Then swing my line with a crowd.
   *Try it:* The details are just below the bench, under “Try this”.

### The world

A map with two features from 0 to 1: across, how big it is; up, how heavy it is. The things have no kinds; an autoencoder has no answers to learn, only the points:

| Thing | big | heavy |
|---|---|---|
| the toy mouse | 0.10 | 0.12 |
| (unnamed) | 0.18 | 0.19 |
| the ball of yarn | 0.26 | 0.28 |
| (unnamed) | 0.35 | 0.35 |
| (unnamed) | 0.42 | 0.43 |
| (unnamed) | 0.50 | 0.49 |
| (unnamed) | 0.57 | 0.58 |
| the robot vacuum | 0.66 | 0.65 |
| (unnamed) | 0.74 | 0.76 |
| (unnamed) | 0.82 | 0.81 |
| the big dog next door | 0.90 | 0.90 |
| a cardboard box | 0.80 | 0.22 |

The squeezer starts as h = big − 0.5 and rebuilds (h + 0.5, 0.5): it keeps the size and guesses a middling weight. That first guess rebuilds the big dog next door and the toy mouse worst. Training is full-batch gradient descent on the average squared miss, step size 0.3. "Settled" means ten steps in a row that each lower the average squared miss by less than a ten-millionth of itself (or by less than 1e-12); after 6000 steps since the points last changed without settling, it pauses and says it's still creeping. On the starting points it settles after 788 steps, 0.02° from Pearson's line, which keeps 89.7% of the spread. Then it rebuilds a cardboard box worst, with a miss 7.5 times the next longest. Learners can tap a thing to read its one number and rebuild, add, drag and erase things, show Pearson's line, and start the squeezer over.

### What the glow means

The purple line is where every rebuild lands. Each thing has a small hollow orange dot (its rebuild) and an orange gap to it (its miss). A green dashed line, when switched on, is Pearson's line (PCA). An orange ring marks the thing rebuilt worst.

## The code the toy runs (exactly)

```js
// autoencoder.js: squeeze two numbers into one and rebuild
// them. The code behind "Squeeze and Rebuild". No libraries.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
//
// A point is { x: [x1, x2] }. The network has two halves:
//   squeeze (encoder):  h = e1 * x1 + e2 * x2 + c
//   rebuild (decoder):  x1' = d1 * h + a1,  x2' = d2 * h + a2
// One number, h, is all that gets through the middle. Every
// rebuilt point lands on one line: the point (a1, a2) plus
// h steps of (d1, d2). Training moves that line to rebuild the
// points as closely as it can. No bends anywhere: it's linear.

import { seeded } from "./mlp.js";

export function makeAutoencoder(seed = 1) {
  const rnd = seeded(seed);
  const r = () => 2 * rnd() - 1; // between -1 and 1
  return { e: [r(), r()], c: r(), d: [r(), r()], a: [r(), r()] };
}

export const squeeze = (ae, x) =>
  ae.e[0] * x[0] + ae.e[1] * x[1] + ae.c;
export const unsqueeze = (ae, h) =>
  [ae.d[0] * h + ae.a[0], ae.d[1] * h + ae.a[1]];
export const rebuild = (ae, x) => unsqueeze(ae, squeeze(ae, x));

// Ouch: the squared distance from a point to its rebuild.
export function ouch(ae, x) {
  const y = rebuild(ae, x);
  return (y[0] - x[0]) ** 2 + (y[1] - x[1]) ** 2;
}

// One step downhill on the average ouch, every point at once.
export function step(ae, points, rate = 0.5) {
  const n = points.length;
  if (n === 0) return NaN;
  const g = { e: [0, 0], c: 0, d: [0, 0], a: [0, 0] };
  let loss = 0;
  for (const p of points) {
    const h = squeeze(ae, p.x), y = unsqueeze(ae, h);
    const r = [y[0] - p.x[0], y[1] - p.x[1]]; // rebuild minus truth
    loss += r[0] ** 2 + r[1] ** 2;
    // blame on the rebuild half, then passed back through h
    for (let k = 0; k < 2; k++) { g.d[k] += 2 * r[k] * h; g.a[k] += 2 * r[k]; }
    const gh = 2 * (r[0] * ae.d[0] + r[1] * ae.d[1]);
    g.e[0] += gh * p.x[0]; g.e[1] += gh * p.x[1]; g.c += gh;
  }
  for (let k = 0; k < 2; k++) {
    ae.e[k] -= (rate * g.e[k]) / n;
    ae.d[k] -= (rate * g.d[k]) / n;
    ae.a[k] -= (rate * g.a[k]) / n;
  }
  ae.c -= (rate * g.c) / n;
  return loss / n; // the average ouch before this step
}

// ---------- PCA, the statisticians' answer, for comparison ----------
// Karl Pearson's line of closest fit (1901): through the middle
// of the points, along the direction they spread the most.
// Returns its middle, its direction, and the share of the
// spread that lies along it (1 = a perfect line, 0.5 = round).
export function pca(points) {
  const n = points.length;
  const m = [0, 1].map((k) => points.reduce((s, p) => s + p.x[k], 0) / n);
  let sxx = 0, sxy = 0, syy = 0;
  for (const p of points) {
    const u = p.x[0] - m[0], v = p.x[1] - m[1];
    sxx += u * u; sxy += u * v; syy += v * v;
  }
  // the bigger eigenvalue of [[sxx, sxy], [sxy, syy]], and its vector
  const half = (sxx + syy) / 2;
  const root = Math.hypot((sxx - syy) / 2, sxy);
  const big = half + root;
  const ang = Math.atan2(2 * sxy, sxx - syy) / 2;
  const kept = sxx + syy > 0 ? big / (sxx + syy) : 1;
  return { mean: m, dir: [Math.cos(ang), Math.sin(ang)], kept };
}
```

## The science, briefly

- A linear network trained on squared error has one best answer, the projection onto the principal subspace, and no other valleys: Baldi & Hornik (1989): "E has a unique minimum corresponding to the projection onto the subspace generated by the first principal vectors of a covariance matrix associated with the training patterns. All the additional critical points of E are saddle points." Unique as a map, not as weights (their p. 54).
- Bourlard & Kamp (1988) showed by linear algebra (SVD) that the optimal auto-associator is a linear projection.
- Pearson (1901) asked for the line of closest fit, minimizing the squared perpendicular distances; it passes through the centroid and runs along the major axis of the cloud.
- Reconstruction error as an outlier score: Japkowicz, Myers & Gluck (1995), helicopter gearbox fault detection; Aggarwal §3.4.4.
- Classical PCA is sensitive to outliers; components get "attracted toward outlying points" (Hubert, Rousseeuw & Vanden Branden 2005), which can mask them (Rousseeuw & Hubert 2018).
- The toy's tests check that its squeezer, trained from this start, lands within a tenth of a degree of PCA's line on the starting points and rebuilds each point at its perpendicular foot.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.4.1 linear autoencoder with a single hidden layer, §3.4.1.1 connections with SVD, §3.4.4 outlier detection).
- Baldi & Hornik, Neural Networks 2 (1989) 53–58, doi:10.1016/0893-6080(89)90014-2.
- Bourlard & Kamp, Biological Cybernetics 59 (1988) 291–294, doi:10.1007/BF00332918.
- Pearson, Philosophical Magazine 2 (1901) 559–572, doi:10.1080/14786440109462720.
- Hubert, Rousseeuw & Vanden Branden, Technometrics 47 (2005) 64–79, doi:10.1198/004017004000000563.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.1-3.2-3.3-facts.md

