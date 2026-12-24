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
All toys › Chapter 8: Networks with a memory

Toy 8.3 · about 12 minutes · Aggarwal §8.3

The Forgetting Problem

Your goal: stretch a long quiet after one squeak, see how much a tiny nudge at step 1 still moves Siggy's memory at the end, and find settings that keep that signal from fading away or blowing up.

On the way you'll meet the vanishing and exploding gradient problems in recurrent networks, and the trade-off at their heart: a memory that holds on tight passes almost nothing back to where it started. A six-step tour with Siggy, then four missions.

Start
Playing together? One of you predicts how much signal reaches step 1; the other drags the length slider on the bench to check.

ONE SQUEAK, THEN QUIET
signal after 10 steps
0.0999
after 30 steps
?
after 60 steps
?
THE SIGNAL REACHING STEP 1
heard
in order
memory
h
w→
signal
from the end
thousand
1
thousandth
millionth
billionth
trillionth
1
1.00
2
3
4
5
6
7
8
9
10
0
0.76
0.60
0.49
0.41
0.36
0.31
0.27
0.24
0.21
0.19
w 0.90
w 0.90
w 0.90
w 0.90
w 0.90
w 0.90
w 0.90
w 0.90
w 0.90
0.0999
1

Signal reaching step 1: 0.0999 after 10 steps

Her memory at the end: 0.19 (inside our ±0.5 line: not sure)

Missions
1
2
3
4
0 of 4

Fig. 1. One sound at step 1, then quiet. Middle row: Siggy's memory after each step (the dashed marks are our ±0.5 line: at it or beyond, she's sure; our game rule), with the same memory pull (w) on every arrow. Bottom row, the signal, read from the right: if her memory at a step were nudged a tiny bit, how many times that nudge her memory at the end would move (a sensitivity, not how important the step was). At the last step it is exactly 1. Each gridline is a thousand times smaller than the one above. × on the floor is exactly 0; ▼ is too small to show; ▲ is off the top.

Step 6 of 6 · Siggy says

Your turn

Fading, holding, blowing up: it's all one multiplication, with the same memory pull at every step. In 1994 Yoshua Bengio, Patrice Simard and Paolo Frasconi showed it's a trade-off, not bad luck: a memory that holds steady against noise passes back so little that gradient descent finds it hard to learn across a long gap. Four missions.

Change anything on the bench. The missions below tick themselves, and the tracker under the tape counts them.

Back
Free play

Signal at step 1:
0.5813
step 2
×
0.6843
step 3
×
0.7456
step 4
×
… 4 more …
×
0.8592
step 9
×
0.8678
step 10
≈
0.0999

Length (steps)
10
Memory pull (w)
0.90
First sound
1.00

Each step: memory = tanh(w × old memory + the sound). The first sound runs from a woof (−1) to a squeak (+1); every step after it is quiet.

One step, up close

Look at step
2 of 10

Step 2: total = 0.90 × 0.76 + 1 × 0 ≈ 0.69, memory = tanh(0.69) = 0.60. tanh's slope there: 0.6459. On the way back this step multiplies by memory pull × slope = 0.90 × 0.6459 = 0.5813. Signal reaching this step from the end: 0.172.

total −4
+4
0
1
−1

Start the tour again

Try this

Four missions, one multiplication.

Each one checks itself as you change the tape, and stays ticked once you've done it. Anything you set yourself counts, during the tour or after it.

Go to the bench for the missions

1

Washed out

With a memory pull below 1 and 20 or more steps, make the signal reaching step 1 less than a millionth.

A hint

Each step back multiplies by the memory pull times tanh's slope, and tanh's slope is never more than 1. With a pull of 0.5, twenty steps (nineteen halvings) leave between one and two millionths: close. What if the pull were a little smaller, or the tape a few steps longer?

·

2

Steady for 30

With 30 or more steps, keep the signal reaching step 1 between 1/2 and 2.

A hint

One way: make every step multiply by exactly 1. tanh's slope is exactly 1 only where its total is 0. Which first sound keeps every total at 0, and which memory pull makes w × 1 = 1? (Other settings can come close too.)

·

3

Blow it up

Make the signal reaching step 1 bigger than 1,000.

A hint

You'll need a memory pull above 1, and totals that stay at tanh's steep middle (0) for long enough. The knife edge from the tour is one way; then add steps.

·

4

Remembered, but out of reach

