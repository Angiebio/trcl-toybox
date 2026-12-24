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

Toy 2.4 · Aggarwal §2.6.1–2.6.2

A Few at a Time

Your goal: get Siggy onto her cushion by step 20 and keep her there through step 80, looking at only 4 or fewer weigh-ins each step.

Each step, she feels the slope from a small random handful of her litter's weigh-ins instead of all 36. Cheaper steps, but wobblier. On the way you'll meet mini-batches and the trick that calms them down: shrinking steps.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

THE GOAL
4 or fewer weigh-ins a step.
On the cushion at step 20.
Still there every step to 80.

↑ gain per week (g)

400
−200
300
900

base: weight at 8 weeks (g) →

Step
0 of 80
Typical miss
370 g
Weigh-ins looked at
0
Step size now
0.1
Ready
Checklist
4 or fewer a step
on her cushion at step 20
still there every step to 80
0 of 3
Fig. 1. The same hill as Toy 2.3. her cushion (typical miss 60 g or less) · her path · her last step, from this handful · where all 36 would have sent her.

Step 6 of 7 · Siggy says

Shrinking steps

Here's the trick: start with big steps and make them smaller as I go. Early on I cover ground; later, each wobble is too small to knock me off my cushion. In the textbooks this is called learning-rate decay.

Press Walk. Watch the step size readout fall, and my typical miss settle under the line.

Back
Skip to free play
Next
WALK · one step at a time, or let her go
Step
Walk
New shuffle
shuffle no. 1

Back to the paw print

BATCH SIZE · weigh-ins dealt each step (the mini-batch)
Batch size
6

one at a time
all 36

STEP SIZE · how far each step goes (the learning rate, η)
Step size
0.1

tiny steps
giant leaps

SHRINKING STEPS · learning-rate decay
Shrink her steps as she goes

Step t uses step size ÷ (1 + 0.1 × t): half size by step 10, a third by step 20.

4
6
8
10
12
age (weeks) →
400
800
1200
grams
Siggy
Pip
Moss
Juniper
Fig. 2. The growth chart. The orange marks are the handful dealt for her last step: none dealt yet. The orange line is the guess where she stands now.
0
20
40
60
80
step →
typical miss (g)
100
200
300
400
Fig. 3. Her typical miss, step by step. The dashed line is the cushion (60 g); to meet the challenge she stays under it all through the green stretch, steps 20 to 80.

Start the tour again

Try this

Settle down, a few at a time.

From the paw print, with settings you choose: a batch of 4 or fewer, on her cushion at step 20, and still on it at every step through step 80. The checklist under the map ticks as she walks.

4 or fewer a step

Set the batch size beside Siggy.

On her cushion at step 20

Checked at step 20.

Still there every step to 80

Checked every step from 20 to 80; one hop off and it's a no.

0 of 3 so far.

More to try
Keep your settings and press New shuffle five times. How different are the paths? Do they all settle?
Try a batch of 1 at a step size of 0.1. Where does she go, and why would one weigh-in make such a wild step?
Try a batch of 1 with shrinking steps. Can you keep her on the cushion? What makes it hard?
Set the batch to all 36 and turn shrinking off. Does she jitter? Why not?
Find settings that reach the cushion having looked at as few weigh-ins as possible.
Playing together? One of you picks the settings; the other bets on whether she'll stay on her cushion to step 80.

What just happened

You trained with mini-batches.

Instead of feeling the slope from every weigh-in before each step, Siggy felt it from a small random handful. Each handful gave a rough, cheap idea of downhill: noisy, but right on average. That's how neural networks are trained on large datasets, a few examples at a time.

The noise has a cost. Near the bottom the true slope fades to nothing, but a handful's slope doesn't, so with a constant step size she keeps hopping around. Shrinking the steps as she goes lets her cover ground early and settle late. People call this learning-rate decay, and it's a standard part of training.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a handful of weigh-ins	B	a mini-batch (its size: the batch size)
the handful's slope	∇LB	a stochastic gradient (a noisy estimate)
one pass through the deck		an epoch
a step with a handful	w ← w − η ∇LB	a mini-batch SGD update
shrinking steps	ηt = η₀ / (1 + kt)	learning-rate decay (inverse decay)
the jitters		gradient noise; fluctuating around the minimum

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want to know why a handful is a fair guess, and why the steps have to shrink.

