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

Toy 2.2 · Aggarwal §2.4

Backprop by Hand

Your goal: walk Siggy's mistake backward through a small network, one number at a time, then take one step that makes her less wrong.

On the way you'll do backpropagation by hand: the method nearly every neural network uses to learn, with every number on screen and nothing harder than one multiplication at a time.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

SHE SAID 0.68, SHOULD BE 0
vacuum
WALK IT BACK

her miss → her pulls → her helpers → their pulls → one step

2.00
+0.043
−1.00
+0.065
1.00
+0.021
1.00
+0.031
2.00
+0.085
1.00
+0.092
0.600
wiggle
0.900
huge
0.574
helper A
blame +0.072
0.622
helper B
blame +0.035
0.684
Siggy
blame +0.148

Run it forward
Walk the blame back
Tap any line or circle to see how its numbers were worked out.

huge → helper B: a pull of 1.00.
Its blame: blame at helper B's total × huge = 0.035 × 0.900 = 0.031.

Check with a nudge

Change this number

pull
1.00
In the grass
the robot vacuum
answer
0.684
should be
0
ouch
0.234

Step 6 of 8 · Siggy says

Check it with a nudge

Is all that right? Here's an honest test. Nudge one pull a tiny bit up, then down, and see how far my ouch moves. If the walk backward was right, the nudge and the blame agree.

Tap any line or circle, then press “Check with a nudge”. How many digits match?

Back
Skip to free play
Next

Start the tour again

Try this

Be the backprop: four blanks and a step.

The last step of the tour puts the big dog in the grass, with different pulls and the blame hidden. Work out four blames by hand from the numbers on the network (a calculator is fine), then take steps until Siggy's ouch is half what it started at. The tracker under the network ticks each part.

0 of 5 parts done so far.

More to try
Before you walk the blame back, guess which pull will get the most blame. Then check.
Which gets more blame, helper A or helper B? Change Siggy's pull from helper B and see if that changes.
Take one step with a learning rate of 0.5, then start over and take one with 5. How does the size of the step change the ouch?
In free play, tap the clues to make the toy mouse (wiggle 0.8, huge 0.05) and set “She should” to pounce. Which way does each pull's blame point now? (Toy 2.1's first mission is the same idea.)
Playing together? One of you does a blank by hand while the other checks it with a nudge.

What just happened

You did backpropagation by hand.

You ran one example forward, measured how wrong Siggy was, and walked the mistake backward one layer at a time. At each neuron the blame went through its S (times its slope); at each pull it split off (times what came in along that pull); and at each helper the blame from Siggy arrived through her pull. Every pull and mood ended up with a blame: how much the ouch would move per tiny nudge of that number.

Then you used the blame. Moving every number a little against its blame lowered the ouch: for the vacuum, one step at a learning rate of 2 took it from 0.234 to 0.137. Repeat that over many examples, many times, and a network learns. That's nearly all of training.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the ouch	L = ½(ŷ − y)²	the loss (here, half the squared error)
blame at a neuron's total	δ = ∂L/∂z	the error signal (often written delta)
blame on a pull	∂L/∂w = δ · input	the gradient for that weight
blame through the S	× a(1 − a)	the sigmoid's derivative
blame to a helper	Σ (δ · pull)	the error propagated back to a hidden unit
walking the blame back		the backward pass (backpropagation)
a step downhill	w ← w − η · ∂L/∂w	a gradient-descent update with learning rate η
checking with a nudge	(L(w+h) − L(w−h)) / 2h	a gradient check (a centered finite difference)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The walk backward, in symbols

Helpers hⱼ = σ(wⱼ₁x₁ + wⱼ₂x₂ + bⱼ); Siggy ŷ = σ(v₁h₁ + v₂h₂ + c); ouch L = ½(ŷ − y)². Walking back:

δout = (ŷ − y) · ŷ(1 − ŷ)
∂L/∂vⱼ = δout · hⱼ    ∂L/∂c = δout
δⱼ = δout · vⱼ · hⱼ(1 − hⱼ)
∂L/∂wⱼᵢ = δⱼ · xᵢ    ∂L/∂bⱼ = δⱼ

These are the equations in Rumelhart, Hinton and Williams's 1986 paper, written their way as ∂E/∂y = y − d, then ∂E/∂x = ∂E/∂y · y(1 − y), then ∂E/∂w = ∂E/∂x · y for the unit below. They used the same half-squared error. The half is a convenience: it makes the very first blame the miss itself, instead of twice the miss (Toy 2.1 left the half out, so its first slope was twice the miss).