With 30 or more steps, keep her sure of the first sound at the end (her memory past ±0.5, on the same side as the first sound), while the signal reaching step 1 is less than a thousandth.

A hint

A memory pull well above 1 holds a memory. Where does her memory settle, and what's tanh's slope there?

·

0 of 4 missions done so far.

More to try
With a memory pull of 0.9 and a full squeak, the signal reaching step 1 is 0.0999 after 10 steps, 0.0105 after 30 and 1 in 2,247 after 60. Which steps does the most signal reach, the early ones or the late ones? Look at the bottom row.
Set a memory pull of 1.5 and a full squeak, then a full woof. Step 1 decides whether she ends at +0.86 or −0.86, yet the signal reaching it is tiny. How can both be true? (A tiny nudge can't flip a held memory, and gradient learning runs on tiny nudges.)
Set the memory pull to exactly 1 and the first sound to a full squeak. Her memory fades, but slowly. Does the signal reaching step 1 fade faster or slower than her memory?
Find the knife edge again with a memory pull of 2. How far can the first sound move from 0 before the blow-up is over by step 30?
Playing together? One of you sets the memory pull; the other has to guess whether her memory will last and whether the signal will reach step 1, before the slider moves.

What just happened

You watched a recurrent network forget, and remember too well.

To learn from something that happened at step 1, a recurrent network needs a signal from the end of the tape back to step 1: how far the end would move if step 1 had been a little different. On the way back, each step multiplies that signal by the memory pull times tanh's slope there, and it's the same memory pull every time. Under 1, the signal shrinks away, like a power of 0.9. Over 1, it can grow: a step makes a change bigger whenever memory pull × slope is more than 1, which is easiest near 0, where tanh is steepest. Once the memory moves out onto tanh's flat part, the factor drops.

And the surprise: when the memory pull is big enough to hold a memory steady, the memory sits out on tanh's flat part, and the signal back to step 1 fades anyway. She still remembers the squeak, but almost none of the feedback from the end of the tape reaches step 1, so learning anything that depends on step 1 gets almost no signal. That's the forgetting problem, and the reason the next toy gives a memory a different road back.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the signal reaching step 1	∂hT/∂h1	the gradient through time (a sensitivity)
memory pull × slope	w · tanh′(zt)	one step's local derivative (in a big network, a Jacobian)
it fades away	∏ |w tanh′| → 0	vanishing gradients
it blows up	∏ |w tanh′| → ∞	exploding gradients
the memory held on tanh's flat part	tanh′(z) ≈ 0	saturation; storing a bit this way is “information latching”
the same pull at every step	w	shared (recurrent) weights

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The multiplication, in symbols

Each step computes zt = w·ht−1 + xt and ht = tanh(zt). By the chain rule (Toy 2.1), the signal reaching step 1, how far her memory at the end moves per tiny nudge to her memory at step 1, is a product with one factor per later step:

∂hT/∂h1 = ∏t=2..T w · tanh′(zt), tanh′(z) = 1 − tanh²(z)

tanh′ is largest at z = 0, where it's exactly 1. So each factor is at most |w|, and with a memory pull of 0.9, ten steps pass at most 0.9⁹ = 0.387 (the toy checks every first sound: the best is a first sound of 0, which gets exactly that). In a real network the memory is a list of numbers and w is a matrix, and each factor becomes a matrix; Pascanu, Mikolov and Bengio (2013) write the same product with matrices.

Aggarwal's teaching slides make the same point for a chain of one node per step: “Unless the values are exactly one, the partial derivatives will either continuously increase (explode) or decrease (vanish).” That's exactly true when every factor is the same; when the factors differ from step to step, their product decides.

Below 1 it must fade; above 1 it only might grow

Pascanu, Mikolov and Bengio proved, for networks like this one, that it is “sufficient for λ₁ < 1/γ, where λ₁ is the largest singular value of Wrec, for the vanishing gradient problem to occur”, and that λ₁ larger than 1/γ is “necessary” for exploding gradients. “For tanh we have γ = 1 while for sigmoid we have γ = 1/4.” For Siggy's one-number memory, λ₁ is just |w|: below 1 the signal must fade; above 1 it can grow, but doesn't have to.

The toy shows why. With a memory pull of 1.3 and nothing to remember, every total stays at 0 and step 1 matters more than a thousand after 28 steps. Move the first sound to 0.05 and her memory grows, tanh flattens, and after 60 steps step 1 matters less than 1 again. Hochreiter and Schmidhuber made the same point about bigger weights in 1997: “the use of larger initial weights will not help”. (With a sigmoid instead of tanh, the slope tops out at 0.25, and Toy 4.2's quarter comes back.)

Remembering versus learning

With a memory pull of 1.5 and a squeak, her memory settles at 0.859, where tanh(1.5 × h) = h, and stays there through any amount of quiet. Once settled, every step back multiplies by 1.5 × (1 − 0.859²) ≈ 0.394, so after 30 steps the signal reaching step 1 is 1 in 341 billion.

A signal is not importance. Here step 1 decides everything: a squeak ends at +0.86, a woof at −0.86. But a tiny nudge to step 1 can't flip a held memory, so the signal is tiny, and gradient descent learns from tiny nudges.

Yoshua Bengio, Patrice Simard and Paolo Frasconi called storing a bit like this “information latching”, and showed in 1994 that it's a trade-off, not bad luck: “either such a system is stable and resistant to noise or, alternatively, it is efficiently trainable by gradient descent, but not both.” A memory that holds steady sits where small nudges die out, and that includes the nudges learning needs. (It doesn't freeze all learning: the blame on the shared memory pull still gets shares from the later steps, as in Toy 8.1's green bars. What fades is the part that comes from step 1.)

How this toy simplifies

One unit, one number of memory, one sound worth remembering, no bias (a fixed nudge added every step), and an input weight (Toy 8.1's ear pull) fixed at 1. The memory pull only goes from 0 to 3; a negative pull would flip the memory's sign each step, and what decides fading is its size, |w|. With new sounds arriving at every step and many units, real networks can keep their totals near steep places and blow up for real; here, with one unit and silence, a blow-up only lasts on the knife edge. The toy measures sensitivity only: it computes no ouch (no score for being wrong) and takes no learning steps. In training, the blame for anything at step 1 travels back along this product, so when the product is tiny, learning from step 1 crawls (Toy 8.1's learning started slowly for this reason). Real networks also clip a blown-up signal to a safe size (Pascanu and colleagues, 2013; Toy 4.3), and many use gated memories instead, like the LSTM in Toy 8.4.

Where the idea comes from

The problem was worked out for recurrent networks first. Sepp Hochreiter's 1991 diploma thesis in Munich, written in German, and the 1994 paper by Bengio, Simard and Frasconi each showed why the learning signal shrinks or grows exponentially as it travels back through many steps. The deep learning textbook by Goodfellow, Bengio and Courville says the problem “was independently discovered by separate researchers”, and adds that “Repeated application of the same parameters gives rise to especially pronounced difficulties.” And as this toy shows, the hard part isn't always keeping a memory: it's learning across the gap, even when the memory lasts.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0: §8.3 “The Challenges of Training Recurrent Networks”. His first-edition teaching slides: charuaggarwal.net.
Yoshua Bengio, Patrice Simard and Paolo Frasconi, “Learning long-term dependencies with gradient descent is difficult,” IEEE Transactions on Neural Networks 5, no. 2 (1994): 157–166, doi:10.1109/72.279181.
Sepp Hochreiter, Untersuchungen zu dynamischen neuronalen Netzen, diploma thesis, Technische Universität München (1991), PDF (in German).
Razvan Pascanu, Tomas Mikolov and Yoshua Bengio, “On the difficulty of training recurrent neural networks,” ICML 2013, PMLR 28(3):1310–1318.
Sepp Hochreiter and Jürgen Schmidhuber, “Long short-term memory,” Neural Computation 9, no. 8 (1997): 1735–1780, doi:10.1162/neco.1997.9.8.1735.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §8.2.5 and §10.7, deeplearningbook.org.

Peek at the code

The unit, in 71 lines.

This is the exact code the toy runs, with no machine-learning library: the same file as Toy 8.1. run reads the tape forward; back walks it back from the end, multiplying by each step's slope × w. You don't need it to play.

Show the code
// rnn.js: one recurrent unit, reading a sequence one step at a
// time. The real code Toys 8.1 and 8.3 run. No libraries.
//
// The unit has one memory, h, a number between -1 and 1. At
// every step it uses the SAME three numbers:
//   w  memory pull: how hard the old memory pulls on the new one
//   u  ear pull:    how hard this step's sound pulls on it
//   b  mood (bias): a fixed nudge added at every step

const tanh = Math.tanh;

// tanh's slope: how much its answer moves per tiny nudge of its
// total. It's 1 at a total of 0 and flattens out on both sides.
export const slope = (z) => 1 - tanh(z) ** 2;

// Forward through time. Each step:
//   total  = w × (the memory so far) + u × (this sound) + b
//   memory = tanh(total)
// The new memory is all it carries to the next step.
export function run({ w, u, b = 0, h0 = 0 }, sounds) {
  const steps = [];
  let h = h0;
  for (const x of sounds) {
    const z = w * h + u * x + b;
    steps.push({ x, before: h, z, h: tanh(z) });
    h = tanh(z);
  }
  return steps;
}

// Backward through time: how far the LAST memory would move per
// tiny nudge at each step (a sensitivity, not a fault).
//   byMemory[t]  per nudge to the memory made at step t
//   bySound[t]   per nudge to the sound heard at step t
// Walking back from the end, each step multiplies by its own
// slope × w: the same w every time, so the factors compound.
export function back({ w, u }, steps) {
  const n = steps.length;
  const byMemory = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last memory moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    byMemory[t] = g;
    const s = slope(steps[t].z);
    bySound[t] = g * s * u;
    g = g * s * w; // hand it to the step before
  }
  return { byMemory, bySound };
}

// Learning the three numbers (backpropagation through time).
// The ouch for one sequence: (last memory - target)² / 2.
// Each step is a copy of the same unit, so each copy gets its
// own share of blame for w, u and b, and the shares ADD UP.
export function blame({ w, u, b = 0, h0 = 0 }, sounds, target) {
  const steps = run({ w, u, b, h0 }, sounds);
  const n = steps.length;
  const perCopy = new Array(n); // each copy's blame on w
  let gw = 0, gu = 0, gb = 0;
  let g = steps[n - 1].h - target; // d(ouch)/d(last memory)
  for (let t = n - 1; t >= 0; t--) {
    const dz = g * slope(steps[t].z); // d(ouch)/d(total)
    perCopy[t] = dz * steps[t].before;
    gw += perCopy[t];
    gu += dz * steps[t].x;
    gb += dz;
    g = dz * w;
  }
  const ouch = (steps[n - 1].h - target) ** 2 / 2;
  return { ouch, w: gw, u: gu, b: gb, perCopy, steps };
}

Fig. 2. rnn.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1994

Hold it, or learn it.

By the early 1990s, people had reported practical difficulties training recurrent networks on tasks where the things that mattered were far apart in time. In 1994 Yoshua Bengio, Patrice Simard and Paolo Frasconi published a paper whose title says what they found: “Learning long-term dependencies with gradient descent is difficult.”

They asked what a network needs to keep a bit of information for a long time, safe from noise, which they called “information latching”. Their answer was a trap. A memory that small disturbances can't knock over is, by the same token, one where small nudges die out on the way back, and learning by gradient descent is made of small nudges. “These results expose a trade-off between efficient learning by gradient descent and latching on information for long periods.”

Sepp Hochreiter had found the fading signal three years earlier, in his diploma thesis in Munich; the textbook calls it independently discovered. Both lines of work pointed to the same need: a memory with a road back that doesn't shrink. That road is Toy 8.4.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/forgetting/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 8.1
Remember the Last Squeak
Next · Toy 8.4 →
Gates for Remembering

Chapter 8 · Recurrent Neural Networks

8.1
Remember the Last Squeak
8.2
Guess the Next Letter
coming
8.3
The Forgetting Problem
you're here
8.4
Gates for Remembering

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# The Forgetting Problem · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/forgetting/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 8.3, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/forgetting (MIT).

## The learner's goal

Stretch a long quiet after one squeak, see how much a tiny nudge at step 1 still moves Siggy's memory at the end, and find settings that keep that signal from fading away or blowing up. Siggy (a cartoon black kitten) has one recurrent unit: each step, memory = tanh(w × old memory + 1 × sound), with the same memory pull w at every step and no bias. The tape is one sound at step 1 (from a woof at −1 to a squeak at +1) and quiet after it. "The signal reaching step 1" is d h_T / d h_1: if her memory at step 1 were nudged by a tiny amount, her memory at the end would move by this many times that amount (a sensitivity: not how important step 1 was, not a share and not a chance). Feedback from the end of a tape reaches step 1 through this number. Four missions: wash it out (w below 1, 20+ steps, under a millionth), keep it steady (30+ steps, between 1/2 and 2), blow it up (over 1,000), and keep her sure of the first sound for 30+ steps while the signal reaching step 1 is less than a thousandth.

## How to help

- Ask before telling. "Each step back multiplies by w × slope. What's the most tanh's slope can be?" works better than the answer.
- Don't hand over mission settings unless they ask outright. Hints, in order: (1) tanh's slope is at most 1 (at a total of 0), so with w below 1 every factor is below 1; a small w and a long tape wash it out (one way: w = 0.4, 20 steps); (2) steady: one way is every total at 0 (a first sound of 0) and w = 1, so every factor is exactly 1; a small first sound with w = 1 also works; (3) blow it up: the knife edge (first sound 0) with w above 1 and enough steps (w = 1.3 needs 28 steps; w = 2 needs 11); (4) remembered but out of reach: w around 1.5 holds her memory near 0.86, where tanh's slope is about 0.26, so each step back multiplies by about 0.39; 30 steps is plenty.
- The forward memory and the backward signal are different things. Her memory can hold (w > 1 settles it at a value away from 0) while the signal back to step 1 fades, because a memory that's held sits on tanh's flat part. That doesn't freeze all learning: the blame on the shared memory pull still gets shares from the later steps; what fades is the part that comes from step 1. Bengio, Simard & Frasconi (1994): a system can be "stable and resistant to noise or, alternatively, ... efficiently trainable by gradient descent, but not both".
- Pascanu, Mikolov & Bengio (2013), for tanh units: a largest singular value of the recurrent weights below 1 (here, just |w| < 1) is sufficient for the signal to vanish; above 1 is necessary for it to explode, but not sufficient. Here, with w > 1, the blow-up only lasts while the memory stays near 0: once it grows, tanh flattens and the factors drop below 1.
- This is Toy 4.2's multiplication across time instead of up a stack. The difference: a recurrent unit uses the SAME w at every step (the deep learning textbook: "Repeated application of the same parameters gives rise to especially pronounced difficulties").
- A signal is not importance. With w = 1.5, step 1 decides whether she ends at +0.86 or −0.86, yet the signal reaching it is tiny: a tiny nudge can't flip a held memory. Gradient learning runs on tiny nudges, which is why it can't learn across the gap.
- The toy measures sensitivity only, no ouch and no learning steps. In training, the blame for something at step 1 travels back along this product, so when it's tiny, learning from step 1 crawls. Fixes people use: clipping (for blow-ups), and gated memories like the LSTM (Toy 8.4).
- Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks).
- Toy words first: memory (hidden state), memory pull (recurrent weight), the signal reaching step 1 (the gradient d h_T / d h_1), fading (vanishing gradients), blowing up (exploding gradients), the flat part (saturation). The learners are often outside computer science; keep math optional.

## What the toy shows

One squeak, then a long quiet. Watch the learning signal back to step 1 fade or blow up, even while the memory holds.

### The guided tour (what Siggy says, step by step)

1. **A squeak, then quiet.** Here's my memory from Remember the Last Squeak, with a memory pull of 0.9: one squeak at step 1, then quiet. My memory fades, 0.76 after the squeak and 0.19 by step 10. Now a different question, the one learning needs: if my memory at step 1 were nudged a tiny bit, how many times that nudge would my memory at the end move? That's the signal reaching step 1, the one learning needs. After 10 steps: 0.0999, so a nudge of 0.001 at step 1 moves the end by about 0.0001.
   *Try it:* Drag the length from 10 up to 30. How much signal reaches step 1 now?
2. **Each step multiplies.** Each step, I multiply my old memory by my pull, add the sound, and squash the total with tanh, an S-shaped curve from −1 to 1 (the sketch shows it). Where the S is steep, a small change gets through; where it's flat, it barely does. So walking back from step 10 to step 1, each step multiplies the signal by my memory pull times tanh's slope at that step (steps 10 down to 2; step 1 is where the walk stops). Step 2's factor is 0.9 × 0.646 = 0.581, and every factor uses the same memory pull. The line above the sliders writes the whole multiplication out.
   *Try it:* Tap a few steps on the tape (or use the step slider) and read each one's two numbers.
3. **Never more than the pull.** tanh is steepest where its total is 0, with a slope of exactly 1, and flatter everywhere else. So on the way back, each step keeps at most my memory pull's worth. With 0.9, ten steps (nine multiplications) keep at most 0.9 × 0.9 × 0.9 ... nine times: 0.387. Under 1, the learning signal has to fade, however long the memory lasts.
   *Try it:* Try any first sound: louder, softer, a woof, even 0. Can more than that reach step 1 after ten steps?
4. **Hold on tight.** So I turned my memory pull up to 1.5, as in the last toy. Now I remember! My memory climbs to 0.86 and stays there to the end of the 20 steps. But the signal reaching step 1 is only 1 in 31 million. My memory sits out on tanh's flat part, where the slope is just 0.263, so once it has settled, each step back multiplies by 1.5 × 0.263 = 0.394.
   *Try it:* Drag the length past 30. Am I still sure of the squeak? And how much signal reaches step 1?
5. **The knife edge.** Now nothing at all at step 1: a first sound of 0. My memory stays at exactly 0 the whole way, where tanh's slope is 1, so each step back multiplies by 1.5: a tiny nudge at step 1 would be 86.5 times bigger by the end. It blew up! Not my memory, which can never leave −1 to 1: the sensitivity. And I'm balanced on a knife edge.
   *Try it:* Move the first sound to 0.05, then drag the length up to 30. What happens?
6. **Your turn.** Fading, holding, blowing up: it's all one multiplication, with the same memory pull at every step. In 1994 Yoshua Bengio, Patrice Simard and Paolo Frasconi showed it's a trade-off, not bad luck: a memory that holds steady against noise passes back so little that gradient descent finds it hard to learn across a long gap. Four missions.
   *Try it:* Change anything on the bench. The missions below tick themselves, and the tracker under the tape counts them.

### The world

**The tape:** length (2 to 60 steps), memory pull w (0 to 3), the first sound (-1 to 1; positive is a squeak, negative a woof, 0 nothing). The ear pull is 1, there's no bias, and every step after the first is quiet (0). Her memory starts at 0. She's sure when her memory is past ±0.5.
With w = 0.9 and a full squeak, the signal reaching step 1 is 0.0999 after 10 steps, 0.0105 after 30, 1 in 2,247 after 60.
Controls: the length slider, the memory pull, the first sound, and a "look at step" slider (or tap a step on the tape) that shows one step's sum, slope and w × slope. Not every control shows on every tour step.

**Missions:**
1. Washed out: With a memory pull below 1 and 20 or more steps, make the signal reaching step 1 less than a millionth.
2. Steady for 30: With 30 or more steps, keep the signal reaching step 1 between 1/2 and 2.
3. Blow it up: Make the signal reaching step 1 bigger than 1,000.
4. Remembered, but out of reach: With 30 or more steps, keep her sure of the first sound at the end (her memory past ±0.5, on the same side as the first sound), while the signal reaching step 1 is less than a thousandth.

### What the glow means

The tape runs left to right, one column per step: the first sound (a mouse for a squeak, a dog for a woof, with its loudness), then quiet steps (small circles). Under each, a box with her memory after that step (an orange bar up for squeak-ish, lilac down for woof-ish, the number under it), and arrows from each box to the next carrying the same memory pull chip. Under that, a green line of dots: the signal reaching each step from the end (how many times a tiny nudge to that step's memory would move her memory at the end), on a scale where each gridline is 1,000 times smaller than the one above (the last step is always exactly 1). A cross on the floor means exactly 0; a down-triangle means smaller than the scale shows; an up-triangle at the top means off the chart. Step 1's and the last step's sizes are written in words beside their dots. Above the controls: the signal reaching step 1 in words, her memory at the end, and the multiplication written out, step 2 to the end.

## The code the toy runs (exactly)

```js
// rnn.js: one recurrent unit, reading a sequence one step at a
// time. The real code Toys 8.1 and 8.3 run. No libraries.
//
// The unit has one memory, h, a number between -1 and 1. At
// every step it uses the SAME three numbers:
//   w  memory pull: how hard the old memory pulls on the new one
//   u  ear pull:    how hard this step's sound pulls on it
//   b  mood (bias): a fixed nudge added at every step

const tanh = Math.tanh;

// tanh's slope: how much its answer moves per tiny nudge of its
// total. It's 1 at a total of 0 and flattens out on both sides.
export const slope = (z) => 1 - tanh(z) ** 2;

// Forward through time. Each step:
//   total  = w × (the memory so far) + u × (this sound) + b
//   memory = tanh(total)
// The new memory is all it carries to the next step.
export function run({ w, u, b = 0, h0 = 0 }, sounds) {
  const steps = [];
  let h = h0;
  for (const x of sounds) {
    const z = w * h + u * x + b;
    steps.push({ x, before: h, z, h: tanh(z) });
    h = tanh(z);
  }
  return steps;
}

// Backward through time: how far the LAST memory would move per
// tiny nudge at each step (a sensitivity, not a fault).
//   byMemory[t]  per nudge to the memory made at step t
//   bySound[t]   per nudge to the sound heard at step t
// Walking back from the end, each step multiplies by its own
// slope × w: the same w every time, so the factors compound.
export function back({ w, u }, steps) {
  const n = steps.length;
  const byMemory = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last memory moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    byMemory[t] = g;
    const s = slope(steps[t].z);
    bySound[t] = g * s * u;
    g = g * s * w; // hand it to the step before
  }
  return { byMemory, bySound };
}

// Learning the three numbers (backpropagation through time).
// The ouch for one sequence: (last memory - target)² / 2.
// Each step is a copy of the same unit, so each copy gets its
// own share of blame for w, u and b, and the shares ADD UP.
export function blame({ w, u, b = 0, h0 = 0 }, sounds, target) {
  const steps = run({ w, u, b, h0 }, sounds);
  const n = steps.length;
  const perCopy = new Array(n); // each copy's blame on w
  let gw = 0, gu = 0, gb = 0;
  let g = steps[n - 1].h - target; // d(ouch)/d(last memory)
  for (let t = n - 1; t >= 0; t--) {
    const dz = g * slope(steps[t].z); // d(ouch)/d(total)
    perCopy[t] = dz * steps[t].before;
    gw += perCopy[t];
    gu += dz * steps[t].x;
    gb += dz;
    g = dz * w;
  }
  const ouch = (steps[n - 1].h - target) ** 2 / 2;
  return { ouch, w: gw, u: gu, b: gb, perCopy, steps };
}
```

## The science, briefly

- d h_T / d h_1 = ∏_{t=2..T} w · tanh′(z_t), with tanh′(z) = 1 − tanh²(z) ≤ 1 (equal to 1 only at z = 0). The scalar case of Pascanu, Mikolov & Bengio (2013), eq. 5; checked in the fact packet by finite differences.
- With |w| < 1 every factor is below 1, so the product shrinks at least as fast as w^(T−1) (the sufficient condition for vanishing in Pascanu et al., "for tanh we have γ = 1").
- A held memory: with w = 1.5, after a squeak and then quiet the memory settles at +0.859 (after a woof, −0.859; with nothing at all it stays at exactly 0): the nonzero solutions of tanh(1.5h) = h. Once settled, each step back multiplies by 1.5 × (1 − 0.859²) ≈ 0.394; the first few, while the memory is still climbing, pass a little more. 30 steps give about 2.9 × 10⁻¹² (computed).
- History: the problem was worked out for recurrent networks by Sepp Hochreiter (1991, a diploma thesis in German) and by Bengio, Simard & Frasconi (1994); "independently discovered by separate researchers" (Goodfellow et al. 2016, §10.7).
- Aggarwal's slides: "Unless the values are exactly one, the partial derivatives will either continuously increase (explode) or decrease (vanish)" (true for a repeated factor; with factors that differ, their product decides).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §8.3 "The Challenges of Training Recurrent Networks" (p. 278); first-edition slides: http://www.charuaggarwal.net/Chap7slides.pdf
- Bengio, Simard & Frasconi, "Learning long-term dependencies with gradient descent is difficult", IEEE Trans. Neural Networks 5(2) (1994) 157–166, doi:10.1109/72.279181
- Hochreiter, Untersuchungen zu dynamischen neuronalen Netzen, diploma thesis, TU München, 1991, https://people.idsia.ch/~juergen/SeppHochreiter1991ThesisAdvisorSchmidhuber.pdf
- Pascanu, Mikolov & Bengio, "On the difficulty of training recurrent neural networks", ICML 2013, PMLR 28(3):1310–1318, https://proceedings.mlr.press/v28/pascanu13.html
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.2.5 and §10.7, https://www.deeplearningbook.org
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-8-facts.md