A handful is a fair guess

The slope from a random handful is a noisy estimate of the whole litter's slope, and on average it's exactly right. Goodfellow, Bengio and Courville: “it is possible to obtain an unbiased estimate of the gradient by taking the average gradient on a minibatch.”

Bigger handfuls are steadier, but with diminishing returns: the noise falls like one over the square root of the batch size. In their example, 100 times more examples “reduces the standard error of the mean only by a factor of 10.” Our deck is small and dealt without putting cards back, so a batch of all 36 has no noise at all: it's Toy 2.3's walk exactly.

Small handfuls want small steps. One weigh-in from a 12-week-old can make the hill look far steeper than it is, and a step size that's fine for the whole litter throws her off the map. Goodfellow and colleagues note that training with a very small batch “might require a small learning rate to maintain stability.”

Why the steps have to shrink

Near the bottom, the whole litter's slope fades to zero, so plain descent can keep one step size forever. A handful's slope doesn't fade: the noise “does not vanish even when we arrive at a minimum,” so “it is necessary to gradually decrease the learning rate over time” (Goodfellow et al.). LeCun and colleagues add that the size of the jitter around the bottom grows with the step size.

ηt = η₀ / (1 + 0.1 t)

A classic sufficient condition is that the steps add up to infinity, so she can always get anywhere, while their squares add up to something finite, so the noise dies down. This schedule meets both: its steps shrink like 1/t, whose sum grows without end (slowly, like a logarithm), while the sum of 1/t² is finite.

An idea from 1951, for noisy experiments

Those step-size conditions trace back to Herbert Robbins and Sutton Monro, at the University of North Carolina. They weren't training networks; the word “gradient” never appears in their paper. They wanted to find the setting of an experiment that gives a target response when every measurement is noisy, and one of their examples was bioassay, where you only learn whether each subject responded. Their steps shrank like 1/n. They were modest about it: “No claim is made that the procedure to be described has any optimum properties.”

Words people use

Aggarwal calls this mini-batch stochastic gradient descent and keeps “stochastic gradient descent” for one example at a time. Many people now say SGD for both. A batch of 36 here, every example every step, is plain (batch) gradient descent. Synthetic: we made up these weigh-ins for the toy, inside the ranges vets give for healthy kittens (about 90 to 110 g at birth, gaining 50 to 100 g a week in the first months).

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §2.6.1 is Mini-Batch Stochastic Gradient Descent, §2.6.2 Learning Rate Decay, and §3.2.2.1 Widrow-Hoff Learning. (The 1st edition numbers these differently.)
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §8.1.3 and §8.3.1, free online.
Yann LeCun, Léon Bottou, Genevieve B. Orr and Klaus-Robert Müller, “Efficient BackProp,” in Neural Networks: Tricks of the Trade, LNCS 1524 (Springer, 1998), 9–50, doi:10.1007/3-540-49430-8_2. §4.1 is stochastic versus batch learning.
Herbert Robbins and Sutton Monro, “A stochastic approximation method,” Annals of Mathematical Statistics 22 (1951): 400–407, doi:10.1214/aoms/1177729586.
Bernard Widrow and Marcian E. Hoff, “Adaptive switching circuits,” IRE WESCON Convention Record, Part 4 (1960): 96–104, scan from Widrow's Stanford page; and Bernard Widrow, “Thinking about thinking: the discovery of the LMS algorithm,” IEEE Signal Processing Magazine 22 (2005): 100–106, doi:10.1109/MSP.2005.1407720.

Peek at the code

Shuffle, deal, step: 49 lines.

This is the exact code the toy runs to shuffle the weigh-ins, deal them out and feel a handful's slope. The step itself, and the shrinking, are in hill.js, the same file Toy 2.3 runs. You don't need either to play.

Show batch.js
// batch.js: the mini-batch walk in "A Few at a Time".
// This is the real code the toy runs, shown as it is. No libraries.
import { slope } from "./hill.js";

