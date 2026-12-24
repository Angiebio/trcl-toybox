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
All toys › Chapter 4: Why deep is hard, and the fixes

Toy 4.2 · Aggarwal §4.3.1

The Fading Signal

Your goal: send a learning signal down a tall stack of layers, see how much of it reaches the bottom, and find settings that keep it from fading away or blowing up.

On the way you'll meet the vanishing and exploding gradient problems, the reason deep networks were so hard to train, and two partial fixes. A seven-step tour with Siggy, then four missions.

Start
Playing together? One of you predicts how much signal reaches the bottom; the other drags the layers slider to check.

THE SIGNAL STARTS AT 1 AT THE TOP
3 layers
0.012
10 layers
1 in 2.87 million
30 layers
1 in 26.7 quintillion
REACHES THE BOTTOM. KEEP IT ALIVE.

Step 6 of 7 · Siggy says

ReLU: no quarter

With the clue at 0.55, the totals drifted off the middle onto the flat part, and at 20 layers just 1 in 87.2 thousand got through. So I tried ReLU. Its slope is exactly 1 whenever its total is above 0, so nothing shrinks by a quarter. But my pull still multiplies: with a pull of 1.5, the signal grows to 57.7 at ten layers.

Drag the pull below 1, then above it. Which pull keeps the signal the same size all the way down?

Back
Skip to free play
Next
million
thousand
1
thousandth
millionth
billionth
trillionth
quadrillionth
quintillionth
sextillionth
clue
5
top
57.7

The stack lies on its side: the clue on the left, the top on the right. Higher dots mean more signal; each gridline is a thousand times smaller than the one above.

Signal reaching the clue: 57.7 after 10 layers

At the clue:
1
top
×
1.5
layer 10
×
1.5
layer 9
×
1.5
layer 8
×
… 5 more …
×
1.5
layer 2
×
1.5
layer 1
=
57.7

Layers
10
Bend
S curve
ReLU
Pull (w)
1.5
Mood (b)
0.0
Clue (x)
0.50
Missions
1
2
3
4
0 of 4

One layer, up close

Look at layer
1 of 10

Layer 1: total 0.750 · ReLU is on: slope 1 · pull × slope = 1.5 × 1 = 1.5. Signal above this layer: 38.4; it hands down 57.7.

Every layer has the same pull and the same mood, and each one is Siggy's neuron from Toy 1.1: pull × what comes in, plus mood, through the bend. Tap a bead to look at its layer.

Start the tour again

Try this

Four missions, one multiplication.

Each one checks itself as you change the stack, and stays ticked once you've done it. Anything you set yourself counts, during the tour or after it.

Take me to the missions

1

Steady, with an S

With the S curve and 20 or more layers, keep the signal at the clue between 1/2 and 2.

A hint

The S's slope is at most 0.25, so the pull has to make up a factor of 4. And every total has to sit right at the S's middle, where the mood cancels the pull's push.

·

2

Steady, with ReLU

With ReLU and 20 or more layers, keep the signal at the clue between 1/2 and 2.

A hint

When ReLU is on, its slope is exactly 1, so each layer passes down just its pull. Which pull leaves the signal the same size?

·

3

Switch one off

With ReLU, switch a layer off (its total below 0) and see the signal at the clue become exactly 0.

A hint

A negative mood pulls every total down. Once a layer's total is below 0, its slope is 0.

·

4

Explode it, with an S

With the S curve, make the signal at the clue bigger than 1,000.

A hint

Pull × slope must be more than 1 at every layer, so the pull must be more than 4, and every total must sit at the middle of the S. Then add layers.

·

0 of 4 missions done so far.

More to try
With the S and a pull of 1, try every mood and clue you like. Can you get more than a millionth through ten layers? (A quarter, ten times over, is 9.54e-7: just under a millionth.)
Find the knife edge with a pull of 8. How far can the clue move from 0.50 before the explosion fizzles out by layer 30?
Set ReLU, a pull of 1 and a mood of 0, then drop the clue to 0. Every total is exactly 0: ReLU's corner, where it has no slope at all. This toy uses 0 there. What happens to the signal?
Playing together? One of you sets the pull; the other has to find the mood that puts the stack on the knife edge.

What just happened

You watched a gradient vanish, and explode.