With more than one output, a helper's blame adds up over every pull leaving it: δⱼ = hⱼ(1 − hⱼ) · Σₖ δₖvₖⱼ. That sum is Toy 2.1's “roads add”.

Why walk backward at all?

You could find every blame with nudges instead: nudge each number up and down and watch the ouch. That's two extra runs of the network for every single number, and real networks have millions of numbers. One walk backward gets them all at once, because each neuron's blame is worked out once and reused by every pull into it. That reuse is why the walk goes layer by layer.

The nudge is still the honest check. For the vacuum's first pull, the nudge measures 0.043 and the walk backward says 0.043. Paul Werbos, one of backpropagation's discoverers, advised exactly this in 1990: “it is a good idea to test one's gradient calculations using explicit perturbations in order to be sure that there is no bug in one's code.”

What backprop doesn't promise

Each step goes downhill from where you are, which isn't the same as finding the lowest point there is. The 1986 paper said so plainly: “the error-surface may contain local minima so that gradient descent is not guaranteed to find a global minimum.” The authors were also clear that it isn't a model of the brain: the procedure, “in its current form, is not a plausible model of learning in brains.”

With a single example, like here, it's easy to drive the ouch close to zero. The hard part of real training is getting a network to do well on examples it has never seen. That's Chapter 5.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Backpropagation in neural networks is §2.4, derivatives of activation functions §2.4.1, and checking gradients §2.6.3.
David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, “Learning representations by back-propagating errors,” Nature 323 (1986): 533–536, doi:10.1038/323533a0.
Paul J. Werbos, “Applications of advances in nonlinear sensitivity analysis,” in System Modeling and Optimization (Springer, 1982), 762–770, doi:10.1007/BFb0006203.
Paul J. Werbos, “Backpropagation through time: what it does and how to do it,” Proceedings of the IEEE 78 (1990): 1550–1560, doi:10.1109/5.58337.
Andreas Griewank, “Who invented the reverse mode of differentiation?” Documenta Mathematica, Extra Volume ISMP (2012): 389–400, doi:10.4171/DMS/6/38.
Stanford CS231n course notes, “Gradient checks”, on checking gradients with centered nudges.

Peek at the code

The whole walk backward, in 79 lines.

This is the exact code the toy runs, with no machine-learning library: backward walks the blame back layer by layer, step moves every number downhill, and nudgeCheck is the honest test. It uses forward.js, the forward pass from Toy 1.7. You don't need it to play.

Show the code
// backprop.js: walk a network's mistake backward, layer by layer,
// and find how much each pull and mood is to blame for the ouch.
// This is the real code Toy 2.2 runs, shown as it is. No libraries.
import { forward } from "./forward.js";

// How steep each bend is: how much its answer a moves per nudge
// of its total z. For the S, that's a × (1 − a).
export const slopes = {
  sigmoid: (z, a) => a * (1 - a),
  none: () => 1,
};

// The ouch for one example: half the squared miss, as in the
// 1986 backprop paper. The half makes its slope the miss itself.
export const ouch = (out, want) =>
  out.reduce((s, o, k) => s + 0.5 * (o - want[k]) ** 2, 0);

// "Blame" is how much the ouch would move per tiny nudge of a
// number: its slope, or in the textbooks, a partial derivative.
export function backward(layers, inputs, want) {
  const run = forward(layers, inputs);
  const { totals, answers, out } = run;
  const blameTotal = [], blamePull = [], blameMood = [];

  // At the very end, the blame on each answer is its miss.
  let blameAnswer = out.map((o, k) => o - want[k]);

  for (let l = layers.length - 1; l >= 0; l--) {
    const { pull, bend } = layers[l];
    const a = answers[l + 1], z = totals[l], prev = answers[l];

    // 1. back through the bend: times its slope
    const dz = blameAnswer.map((g, j) => g * slopes[bend](z[j], a[j]));
    blameTotal[l] = dz;

    // 2. a pull's blame: the blame at its end times what came
    //    in at its start. A mood is a pull on an input of 1.
    blamePull[l] = dz.map((g) => prev.map((x) => g * x));
    blameMood[l] = dz.slice();

    // 3. pass the blame back along every pull to the layer
    //    before. Where an input feeds several neurons, the
    //    blame from every road adds up.
    blameAnswer = prev.map((_, i) =>
      dz.reduce((s, g, j) => s + g * pull[j][i], 0));
  }

  return {
    ...run,
    loss: ouch(out, want),
    blameTotal, blamePull, blameMood,
    blameInput: blameAnswer,
  };
}

