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

Toy 1.4 · about 8 minutes · Aggarwal §1.3.1

Pick Your Activation

Your goal: find a spot on each of Siggy's answer shapes where a nudge barely changes her answer, and catch the one shape where that never happens.

Those shapes are called activations: the last step of an artificial neuron, where its total becomes an answer. Drag along each one and you'll see its range, its slope, and the flat spots where learning stalls.

Start
Playing together? One of you predicts where each shape goes flat; the other drags the marker.

SEVEN SHAPES
Step
Sign
Sigmoid
tanh
Hard tanh
ReLU
Leaky ReLU
FIND

where each one goes flat. One never does.

On the bench
Leaky ReLU

−6
−4
−2
0
2
4
6
−1
0
1
2
her total, z →
answer

total 1.00
→
answer 1.000
·
slope 1.0000
not flat: a nudge moves the answer

Fig. 1. The shape on the bench. Across: Siggy's total, from −6 to 6. Up: her answer. The orange marker is where she is now; the green dash is the slope there, how much a small nudge to her total changes her answer. A little arrow at the top means the answer keeps climbing past 2; every shape also carries on left and right past −6 and 6. The two axes use different scales, so read the slope from its number, not from the dash's angle.

Step 6 of 7 · Siggy says

Two cousins

Leaky ReLU is ReLU with the door left open a crack: below zero a little still gets through. Hard tanh is tanh drawn with a ruler, straight from −1 to 1, then level. It's a little cheaper for a computer to work out than the curvy one.

Try Leaky ReLU, then Hard tanh. Read each one's slope at −0.5, then at −2. Which one changes its slope? What happens at exactly −1?

Our leak is a slope of 0.1, so you can see it. The 2013 paper that named leaky ReLU used 0.01.

Back
Skip to free play
Next
SHAPE · the activation, a = f(z)
Step
Sign
Sigmoid
tanh
Hard tanh
ReLU
Leaky ReLU
SHOW · on the graph
Show the others faintly
Shade the flat spots (slope under 0.01)
SPECIMEN · LEAKY RELU
Looks like a ramp with a gentle slope below zero
Answers any number: gentle below zero, no ceiling above
Steepest slope 1, everywhere above 0
Flat (slope under 0.01) that's for you to find in the hunt

Start the tour again

Try this

The flat-spot hunt: seven shapes.

A flat spot is where the slope is under 0.01: a nudge to her total barely moves her answer, so it barely tells a learning computer which way to adjust. Six shapes have one; park the marker on it for each. One shape never goes flat anywhere; catch it with the “This one never goes flat” button under the graph. Finds count from the tour's last step on, or in free play, and the tracker and the rows below tick as you go.

Step

a light switch: off, then on · answers 0 or 1, nothing in between

Put it on the bench

slope 0 except at the jump

·

Sign

a no or a yes · answers −1 or +1 (and 0 at exactly zero)

Put it on the bench

slope 0 except at the jump

·

Sigmoid

a smooth S, Siggy's tail · answers between 0 and 1, never quite reaching either

Put it on the bench

steepest slope 0.25

·

tanh

a taller S, centered on zero · answers between −1 and 1, never quite reaching either

Put it on the bench

steepest slope 1

·

Hard tanh

tanh drawn with a ruler · answers −1 to 1, and it gets there

Put it on the bench

steepest slope 1

·

ReLU

flat, then a ramp · answers 0 and up, with no ceiling

Put it on the bench

steepest slope 1

·

Leaky ReLU

a ramp with a gentle slope below zero · answers any number: gentle below zero, no ceiling above

Put it on the bench

steepest slope 1

·

0 of 7 found so far.