// A random number maker you can replay: the same seed always gives
// the same numbers, so shuffle no. 3 is the same for everyone.
// (Mulberry32, a tiny well-known generator.)
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Shuffle the cards fairly (the Fisher-Yates shuffle).
export function shuffle(n, rand) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// Deal the weigh-ins out a few at a time. When the deck runs out,
// shuffle and start again. (One pass through the deck: an epoch.)
export function dealer(n, size, rand) {
  let order = [];
  let next = n;
  return () => {
    if (next + size > n) {
      order = shuffle(n, rand);
      next = 0;
    }
    const hand = order.slice(next, next + size);
    next += size;
    return hand;
  };
}

// The slope from just this handful of weigh-ins. It's a guess at
// the whole litter's slope: noisy, but right on average. Then she
// steps against it with step() from hill.js, as before.
export function batchSlope(w, points, hand) {
  return slope(w, hand.map((i) => points[i]));
}

Fig. 4. batch.js, imported into this page from the same file the bench uses.
Show hill.js
// hill.js: the hill behind "Downhill in the Fog".
// This is the real code the toy runs, shown as it is. No libraries.

// A guess is a straight line through the kittens' weigh-ins:
//   guessed grams = base + gain × age
// `base` and `gain` are the two weights. Every spot on the map
// is one guess: one pair of numbers, one line.
export const guess = ([base, gain], age) => base + gain * age;

// The ouch: how wrong a guess is. Take each weigh-in's miss,
// square it (so big misses hurt a lot), then average.
// (In the textbooks: the mean squared error, a loss.)
export function ouch(w, points) {
  let total = 0;
  for (const p of points) total += (guess(w, p.age) - p.grams) ** 2;
  return total / points.length;
}

// The slope under her paws: how fast the ouch grows if you nudge
// each weight a tiny bit. One number per weight.
// (In the textbooks: the gradient, worked out with calculus.)
export function slope(w, points) {
  let dBase = 0;
  let dGain = 0;
  for (const p of points) {
    const miss = guess(w, p.age) - p.grams;
    dBase += 2 * miss; // nudging base moves every guess the same
    dGain += 2 * miss * p.age; // nudging gain moves older ones more
  }
  return [dBase / points.length, dGain / points.length];
}

// One step downhill: go against the slope, scaled by the step
// size. Steep ground means a long stride, flat ground a short one.
// (In the textbooks: w <- w - η ∇L, η being the learning rate.)
export function step(w, g, size) {
  return [w[0] - size * g[0], w[1] - size * g[1]];
}

// Steps that shrink as she walks: half size by step 10, a third
// by step 20. (Learning-rate decay, the 1/(1 + kt) kind.)
export const shrink = (size, t, k = 0.1) => size / (1 + k * t);

Fig. 5. hill.js: the guess, the ouch, the slope, the step and the shrink.

From Rummage's history drawer · 1959

A batch of one, built over a weekend.

On a Friday afternoon in the fall of 1959, at Stanford, Bernard Widrow was at his office blackboard explaining a trainable neuron to a PhD student he'd just met, Ted Hoff. As Widrow later recalled, a new idea “popped up”: instead of averaging the squared error over many examples, use the square of just one. Learn from one example at a time, a batch of 1. Within half an hour, Hoff had it running on a room-sized analog computer across the hall.

The stockroom was closed for the weekend, so the next day they bought parts at an electronics shop in Palo Alto, and “by late Sunday afternoon” their single neuron, ADALINE, was built and working. Their 1960 paper says the machine was “about the size of a lunch pail.” A year or so later another of Widrow's students named the rule LMS, for least mean square. Hoff went on to Intel, where he was part of the team behind the 4004, the first commercial microprocessor.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/minibatch/agents.md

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
coming
2.3
Downhill in the Fog
coming
2.4
A Few at a Time
you're here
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
# A Few at a Time · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/minibatch/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 2.4, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/minibatch (MIT).

## The learner's goal

Help Siggy, a cartoon black kitten, settle onto her cushion at the bottom of a foggy hill while looking at only a few of her litter's 36 weigh-ins per step (mini-batch stochastic gradient descent). The challenge: with 4 or fewer weigh-ins a step, be on the cushion at step 20 and on it at every step through step 80. The learner discovers that small batches are cheap but noisy, that a constant step size keeps her jittering, and that shrinking steps (learning-rate decay) let her settle.