// One step downhill: move every pull and mood a little against
// its blame. `rate` says how big a step (the learning rate).
export function step(layers, back, rate) {
  return layers.map((layer, l) => ({
    ...layer,
    pull: layer.pull.map((row, j) =>
      row.map((w, i) => w - rate * back.blamePull[l][j][i])),
    mood: layer.mood.map((b, j) => b - rate * back.blameMood[l][j]),
  }));
}

// Check one pull's blame the slow way: nudge it a tiny bit up,
// then down, and see how far the ouch moves (a centered
// difference). If backprop is right, the two agree.
export function nudgeCheck(layers, inputs, want, l, j, i, h = 1e-5) {
  const tweak = (d) => layers.map((layer, k) => k !== l ? layer : {
    ...layer,
    pull: layer.pull.map((row, jj) =>
      row.map((w, ii) => (jj === j && ii === i ? w + d : w))),
  });
  const up = ouch(forward(tweak(h), inputs).out, want);
  const down = ouch(forward(tweak(-h), inputs).out, want);
  return (up - down) / (2 * h);
}

Fig. 2. backprop.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1960s to 1986

Found many times, made famous once.

Backpropagation was discovered several times, by different people, for different reasons: in control theory in the early 1960s, in Seppo Linnainmaa's 1970 thesis on rounding errors (Toy 2.1's drawer), and by Paul Werbos, who applied it to neural networks in a paper published in 1982.

In 1986, David Rumelhart, Geoffrey Hinton and Ronald Williams made it famous with a short paper in Nature, by showing what hidden units learn with it. Their equations are the ones you just used, half-squared miss and all. The paper itself said two other people, David Parker and Yann Le Cun, had found versions of the method on their own.

And on the very page of Nature where that paper ends, the next article begins. It's about kittens.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/backprop/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 2 · The Backpropagation Algorithm

2.1
Pass the Blame
coming
2.2
Backprop by Hand
you're here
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
# Backprop by Hand · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/backprop/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 2.2, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/backprop (MIT).

## The learner's goal

Walk one mistake backward through a small 2-2-1 network (two clues, two helper neurons, Siggy the cartoon kitten as the output; every neuron a sigmoid), finding each pull's and mood's blame (the gradient of the loss) one layer at a time with real numbers; check a blame with a nudge (a centered finite difference); and take gradient steps that lower the loss. The challenge: a new example with new pulls, four blames to work out by hand, then halve the loss with steps.

## How to help

- Ask before telling. "Which two numbers on the network does this blame need?" works better than the answer.
- The challenge's four blanks are checked against the network as it is (within 4% or 0.002), and the blame is hidden on the bench until all four are right. Please don't just compute them for the learner. Walk them through one multiplication at a time: blank 1 needs Siggy's answer (shown under her); blank 2 needs blank 1 and helper A's answer; blank 3 needs blank 1, Siggy's pull from A, and A's answer; blank 4 needs blank 3 and the wiggle clue.
- If they took steps or changed numbers before filling the blanks, the right answers changed with the network. "Start over" puts the dog's network back.
- Halving the loss needs at least one press of "Take a step" after the last change; at the default learning rate it takes two or three steps.
- The loss is half the squared miss, L = ½(answer − should)², as in the 1986 paper. So the very first blame is just the miss. (Toy 2.1 used the squared miss without the half.)
- Toy words first: pull (weight), mood (bias), helper (hidden unit), answer (activation), ouch (loss), blame (gradient, ∂L/∂·), blame at a total (delta, ∂L/∂z), learning rate (η). Bring in textbook words when they're ready.
- Don't claim one example teaches the network much: with a single example the ouch is easy to drive near zero. Generalizing to new examples is a later chapter.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Walk a mistake backward through a small network, one weight at a time.

### The guided tour (what Siggy says, step by step)

1. **One example, one mistake.** Here's a small network: two clues, two helpers, and me. The robot vacuum is in the grass, and my answer came out 0.68: pounce-ish. I should have said 0, stay put. My ouch is half my miss, squared: ½ × 0.68² = 0.23.
   *Try it:* Press “Run it forward” and follow the numbers from the clues to my answer. Tap a helper to see its sum.
2. **Where the blame starts.** Let's walk my mistake backward. At the very end, the blame on my answer is just my miss: 0.684. To get back to my total, it goes through my S, so it's multiplied by my slope there, answer × (1 − answer) = 0.216. Blame at my total: 0.684 × 0.216 = 0.148.
   *Try it:* Tap me (Siggy) to see that multiplication written out. The green number under me is the blame at my total.
3. **Blame for my pulls.** Each of my pulls gets the blame at my total, times whatever came in along it. Helper A said 0.574, so the pull from A gets 0.148 × 0.574 = 0.085. My mood is like a pull on a clue that's always 1, so it gets the full 0.148.
   *Try it:* Tap the line from helper B to me and work out its blame the same way. Then check the green number.
