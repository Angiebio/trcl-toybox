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

Toy 1.8 · Aggarwal §1.5

The XOR Heartbreak

Your goal: split the fun things from the boring and scary ones: first with one straight line (it can't be done), then with a hidden layer that bends.

On the way you'll meet XOR, the puzzle no single straight line can solve, and find out that what fixes it isn't more neurons but the bend inside them.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

FUN (ONE TRICK)
feather
bag
NOT FUN (NONE, OR BOTH)
sock
vacuum
0
still
wiggly
how much it wiggles →
quiet
noisy
↑ how much noise it makes
h1
h2
Step
Play
Reset
Speed
Slow
Medium
Fast

Drag the round knobs to move the line yourself.

6 mistakes now
no bend · 0 steps
Try this
one line
bend it
no bend
0 of 3
Fig. 1. Fun lives on one diagonal, not-fun on the other. The dashed green lines are the hidden helpers' own lines; the purple ink is Siggy's border.
fun
not fun
on the wrong side

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point. With the hand line on, comma and period turn the line, minus and equals slide it.

12 points: 6 fun, 6 not fun. 6 on the wrong side.

Step 6 of 7 · Siggy says

Take the bend out

Now the big question. Was it the helpers, or the bend? Keep both helpers, but take away their S, so each passes its total straight through.

Press Play and watch for a while. Does my border ever curve?

Adding straight-line scores together gives another straight-line score. Without a bend, two helpers are just one line in disguise.

Back
Skip to free play
Next
HER BRAIN · what draws the border
One line
Hidden layer, with a bend
Hidden layer, no bend
HELPERS · hidden units, and where they start
2 helpers
3 helpers
4 helpers

New start
A new random beginning for the network's weights.

HER NUMBERS · what training changes
steps downhill
0
ouch (log loss)
–
the network's start
no. 7, 2 hidden units

The best any single straight line can do with these points: 9 of 12 right.

POINTS · the things (the data)
Add fun
Add not fun
Eraser

Drag any point to move it.
Put the starting points back

Start the tour again

Try this

Can't, can, can't.

Three things to do on the map above. Each row ticks itself when you've done it, and so does the tracker under the map.

1

One line, at its best

With “One line”, drag the knobs (or train) until the line gets 9 of 12 right, the most any straight line can on the starting points.

·

2

Bend it

Switch to “Hidden layer, with a bend” and train until every point is on its own side. If it gets stuck, try New start or another helper.

·

3

Take the bend out

Switch to “Hidden layer, no bend” and train for 300 steps. Watch the border: does it ever curve?

·

0 of 3 done.

More to try
With two helpers and a bend, press New start a few times. Sometimes she gets stuck. We tried 200 starts: with two helpers, 59 didn't solve it within 6,000 steps; with three, 5; with four, 0.
Move one fun point into the sock's corner. Can the bent network still get everything right?
Make a ring: fun things in the middle, not-fun things all around. How many helpers does she need?
With “No bend”, give her four helpers. Is the border any less straight?
Erase the vacuum's corner. Now can one straight line do it?

What just happened

You found out why networks need a bend.

“Just enough is fun” is exclusive-or, XOR: fun when exactly one trick is on. The fun corners sit on one diagonal and the others on the other, and no straight line can split two diagonals, so the best one line could do was 9 of 12.

Two hidden helpers, each with an S-shaped bend, solved it. Each drew its own line (from the tour's start, a fence around each of the not-fun corners), and the last neuron combined their answers into a border that bends. Then you kept the helpers and took out the bend, and the border went straight again. Adding up straight-line scores only ever gives another straight-line score. The helpers were never the trick; the bend was. Deep networks depend on it.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
just enough is fun	y = x₁ XOR x₂	exclusive-or, the two-input case of parity
can't be split by one line		not linearly separable
a helper	hᵢ = f(wᵢ · x + bᵢ)	a hidden unit
the helpers together		a hidden layer
the bend	f = tanh	a nonlinear activation function
no bend	f(z) = z	the identity (linear) activation
her score	a = σ(Σ vᵢhᵢ + c)	the output unit (sigmoid)
ouch	−log a, or −log(1 − a)	log loss (cross-entropy)
a step downhill	w ← w − η ∂L/∂w	gradient descent
stuck		a local minimum

The science below · optional

For the curious: two proofs and a dip.

You don't need any of this to play.

Why no straight line can do it

Take the four corners: (0, 0) and (1, 1) are not fun, (0, 1) and (1, 0) are fun. A line w₁x₁ + w₂x₂ + b would need b ≤ 0 (the sock's corner), w₁ + b > 0 and w₂ + b > 0 (the fun corners), and w₁ + w₂ + b ≤ 0 (the vacuum's corner). Add the middle two: w₁ + w₂ + 2b > 0, so w₁ + w₂ + b > −b ≥ 0. That contradicts the last one. No line exists. The toy also checks the twelve points directly: the best any line can do is 9 of 12.

Why the helpers need a bend

With no bend, each helper's answer is its straight score, hᵢ = wᵢ · x + bᵢ. The output adds them up: Σ vᵢ(wᵢ · x + bᵢ) + c = (Σ vᵢwᵢ) · x + (Σ vᵢbᵢ + c). That's one weight per feature and one bias: a single straight line, however many helpers there are. Rumelhart, Hinton and Williams put it in a sentence in 1986: “hidden units with linear activation functions provide no advantage.” The toy shows it too: with no bend, training settles on a log loss of about 0.693, which is ln 2, the score of answering one half for everything. A shrug.

With a bend, the helpers' answers can't be folded together like that, and the border can curve. Aggarwal's section on this is §1.5, “The Importance of Nonlinearity”.

What the two helpers learned

From the tour's starting weights (start no. 7), training finds the classic answer. One helper's line cuts across the sock's corner and the other's across the vacuum's; each says, in effect, “you're in my corner”. The output neuron says fun only when neither does, which is the stripe between the two fences. Other starts find other arrangements, and some get stuck.

Stuck in a dip

Gradient descent walks downhill on the loss. With only two helpers the landscape has dips that aren't the bottom, and a start can roll into one. We tried 200 starts on these 12 points (weights drawn evenly between −1 and 1, step size 1, up to 6,000 steps): with two helpers 59 didn't solve it, with three 5, with four 0. Rumelhart, Hinton and Williams saw this in 1986 too: having taught XOR “hundreds of times”, they reported that “in only two cases has the system encountered a local minimum”, both with two hidden units. Their setup differed from ours, so the rates aren't comparable; the pattern, more helpers and fewer dead ends, is the same.

Real neurons can bend too

For decades XOR-like problems were thought to need several layers of neurons. In 2020, researchers recording from human cortical neurons, in tissue removed during surgery, found dendrites (a neuron's input branches) with their own unusual electrical responses. A computer model using those responses could solve a problem that defeats a single straight line. One real neuron may hold a bend of its own.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Multilayer networks are §1.4; “The Importance of Nonlinearity” is §1.5, with §1.5.1 “Nonlinear Activations in Action”.
David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, “Learning internal representations by error propagation,” in Parallel Distributed Processing, vol. 1, ed. Rumelhart and McClelland (MIT Press, 1986), 318–362, doi:10.7551/mitpress/5236.001.0001.
Marvin Minsky and Seymour Papert, Perceptrons: An Introduction to Computational Geometry (MIT Press, 1969; expanded edition 1988; reissued 2017 with a foreword by Léon Bottou, foreword free online).
Mikel Olazaran, “A sociological study of the official history of the perceptrons controversy,” Social Studies of Science 26 (1996): 611–659, doi:10.1177/030631296026003005.
Albert Gidon and colleagues, “Dendritic action potentials and computation in human layer 2/3 cortical neurons,” Science 367 (2020): 83–87, doi:10.1126/science.aax6239.
The fact packet behind this page: research/toy-1.2-1.3-1.8-facts.md.

Peek at the code

The whole network, in 95 lines.

This is the exact code the toy runs, with no machine-learning library: the helpers, the bend (or none), the output, and one step downhill. The one straight line is Toy 1.2's perceptron. You don't need it to play.

Show the code
// mlp.js: a tiny two-layer network, the code behind "The XOR
// Heartbreak". Two features in, a few hidden units, one answer
// out, trained by plain gradient descent. No libraries.
//
// A point is { x: [wiggle, noise], c } where c is 1 for a toy
// and 0 for not a toy.

// Random numbers you can replay: the same seed always gives the
// same "random" start (the mulberry32 recipe).
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The bend: what each hidden unit does to its total. "tanh"
// bends it into an S. "none" passes it through unchanged.
// `slope` is how much the output moves when the total does.
export const bends = {
  tanh: { f: Math.tanh, slope: (h) => 1 - h * h },
  none: { f: (z) => z, slope: () => 1 },
};

// The output squashes its total into a score from 0 to 1.
const squash = (z) => 1 / (1 + Math.exp(-z));

// A fresh network with small random weights. Each hidden unit
// is a line (two pulls and a mood); the output adds them up.
export function makeNet({ hidden = 2, bend = "tanh", seed = 1 } = {}) {
  if (!bends[bend]) throw new Error(`No bend called "${bend}"`);
  const rnd = seeded(seed);
  const r = () => 2 * rnd() - 1; // between -1 and 1
  const units = [];
  for (let i = 0; i < hidden; i++) {
    units.push({ w: [r(), r()], b: r() });
  }
  return { bend, units, v: units.map(() => r()), c: r() };
}

// Forward: features in, answer out.
export function run(net, x) {
  const f = bends[net.bend].f;
  // each hidden unit scores the point like a line, then bends
  const h = net.units.map((u) =>
    f(u.w[0] * x[0] + u.w[1] * x[1] + u.b));
  // the output weighs the hidden answers and adds its own mood
  const z = h.reduce((sum, hi, i) => sum + net.v[i] * hi, net.c);
  return { h, z, a: squash(z) }; // a above 0.5 means "toy"
}

// One step downhill. For each point, compare the answer with
// the truth, pass the blame back to every weight, and move
// each weight a little against its share of the blame.
export function step(net, points, rate = 1) {
  const slope = bends[net.bend].slope;
  const n = points.length;
  const gu = net.units.map(() => ({ w: [0, 0], b: 0 }));
  const gv = net.v.map(() => 0);
  let gc = 0;
  let loss = 0;
  for (const p of points) {
    const { h, a } = run(net, p.x);
    // log loss: big when a confident answer is wrong
    loss -= Math.log(Math.max(p.c === 1 ? a : 1 - a, 1e-12));
    const d = a - p.c; // the output's blame
    gc += d;
    net.units.forEach((u, i) => {
      gv[i] += d * h[i];
      // blame passed back through the bend
      const dh = d * net.v[i] * slope(h[i]);
      gu[i].w[0] += dh * p.x[0];
      gu[i].w[1] += dh * p.x[1];
      gu[i].b += dh;
    });
  }
  // move every weight against its average blame
  const k = rate / n;
  net.units.forEach((u, i) => {
    u.w[0] -= k * gu[i].w[0];
    u.w[1] -= k * gu[i].w[1];
    u.b -= k * gu[i].b;
    net.v[i] -= k * gv[i];
  });
  net.c -= k * gc;
  return loss / n; // the average loss before this step
}

// How many points end up on the wrong side of 0.5.
export const mistakes = (net, points) =>
  points.filter((p) => (run(net, p.x).a > 0.5 ? 1 : 0) !== p.c)
    .length;

Fig. 2. mlp.js, imported into this page from the same file the map uses.

From Rummage's history drawer · 1969 to 1986

The book that got the blame.

In 1969 Marvin Minsky and Seymour Papert published Perceptrons, a careful mathematical study of what perceptrons can and can't compute, on tasks like parity (XOR is parity with two inputs) and telling whether a shape is all in one piece. Their results did not make the perceptron look good.

They knew that a layer of hidden units could recode a problem like XOR; the 1986 paper that later trained such layers says they pointed it out. What they doubted was the many-layered machine, calling their doubt an “intuitive judgment that the extension is sterile.”

Research on perceptron-style learning went out of fashion, and out of funding, until the mid-1980s, when Rumelhart, Hinton and Williams trained hidden layers by passing the blame backward and solved XOR “hundreds of times”. How much the book itself caused the slump is still argued. Minsky and Papert later said progress “had already come to a virtual halt”. The sociologist Mikel Olazaran argues that the usual story, that their proofs showed neural networks were a dead end, took hold as a rival approach to AI rose, and was rewritten when neural networks came back.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/xor/agents.md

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
you're here
1.9
Draw a Digit
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# The XOR Heartbreak · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/xor/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.8, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/xor (MIT).

## The learner's goal

Split the fun things (exactly one trick: wiggles OR makes noise) from the not-fun ones (neither, or both) on a two-feature map. First with one straight line, which can't do it (this is XOR); then with a hidden layer of two units with a tanh bend, which can; then with the same hidden layer and no bend, which can't, because a sum of straight-line scores is still a straight line.

## How to help

- Ask before telling. "Where would the line have to go to put both fun corners on one side?" lets them discover the diagonal problem.
- The three challenges: (1) with "One line", get the line to 9 of 12 right, the best any line can do here; (2) with "Hidden layer, with a bend", train until every point is right; (3) with "Hidden layer, no bend", train 300 steps and watch the border stay straight.
- If the bent network gets stuck (it happens with two hidden units: 59 of 200 starts in our test), suggest New start or a third hidden unit.
- If they ask why the bend matters: with no bend, v1·(w1·x + b1) + v2·(w2·x + b2) + c is just another w·x + b. One line in disguise.
- History, if it comes up: Minsky and Papert's Perceptrons (1969) analyzed single-layer limits (parity, connectedness); they knew hidden units could recode XOR but judged many-layer machines likely "sterile". How much the book caused the 1970s slump is debated (Olazaran 1996). Don't say they "proved neural networks can't do XOR".
- Use their words. The toy says helpers, bend, ouch and steps downhill; the textbook words are hidden units, nonlinear activation, log loss and gradient descent.
- The learners are often outside computer science. Keep math optional and friendly.

## What the toy shows

The puzzle no single line can solve, and why a hidden layer with a bend in it can.

### The guided tour (what Siggy says, step by step)

1. **Just enough is fun.** Here's how I judge a toy. One trick at a time is fun: the feather wiggles but stays quiet, the paper bag sits still but crinkles. A sock does nothing: boring. The robot vacuum wiggles AND roars: far too much.
   *Try it:* Find the four things on the map. Which two corners are fun?
2. **One line, best try.** Can one straight line put both fun corners on one side and both boring-or-scary corners on the other? My line is a perceptron, like Toy 1.2's.
   *Try it:* Drag the two round knobs (Flip sides helps). How many of the 12 can you get right?
3. **Heartbreak.** The best any line can do here is 9 of 12: one corner always lands on the wrong side. It's not my drawing. The fun corners sit on one diagonal and the others on the other diagonal, and no straight line can cut one diagonal away from the other.
   *Try it:* Press Play and let my learning rule try. Does it ever settle?
   *Note:* This puzzle is called XOR, “exclusive or”: fun when exactly one trick is on.
4. **Helpers with a bend.** What if I had helpers? A hidden layer: two small neurons that each draw their own line (the dashed green ones), and one more neuron that weighs their answers. Each helper bends its answer through an S, like my tail. In the textbooks that S is tanh.
   *Try it:* Press Play. Watch the green lines move and my border start to curve.
5. **Two fences.** From this start, one green line ends up fencing off the sock's corner and the other fences off the vacuum's. I say “fun” only in the stripe between the two fences. Neither helper could do it alone; together, with the bend, they can.
   *Try it:* Press Reset, then Step slowly and watch the fences find their places. Then try New start: a different beginning can find a different answer, or sometimes get stuck.
6. **Take the bend out.** Now the big question. Was it the helpers, or the bend? Keep both helpers, but take away their S, so each passes its total straight through.
   *Try it:* Press Play and watch for a while. Does my border ever curve?
   *Note:* Adding straight-line scores together gives another straight-line score. Without a bend, two helpers are just one line in disguise.
7. **Your turn.** Three things, and the tracker under my map ticks each one. Get one line to its best. Solve the puzzle with a bend. Then take the bend out, train, and watch it stay straight.
   *Try it:* The details are just below the bench, under “Try this”.

### The world

Two features from 0 to 1: across, how much it wiggles; up, how much noise it makes. Three points around each corner:

| Thing | wiggle | noise | label |
|---|---|---|---|
| a sock (boring) | 0.14 | 0.16 | not fun |
| (not fun) | 0.26 | 0.08 | not fun |
| (not fun) | 0.08 | 0.30 | not fun |
| the feather wand | 0.86 | 0.15 | fun |
| (fun) | 0.74 | 0.08 | fun |
| (fun) | 0.92 | 0.30 | fun |
| a crinkly paper bag | 0.15 | 0.85 | fun |
| (fun) | 0.08 | 0.70 | fun |
| (fun) | 0.28 | 0.92 | fun |
| the robot vacuum (too much) | 0.85 | 0.86 | not fun |
| (not fun) | 0.72 | 0.92 | not fun |
| (not fun) | 0.92 | 0.72 | not fun |

The best any straight line can do: 9 of 12 right. The network: 2 inputs, 2 hidden units by default (2 to 4 in free play), tanh ("with a bend") or identity ("no bend"), a sigmoid output, log loss, full-batch gradient descent with step size 1, weights started uniformly in −1…1 from a numbered seed (the tour uses 7). Solved means every point right and log loss under 0.15. Stuck counts over seeds 1–200, up to 6000 steps: 2 hidden units 59, 3 units 5, 4 units 0.

### What the glow means

The orange wash is where her border says "fun", the lilac wash "not fun"; the wash is paler where the network is unsure. Purple ink is the border. Dashed green lines (h1, h2, …) are each hidden unit's own line, where its total crosses zero. A dashed ring marks a point on the wrong side. With "One line" there are knobs to drag.

## The code the toy runs (exactly)

```js
// mlp.js: a tiny two-layer network, the code behind "The XOR
// Heartbreak". Two features in, a few hidden units, one answer
// out, trained by plain gradient descent. No libraries.
//
// A point is { x: [wiggle, noise], c } where c is 1 for a toy
// and 0 for not a toy.

// Random numbers you can replay: the same seed always gives the
// same "random" start (the mulberry32 recipe).
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The bend: what each hidden unit does to its total. "tanh"
// bends it into an S. "none" passes it through unchanged.
// `slope` is how much the output moves when the total does.
export const bends = {
  tanh: { f: Math.tanh, slope: (h) => 1 - h * h },
  none: { f: (z) => z, slope: () => 1 },
};

// The output squashes its total into a score from 0 to 1.
const squash = (z) => 1 / (1 + Math.exp(-z));

// A fresh network with small random weights. Each hidden unit
// is a line (two pulls and a mood); the output adds them up.
export function makeNet({ hidden = 2, bend = "tanh", seed = 1 } = {}) {
  if (!bends[bend]) throw new Error(`No bend called "${bend}"`);
  const rnd = seeded(seed);
  const r = () => 2 * rnd() - 1; // between -1 and 1
  const units = [];
  for (let i = 0; i < hidden; i++) {
    units.push({ w: [r(), r()], b: r() });
  }
  return { bend, units, v: units.map(() => r()), c: r() };
}

// Forward: features in, answer out.
export function run(net, x) {
  const f = bends[net.bend].f;
  // each hidden unit scores the point like a line, then bends
  const h = net.units.map((u) =>
    f(u.w[0] * x[0] + u.w[1] * x[1] + u.b));
  // the output weighs the hidden answers and adds its own mood
  const z = h.reduce((sum, hi, i) => sum + net.v[i] * hi, net.c);
  return { h, z, a: squash(z) }; // a above 0.5 means "toy"
}

// One step downhill. For each point, compare the answer with
// the truth, pass the blame back to every weight, and move
// each weight a little against its share of the blame.
export function step(net, points, rate = 1) {
  const slope = bends[net.bend].slope;
  const n = points.length;
  const gu = net.units.map(() => ({ w: [0, 0], b: 0 }));
  const gv = net.v.map(() => 0);
  let gc = 0;
  let loss = 0;
  for (const p of points) {
    const { h, a } = run(net, p.x);
    // log loss: big when a confident answer is wrong
    loss -= Math.log(Math.max(p.c === 1 ? a : 1 - a, 1e-12));
    const d = a - p.c; // the output's blame
    gc += d;
    net.units.forEach((u, i) => {
      gv[i] += d * h[i];
      // blame passed back through the bend
      const dh = d * net.v[i] * slope(h[i]);
      gu[i].w[0] += dh * p.x[0];
      gu[i].w[1] += dh * p.x[1];
      gu[i].b += dh;
    });
  }
  // move every weight against its average blame
  const k = rate / n;
  net.units.forEach((u, i) => {
    u.w[0] -= k * gu[i].w[0];
    u.w[1] -= k * gu[i].w[1];
    u.b -= k * gu[i].b;
    net.v[i] -= k * gv[i];
  });
  net.c -= k * gc;
  return loss / n; // the average loss before this step
}

// How many points end up on the wrong side of 0.5.
export const mistakes = (net, points) =>
  points.filter((p) => (run(net, p.x).a > 0.5 ? 1 : 0) !== p.c)
    .length;
```

## The science, briefly

- XOR is not linearly separable: b ≤ 0, w1 + b > 0, w2 + b > 0 and w1 + w2 + b ≤ 0 contradict each other.
- A hidden layer with no nonlinearity collapses: Σ vi(wi·x + bi) + c = (Σ vi wi)·x + (Σ vi bi + c). Rumelhart, Hinton & Williams (1986): "hidden units with linear activation functions provide no advantage". With no bend the toy's network settles at log loss ≈ 0.693 = ln 2 (a shrug).
- With seed 7 and two tanh units, one unit's line fences off the (still, quiet) corner and the other the (wiggly, noisy) corner; the output says fun between them.
- Small networks can get stuck in local minima; RHW reported two such cases in hundreds of XOR runs, both with two hidden units.
- Gidon et al. (2020): dendritic responses in human cortical neurons; a model using them could solve a linearly non-separable problem.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.4 multilayer networks, §1.5 the importance of nonlinearity, §1.5.1).
- Rumelhart, Hinton & Williams 1986, PDP vol. 1, pp. 318–362, doi:10.7551/mitpress/5236.001.0001.
- Minsky & Papert, Perceptrons, MIT Press 1969/1988/2017 (Bottou foreword).
- Olazaran 1996, doi:10.1177/030631296026003005.
- Gidon et al. 2020, doi:10.1126/science.aax6239.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.2-1.3-1.8-facts.md