Learning needs a signal from the top of a network back to every layer: how far the top would move if that layer changed a little. On the way down, each layer multiplies the signal by its pull times its bend's slope. Multiply by less than 1 again and again and the signal shrinks away: an S's slope is never more than a quarter, so with a pull of 1 or less it shrinks at least four times per layer. Multiply by more than 1 and it grows without limit. The bottom layers of a deep network hear almost nothing, or a roar.

A bigger pull doesn't rescue an S: it pushes the totals onto the flat ends, where the slope is nearly 0. ReLU removes the quarter (its slope is 1 when it's on), but the pull still multiplies, and a switched-off ReLU passes back nothing. Picking starting pulls so the signal keeps its size, on average, is what careful initialization does. Each is a partial fix. Toy 4.5, Skip the Queue, adds a shortcut that changes the multiplication itself.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the signal at a layer	∂(top)/∂ak	the backpropagated gradient
pull × slope	w · f′(z)	one layer's local derivative
the signal fades away	∏ |w f′(z)| → 0	the vanishing gradient problem
the signal blows up	∏ |w f′(z)| → ∞	the exploding gradient problem
the S's flat ends	f′(z) ≈ 0	saturation
a switched-off ReLU	z < 0, f′(z) = 0	a dead (dying) ReLU
careful starting pulls	Var[w] = 2/(nin + nout), 2/n	Glorot (Xavier) and He initialization
the same pull in every layer		shared weights, as in a recurrent network

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The multiplication, in symbols

Layer k computes zk = w·ak−1 + b and ak = f(zk), with a0 the clue. By the chain rule (Toy 2.1), the signal at the clue is a product with one factor per layer:

∂aN/∂a0 = ∏k=1..N w · f′(zk)

For the S, f′(z) = σ(z)(1 − σ(z)), largest at z = 0 where it's exactly 0.25. So with |w| ≤ 1 every factor is at most a quarter, and ten layers pass at most 0.25¹⁰ = 9.54e-7. Aggarwal's teaching slides make the same count: “For 10 layers, the activation function alone will multiply by less than 0.25¹⁰ ≈ 10⁻⁶”, and “Unless the values are exactly one, the partial derivatives will either continuously increase (explode) or decrease (vanish).”

Why a bigger pull can't rescue the S

A factor w·σ′(z) bigger than 1 needs |w| above 4 and a total near the S's middle. But a big pull usually pushes the total far from the middle. Hochreiter and Schmidhuber, in the 1997 paper that introduced LSTM: “In general, the use of larger initial weights will not help, though, as seen above, for |w| → ∞ the relevant derivative goes to zero ‘faster’ than the absolute weight can grow.”

The toy's knife edge is the exception that proves it: the mood cancels the pull exactly, so every total sits at 0. Move the clue a little and the totals drift to the flat ends within a few layers.

ReLU and careful starts: partial fixes

Glorot, Bordes and Bengio (2011) on ReLU: “gradients flow well on the active paths of neurons (there is no gradient vanishing effect due to activation non-linearities of sigmoid or tanh units)”. Note “on the active paths”: the pulls still multiply, and the deep learning textbook by Goodfellow, Bengio and Courville adds that rectified units “cannot learn via gradient-based methods on examples for which their activation is zero.”

Careful initialization picks the spread of starting pulls so the signal keeps its size from layer to layer, on average. Glorot and Bengio (2010) proposed a spread for S-like curves that are steepest at 0 with slope 1, such as tanh; He, Zhang, Ren and Sun (2015) derived one for ReLU, reasoning that “a proper initialization method should avoid reducing or magnifying the magnitudes of input signals exponentially.” They also warn that “a bad initialization can still hamper the learning.” Aggarwal's slides call all of these “only partial fixes”. For signals that explode, a common guard is to clip them (Pascanu, Mikolov and Bengio 2013; Toy 4.3, Cliffs and Valleys).

How this toy simplifies

Each layer here is a single neuron, and every layer shares one pull and one mood. A real network has many neurons per layer and its own pulls at every layer. Sharing one pull everywhere is exactly what a recurrent network does as it steps through time (Toy 8.3), and it's the hardest case: the textbook notes that “even very deep feedforward networks can largely avoid the vanishing and exploding gradient problem” when their pulls are carefully scaled.

A faded signal doesn't mean learning stops. The bottom layers' blames are tiny, so a step downhill barely moves them: learning there crawls. Glorot and Bengio also found that the shrinking they saw right after a standard start “is reversed very quickly during learning” in their networks.

Where the idea comes from