## How to help

- Ask before telling: "What do you think the orange arrow will do with a batch of 1?" works better than the answer.
- Don't hand over a winning setting unless asked outright. The key insight is shrinking steps: across 200 shuffles, the best constant step size met the challenge 15% of the time, and the best shrinking setting 96.5%.
- If a good setting fails once, that can be bad luck: suggest New shuffle. Each shuffle number always deals the same deck, so results replay exactly.
- The checklist only counts walks from the paw print with settings the learner chose (not straight from a tour step).
- Use their words first: a handful, a batch, step size, shrinking steps, typical miss. Bring in mini-batch SGD, learning rate, learning-rate decay, epoch and loss when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Mini-batches and a shrinking step size: noisier steps that still find the bottom.

### The guided tour (what Siggy says, step by step)

1. **Every weigh-in, every step.** Back on my foggy hill. In Toy 2.3, every single step looked at all 36 of our weigh-ins before deciding which way was down. Thirty-six is nothing. But a real network's training set can be enormous, and checking all of it before every step gets slow.
   *Try it:* Press Walk and watch the counter of weigh-ins looked at climb by 36 a step.
2. **A few at a time.** So here's a cheaper idea. Shuffle the weigh-ins like a deck of cards and deal me four. I feel the slope using just those four, take a step, then deal the next four. The ones I'm using light up on the growth chart.
   *Try it:* Press Step a few times. Watch which weigh-ins light up, and where each handful sends me.
3. **Two ideas of downhill.** Each handful has its own idea of which way is down. The orange arrow is where my four sent me; the dashed purple one is where all 36 would have. Sometimes they agree and sometimes they really don't. On average, though, a handful points the right way.
   *Try it:* Step slowly and compare the two arrows. Then try a batch of 1, and a batch of 12.
4. **Cheap steps.** Wobbly, yes. But each wobbly step costs four weigh-ins instead of 36. So the question isn't how many steps it takes me to reach my cushion. It's how many weigh-ins.
   *Try it:* Press Walk and look at the weigh-ins counter when I first touch my cushion. Walking with all 36, the fewest it can be is 288.
5. **The jitters.** Uh oh. I get close to my cushion fast, and then I can't sit still! Every handful nudges me a different way, and my steps never get any smaller, so I keep hopping on and off.
   *Try it:* Press Walk and watch Fig. 3, my typical miss step by step. Does it settle under the dashed line, or keep bouncing?
6. **Shrinking steps.** Here's the trick: start with big steps and make them smaller as I go. Early on I cover ground; later, each wobble is too small to knock me off my cushion. In the textbooks this is called learning-rate decay.
   *Try it:* Press Walk. Watch the step size readout fall, and my typical miss settle under the line.
7. **Your turn.** Now you. With 4 or fewer weigh-ins a step, get me onto my cushion by step 20, and keep me on it every step through step 80. The checklist under the map keeps score.
   *Try it:* Pick a batch size, a step size, and whether my steps shrink, then press Walk. New shuffle deals a different deck.

### The world

Synthetic: we made up these weigh-ins for the toy, inside the ranges vets give for healthy kittens (about 90 to 110 g at birth, gaining 50 to 100 g a week in the first months).

The hill is the same as Toy 2.3's: the mean squared error of a line grams = base + gain × (weeks − 8) fitted to 36 weigh-ins of four kittens, aged 4 to 12 weeks. The paw print is a flat 450 g line. The cushion: lines with a typical miss of 60 g or less (the best line's is 45.6 g).

- Each step deals the next handful from a seeded shuffle of the 36 (reshuffled when the deck runs out) and steps against that handful's slope.
- Batch sizes: 1, 2, 3, 4, 6, 9, 12, 18, 36 (all divide 36). A batch of 36 is the whole litter: no noise at all.
- Step sizes: 0.002, 0.005, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2. With shrinking steps on, step t (counting from 0) uses size ÷ (1 + 0.1·t): half by step 10.
- With the whole litter every step, the fewest weigh-ins that reach the cushion is 288 (8 steps × 36). Four at a time with shrinking steps at size 0.11, the median walk reached it after 52 weigh-ins.

