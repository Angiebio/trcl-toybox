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

Toy 4.5 · about 12 minutes · Aggarwal §4.4.3

Skip the Queue

Your goal: give every layer of a tall stack a shortcut around it, and see how much more of the learning signal reaches the bottom. Then find out exactly why, and when it still fails.

A shortcut gives the signal a road around each layer, and you'll find the +1 that makes it work. A seven-step tour with Siggy, then four missions.

Start
Playing together? One of you predicts what the skip stack will pass back; the other changes the pull to try to break it.

In the textbook: skip connections · residual networks (ResNets)

THE SIGNAL THAT REACHES THE BOTTOM OF 10 LAYERS
plain
1 in 2.87 million
with skips
?
ADD THE SHORTCUTS. WHY DOES IT WORK?

Step 6 of 7 · Siggy says

The +1 is no promise

Let me try to break it. The layer's own road (pull × the bend's slope) is added to that 1. My S's slope is never negative, but my pull can be. With a pull of −2, layer 1's slope is 0.1966, so its road is −0.3932 and the block passes back 1 − 0.3932 = 0.6068. Through ten such blocks, 0.127 reaches the clue. A road of exactly −1 would cancel the skip. And a big positive road makes the signal grow instead.

Find a pull and mood where a layer's own road is exactly −1. What does that block pass back?

Back
Skip to free play
Next
The whole stack
One block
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
0.127
1 in 3,472

plain stack
with a skip around every layer

Fig. 1. The stack on its side: the clue on the left, the top on the right. Each dot is the signal at that layer's output: how much the top answer moves per tiny nudge there, 1 at the top. Sizes like “1 in a million” are shares of that 1, not chances. Each gridline is a thousand times smaller than the one above. A hollow dot is negative (a nudge there moves the top the other way); × is exactly 0; ▼ too small to show; ▲ off the top.

Through the plain stack: 1 in 3,472
Through the stack with skips: 0.127 after 10 layers

Each layer: pull × the answer from below, plus mood, makes its total; the bend turns the total into its answer. With a skip, the layer hands on its answer plus its own input.

Layers
10
Bend
S curve
ReLU
Pull (w)
−2.0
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

One block, up close

Look at layer
1 of 10

Layer 1 (with its skip): total −1.000 · slope 0.1966 · its own road, pull × slope = −2.0 × 0.1966 = −0.3932 · the block passes back 1 + (−0.3932) = 0.6068.

total −8
+8
0
1
−1.8
1 in 87.2 million
skips only
through all 10
roads that pass through more layers →
Fig. 2. 10 skips make 1,024 roads from the top to the clue. The bars add them up by how many layers they pass through.

Start the tour again

Try this

Four missions, one shortcut.

Each one checks itself as you change the stack, and stays ticked once you've done it. Anything you set yourself counts, during the tour or after it.

Take me to the missions

1

Through thirty

With the S curve and 30 layers, get the signal through the skip stack at between 1/2 and 2, while the plain stack's is below a millionth.

A hint

The tour's stack is most of the way there. What happens to each line as you add layers?

·

2

Only the skip road

With 3 or more layers, make every layer pass back exactly nothing, and check that the signal still arrives through the skips at exactly 1.

A hint

Each layer's road passes back pull × slope. What pull makes that 0 for every layer?

·

3

The +1 is no promise

With 5 or more layers, make the size of the signal through the skip stack less than 1/1000 anyway (either sign). Can you make it exactly 0?

A hint

Each block passes back 1 + the layer's own road, and the road is pull × the bend's slope. The bend's slope is never negative, but the pull can be. If a layer's road is −1, what's left? (The S's slope is 0.25 at its middle; ReLU's is 1 when on.)

·

4

Too much of a good thing

Make the signal through the skip stack bigger than 1,000.

A hint

If each layer's own road is positive, each block passes back more than 1. ReLU's slope is 1 when it's on, so its road is just its pull.

·

0 of 4 missions done so far.