The problem was worked out first for recurrent networks, which loop their answers back in and so form a very long chain through time. Sepp Hochreiter's 1991 diploma thesis in Munich, written in German, and a 1994 paper by Yoshua Bengio, Patrice Simard and Paolo Frasconi each showed why the learning signal shrinks or grows exponentially as it travels back through many steps. The deep learning textbook says the problem “was independently discovered by separate researchers”. Glorot and Bengio's 2010 paper studied the same effect in deep feedforward networks.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0: §4.3.2 “The Vanishing and Exploding Gradient Problems”, §4.4.1 “Activation Function Choice”, §4.4.2 “Dying Neurons and ‘Brain Damage’”, §4.5.1 “Importance of Preprocessing and Initialization”. His first-edition slides: charuaggarwal.net.
Sepp Hochreiter and Jürgen Schmidhuber, “Long short-term memory,” Neural Computation 9, no. 8 (1997): 1735–1780, doi:10.1162/neco.1997.9.8.1735.
Yoshua Bengio, Patrice Simard and Paolo Frasconi, “Learning long-term dependencies with gradient descent is difficult,” IEEE Transactions on Neural Networks 5, no. 2 (1994): 157–166, doi:10.1109/72.279181.
Xavier Glorot and Yoshua Bengio, “Understanding the difficulty of training deep feedforward neural networks,” AISTATS 2010, proceedings.mlr.press.
Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun, “Delving deep into rectifiers,” ICCV 2015, doi:10.1109/ICCV.2015.123.
Xavier Glorot, Antoine Bordes and Yoshua Bengio, “Deep sparse rectifier neural networks,” AISTATS 2011, proceedings.mlr.press.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §8.2.5 and §10.7, deeplearningbook.org.

Peek at the code

The stack, in 63 lines.

This is the exact code the toy runs, with no machine-learning library. stack works the stack forward from the clue to the top, then hands the signal back down, times each layer's factor. (skip and roadsByLength are for Toy 4.5.) You don't need it to play.

Show the code
// chain.js: a tall stack of layers, one neuron each, and the
// learning signal passed back down it. With a skip, each layer
// adds its answer to its input. The real code Toys 4.2 and 4.5
// run. No libraries.

const sig = (v) => 1 / (1 + Math.exp(-v));

// Two bends, each with its slope: how much its answer moves per
// nudge of its total. The S's slope is never more than 0.25.
// ReLU's slope is 1 when it's on and 0 when it's off. (Right at
// a total of 0 it has a corner and no slope; we use 0 there.)
export const BENDS = {
  S: { f: sig, d: (z) => sig(z) * (1 - sig(z)) },
  relu: { f: (z) => Math.max(0, z), d: (z) => (z > 0 ? 1 : 0) },
};

// Forward, from the clue at the bottom to the top. In this toy
// every layer has the same pull and the same mood:
//   total = pull × input + mood,  answer = bend(total).
// With a skip, the layer hands on its answer plus its input.
export function stack({ depth, bend, pull, mood, clue, skip }) {
  const B = BENDS[bend];
  if (!B) throw new Error(`No bend called "${bend}"`);
  const layers = [];
  let input = clue;
  for (let k = 0; k < depth; k++) {
    const total = pull * input + mood;
    const answer = B.f(total);
    const out = skip ? answer + input : answer;
    // A layer's road passes on pull × slope. A skip adds a
    // second road that passes on exactly 1. Roads add up.
    const road = pull * B.d(total);
    const factor = skip ? 1 + road : road;
    layers.push({ input, total, answer, out, road, factor });
    input = out;
  }
  // Backward, from the top down. The top's signal is 1 (it
  // moves exactly as much as itself). Each layer hands the
  // signal down, times its factor. signal[0] is at the clue.
  const signal = new Array(depth + 1);
  signal[depth] = 1;
  for (let k = depth - 1; k >= 0; k--) {
    signal[k] = signal[k + 1] * layers[k].factor;
  }
  return { layers, signal, top: input };
}

// With skips, a signal from the top can go down through each
// layer or around it, so n layers make 2^n roads. Sort them by
// how many layers they go through: share[j] adds up every road
// through exactly j layers (j = 0 is the skips alone). The
// shares add up to the whole signal at the clue.
export function roadsByLength(layers) {
  let share = [1];
  for (const { road } of layers) {
    const next = [...share, 0];
    for (let j = share.length; j > 0; j--) {
      next[j] += share[j - 1] * road;
    }
    share = next;
  }
  return share;
}

Fig. 2. chain.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1991 to 1997

A thesis in German, and a carousel.