Success rates over 200 shuffles for batches of 4 or fewer (search.js):

| Batch | Constant: best rate (size) | Shrinking: best rate (size) |
|---|---|---|
| 1 | 0% (0.002) | 11% (0.08) |
| 2 | 0% (0.002) | 48.5% (0.1) |
| 3 | 1% (0.05) | 81.5% (0.11) |
| 4 | 15% (0.05) | 96.5% (0.11) |

### What the glow means

The map: contour lines are levels of the ouch; the dashed orange ring is the cushion; the paw print is the start; Siggy's face is where she is now. The orange arrow is the last step, from the handful she was dealt; the dashed purple arrow is where the whole litter's slope would have sent her from the same spot. The growth chart lights the handful. Fig. 3 traces her typical miss each step, with the cushion's 60 g as a dashed line and steps 20 to 80 shaded.

## The code the toy runs (exactly)

```js
// batch.js: the mini-batch walk in "A Few at a Time".
// This is the real code the toy runs, shown as it is. No libraries.
import { slope } from "./hill.js";

// A random number maker you can replay: the same seed always gives
// the same numbers, so shuffle no. 3 is the same for everyone.
// (Mulberry32, a tiny well-known generator.)
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Shuffle the cards fairly (the Fisher-Yates shuffle).
export function shuffle(n, rand) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// Deal the weigh-ins out a few at a time. When the deck runs out,
// shuffle and start again. (One pass through the deck: an epoch.)
export function dealer(n, size, rand) {
  let order = [];
  let next = n;
  return () => {
    if (next + size > n) {
      order = shuffle(n, rand);
      next = 0;
    }
    const hand = order.slice(next, next + size);
    next += size;
    return hand;
  };
}

// The slope from just this handful of weigh-ins. It's a guess at
// the whole litter's slope: noisy, but right on average. Then she
// steps against it with step() from hill.js, as before.
export function batchSlope(w, points, hand) {
  return slope(w, hand.map((i) => points[i]));
}
```

## The science, briefly

- A random mini-batch's average gradient is an unbiased estimate of the full gradient (Goodfellow, Bengio & Courville 2016, §8.1.3, §8.3.1). Its noise falls like σ/√B for independent draws; drawing without replacement from 36, it falls to exactly zero at B = 36.
- With a constant learning rate, mini-batch noise does not vanish at the minimum, so SGD keeps fluctuating; full-batch descent can use a fixed rate. A sufficient condition for SGD to converge is Σε_k = ∞ and Σε_k² < ∞ (Goodfellow §8.3.1). The toy's ε₀/(1 + 0.1k) satisfies both.
- LeCun et al. (1998, §4.1): the variance of the fluctuations around the minimum is proportional to the learning rate; annealing like c/t is the classic fix.
- Robbins & Monro (1951) gave the step-size conditions for finding a setting from noisy measurements (their example was bioassay); they did not write about gradients or neural networks.
- Terminology: Aggarwal (§2.6.1) and Goodfellow distinguish stochastic gradient descent (one example) from mini-batch SGD; today 'SGD' usually means the mini-batch kind.
- History: Widrow and Hoff's LMS rule (1959–1960) learned from one pattern at a time, a batch of 1, on a hand-built 'Adaline'.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.6.1 Mini-Batch Stochastic Gradient Descent, §2.6.2 Learning Rate Decay, §3.2.2.1 Widrow-Hoff Learning).
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.1.3 and §8.3.1, https://www.deeplearningbook.org/contents/optimization.html
- LeCun, Bottou, Orr & Müller, Efficient BackProp, 1998, doi:10.1007/3-540-49430-8_2.
- Robbins & Monro, A Stochastic Approximation Method, Ann. Math. Statist. 22 (1951): 400–407, doi:10.1214/aoms/1177729586.
- Widrow & Hoff, Adaptive switching circuits, IRE WESCON Convention Record 1960, Part 4: 96–104; Widrow, Thinking about thinking: the discovery of the LMS algorithm, IEEE Signal Processing Magazine 22 (2005), doi:10.1109/MSP.2005.1407720.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.3-2.4-2.6-facts.md