More to try
With the S and a pull of 1, the plain stack passes 1 in 2.87 million through ten layers and the skip stack 1.79. Where on the road bars would you find the plain stack's kind of road?
With the S, a clue of 0.5, a pull of −4 and a mood of 2, look at layer 1: its own road is exactly −1, and the block passes back exactly 0. What's special about that one layer?
With ReLU, a pull of 1, a mood of 0 and a clue of 0.5 (so every layer is on), every block doubles the signal. Count the roads: through 10 layers, how many are there, and what does each one carry?
Now try ReLU with a pull of 2. Which roads carry the most signal now, short or long? (Short roads carry most only when the layers' own roads are small.)
Playing together? One of you sets a pull; the other has to guess, before looking, whether the skip stack will pass back more or less than 1.

What just happened

You added skip connections.

A plain layer passes the learning signal back times its pull × its slope, and through many layers those factors multiply away. A layer with a skip hands on its answer plus its own input, so its block has two roads back: through the layer, and straight around it with a slope of exactly 1. Roads add, so each block passes the signal back times 1 + (the layer's own road). Even a layer that passes back almost nothing can't stop the signal: it goes around.

With a skip around every layer, the signal has a road around or through each one, so a stack of n layers has 2ⁿ roads. With the starting settings, most of the signal travels the short ones, and the road through every layer still fades like a plain stack; when the layers' own roads are big (ReLU with a pull of 2, say), the long roads carry the most instead. And the +1 is a road, not a promise: a layer whose own road is negative eats into it, and one whose road is big makes the signal grow.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a skip (shortcut) around a layer	x → x	a skip connection (identity shortcut)
a layer with its skip	y = F(x) + x	a residual block
the layer's own road	∂F/∂x	the residual branch's derivative
what a block passes back	1 + ∂F/∂x	the block's local derivative
a stack of blocks	xL = xl + Σ F	a residual network (ResNet)
roads sorted by length	2ⁿ paths	the paths of an unrolled residual network

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The +1, in symbols

A block with input x computes F(x) = f(w·x + b) and hands on y = F(x) + x. By the chain rule (Toy 2.1), its local slope is

dy/dx = 1 + w · f′(w·x + b)

and through a stack of blocks the signal at the clue is ∏ (1 + w · f′(zk)). Multiply that product out and you get one term for every way of choosing, at each block, the 1 or the layer's road: those are the 2ⁿ roads, and Fig. 2 adds them up by length.

He, Zhang, Ren and Sun wrote the same thing for real residual networks in 2016. Their equation splits the signal into “two additive terms: a term of ∂E/∂xL that propagates information directly without concerning any weight layers, and another term … that propagates through the weight layers.” They add that it is “unlikely for the gradient ∂E/∂xl to be canceled out for a mini-batch”: unlikely, and for a whole batch of examples at once, not for every single example. Mission 3 asks you to make it nearly vanish for one; you can even cancel it exactly.

Only an unscaled skip works this way

The road around the layer has slope exactly 1 only if the skip hands on the input without scaling it (and nothing after the sum bends it). In the same paper, He and colleagues tried scaling the shortcut by a number λ: “if λi > 1 for all i, this factor can be exponentially large; if λi < 1 for all i, this factor can be exponentially small and vanish, which blocks the backpropagated signal from the shortcut and forces it to flow through the weight layers.” That's Toy 4.2's multiplication, back again on the shortcut.

What skip connections don't do

The paper that introduced residual networks (He, Zhang, Ren and Sun, 2016) didn't present them as a cure for fading signals. It says vanishing and exploding gradients had “been largely addressed by normalized initialization … and intermediate normalization layers”, and that the problem it was attacking, deeper plain networks training worse, was “unlikely to be caused by vanishing gradients”. Its stated idea was that a residual is easier to learn: “We hypothesize that it is easier to optimize the residual mapping than to optimize the original, unreferenced mapping.” The gradient-flow argument above came in a follow-up paper.

Veit, Wilber and Belongie (2016) looked at which roads carry the learning signal in trained residual networks (a measurement, not a rule; the toy shows settings where it flips): “residual networks do not resolve the vanishing gradient problem by preserving gradient flow throughout the entire depth of the network. Rather, they enable very deep networks by shortening the effective paths.” In a 110-layer network, “most of the gradient … comes from paths that are only 10-34 layers deep.”

How this toy simplifies

Each layer here is one neuron, and every layer shares one pull and one mood. With the S, every block adds something positive, so the sums grow as you go up the stack and the S's settle onto their flat ends; that's part of why the skip stack's signal levels off. Real residual networks have many neurons per layer, use normalization layers (Toy 4.8, Keep It Steady) and careful starting pulls to keep sizes in check, and the original design put a ReLU after each sum. The block here hands on answer + input with nothing after the sum, the form He and colleagues recommended in their follow-up, which keeps the road around each layer exactly 1.

Before ResNet

Shortcuts weren't new in 2015; the ResNet paper itself says “practices and theories that lead to shortcut connections … have been studied for a long time.” Highway networks (Srivastava, Greff and Schmidhuber, posted in May 2015) used shortcuts with learned gates. ResNet's shortcuts, posted that December, had no gates, and in most blocks simply copied the input; where a block changed size, the paper tried padding the input with zeros or a learned projection. And the LSTM's “constant error carousel” from 1997 (Toy 4.2's history drawer) is the same idea through time: a road whose slope is held at exactly 1.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0: §4.4.3 “Using Skip Connections” and, in the chapter on convolutional networks, §9.4.5 “ResNet”.
Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun, “Deep residual learning for image recognition,” CVPR 2016, 770–778, doi:10.1109/CVPR.2016.90.
Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun, “Identity mappings in deep residual networks,” ECCV 2016, doi:10.1007/978-3-319-46493-0_38.
Andreas Veit, Michael Wilber and Serge Belongie, “Residual networks behave like ensembles of relatively shallow networks,” NeurIPS 2016, arxiv.org/abs/1605.06431.
Rupesh Kumar Srivastava, Klaus Greff and Jürgen Schmidhuber, “Highway networks,” 2015, arxiv.org/abs/1505.00387.

Peek at the code

The stack and its skips, in 71 lines.

This is the exact code the toy runs, with no machine-learning library. stack works the stack forward and hands the signal back; with skip on, each layer's factor is 1 + its own road. roadsByLength adds up the 2ⁿ roads by how many layers they pass through, one layer at a time, without listing them. You don't need it to play.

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
    // Sliders move in steps like 0.05, which the computer can't
    // store exactly (0.1 + 0.2 isn't quite 0.3). When pull × input
    // and mood should cancel, the total can come out as
    // 0.00000000000000006 instead of 0. Only that kind of leftover
    // (tiny next to the two parts) counts as 0; a genuinely tiny
    // total stays itself. ReLU's corner is a corner.
    const push = pull * input;
    let total = push + mood;
    if (Math.abs(total) <= 1e-12 * (Math.abs(push) + Math.abs(mood))) total = 0;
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

Fig. 3. chain.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2015

152 layers, and then 1,202.

In 2015 a team at Microsoft Research, Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun, had a puzzle. Stacking more ordinary layers onto a good image-recognition network made it worse, even on the pictures it was trained on. It wasn't overfitting: the deeper network simply trained worse.

Their fix was to let each block add its own small change to its input: output = F(x) + x. Their residual networks went up to 152 layers, “8× deeper than VGG nets”, and an ensemble of them won first place in the 2015 ImageNet classification contest, with 3.57% top-5 error on the test set.

They also trained one 1,202 layers deep. It learned its training pictures almost perfectly, but did worse on new ones than their 110-layer network. They put that down to overfitting: for a small dataset, it was simply too big.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/skip/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 4.4
Dying ReLUs
Next · Toy 4.6 →
The Optimizer Race

Chapter 4 · Deep Learning: Principles and Training Algorithms

4.1
Why Go Deep?
4.2
The Fading Signal
4.3
Cliffs and Valleys
4.4
Dying ReLUs
4.5
Skip the Queue
you're here
4.6
The Optimizer Race
4.7
Newton's Shortcut
4.8
Keep It Steady

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Skip the Queue · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/skip/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.5, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/skip (MIT).

## The learner's goal

Give every layer of a tall stack a shortcut around it, and see how much more of the learning signal reaches the bottom; then find out exactly why, and when it still fails. The stack is made of copies of Siggy's neuron (Siggy is a cartoon black kitten): pull (weight) × the answer from below, plus mood (bias), through a bend (an S curve or ReLU). With a skip, each layer hands on its answer plus its own input (a residual block). The signal is how far the top answer moves per tiny nudge at each layer, starting at 1 at the top. Four missions: get the signal through 30 S layers with skips (between 1/2 and 2) while the plain stack's falls below a millionth; make every layer pass back nothing and see the skips still deliver exactly 1; make the skip stack's signal smaller than 1/1000 anyway; make it bigger than 1,000.

## How to help

- Ask before telling. "A block has two roads back. What does the road around the layer multiply by?" works better than the answer.
- The signal is a sensitivity (how much the top answer moves per tiny nudge at a layer), and sizes like '1 in 2.87 million' are shares of the 1 at the top, not chances. The one sentence to protect: a block passes the signal back times 1 + (the layer's own road, pull × the bend's slope). The bend's slope is never negative; the pull can be. The 1 is the skip road's slope, exactly 1, and nothing on the bench can change it. It is a road, not a promise: a negative layer road eats into it (exactly −1 cancels it to 0), and a big positive one makes the signal grow.
- Don't hand over mission settings unless they ask outright. Hints, in order: (1) the tour's stack, with more layers; (2) a pull of 0 makes every layer's road 0; (3) mission 3 is by size (either sign): one way is a layer road of exactly −1, with the S a pull of −4 with that layer's total at 0 (clue 0.5, mood 2), or with ReLU on a pull of −1 (clue 0.5, mood 1); (4) ReLU, on, with a positive pull: each block passes back 1 + pull.
- Don't overclaim history. The 2016 ResNet paper says vanishing gradients had been "largely addressed" by initialization and normalization, and that its problem (deeper plain nets training worse) was "unlikely to be caused by vanishing gradients"; its stated idea was that residuals are easier to optimize. The +1 argument is from the follow-up (He et al., Identity Mappings, 2016), which says cancellation is "unlikely" "for a mini-batch". Veit et al. (2016): residual networks "do not resolve the vanishing gradient problem by preserving gradient flow throughout the entire depth"; they shorten the effective paths. Shortcuts predate ResNet (highway networks, May 2015, gated).
- The roads: n skips make 2ⁿ roads (around or through each layer). The bars add them up by how many layers they pass through. At the starting settings short roads carry most of the signal and the road through every layer is the faintest (fainter than the plain stack, because the skips change what reaches each layer on the way up); when the layers' own roads are big (ReLU, pull 2), the long roads carry the most. Veit et al.'s short-paths result is a measurement on trained networks, not a law.
- The toy's stack is one neuron per layer, one shared pull and mood. With the S, sums grow as you go up (every S adds something positive), which helps level the skip stack's signal off; real ResNets use normalization and careful starting pulls.
- Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks).
- Toy words first: skip (skip connection, identity shortcut), block (residual block), the layer's own road (the residual branch's derivative), what a block passes back (its local derivative, 1 + ∂F/∂x), the signal (backpropagated gradient, here the sensitivity of the top answer). The learners are often outside computer science; keep math optional.