In June 1991, Sepp Hochreiter, a student at the Technical University of Munich, finished his diploma thesis, written in German. It asked why networks that loop back on themselves find it so hard to learn from something that happened many steps earlier.

His answer was the one in this toy: the learning signal travelling back is multiplied by a long chain of factors, so it shrinks or grows exponentially, and starting with small pulls makes it tiny. In the same thesis he tried a fix: a unit with a fixed connection to itself, so the signal could pass back without shrinking.

In 1997, Hochreiter and Jürgen Schmidhuber, who had supervised the thesis, published LSTM. Its heart is the “constant error carousel”, a unit whose signal passes back through a slope of exactly 1, step after step. Yoshua Bengio, Patrice Simard and Paolo Frasconi published a closely related analysis in 1994, and the deep learning textbook says the problem “was independently discovered by separate researchers”. A slope of exactly 1 comes back in Toy 4.5.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/fading/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 4 · Deep Learning: Principles and Training Algorithms

4.1
Why Go Deep?
coming
4.2
The Fading Signal
you're here
4.3
Cliffs and Valleys
coming
4.4
Dying ReLUs
coming
4.5
Skip the Queue
coming
4.6
The Optimizer Race
coming
4.7
Newton's Shortcut
coming
4.8
Keep It Steady
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# The Fading Signal · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/fading/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.2, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/fading (MIT).

## The learner's goal

Send a learning signal down a tall stack of layers, see how much of it reaches the bottom, and find settings that keep it from fading away or blowing up. The stack is made of copies of Siggy's neuron (Siggy is a cartoon black kitten): each layer takes the answer from below, times a pull (weight), plus a mood (bias), through a bend (an S curve, the sigmoid, or ReLU). The signal is how far the top answer moves per tiny nudge at each layer (the backpropagated gradient); it starts at 1 at the top. Four missions: keep it steady (between 1/2 and 2) through 20+ layers with an S, and with ReLU; switch a ReLU layer off so the signal at the bottom becomes exactly 0; and make an S stack's signal explode past 1,000.

## How to help