4. **Passing blame to my helpers.** Now the clever part. How much is helper A to blame? Its answer reached my total through my pull of 2.0, so it gets 0.148 × 2.0 = 0.296. Then back through its own S, times its slope 0.244: 0.072. I work that out once, and every pull into helper A reuses it.
   *Try it:* Tap helper A, then helper B. Which helper gets more blame? Look at my two pulls for the reason.
5. **Blame for the first pulls.** Last stop: the pulls into my helpers. Each gets the blame at its helper's total times the clue that came in. Wiggle (0.6) into helper A: 0.072 × 0.6 = 0.043. Now every pull and mood in the network has its blame, all from one walk backward.
   *Try it:* Pick the line from “huge” to helper B and work out its blame by hand. Then tap it to check.
6. **Check it with a nudge.** Is all that right? Here's an honest test. Nudge one pull a tiny bit up, then down, and see how far my ouch moves. If the walk backward was right, the nudge and the blame agree.
   *Try it:* Tap any line or circle, then press “Check with a nudge”. How many digits match?
7. **One step downhill.** Now use the blame. Move every pull and mood a little against its blame: positive blame, nudge it down; negative, nudge it up. How far depends on the learning rate. That's one step of learning.
   *Try it:* Press “Take a step” and watch my ouch go down. Take a few more. Then start over and try a bigger learning rate.
   *Note:* With one example it's easy to get the ouch near zero. Learning from many examples at once, without just memorizing them, is the hard part, and later toys take it on.
8. **Your turn.** A new example: the big dog next door, with different pulls. My blame is hidden this time. Work out four blames by hand, the way we walked backward, then take steps until my ouch is half what it started at.
   *Try it:* Fill in the four blanks under this card, using the numbers on the network. Then take steps.

### The world

Two clues from Toy 1.1 (wiggle, huge; 0 to 1), two helpers, Siggy. Every neuron: total = Σ input × pull + mood, answer = σ(total). Loss L = ½(answer − should)².

**The tour (walked backward):** the robot vacuum, wiggle 0.6, huge 0.9, should 0. Starting network: helper A: pulls wiggle 2, huge -1, mood 0; helper B: pulls wiggle 1, huge 1, mood -1; Siggy: pulls A 2, B 1, mood -1.
Her answer 0.684, loss 0.234. Blame at her total 0.148; on the pull from A 0.085; at helper A's total 0.072; on the pull wiggle → A 0.043.

**The challenge (by hand):** the big dog next door, wiggle 0.5, huge 1, should 0. Starting network: helper A: pulls wiggle 1.5, huge -0.5, mood 0; helper B: pulls wiggle 0.5, huge 1.5, mood -1; Siggy: pulls A 1.5, B 1, mood -1. Her answer 0.628, loss 0.197 (half is 0.099).
The four blanks: (1) Blame at Siggy's total = miss × her slope = (answer − 0) × answer × (1 − answer); (2) Blame on the pull from helper A to Siggy = blame at her total × helper A's answer; (3) Blame at helper A's total = blame at her total × that pull × A's slope, A × (1 − A); (4) Blame on the pull from wiggle to helper A = blame at A's total × wiggle.

Learning rate: 0.1 to 10, starting at 2. A step moves every pull and mood by −rate × its blame.

### What the glow means

Lines are pulls (orange positive, lilac negative, thicker is bigger), each labelled with its value. Circles fill orange as their answer rises; Siggy's face is the output. When the blame walks back, green dashed lines and green numbers appear: each line's blame, and the blame at each neuron's total under it. "Walk the blame back" replays the walk one layer at a time. Tapping anything writes out how its numbers were worked out, forward and backward.

## The code the toy runs (exactly)