## What the toy shows

Skip connections give the signal a shortcut through a deep network.

### The guided tour (what Siggy says, step by step)

1. **The fading stack, again.** Here's a tall stack of my neuron. Each layer multiplies the answer from below by my pull, adds my mood, and turns that total into its answer with my S. The signal is how much my top answer moves when a layer's answer is nudged a tiny bit: 1 at the top. With a pull of 1, each layer passes down at most a quarter of it, so through ten layers just 1 in 2.87 million reaches the clue (a size, not a chance: that small a share of the 1 at the top).
   *Try it:* Drag the layers up to 20 and watch the purple line sink.
2. **Add a shortcut.** Now the same stack with a skip around every layer: each layer hands on its answer plus its own input. Same pulls, same moods. Through the skips, 1.79 reaches the clue, not 1 in 2.87 million. The green line hardly sinks at all.
   *Try it:* Drag the layers from 2 up to 20. What happens to each line?
3. **One block, two roads.** Let's zoom in on layer 1 with its skip. From the block's input to its output, there are two roads. Through the layer: × pull, × 1, × the S's slope, × 1, which is 0.235 here. Around it, on the skip: × 1. Roads add (Pass the Blame showed why), so the block passes back 1 + 0.235 = 1.235.
   *Try it:* Tap any step to dim or light both roads. Then drag the pull and watch only one road change.
