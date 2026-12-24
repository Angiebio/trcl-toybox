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
All toys › Chapter 2: How a network finds who to blame

Toy 2.1 · Aggarwal §2.2–2.3

Pass the Blame

Your goal: find out who's to blame for Siggy's mistake: nudge each number in her decision and see how much the ouch feels it.

On the way you'll meet the chain rule, the idea that lets a neural network work out which of its many numbers to change, and how much.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

SIGGY POUNCED ON
vacuum
OUCH 0.74. WHO'S TO BLAME?

her clue · her pull · her mood

Step 6 of 7 · Siggy says

Two roads

A new relay. A squeak makes me curious (twice as keen per squeak), but a loud squeak also scares me (fear grows with the square). My urge to pounce is curiosity minus fear. So a nudge to the squeak travels two roads at once, and the blame from both roads adds up.

Nudge the squeak and compare with road 1 plus road 2 under the relay. Then make the squeak louder: what happens to the second road?

Back
Skip to free play
Next
The vacuum relay
Two roads
×2.00
×1.20
×1.00
×−1.00
0.60
squeak
s
blame +0.800
1.20
interest
2 × s
blame +1.000
0.36
fear
s²
blame −1.000
0.84
urge
interest − fear
blame +1.000

squeak s = 0.600 blame +0.800

squeak
0.60

Nudge it by
+0.1
+0.01
+0.001

Road 1, via interest:
1.00
urge
×
2.00
interest
=
2.000
Road 2, via fear:
−1.00
urge
×
1.20
fear
=
−1.200
Together:
2.000 − 1.200 =
0.800

Missions
1
2
3
4
0 of 4

Pass the blame back
Tap any step to see it, change it or nudge it. Every step that feels a nudge turns orange.

Start the tour again

Try this

Four missions, all about blame.

Each one checks itself as you change the relay, and stays ticked once you've done it. The last step of the tour starts you from Siggy's vacuum mistake again.

1

Turn the blame around · the vacuum relay

Make the pull's blame negative, so raising the pull would lower the ouch.

A hint

Blame on the pull is twice the miss × the S's slope × the clue. Which of those can go negative?

Show me the vacuum relay

·

2

A pull with no blame · the vacuum relay

Make the pull's blame exactly zero while the ouch is still above 0.1.

A hint

If any runner on the pull's road passes on “times 0”, the whole product is 0.

Show me the vacuum relay

·

3

Wrong, and can't feel it · the vacuum relay

Get the ouch above 0.8 while the pull's blame is smaller than 0.01 (either sign).

A hint

Remember Toy 1.1's flat ends: out there, the S's slope is almost zero.

Show me the vacuum relay

·

4

Two roads cancel · two roads

On the two-roads relay, find the squeak whose blame is exactly zero.

A hint

Road 1 passes on 2. Road 2 passes on −1 × 2 × squeak. When do they add to nothing?

Show me the two roads

·

0 of 4 missions done so far.