More to try
Which shapes can give a negative answer? Which ones have a floor, and which a ceiling?
Which shape gives a smooth score between 0 and 1? Which gives a plain no or yes? (A score between 0 and 1 isn't automatically a chance: Toy 1.1 explains why.)
Park the marker at 5 and switch through all seven. How many are flat there? Now try −0.5.
Tick “Show the others faintly”. Near zero, hard tanh and tanh look like twins. Compare their answers at 0.5, then at 1.5. Where do they part ways, and why?

What just happened

You compared the shapes that finish a neuron.

In Toy 1.1's neuron, each clue was multiplied by a weight, and those were added up with a bias to make a total. The last step puts that total through a shape, an activation, to get the neuron's answer, which in a bigger network becomes another neuron's clue. The shape decides what the answer can look like: a switch (step, sign), a smooth score (sigmoid, tanh), or a ramp (ReLU and its leaky cousin).

The slope is the part that matters for learning. Networks learn by nudging their numbers in whichever direction makes their mistakes smaller, and they work out that direction from slopes. Where a shape deep inside a network is nearly flat, the learning signal passing back through it gets weak; where it's exactly flat, that path passes back nothing for that example, though other paths can still learn. Step and sign are flat almost everywhere, which is why they can't be trained that way. The S-shapes go nearly flat far out. ReLU is exactly flat for every negative total. Leaky ReLU has a slope on both sides of its corner, 0.1 below and 1 above, which is the whole reason it exists.

Two kinds of flat are worth telling apart. Some shapes are exactly flat, slope 0 (the switches, ReLU below zero, hard tanh beyond ±1): nothing passes back there at all. The S-shapes never quite reach 0; once their slope drops under 0.01, this toy calls them flat, and learning through them crawls. That line at 0.01 is ours, for the hunt. A slope of 0.01, like the original leaky ReLU's, still passes a signal back, because it isn't zero.

So why not use leaky ReLU everywhere? Because a shape's job depends on where it sits. For a network's final answer, you pick the shape whose range fits the answer you need, like the sigmoid for a score between 0 and 1 (and the usual way of scoring its mistakes cancels out its flat ends). Inside a deep network, ramps like ReLU and leaky ReLU help keep the learning signal alive from layer to layer. And why not skip the shape and keep the straight line? Because stacked straight lines are still one straight line: without a bend, more layers can't learn anything a single one couldn't (Toy 1.8).

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
her total	z	the pre-activation (weighted sum plus bias)
the shape	f	the activation function
her answer	a = f(z)	the activation (the neuron's output)
the slope	f′(z)	the derivative of f (one factor in the learning gradient)
a flat spot	f′(z) ≈ 0	saturation
a sharp corner		a point where f isn't differentiable

The science below · optional

For the curious: the formulas and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history.

The seven formulas

step(z) = 1 if z > 0, else 0
sign(z) = −1 if z < 0, 0 if z = 0, +1 if z > 0
σ(z) = 1 / (1 + e−z)
tanh(z) = 2σ(2z) − 1
hardtanh(z) = max(−1, min(1, z))
ReLU(z) = max(0, z)
leaky(z) = z if z > 0, else 0.1·z

Their slopes: the sigmoid's is σ(z)(1 − σ(z)), at most 0.25 at z = 0; tanh's is 1 − tanh²(z), at most 1, four times as steep. ReLU's is 0 below zero and 1 above; leaky ReLU's is 0.1 below and 1 above. Hard tanh's is 1 strictly between −1 and 1 and 0 outside. Step and sign have slope 0 everywhere except the jump. At a jump (step and sign at 0) or a sharp corner (ReLU and leaky ReLU at 0, hard tanh at −1 and 1) there is no single slope, and the toy doesn't count those spots as flat.

Within this toy's range (−6 to 6), the flat spots, slope under 0.01, are: Step: everywhere except at 0; Sign: everywhere except at 0; Sigmoid: beyond about ±4.6; tanh: beyond about ±3; Hard tanh: beyond ±1; ReLU: below 0; Leaky ReLU: never, anywhere. All of those are computed from the code below.

Why a switch can't learn by nudging

The usual way to train a network, gradient descent, nudges each number in whichever direction makes the error smaller, and it finds that direction from slopes. A step or sign has slope 0 almost everywhere, so it gives no direction at all. That's why the perceptron, which uses a switch (a sign or a step), has its own learning rule, and why networks trained by slopes use shapes that have one, like the sigmoid, tanh and ReLU. Toy 2.3, Downhill in the Fog, is about gradient descent.

Flat spots in real networks

Deep inside a network, a sigmoid or tanh unit pushed far out on its flat end passes back almost no signal, and learning can crawl: part of the vanishing-gradient problem (Toy 4.2). (At a network's very last step it's different: pairing a sigmoid with log loss cancels the flatness out, which Toy 1.6 shows.) ReLU doesn't flatten for big positive totals, one reason it made deep networks easier to train. In 2012 the AlexNet team reported that their ReLU network trained “several times faster” than the same network with tanh.

ReLU's own flat side brings a different trouble. If a unit's total is negative for every example, it answers 0 with slope 0, so its own incoming weights get no learning signal through it, and it can stay stuck: a “dying” ReLU (Toy 4.4). Changes elsewhere in the network can sometimes wake it up again. Leaky ReLU keeps a trickle of slope below zero so a switched-off unit can still learn its way back. The paper that introduced it found it performed about the same as plain ReLU in their speech recognizer (see Rummage's drawer), and libraries don't agree on the leak: PyTorch's LeakyReLU layer defaults to 0.01, Keras's LeakyReLU layer to 0.3 (as of December 2026). In 2015, a variant called PReLU let the network learn the leak itself.

Hard tanh, and why straight lines are cheap

Hard tanh replaces tanh's curve with straight pieces. Ronan Collobert and colleagues used it in a 2011 language model because it is “slightly cheaper to compute (compared to the exact hyperbolic tangent), while leaving the generalization performance unchanged”. It keeps the useful parts of the S (a range from −1 to 1, steepest in the middle) and gives up the smoothness.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Choice of activation function is §1.3.1, the importance of nonlinearity §1.5, derivatives of activations §2.4.1, activation choice for deep networks §4.4.1, and dying neurons and leaky ReLU §4.4.2–4.4.2.1.
Andrew L. Maas, Awni Y. Hannun and Andrew Y. Ng, “Rectifier nonlinearities improve neural network acoustic models” (2013), PDF. The leaky ReLU, with a slope of 0.01.
Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun, “Delving deep into rectifiers,” ICCV 2015, doi:10.1109/ICCV.2015.123. PReLU, a leak the network learns.
Ronan Collobert and colleagues, “Natural language processing (almost) from scratch,” JMLR 12 (2011): 2493–2537, jmlr.org. Hard tanh.
Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton, “ImageNet classification with deep convolutional neural networks,” NeurIPS 2012, PDF. ReLU versus tanh.
Lu Lu, Yeonjong Shin, Yanhui Su and George Em Karniadakis, “Dying ReLU and initialization: theory and numerical examples,” Communications in Computational Physics 28 (2020): 1671–1706, doi:10.4208/cicp.OA-2020-0165.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), ch. 6, free online. Hidden units and their activations, §6.3.
The sigmoid, tanh and ReLU histories are in Toy 1.1's science section, To Pounce or Not to Pounce.

Peek at the code

All seven shapes, and the straight line, in 56 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// activations.js: seven ways to turn a total into an answer,
// and one way not to.
// This is the real code the toy runs, shown as it is. No libraries.

// How much the leaky ReLU lets through below zero. The paper
// that named it used 0.01; we use 0.1 so you can see the slope.
export const LEAK = 0.1;

export const activations = {
  // all or nothing: 0 or 1
  step: (z) => (z > 0 ? 1 : 0),
  // the perceptron's no or yes: -1 or +1 (and 0 at exactly 0)
  sign: (z) => Math.sign(z),
  // a smooth S from 0 to 1, like Siggy's tail
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // a smooth S from -1 to 1
  tanh: (z) => Math.tanh(z),
  // tanh drawn with a ruler: straight, then flat at -1 and 1
  hardtanh: (z) => Math.max(-1, Math.min(1, z)),
  // nothing below zero, a straight line above
  relu: (z) => Math.max(0, z),
  // like ReLU, but a little leaks through below zero
  leaky: (z) => (z > 0 ? z : LEAK * z),
  // no activation at all: the answer is just the total
  line: (z) => z,
};

// The slope: how much a tiny nudge to the total changes the
// answer. null means there is no single slope at that spot:
// a jump (step, sign) or a sharp corner (ReLU, leaky ReLU,
// hard tanh).
const s = activations.sigmoid;
export const slopes = {
  step: (z) => (z === 0 ? null : 0),
  sign: (z) => (z === 0 ? null : 0),
  sigmoid: (z) => s(z) * (1 - s(z)),
  tanh: (z) => 1 - Math.tanh(z) ** 2,
  hardtanh: (z) => {
    if (Math.abs(z) === 1) return null;
    return Math.abs(z) < 1 ? 1 : 0;
  },
  relu: (z) => (z === 0 ? null : z > 0 ? 1 : 0),
  leaky: (z) => (z === 0 ? null : z > 0 ? 1 : LEAK),
  line: () => 1,
};

// Flat: a nudge changes the answer by less than a hundredth
// of the nudge. Learning by nudging stalls in flat spots.
export const FLAT = 0.01;

export function isFlat(name, z) {
  const slope = slopes[name];
  if (!slope) throw new Error(`No activation called "${name}"`);
  const m = slope(z);
  return m !== null && Math.abs(m) < FLAT;
}

Fig. 2. activations.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2013

The leak that barely mattered, and the paper that said so.

In 2013, Andrew Maas, Awni Hannun and Andrew Ng at Stanford were building networks for speech recognition, turning recorded talk into words. They worried about ReLU's flat side: a unit stuck below zero has slope 0, so the usual nudges get no signal through it, and it can stay stuck. So they let a trickle through, a slope of 0.01 below zero, and called it the leaky rectifier.

Then they measured, and reported what they found: the choice between the two “appears unimportant.” Their biggest leaky and plain networks scored almost the same word error rate, 23.7 and 23.6 errors per 100 spoken words (missing, extra and wrong words all count), though the leaky ones learned slightly faster. Leaky ReLU caught on anyway, and it's still a standard option. A good reminder that a fix that makes sense isn't always a fix that matters, and that saying so is part of the science.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/activations/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 1.3
Why Bias?
Next · Toy 1.5 →
Sharing Out the Certainty

Chapter 1 · An Introduction to Neural Networks

1.1
To Pounce or Not to Pounce
1.2
Siggy's Perceptron
1.3
Why Bias?
1.4
Pick Your Activation
you're here
1.5
Sharing Out the Certainty
1.6
The Ouch Meter
1.7
Layers of Whiskers
coming
1.8
The XOR Heartbreak
1.9
Draw a Digit

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Pick Your Activation · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/activations/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.4, about 8 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/activations (MIT).

## The learner's goal

Six of seven activation functions (step, sign, sigmoid, tanh, hard tanh, ReLU, leaky ReLU) have a flat spot, where the slope is under 0.01: find one on each by dragging the input along a graph, and catch the one that never goes flat (Leaky ReLU) with the "This one never goes flat" button under the graph. Along the way they compare the shapes' ranges and slopes.

## How to help

- Ask before telling. "What happens to the slope if you drag further out?" works better than the answer.
- Don't name the shape that never goes flat unless they ask outright. If they're stuck, ask what the slope of each shape is below zero.
- A find counts only when the learner moves the marker or picks the shape themselves, in the hunt step (the tour's last) or free play; earlier exploring is practice. Switching shapes while parked far out (say at 5) finds several at once: that's a real insight, not a cheat. The specimen label keeps each shape's flat spot hidden until it's found.
- If they press "never goes flat" on the wrong shape, Siggy says it does go flat somewhere and gives a nudge (further out, or the other side of zero).
- Use their words first: total, shape, answer, slope, flat spot. The textbook words are pre-activation, activation function, output, derivative and saturation.
- After the hunt, a bonus shape appears: the straight line (no activation). It never goes flat, but stacked straight lines stay straight, which is why networks need a bend (Toy 1.8).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Step, sigmoid, tanh, ReLU and friends, side by side: their shapes, their slopes, their flat spots.

### The guided tour (what Siggy says, step by step)

1. **My tail is a sigmoid.** I'm named for my tail. It curls in an S, like the sigmoid, the curve that turned my total (my clues times their pulls, plus my mood) into an answer in Toy 1.1. Neural networks use lots of shapes for that last step. They're called activations, and today I'm trying them on. The slope says how much my answer changes when you nudge my total a little.
   *Try it:* Drag along the graph, or the orange marker at its foot. Does a small move change my answer more near 0 or near 5? Read the slope to check.
2. **On or off.** The oldest activations are switches. Step answers 0 below zero and 1 above. Sign answers −1 below and +1 above, a perceptron's no or yes. Exactly at zero, both of them say 0. That jump is the only place they change.
   *Try it:* Switch between Step and Sign, and try −0.05, 0 and 0.05 (the arrow keys move the marker one step). Away from the jump, how much does a nudge change my answer?
3. **Two kinds of S.** Sigmoid and tanh are both S-shapes. Tanh runs from −1 to 1, centered on zero, and it's four times as steep in the middle: a slope of 1 where the sigmoid's is 0.25.
   *Try it:* Tick “Show the others faintly”, then switch between Sigmoid and tanh. Park the marker at 0 and read the slopes.
4. **Where a nudge stops mattering.** Out on the ends, my S gets so flat that a nudge to my total barely moves my answer. When the slope is under 0.01, I call it a flat spot, and the graph shades it. Toy 1.1 called this saturation. Deep inside big networks, flat spots like this can make learning crawl.
   *Try it:* With the sigmoid, drag right until the readout says flat. How far did you have to go? Then try the left end.
   *Note:* Toy 4.2, The Fading Signal, is about that. At a network's very last step, a good way of scoring mistakes can cancel the flatness out: that's in Toy 1.6, The Ouch Meter.
5. **Zero, then a ramp.** ReLU became the everyday choice for deep networks around 2012. Below zero it answers 0, perfectly flat. Above zero it passes my total straight through, slope 1, with no ceiling: the little arrow at the top of the graph means it keeps climbing.
   *Try it:* Drag from right to left across zero. What happens to the slope? What about the answer?
6. **Two cousins.** Leaky ReLU is ReLU with the door left open a crack: below zero a little still gets through. Hard tanh is tanh drawn with a ruler, straight from −1 to 1, then level. It's a little cheaper for a computer to work out than the curvy one.
   *Try it:* Try Leaky ReLU, then Hard tanh. Read each one's slope at −0.5, then at −2. Which one changes its slope? What happens at exactly −1?
   *Note:* Our leak is a slope of 0.1, so you can see it. The 2013 paper that named leaky ReLU used 0.01.
7. **Your turn: the flat-spot hunt.** Now the hunt, and from here on your finds count. Six of my seven shapes have a flat spot, where the slope is under 0.01 and a nudge barely moves my answer: park the marker on one for each. One shape never goes flat, anywhere. When you think you've caught it, press “This one never goes flat” under the graph.
   *Try it:* Pick a shape and drag. The tracker under the graph ticks each one you find. The shading is off; turn it on if you want a hint.

### The world

The graph runs from z = -6 to 6 in steps of 0.05. "Flat" means a slope smaller than 0.01 in size. Our leaky ReLU leaks with slope 0.1 below zero (the 2013 paper used 0.01). Computed from the code:

| Shape | Answers | Steepest slope | Flat (slope under 0.01) |
|---|---|---|---|
| Step | 0 or 1, nothing in between | 0 except at the jump, where there's no single slope | everywhere except at 0 |
| Sign | −1 or +1 (and 0 at exactly zero) | 0 except at the jump, where there's no single slope | everywhere except at 0 |
| Sigmoid | between 0 and 1, never quite reaching either | 0.25, at 0 | beyond about ±4.6 |
| tanh | between −1 and 1, never quite reaching either | 1, at 0 | beyond about ±3 |
| Hard tanh | −1 to 1, and it gets there | 1, strictly between −1 and 1 (no single slope at the corners) | beyond ±1 |
| ReLU | 0 and up, with no ceiling | 1, everywhere above 0 | below 0 |
| Leaky ReLU | any number: gentle below zero, no ceiling above | 1, everywhere above 0 | never, anywhere |

At a jump (step, sign at 0) or a sharp corner (ReLU and leaky ReLU at 0, hard tanh at ±1) there is no single slope; the toy says so and doesn't count it as flat.

### What the glow means

There's no glowing kitten on this bench: the graph is the stage. The orange marker is the total, the dot is the answer, the green dash is the slope there, shading (optional) marks flat spots, and a small arrow at an edge means the curve keeps going (ReLU has no ceiling).

## The code the toy runs (exactly)

```js
// activations.js: seven ways to turn a total into an answer,
// and one way not to.
// This is the real code the toy runs, shown as it is. No libraries.

// How much the leaky ReLU lets through below zero. The paper
// that named it used 0.01; we use 0.1 so you can see the slope.
export const LEAK = 0.1;

export const activations = {
  // all or nothing: 0 or 1
  step: (z) => (z > 0 ? 1 : 0),
  // the perceptron's no or yes: -1 or +1 (and 0 at exactly 0)
  sign: (z) => Math.sign(z),
  // a smooth S from 0 to 1, like Siggy's tail
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // a smooth S from -1 to 1
  tanh: (z) => Math.tanh(z),
  // tanh drawn with a ruler: straight, then flat at -1 and 1
  hardtanh: (z) => Math.max(-1, Math.min(1, z)),
  // nothing below zero, a straight line above
  relu: (z) => Math.max(0, z),
  // like ReLU, but a little leaks through below zero
  leaky: (z) => (z > 0 ? z : LEAK * z),
  // no activation at all: the answer is just the total
  line: (z) => z,
};

// The slope: how much a tiny nudge to the total changes the
// answer. null means there is no single slope at that spot:
// a jump (step, sign) or a sharp corner (ReLU, leaky ReLU,
// hard tanh).
const s = activations.sigmoid;
export const slopes = {
  step: (z) => (z === 0 ? null : 0),
  sign: (z) => (z === 0 ? null : 0),
  sigmoid: (z) => s(z) * (1 - s(z)),
  tanh: (z) => 1 - Math.tanh(z) ** 2,
  hardtanh: (z) => {
    if (Math.abs(z) === 1) return null;
    return Math.abs(z) < 1 ? 1 : 0;
  },
  relu: (z) => (z === 0 ? null : z > 0 ? 1 : 0),
  leaky: (z) => (z === 0 ? null : z > 0 ? 1 : LEAK),
  line: () => 1,
};

// Flat: a nudge changes the answer by less than a hundredth
// of the nudge. Learning by nudging stalls in flat spots.
export const FLAT = 0.01;

export function isFlat(name, z) {
  const slope = slopes[name];
  if (!slope) throw new Error(`No activation called "${name}"`);
  const m = slope(z);
  return m !== null && Math.abs(m) < FLAT;
}
```

## The science, briefly

- Formulas: step(z) = 1 if z > 0 else 0; sign(z); σ(z) = 1/(1 + e^−z); tanh(z) = 2σ(2z) − 1; hardtanh(z) = max(−1, min(1, z)); ReLU(z) = max(0, z); leaky(z) = z if z > 0 else αz.
- Slopes: σ′ = σ(1 − σ), at most 0.25; tanh′ = 1 − tanh², at most 1; ReLU′ is 0 below zero and 1 above; leaky ReLU′ is the leak below and 1 above; hard tanh′ is 1 strictly inside ±1 and 0 outside; step and sign are 0 except at the jump. At a jump (step, sign at 0) or corner (ReLU and leaky ReLU at 0, hard tanh at ±1) the slope is undefined (the code returns null). sign(0) = 0 in this code (Math.sign).
- Gradient descent learns from slopes. Deep inside a network, a nearly flat activation weakens the learning signal passing back through it, and an exactly flat one passes back nothing along that path for that example (other paths can still learn). Step/sign can't be trained this way (the perceptron has its own rule); saturated sigmoid/tanh units can make learning crawl (vanishing gradients); a ReLU whose total is negative for every example gets no signal to its own weights and can stay stuck (dying ReLU), though changes elsewhere can revive it. At a sigmoid output trained with cross-entropy, the loss's slope does not vanish (Toy 1.6).
- Leaky ReLU (Maas, Hannun & Ng 2013) used slope 0.01 and found it performed about the same as ReLU (word error rate 23.7 vs 23.6 per 100 words). Library defaults differ (PyTorch's LeakyReLU layer 0.01, Keras's LeakyReLU layer 0.3, as of Dec 2026). PReLU (He et al. 2015) learns the slope.
- Hard tanh: Collobert et al. 2011, 'slightly cheaper to compute (compared to the exact hyperbolic tangent), while leaving the generalization performance unchanged'.
- Without a nonlinearity, stacked layers collapse into one linear map (Aggarwal §1.5).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.3.1 choice of activation, §1.5 nonlinearity, §2.4.1 derivatives, §4.4.1–4.4.2.1 activation choice, dying neurons, leaky ReLU).
- Maas, Hannun & Ng 2013, https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf
- He, Zhang, Ren & Sun 2015 (PReLU), doi:10.1109/ICCV.2015.123.
- Collobert et al. 2011, JMLR 12:2493–2537, https://jmlr.org/papers/v12/collobert11a.html
- Krizhevsky, Sutskever & Hinton 2012 (AlexNet; ReLU vs tanh).
- Lu, Shin, Su & Karniadakis 2020 (dying ReLU), doi:10.4208/cicp.OA-2020-0165.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.4-1.5-1.6-facts.md