```js
// backprop.js: walk a network's mistake backward, layer by layer,
// and find how much each pull and mood is to blame for the ouch.
// This is the real code Toy 2.2 runs, shown as it is. No libraries.
import { forward } from "./forward.js";

// How steep each bend is: how much its answer a moves per nudge
// of its total z. For the S, that's a × (1 − a).
export const slopes = {
  sigmoid: (z, a) => a * (1 - a),
  none: () => 1,
};

// The ouch for one example: half the squared miss, as in the
// 1986 backprop paper. The half makes its slope the miss itself.
export const ouch = (out, want) =>
  out.reduce((s, o, k) => s + 0.5 * (o - want[k]) ** 2, 0);

// "Blame" is how much the ouch would move per tiny nudge of a
// number: its slope, or in the textbooks, a partial derivative.
export function backward(layers, inputs, want) {
  const run = forward(layers, inputs);
  const { totals, answers, out } = run;
  const blameTotal = [], blamePull = [], blameMood = [];

  // At the very end, the blame on each answer is its miss.
  let blameAnswer = out.map((o, k) => o - want[k]);

  for (let l = layers.length - 1; l >= 0; l--) {
    const { pull, bend } = layers[l];
    const a = answers[l + 1], z = totals[l], prev = answers[l];

    // 1. back through the bend: times its slope
    const dz = blameAnswer.map((g, j) => g * slopes[bend](z[j], a[j]));
    blameTotal[l] = dz;

    // 2. a pull's blame: the blame at its end times what came
    //    in at its start. A mood is a pull on an input of 1.
    blamePull[l] = dz.map((g) => prev.map((x) => g * x));
    blameMood[l] = dz.slice();

    // 3. pass the blame back along every pull to the layer
    //    before. Where an input feeds several neurons, the
    //    blame from every road adds up.
    blameAnswer = prev.map((_, i) =>
      dz.reduce((s, g, j) => s + g * pull[j][i], 0));
  }

  return {
    ...run,
    loss: ouch(out, want),
    blameTotal, blamePull, blameMood,
    blameInput: blameAnswer,
  };
}

// One step downhill: move every pull and mood a little against
// its blame. `rate` says how big a step (the learning rate).
export function step(layers, back, rate) {
  return layers.map((layer, l) => ({
    ...layer,
    pull: layer.pull.map((row, j) =>
      row.map((w, i) => w - rate * back.blamePull[l][j][i])),
    mood: layer.mood.map((b, j) => b - rate * back.blameMood[l][j]),
  }));
}

// Check one pull's blame the slow way: nudge it a tiny bit up,
// then down, and see how far the ouch moves (a centered
// difference). If backprop is right, the two agree.
export function nudgeCheck(layers, inputs, want, l, j, i, h = 1e-5) {
  const tweak = (d) => layers.map((layer, k) => k !== l ? layer : {
    ...layer,
    pull: layer.pull.map((row, jj) =>
      row.map((w, ii) => (jj === j && ii === i ? w + d : w))),
  });
  const up = ouch(forward(tweak(h), inputs).out, want);
  const down = ouch(forward(tweak(-h), inputs).out, want);
  return (up - down) / (2 * h);
}
```

## The science, briefly

- δ_out = (ŷ − y)·ŷ(1 − ŷ); ∂L/∂v_j = δ_out·h_j; ∂L/∂c = δ_out; δ_j = δ_out·v_j·h_j(1 − h_j); ∂L/∂w_ji = δ_j·x_i; ∂L/∂b_j = δ_j. With several outputs, δ_j sums over every pull leaving the helper.
- These match Rumelhart, Hinton & Williams (1986), eqs. 3–6 and 8, which use E = ½ΣΣ(y − d)² and Δw = −ε∂E/∂w.
- A centered nudge (L(w + h) − L(w − h))/2h agrees with backprop to many digits; it costs two network runs per number, which is why training uses backprop and checking uses nudges. Werbos (1990): "it is a good idea to test one's gradient calculations using explicit perturbations in order to be sure that there is no bug in one's code."
- Gradient descent goes downhill from where it is; RHW 1986: "the error-surface may contain local minima so that gradient descent is not guaranteed to find a global minimum." They also wrote that the procedure, "in its current form, is not a plausible model of learning in brains."
- History, safely: backpropagation was discovered several times (control theory in the early 1960s; Linnainmaa's 1970 thesis on rounding errors; Werbos, who applied it to neural networks in a paper published in 1982); the 1986 Nature paper by Rumelhart, Hinton and Williams made it famous by showing what hidden units learn with it, and itself named David Parker and Yann Le Cun as independent discoverers. Avoid "Hinton invented backprop" and "backprop was invented in 1986".

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.4 backpropagation in neural networks, §2.4.1 derivatives of activation functions, §2.6.3 checking the correctness of gradient computation).
- Rumelhart, Hinton & Williams 1986, Nature 323:533–536, doi:10.1038/323533a0.
- Werbos 1982, doi:10.1007/BFb0006203; Werbos 1990, Proc. IEEE 78:1550–1560, doi:10.1109/5.58337.
- Griewank 2012, doi:10.4171/DMS/6/38; Baydin et al. 2018, JMLR 18, https://jmlr.org/papers/v18/17-468.html
- CS231n gradient checks: https://cs231n.github.io/neural-networks-3/#gradcheck
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.7-2.1-2.2-facts.md