4. **Where the +1 comes from.** A plain layer passes the signal back times pull × slope: here, never more than a quarter. A block passes it back times 1 + pull × slope. The 1 is the skip road's slope, and no pull or mood can change it. So even a layer that passes back almost nothing can't stop the signal: it goes around.
   *Try it:* Look at a few layers. Each one's “passes back” is 1 plus its own road.
5. **1,024 roads.** With a skip around each of ten layers, the signal can go through each layer or around it: 2 × 2 × … ten times, 1,024 roads. The bars add up the roads by how many layers they pass through. Skips alone: 1. Through just one layer, all ten roads together: 0.631. The one road through every layer multiplies all ten layers' roads, like a plain stack, and carries 1 in 41.5 quintillion: even less than the plain stack, because the skips changed what reached each layer on the way up, and so its slopes.
   *Try it:* Change the layers and the pull. Do most of the signal's roads go through many layers, or few?
6. **The +1 is no promise.** Let me try to break it. The layer's own road (pull × the bend's slope) is added to that 1. My S's slope is never negative, but my pull can be. With a pull of −2, layer 1's slope is 0.1966, so its road is −0.3932 and the block passes back 1 − 0.3932 = 0.6068. Through ten such blocks, 0.127 reaches the clue. A road of exactly −1 would cancel the skip. And a big positive road makes the signal grow instead.
   *Try it:* Find a pull and mood where a layer's own road is exactly −1. What does that block pass back?