- Ask before telling. "Each layer multiplies by pull × slope. What happens if that's 0.25, ten times?" works better than the answer.
- Don't hand over mission settings unless they ask outright. Hints, in order: (1) the S's slope is at most 0.25, at a total of 0, so the pull must be 4 and every total must sit at 0: the mood has to cancel the pull's push (with the clue at 0.5, a mood of −2); (2) ReLU's slope is 1 when it's on, so each layer passes its pull; (3) a negative mood pulls totals below 0; (4) a pull above 4 with the totals held at 0 (pull 6, mood −3, clue 0.5, and 18+ layers; or pull 8, mood −4, clue 0.5, 10+ layers).
- A bigger pull does not rescue an S stack in general: it pushes totals onto the flat ends where the slope is near 0 (Hochreiter & Schmidhuber 1997: "the use of larger initial weights will not help"). The knife edge only works while every total is exactly 0; moving the clue a little makes it fizzle.
- ReLU and careful initialization are partial fixes (Aggarwal's word). ReLU removes the 0.25 cap but the pull still multiplies, and an off unit (total below 0) passes back nothing. At a total of exactly 0, ReLU has a corner and no slope; this toy uses 0 there.
- A faded signal does not mean learning stops: the bottom layers' blames are tiny, so learning there crawls.
- This toy shares one pull and one mood across every layer, like a recurrent network (the hardest case). Real feedforward networks have their own pulls at each layer and, carefully scaled, can largely avoid the problem (Goodfellow et al. 2016, §8.2.5).
- Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks).
- Toy words first: the signal (backpropagated gradient), pull × slope (a layer's local derivative), fading (vanishing gradients), blowing up (exploding gradients), the flat ends (saturation), switched off (a dead ReLU), careful starting pulls (initialization). The learners are often outside computer science; keep math optional.

## What the toy shows

Pass a learning signal back through many layers and watch it fade away, or explode.

### The guided tour (what Siggy says, step by step)

1. **A tall stack.** I stacked three copies of my neuron: each one takes the answer from below, times my pull, plus my mood, through my S. Learning needs a signal going the other way, down the stack: how far my top answer moves per tiny nudge at each layer. At the top it's 1. At the bottom, the clue, it's 0.012.
   *Try it:* Drag the layers slider from 3 up to 10. How much signal reaches the clue now?
2. **Pull times slope.** Each layer hands the signal down times two numbers: my pull, and my S's slope where that layer's total sits. For layer 1, that's 1 × 0.235 = 0.235. The next layer does it again, and the next. The line under the chart writes the multiplication out.
   *Try it:* Tap each layer's bead (or use the layer slider) and read its two numbers.
3. **Never more than a quarter.** My S is steepest in the middle, where its slope is 0.25, and flatter everywhere else. So with a pull of 1, every layer keeps at most a quarter of the signal. Ten layers: a quarter of a quarter of a quarter, ten times, is 1 in 1.05 million at best. Here, 1 in 2.87 million reaches the clue.
   *Try it:* Try any mood and clue. Can you get more than a millionth through these ten layers?
4. **A bigger pull?** If each layer multiplies by pull × slope, a bigger pull should help. I set it to 6 and... it's worse: 1 in 3.67 billion at the clue, with only six layers. A big pull pushes every total far out onto the S's flat end. Layer 2's total is 5.72, where the slope is just 0.00327.
   *Try it:* Look at layer 2 and then layer 1. Where does each total sit on the S?
5. **The knife edge.** Now my mood cancels the pull's push exactly: with the clue at 0.50, every total lands at 0, the middle of the S, where the slope is 0.25. Pull × slope = 6 × 0.25 = 1.5, more than 1, so the signal grows: 25.6 at the clue after eight layers. It exploded!
   *Try it:* Move the clue from 0.50 to 0.55, then drag the layers up to 20. What happens?
6. **ReLU: no quarter.** With the clue at 0.55, the totals drifted off the middle onto the flat part, and at 20 layers just 1 in 87.2 thousand got through. So I tried ReLU. Its slope is exactly 1 whenever its total is above 0, so nothing shrinks by a quarter. But my pull still multiplies: with a pull of 1.5, the signal grows to 57.7 at ten layers.
   *Try it:* Drag the pull below 1, then above it. Which pull keeps the signal the same size all the way down?
7. **Your turn.** Real networks pick their starting pulls so each layer keeps the signal about the same size, on average: careful starting pulls, or initialization. ReLU and careful starts help, but neither is a cure. Four missions: keep the signal steady through 20 layers with an S, and with ReLU; switch a ReLU layer off; and make an S stack explode.
   *Try it:* Change anything on the bench. The missions below tick themselves, and the tracker under the chart counts them.

### The world

**The stack:** layers (1 to 30), bend (S curve or ReLU), pull w (0 to 8), mood b (-6 to 6), clue x (0 to 1). Every layer: total = w × (answer from below) + b; answer = bend(total). The signal at the top is 1; each layer hands it down times w × (the bend's slope at its total).
With an S, a pull of 1, no mood and a clue of 0.5: 0.012 reaches the clue through 3 layers, 1 in 2.87 million through 10, 1 in 26.7 quintillion through 30.
Controls: the layers slider, the bend choice, the pull, mood and clue sliders, and a "look at layer" slider (or tap a bead) that shows one layer's total, slope and pull × slope. Not every control shows on every tour step.

**Missions:**
1. Steady, with an S: With the S curve and 20 or more layers, keep the signal at the clue between 1/2 and 2.
2. Steady, with ReLU: With ReLU and 20 or more layers, keep the signal at the clue between 1/2 and 2.
3. Switch one off: With ReLU, switch a layer off (its total below 0) and see the signal at the clue become exactly 0.
4. Explode it, with an S: With the S curve, make the signal at the clue bigger than 1,000.

### What the glow means

The chart lies the stack on its side: the clue on the left, the top on the right, a bead per layer. Above each bead, a dot shows the signal's size there, on a scale where each gridline is 1,000 times smaller than the one above it, so a steady shrink is a straight slope. Beads glow green with the signal (fading as it fades) and orange where it's bigger than 1. A cross on the floor means exactly 0; an arrow at the ceiling means off the chart (more than a million). The line under the chart writes the multiplication out, top to bottom.

## The code the toy runs (exactly)

```js
// chain.js: a tall stack of layers, one neuron each, and the
// learning signal passed back down it. With a skip, each layer
// adds its answer to its input. The real code Toys 4.2 and 4.5
// run. No libraries.

const sig = (v) => 1 / (1 + Math.exp(-v));

// Two bends, each with its slope: how much its answer moves per
// nudge of its total. The S's slope is never more than 0.25.
// ReLU's slope is 1 when it's on and 0 when it's off. (Right at
// a total of 0 it has a corner and no slope; we use 0 there.)
export const BENDS = {
  S: { f: sig, d: (z) => sig(z) * (1 - sig(z)) },
  relu: { f: (z) => Math.max(0, z), d: (z) => (z > 0 ? 1 : 0) },
};

// Forward, from the clue at the bottom to the top. In this toy
// every layer has the same pull and the same mood:
//   total = pull × input + mood,  answer = bend(total).
// With a skip, the layer hands on its answer plus its input.
export function stack({ depth, bend, pull, mood, clue, skip }) {
  const B = BENDS[bend];
  if (!B) throw new Error(`No bend called "${bend}"`);
  const layers = [];
  let input = clue;
  for (let k = 0; k < depth; k++) {
    const total = pull * input + mood;
    const answer = B.f(total);
    const out = skip ? answer + input : answer;
    // A layer's road passes on pull × slope. A skip adds a
    // second road that passes on exactly 1. Roads add up.
    const road = pull * B.d(total);
    const factor = skip ? 1 + road : road;
    layers.push({ input, total, answer, out, road, factor });
    input = out;
  }
  // Backward, from the top down. The top's signal is 1 (it
  // moves exactly as much as itself). Each layer hands the
  // signal down, times its factor. signal[0] is at the clue.
  const signal = new Array(depth + 1);
  signal[depth] = 1;
  for (let k = depth - 1; k >= 0; k--) {
    signal[k] = signal[k + 1] * layers[k].factor;
  }
  return { layers, signal, top: input };
}

// With skips, a signal from the top can go down through each
// layer or around it, so n layers make 2^n roads. Sort them by
// how many layers they go through: share[j] adds up every road
// through exactly j layers (j = 0 is the skips alone). The
// shares add up to the whole signal at the clue.
export function roadsByLength(layers) {
  let share = [1];
  for (const { road } of layers) {
    const next = [...share, 0];
    for (let j = share.length; j > 0; j--) {
      next[j] += share[j - 1] * road;
    }
    share = next;
  }
  return share;
}
```

## The science, briefly

- Signal at the clue = ∏ w · f′(z_k), one factor per layer (the chain rule). For the S, f′(z) = σ(z)(1 − σ(z)) ≤ 0.25, so with |w| ≤ 1 ten layers pass at most 0.25¹⁰ ≈ 9.5 × 10⁻⁷ (Aggarwal's slides: "less than 0.25¹⁰ ≈ 10⁻⁶").
- A factor above 1 with an S needs |w| > 4 and a total near 0; with |w| → ∞ the slope goes to zero faster than w grows (Hochreiter & Schmidhuber 1997, §3.1.3).
- ReLU: "no gradient vanishing effect due to activation non-linearities of sigmoid or tanh units" on the active paths (Glorot, Bordes & Bengio 2011); inactive units pass nothing (Goodfellow et al. 2016, §6.3.1).
- Initialization: Glorot & Bengio 2010 (Var[W] = 2/(n_in + n_out), derived for tanh-like units with f′(0) = 1); He et al. 2015 (std √(2/n) for ReLU): "avoid reducing or magnifying the magnitudes of input signals exponentially".
- History: Hochreiter's 1991 diploma thesis (German, recurrent networks) and Bengio, Simard & Frasconi 1994 (recurrent networks); "independently discovered by separate researchers" (Goodfellow et al. 2016, §10.7). Glorot & Bengio 2010 studied deep feedforward networks.
- Exploding signals are commonly clipped (Pascanu, Mikolov & Bengio 2013).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §4.3.2 "The Vanishing and Exploding Gradient Problems" (p. 124), §4.4.1–4.4.2, §4.5.1; first-edition slides: http://www.charuaggarwal.net/Chap3slides.pdf
- Hochreiter & Schmidhuber, "Long short-term memory", Neural Computation 9(8) (1997) 1735–1780, doi:10.1162/neco.1997.9.8.1735
- Bengio, Simard & Frasconi, IEEE Trans. Neural Networks 5(2) (1994) 157–166, doi:10.1109/72.279181
- Glorot & Bengio, AISTATS 2010, https://proceedings.mlr.press/v9/glorot10a.html; He, Zhang, Ren & Sun, ICCV 2015, doi:10.1109/ICCV.2015.123; Glorot, Bordes & Bengio, AISTATS 2011, https://proceedings.mlr.press/v15/glorot11a.html
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, https://www.deeplearningbook.org (§6.3.1, §8.2.5, §10.7)
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.5-4.2-4.5-facts.md