More to try
Before you press “Pass the blame back”, guess which input will get the most blame. Then check.
Set the pull to zero. Now nudge the clue. Who feels it? Why does the clue get no blame?
Find the squeak where Siggy's urge is biggest. What is the squeak's blame there? (That's how a slope finds the top of a hill.)
Nudge by +0.1, then +0.01, then +0.001. Which one matches the blame best, and why do you think the big nudge drifts?
Playing together? One of you picks a step and predicts its blame; the other passes the blame back and reads it off.

What just happened

You used the chain rule.

Siggy's decision was a relay of tiny steps, and each step only knew its own slope: how much its answer moves when its input moves a little. To find how much the ouch feels any one number, you multiply the slopes along the road from that number to the ouch. When a number takes more than one road, you add the roads. That's the chain rule, the whole of it.

Passing the blame back from the ouch does all of that in one sweep. Each runner multiplies the blame it receives by its own slope and hands it on, so no road is worked out twice. In a real network with millions of numbers, that one backward sweep is what makes learning possible. Toy 2.2 does it on a small network, by hand.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a relay of tiny steps		a computational graph
a step's local slope	∂z/∂m	a local (partial) derivative
the ouch	L	the loss
a number's blame	∂L/∂w	the derivative of the loss with respect to that number (its gradient)
slopes multiply along a road	∂L/∂w = ∂L/∂a · ∂a/∂z · ∂z/∂m · ∂m/∂w	the chain rule
roads add	∂u/∂s = Σ over roads	the multivariable chain rule
pass the blame back		backpropagation (reverse-mode differentiation)
a nudge	(L(w+h) − L(w))/h	a finite difference

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The vacuum relay, in symbols

With clue x, pull w, mood b and should y:

m = w·x   z = m + b   a = σ(z)   L = (a − y)²

Each step's local slope: ∂m/∂w = x, ∂z/∂m = 1, ∂a/∂z = σ(z)(1 − σ(z)), ∂L/∂a = 2(a − y). Multiply along the road from w:

∂L/∂w = 2(a − y) · σ(z)(1 − σ(z)) · 1 · x

At the tour's start (x = 0.6, w = 3, b = 0, y = 0), her answer is 0.86, the ouch is 0.74, the S's slope is 0.12, and the blame on her pull is 0.125. The blame on her clue is 0.627, bigger, because the clue's road ends with “times the pull” (3), while the pull's road ends with “times the clue” (0.6).

This toy squares the miss. Toy 2.2 uses half the squared miss, as the 1986 backpropagation paper did; the half just makes the first slope the miss itself instead of twice it.

Two roads: why blame adds

With squeak s, interest i = 2s, fear f = s², urge u = i − f. The squeak reaches the urge two ways:

∂u/∂s = (∂u/∂i)(∂i/∂s) + (∂u/∂f)(∂f/∂s) = (1)(2) + (−1)(2s) = 2 − 2s

The roads cancel at s = 1, which is also where her urge is biggest. A blame of zero means a small nudge either way barely changes anything, and that's what the top of a hill (or the bottom of a valley) looks like.

Aggarwal states this as a rule about paths (his slides call it pathwise aggregation): multiply the local slopes along each path from a variable to the output, then add up the paths. Rumelhart, Hinton and Williams wrote the same step in 1986, adding up the blame from every connection leaving a unit.

The slow way and the fast way

The multiplication under the relay is the slow way: list every road, multiply along each one, add them up. On a relay this small that's easy. In a real network the number of roads explodes; Aggarwal's slides count a million paths for a network with three layers of 100 neurons.

Passing the blame back is the fast way. Each step's blame is worked out once and reused by every road through it, an idea computer scientists call dynamic programming. The code below does both, and this toy checks they always agree.

Specialists call the method reverse-mode differentiation; in neural networks it's backpropagation.

Why a nudge is close, but not exact

A nudge measures a slope by trying it: move a number by h and see how far the ouch moves. That's only exactly right for a straight line. Siggy's S curves, so a big nudge (0.1) lands a little off the blame, and smaller nudges (0.01, then 0.001) land closer. For the tour's pull, +0.1 measures 0.123, +0.001 measures 0.125, and the blame is 0.125.

Programmers use exactly this to check their backpropagation code. A careful check nudges both ways, (L(w + h) − L(w − h)) / 2h, which is much more accurate; Toy 2.5, Check Your Homework, is about that.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. The computational graph is §2.2, backpropagation in computational graphs §2.3 (the chain rule §2.3.1, dynamic programming §2.3.2).
Christopher Olah, “Calculus on computational graphs: backpropagation” (2015), colah.github.io. A friendly, picture-led walk through the same ideas: “sum over all possible paths from one node to the other, multiplying the derivatives on each edge of the path together.”
Atılım Güneş Baydin, Barak A. Pearlmutter, Alexey Andreyevich Radul and Jeffrey Mark Siskind, “Automatic differentiation in machine learning: a survey,” Journal of Machine Learning Research 18 (2018): 1–43, jmlr.org.
Andreas Griewank, “Who invented the reverse mode of differentiation?” Documenta Mathematica, Extra Volume ISMP (2012): 389–400, doi:10.4171/DMS/6/38.
Seppo Linnainmaa, “Taylor expansion of the accumulated rounding error,” BIT 16 (1976): 146–160, doi:10.1007/BF01931367.

Peek at the code

The chain rule, in 96 lines.

This is the exact code the toy runs, with no machine-learning library. run works the relay forward, blame is the fast backward sweep, roads is the slow way, and feel is the nudge. You don't need it to play.

Show the code
// graph.js: a calculation drawn as a relay of tiny steps. Run it
// forward, nudge any step, and pass the blame backward with the
// chain rule. This is the real code the toys run. No libraries.

const sig = (v) => 1 / (1 + Math.exp(-v));

// Each tiny step knows two things: how to work out its answer,
// and its local slopes: how much its answer moves per nudge of
// each input, with the other inputs held still.
export const OPS = {
  add: { f: ([a, b]) => a + b, d: () => [1, 1] },
  sub: { f: ([a, b]) => a - b, d: () => [1, -1] },
  mul: { f: ([a, b]) => a * b, d: ([a, b]) => [b, a] },
  times: { f: ([a], k) => k * a, d: (_, k) => [k] }, // a fixed k
  square: { f: ([a]) => a * a, d: ([a]) => [2 * a] },
  sigmoid: { f: ([a]) => sig(a), d: ([a]) => [sig(a) * (1 - sig(a))] },
  tanh: { f: ([a]) => Math.tanh(a), d: ([a]) => [1 - Math.tanh(a)**2] },
  relu: { f: ([a]) => Math.max(0, a), d: ([a]) => [a > 0 ? 1 : 0] },
  // the ouch: how far the answer a is from what it should be, y,
  // squared. Its slope is twice the miss.
  ouch: {
    f: ([a, y]) => (a - y) ** 2,
    d: ([a, y]) => [2 * (a - y), -2 * (a - y)],
  },
};

// A graph is a list of steps, each after the steps it reads:
//   { id: "z", op: "add", args: ["m", "b"] }
// Inputs are { id: "x", op: "input" }. `nudge` adds a little to
// any step's answer, so everything after it feels the change.
export function run(graph, inputs, nudge = {}) {
  const value = {}, local = {};
  for (const n of graph) {
    if (n.op === "input") {
      if (!(n.id in inputs)) throw new Error(`No value for ${n.id}`);
      value[n.id] = inputs[n.id];
    } else {
      const op = OPS[n.op];
      if (!op) throw new Error(`No step called "${n.op}"`);
      const args = n.args.map((a) => {
        if (!(a in value)) throw new Error(`${n.id} reads ${a} early`);
        return value[a];
      });
      value[n.id] = op.f(args, n.k);
      local[n.id] = op.d(args, n.k);
    }
    value[n.id] += nudge[n.id] || 0;
  }
  return { value, local };
}

// The fast way: one sweep backward. The end's blame is 1 (it
// moves exactly as much as itself). Each step hands its blame
// back to its inputs, times its local slope. Where a value feeds
// two steps, the blame from both roads adds up.
export function blame(graph, { local }, end) {
  const b = Object.fromEntries(graph.map((n) => [n.id, 0]));
  b[end] = 1;
  for (const n of [...graph].reverse()) {
    if (n.op === "input") continue;
    n.args.forEach((a, k) => { b[a] += b[n.id] * local[n.id][k]; });
  }
  return b;
}

// The slow way: list every road from a step to the end, multiply
// the local slopes along each road, then add the roads up.
// Same answer, but in a big network the roads multiply fast.
export function roads(graph, { local }, from, end) {
  const out = [];
  const walk = (id, path, slopes) => {
    if (id === end) {
      const product = slopes.reduce((p, s) => p * s, 1);
      return out.push({ path, slopes, product });
    }
    for (const n of graph) {
      n.args?.forEach((a, k) => {
        if (a !== id) return;
        walk(n.id, [...path, n.id], [...slopes, local[n.id][k]]);
      });
    }
  };
  walk(from, [from], []);
  return out;
}

// Nudge one step by a little and see how far the end moves.
// Divide by the nudge and you have a measured slope to compare
// with the blame: they agree when the nudge is small.
export function feel(graph, inputs, id, by, end) {
  const before = run(graph, inputs).value;
  const after = run(graph, inputs, { [id]: by }).value;
  const moved = Object.fromEntries(
    graph.map((n) => [n.id, after[n.id] - before[n.id]]));
  return { moved, perNudge: moved[end] / by };
}

Fig. 2. graph.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1970

A thesis about rounding errors.

In 1970, Seppo Linnainmaa, a student in the University of Helsinki's very first computer science class, wrote a master's thesis about a small, annoying thing: computers round numbers off, and the tiny rounding errors pile up inside a long calculation.

To find how much each little error moved the final answer, he worked backward through the calculation, multiplying local slopes as he went: the same backward sweep you just watched. He later said the idea came to him on a sunny afternoon in a Copenhagen park. His programs ran on an IBM 7094, and he didn't present the method as a cheap way to compute slopes, so for years few people noticed. Specialists call it the reverse mode of differentiation.

He wasn't thinking about neural networks at all. The same math has been found again and again, by different people for different reasons. Toy 2.2 tells how it reached neural networks.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/blame/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 2 · The Backpropagation Algorithm

2.1
Pass the Blame
you're here
2.2
Backprop by Hand
coming
2.3
Downhill in the Fog
coming
2.4
A Few at a Time
coming
2.5
Check Your Homework
coming
2.6
Squash the Valley
coming
2.7
Don't Start as Twins
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Pass the Blame · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/blame/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 2.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/blame (MIT).

## The learner's goal

Siggy, a cartoon black kitten, pounced on the robot vacuum and her "ouch" (loss) was big. The learner finds how much of the blame belongs to each number in her decision (her clue, her pull and her mood) by nudging each one and watching how far the ouch moves, then by passing the blame back through the relay with the chain rule. Four missions test it: make the pull's blame negative; make the pull blameless while the ouch is still above 0.1; make the ouch above 0.8 while the pull's blame is under 0.01; and on a second relay, find where two roads cancel.

## How to help

- Ask before telling. "If this step's slope were zero, what would happen to everything behind it?" works better than the answer.
- Don't hand over mission settings unless they ask outright. Hints, in order: (1) the pull's blame is twice the miss × the S's slope × the clue, so its sign follows the miss: make her answer fall short of what she should have done (switch "should" to pounce); (2) a product is zero when any factor is zero: set the clue to 0, then check the ouch is still above 0.1; (3) push her total far out where the S is flat (a big pull on a strong clue, plus a big mood) while she should have stayed put; (4) on two roads the blame is 2 − 2 × squeak.
- Missions only count settings the learner made after the last tour step, and they stay ticked once met. No tour step's preset meets any of them (a test checks).
- A nudge is a measurement; blame is a calculation. They agree for small nudges and drift for big ones because the slopes change along the way. That's expected, not a bug.
- Toy words first: relay (computational graph), runner or step (node), local slope (local derivative), blame (the derivative of the ouch with respect to a number), ouch (loss), pass the blame back (backpropagation). Bring in textbook words when they're ready.
- This toy's ouch is the squared miss, (answer − should)². Toy 2.2 uses half of it, as the 1986 paper did. Don't mix them up when checking numbers.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

A relay of tiny calculations: nudge one, see who feels it, and meet the chain rule.

### The guided tour (what Siggy says, step by step)

1. **Ouch.** I pounced on the robot vacuum. Ouch. Here's how I decided, cut into tiny steps like a relay race: my clue (it wiggles), times my pull, plus my mood, squished through my S into an answer. Then the ouch: how far my answer was from what I should have done, squared.
   *Try it:* Follow the relay from the clue to the ouch. Tap any step to see it, and drag the clue to watch every runner after it change.
2. **Nudge one, see who feels it.** So whose fault was it? Here's a way to find out: nudge one number a tiny bit and watch who moves. A nudge only travels forward, to the steps after it.
   *Try it:* Tap “+0.1” to nudge my pull. The steps that move get an orange tag. Which ones don't move at all? Then pick another step and nudge that.
3. **Each runner knows one slope.** Every step in the relay knows just one thing: how much its answer moves when its input moves a little. That's its local slope, written on its arrow. The × passes on “times the clue”. My S passes on “times 0.12”, because it's flattening out up here. The ouch passes on “times twice the miss”.
   *Try it:* Read the slope on each arrow. Then tap my mood and drag it up: what happens to the S's slope?
4. **Slopes multiply.** Here's the trick. Nudge my pull by a tiny amount, and the ouch moves by that amount times every slope along the road, one after another. Multiply them all and you get how much the ouch feels my pull. That's its blame.
   *Try it:* Nudge my pull by +0.001 and compare how far the ouch moved with the multiplication under the relay. Then try +0.1: the match is a little off, because the slopes change along the way.
5. **Pass the blame back.** Now run it backward. The ouch starts with a blame of 1 (it moves exactly as much as itself) and hands it back, step by step, each runner multiplying by its own slope. One sweep, and every number in the relay knows its share. That's backpropagation, in miniature.
   *Try it:* Press “Pass the blame back” and watch it run. Who's more to blame for the ouch: my pull or my clue? Why?
6. **Two roads.** A new relay. A squeak makes me curious (twice as keen per squeak), but a loud squeak also scares me (fear grows with the square). My urge to pounce is curiosity minus fear. So a nudge to the squeak travels two roads at once, and the blame from both roads adds up.
   *Try it:* Nudge the squeak and compare with road 1 plus road 2 under the relay. Then make the squeak louder: what happens to the second road?
7. **Your turn.** Four missions, all about blame. Turn my pull's blame negative. Find a setting where my pull gets no blame at all, while I'm still wrong. Make me very wrong but barely able to feel it. And on the two-roads relay, make the roads cancel.
   *Try it:* Tap a step to change it. The missions below tick themselves, and the tracker under the relay counts them.

### The world

**The vacuum relay** (a chain): clue x (it wiggles; 0 to 1), pull w (-6 to 6), mood b (-4 to 4), should y (0 = stay put, 1 = pounce).
m = w × x; total z = m + b; answer a = σ(z); ouch L = (a − y)².
At the start (x = 0.6, w = 3, b = 0, y = 0): a = 0.858, L = 0.736, the S's slope = 0.122, blame on the pull = 0.125, on the clue = 0.627, on the mood = 0.209.

**Two roads** (a fork): squeak s (0 to 2); interest i = 2s; fear f = s²; urge u = i − f. Blame on the squeak = 2 − 2s (road 1 gives 2, road 2 gives −2s), zero at s = 1, which is also where the urge is biggest.

**Missions:**
1. Turn the blame around: Make the pull's blame negative, so raising the pull would lower the ouch.
2. A pull with no blame: Make the pull's blame exactly zero while the ouch is still above 0.1.
3. Wrong, and can't feel it: Get the ouch above 0.8 while the pull's blame is smaller than 0.01 (either sign).
4. Two roads cancel: On the two-roads relay, find the squeak whose blame is exactly zero.

### What the glow means

Purple arrows show which way numbers run. Green numbers on the arrows are local slopes; green "blame" lines under each step appear when the blame is passed back (it sweeps from the ouch backward). A nudge leaves orange tags on every step that moved (only steps after the nudged one move). The road from the picked step to the ouch lights green, and the inspector writes its multiplication out.

## The code the toy runs (exactly)

```js
// graph.js: a calculation drawn as a relay of tiny steps. Run it
// forward, nudge any step, and pass the blame backward with the
// chain rule. This is the real code the toys run. No libraries.

const sig = (v) => 1 / (1 + Math.exp(-v));

// Each tiny step knows two things: how to work out its answer,
// and its local slopes: how much its answer moves per nudge of
// each input, with the other inputs held still.
export const OPS = {
  add: { f: ([a, b]) => a + b, d: () => [1, 1] },
  sub: { f: ([a, b]) => a - b, d: () => [1, -1] },
  mul: { f: ([a, b]) => a * b, d: ([a, b]) => [b, a] },
  times: { f: ([a], k) => k * a, d: (_, k) => [k] }, // a fixed k
  square: { f: ([a]) => a * a, d: ([a]) => [2 * a] },
  sigmoid: { f: ([a]) => sig(a), d: ([a]) => [sig(a) * (1 - sig(a))] },
  tanh: { f: ([a]) => Math.tanh(a), d: ([a]) => [1 - Math.tanh(a)**2] },
  relu: { f: ([a]) => Math.max(0, a), d: ([a]) => [a > 0 ? 1 : 0] },
  // the ouch: how far the answer a is from what it should be, y,
  // squared. Its slope is twice the miss.
  ouch: {
    f: ([a, y]) => (a - y) ** 2,
    d: ([a, y]) => [2 * (a - y), -2 * (a - y)],
  },
};

// A graph is a list of steps, each after the steps it reads:
//   { id: "z", op: "add", args: ["m", "b"] }
// Inputs are { id: "x", op: "input" }. `nudge` adds a little to
// any step's answer, so everything after it feels the change.
export function run(graph, inputs, nudge = {}) {
  const value = {}, local = {};
  for (const n of graph) {
    if (n.op === "input") {
      if (!(n.id in inputs)) throw new Error(`No value for ${n.id}`);
      value[n.id] = inputs[n.id];
    } else {
      const op = OPS[n.op];
      if (!op) throw new Error(`No step called "${n.op}"`);
      const args = n.args.map((a) => {
        if (!(a in value)) throw new Error(`${n.id} reads ${a} early`);
        return value[a];
      });
      value[n.id] = op.f(args, n.k);
      local[n.id] = op.d(args, n.k);
    }
    value[n.id] += nudge[n.id] || 0;
  }
  return { value, local };
}

// The fast way: one sweep backward. The end's blame is 1 (it
// moves exactly as much as itself). Each step hands its blame
// back to its inputs, times its local slope. Where a value feeds
// two steps, the blame from both roads adds up.
export function blame(graph, { local }, end) {
  const b = Object.fromEntries(graph.map((n) => [n.id, 0]));
  b[end] = 1;
  for (const n of [...graph].reverse()) {
    if (n.op === "input") continue;
    n.args.forEach((a, k) => { b[a] += b[n.id] * local[n.id][k]; });
  }
  return b;
}

// The slow way: list every road from a step to the end, multiply
// the local slopes along each road, then add the roads up.
// Same answer, but in a big network the roads multiply fast.
export function roads(graph, { local }, from, end) {
  const out = [];
  const walk = (id, path, slopes) => {
    if (id === end) {
      const product = slopes.reduce((p, s) => p * s, 1);
      return out.push({ path, slopes, product });
    }
    for (const n of graph) {
      n.args?.forEach((a, k) => {
        if (a !== id) return;
        walk(n.id, [...path, n.id], [...slopes, local[n.id][k]]);
      });
    }
  };
  walk(from, [from], []);
  return out;
}

// Nudge one step by a little and see how far the end moves.
// Divide by the nudge and you have a measured slope to compare
// with the blame: they agree when the nudge is small.
export function feel(graph, inputs, id, by, end) {
  const before = run(graph, inputs).value;
  const after = run(graph, inputs, { [id]: by }).value;
  const moved = Object.fromEntries(
    graph.map((n) => [n.id, after[n.id] - before[n.id]]));
  return { moved, perNudge: moved[end] / by };
}
```

## The science, briefly

- Chain rule along one road: ∂L/∂w = ∂L/∂a · ∂a/∂z · ∂z/∂m · ∂m/∂w = 2(a − y) · σ(z)(1 − σ(z)) · 1 · x.
- Where a value takes several roads, add them (Aggarwal's slides call this pathwise aggregation; Rumelhart, Hinton & Williams 1986, eq. 7, sum over all connections leaving a unit).
- Passing the blame back computes every step's blame in one sweep, reusing shared work (dynamic programming, Aggarwal §2.3.2). Listing every road is the slow way and explodes in big networks.
- A one-sided nudge (L(w + h) − L(w))/h has error of order h; the centered nudge (L(w + h) − L(w − h))/2h has error of order h² (CS231n gradient-check notes; Baydin et al. 2018 eq. 2).
- Reverse-mode differentiation was described by Seppo Linnainmaa in his 1970 master's thesis on rounding errors (published in English in 1976), with no mention of neural networks. It has been found again several times in different fields (Griewank 2012).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.2 the computational graph abstraction, §2.3 backpropagation in computational graphs, §2.3.1 the chain rule, §2.3.2 dynamic programming).
- Olah, "Calculus on Computational Graphs: Backpropagation" (2015), https://colah.github.io/posts/2015-08-Backprop/
- Baydin, Pearlmutter, Radul & Siskind, "Automatic differentiation in machine learning: a survey", JMLR 18 (2018), https://jmlr.org/papers/v18/17-468.html
- Griewank, "Who invented the reverse mode of differentiation?", Documenta Mathematica Extra Vol. ISMP (2012) 389–400, doi:10.4171/DMS/6/38; Linnainmaa, BIT 16 (1976) 146–160, doi:10.1007/BF01931367.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.7-2.1-2.2-facts.md