7. **Your turn.** Four missions. Get a signal through thirty layers with the skips while the plain stack's fades. Make the layers pass back nothing at all and check the skips still deliver. Make the skip stack fade anyway. And make it blow up.
   *Try it:* Change anything on the bench. The missions below tick themselves, and the tracker under the chart counts them.

### The world

**The stack:** layers (1 to 30), bend (S curve or ReLU), pull w (-4 to 4), mood b (-4 to 4), clue x (0 to 1). Each layer: total = w × (what comes in) + b; answer = bend(total). Plain: the layer hands on its answer. With a skip: answer + its input. Both stacks always share the same settings.
At the start (S, pull 1, mood 0, clue 0.5, 10 layers): plain 1 in 2.87 million reaches the clue; with skips, 1.79.
Views: "The whole stack" (the chart with both lines, the signal reaching the clue through each, and the road-length bars) and "One block" (the picked layer's block drawn as a relay; tap its input to light both roads, written out and added). On the right: a "look at layer" slider showing that layer's total, slope, own road, what the block passes back, and a sketch of its bend.

**Missions:**
1. Through thirty: With the S curve and 30 layers, get the signal through the skip stack at between 1/2 and 2, while the plain stack's is below a millionth.
2. Only the skip road: With 3 or more layers, make every layer pass back exactly nothing, and check that the signal still arrives through the skips at exactly 1.
3. The +1 is no promise: With 5 or more layers, make the size of the signal through the skip stack less than 1/1000 anyway (either sign). Can you make it exactly 0?
4. Too much of a good thing: Make the signal through the skip stack bigger than 1,000.

### What the glow means

On the chart, the clue is on the left and the top on the right; each dot is the signal at that layer's output, 1 at the top, each gridline 1,000 times smaller; a hollow dot is negative. The plain stack is the dashed purple line; the stack with skips the solid green one. A cross on the floor means exactly 0; a down-triangle, too small to show; an up-triangle, off the top. In the block view, green numbers on the arrows are local slopes; the lit roads are the two from the block's input to its output. The bars (Fig. 2) are to scale, so roads carrying a millionth look flat.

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
    // Sliders move in steps like 0.05, which the computer can't
    // store exactly (0.1 + 0.2 isn't quite 0.3). When pull × input
    // and mood should cancel, the total can come out as
    // 0.00000000000000006 instead of 0. Only that kind of leftover
    // (tiny next to the two parts) counts as 0; a genuinely tiny
    // total stays itself. ReLU's corner is a corner.
    const push = pull * input;
    let total = push + mood;
    if (Math.abs(total) <= 1e-12 * (Math.abs(push) + Math.abs(mood))) total = 0;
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

- A block y = F(x) + x has slope 1 + F′(x); a stack of them passes back ∏(1 + w f′(z_k)), which multiplies out into 2ⁿ road products (one per choice of skip or layer at each block).
- He, Zhang, Ren & Sun (2016, Identity Mappings): the gradient splits into a term that "propagates information directly without concerning any weight layers" and one through the weight layers; cancellation is "unlikely" "for a mini-batch"; a scaled shortcut λ makes the product "exponentially large" (λ > 1) or "exponentially small and vanish" (λ < 1).
- He, Zhang, Ren & Sun (2016, CVPR): "We hypothesize that it is easier to optimize the residual mapping"; vanishing gradients "largely addressed by normalized initialization … and intermediate normalization layers"; degradation "unlikely to be caused by vanishing gradients". ILSVRC 2015: an ensemble with 3.57% top-5 test error, first place; a 1,202-layer CIFAR-10 network trained to under 0.1% training error but tested worse than their 110-layer one.
- Veit, Wilber & Belongie (2016): residual networks are a collection of 2ⁿ paths; "most of the gradient in a residual network with 110 layers comes from paths that are only 10-34 layers deep".
- Shortcuts predate ResNet; highway networks (Srivastava, Greff & Schmidhuber, May 2015) used gated shortcuts. LSTM's constant error carousel (1997) is a slope-1 road through time.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §4.4.3 "Using Skip Connections" (p. 131), §9.4.5 "ResNet" (p. 335).
- He, Zhang, Ren & Sun, "Deep residual learning for image recognition", CVPR 2016, doi:10.1109/CVPR.2016.90
- He, Zhang, Ren & Sun, "Identity mappings in deep residual networks", ECCV 2016, doi:10.1007/978-3-319-46493-0_38
- Veit, Wilber & Belongie, "Residual networks behave like ensembles of relatively shallow networks", NeurIPS 2016, https://arxiv.org/abs/1605.06431
- Srivastava, Greff & Schmidhuber, "Highway networks" (2015), https://arxiv.org/abs/1505.00387
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.5-4.2-4.5-facts.md

