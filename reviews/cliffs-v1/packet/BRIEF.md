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

Toy 4.3 · Aggarwal §4.3.2, 4.5.6

Cliffs and Valleys

Your goal: get Siggy from the paw print on the high ground, down past a cliff, to her cushion in 8 steps or fewer, by choosing how strongly she follows the slope and how long a leash she wears.

Near a cliff the ground is so steep that one ordinary step flings her off the map. On the way you'll meet exploding steps, and gradient clipping, the leash that keeps a step's direction but caps its length.

Start
Playing together? One of you sets the learning rate; the other picks a leash and calls whether she'll be flung before you press Walk.

THE GOAL
Paw print → past the cliff → cushion in 8 steps or fewer.
You choose two things: her learning rate and her leash.
Then collect four field notes.

↑ setting 2

5
−5
−5
5

setting 1 →

Steps walked
0
Steepness here
1.62
Learning rate
0.8
Leash
10
Ready
Field notes
Flung off
Tiptoe
Short leash
Home in 8
0 of 4
They count for walks from the paw print with settings you picked.
Fig. 1. The hill seen from above: purple rings join spots with the same ouch, crowded together where the cliff is. her cushion · her path · the walk before · green arrow: her next step · dashed orange arrow: the step the slope wanted, before the leash · dotted circle: the leash's reach.

Step 6 of 7 · Siggy says

How long a leash?

Now a long leash: 10. On the cliff's face it lets a step be 0.8 × 10 = 8 long, and the map is only 10 wide. A leash that long hardly holds anything.

Press Walk. Then drag the leash shorter until I stay on the map. Then much shorter: what happens to my steps on the gentle plateau?

Back
Skip to free play
Next
WALK · one step at a time, or let her go
Step
Walk
Back to the paw print
LEARNING RATE · how strongly she follows the slope (η)
Learning rate
0.8

tiptoe
bold

Each step goes straight downhill, and its length is learning rate × steepness.

LEASH · the steepest slope she'll act on (gradient clipping)
Leash
10

off · long
short

If the slope is steeper than the leash, she keeps its direction and shrinks it to the leash's length. Longest possible step: 0.8 × 10 = 8.00.

0.1
1
10
100
step →
steepness under her paws
Fig. 2. How steep the ground was where each step started, counted in tens (each gridline is ten times the one below). The dashed line is the leash; orange dots are steps it cut. Latest: no steps yet.

Start the tour again

Try this

Past the cliff in 8 steps, and four field notes.

Get her home in 8 first. Then collect the four notes over different walks. Each walk starts at the paw print; pick the learning rate and the leash yourself with the sliders beside Siggy, and the notes tick themselves, under the map and here.

Flung off

A walk flung off the map.

·

Tiptoe

A walk reaching her cushion with no leash at all, however long it takes.

·

Short leash

A walk with a leash so short it cuts a step on gentle ground, off the cliff's face.

·

Home in 8

A walk on her cushion in 8 steps or fewer.

·

0 of 4 field notes so far.

More to try
Turn the leash off and find the boldest learning rate that still gets her home. Then add a leash and try the next one up.
With a leash of 1 or shorter, watch Fig. 2: the leash cuts steps on the plateau too. Is a short leash just a smaller learning rate in disguise?
In free play, tap a start down in the valley, right under the cliff. Can she still get flung from there?
Tap a start right at the top edge of the cliff with no leash and learning rate 0.4. Does she make it? Now try a start a little to one side.

What just happened

You put gradient descent on a leash.

Siggy follows the same rule as in Toy 2.3: step straight downhill, as far as the learning rate times the steepness. That's a fine rule on gentle ground. On a cliff's face the steepness is about 28 times bigger, so a step there can be about 28 times longer, and she's thrown far past her cushion and off the map.

You found two ways out. A tiny learning rate makes even the cliff's step short, but then every other step is tiny too. Or keep a bold learning rate and add a leash: whenever the slope is steeper than the leash, shrink it to the leash's length, keeping its direction. That's gradient clipping. The leash only has to be long enough not to slow her on gentle ground and short enough to hold her on the cliff.

Real networks have cliffs too, especially networks that feed their own output back into themselves, and people still put a leash on training: the big language model GPT-3 was trained with its slope's length capped at 1.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
steepness	‖g‖	the gradient's norm (its length)
how strongly she follows the slope	η	the learning rate
a cliff		a cliff, or a wall, in the loss surface
a step flung off the map		an exploding gradient's update
the leash	v	the clipping threshold
shrinking the slope to the leash	g ← v·g / ‖g‖	gradient clipping by norm

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas, the real cliff, or where the leash came from.

Why the cliff flings her

A gradient descent step is w ← w − η g, where g is the slope (the gradient). Its length is η × ‖g‖, the learning rate times the steepness. At the paw print ‖g‖ is 1.62; at the steepest part of the face it's about 45.5. With η = 0.8, that's a step of up to 36.4 on a map 10 wide.

Goodfellow, Bengio and Courville describe exactly this: “On the face of an extremely steep cliff structure, the gradient update step can move the parameters extremely far, usually jumping off the cliff structure altogether.” And they add the key idea behind the fix: “the gradient specifies not the optimal step size, but only the optimal direction within an infinitesimal region.”

The leash, exactly

Pascanu, Mikolov and Bengio wrote the rule in 2013 as five lines of pseudo-code, “Algorithm 1: Pseudo-code for norm clipping”:

ĝ ← ∂E/∂θ
if ‖ĝ‖ ≥ threshold then
  ĝ ← (threshold / ‖ĝ‖) ĝ
end if

Shrinking the whole slope by one positive number keeps its direction. Goodfellow and colleagues: renormalizing every parameter's slope together “has the advantage of guaranteeing that each step is still in the gradient direction”. An older version, clipping each slope separately (by value), changes the direction a little; “experiments suggest that both forms work similarly.”

It isn't free. A leash is one more setting to choose, and clipping one mini-batch's slope at a time “introduces a heuristic bias that we know empirically to be useful” (Goodfellow et al.).

Where real cliffs come from

Our hill is made up. Real cliffs come from multiplying many numbers together: when a network applies the same weight again and again, as a recurrent network does once per time step, tiny changes to that weight get multiplied many times over. Goodfellow and colleagues: “Cliff structures are most common in the cost functions for recurrent neural networks, because such models involve a multiplication of many factors, with one factor for each time step.”

4.4
5.4
Fig. 4. Not made up: the error of Pascanu, Mikolov and Bengio's one-neuron loop, recomputed here from their equation (8). Start at x = 0.5; fifty times, x ← w·σ(x) + b; the error is (σ(x) − 0.7)². Left to right is w, from 4.4 to 5.4; bottom to top is b, from −2.9 to −1.9. Purple lines join equal error; where they crowd together is the wall.

That surface is their Figure 6, which they describe as “the error surface of a single hidden unit recurrent network, highlighting the existence of high curvature walls.” They proposed that when slopes explode, the curvature does too, building a wall, and called it a hypothesis: the success of clipping “provides some indirect empirical evidence towards the validity of our hypothesis, though further investigations are required.” Their analysis is about recurrent networks.

Goodfellow and colleagues also note the cliff “can be dangerous whether we approach it from above or from below.” In Pascanu's figure the walk hits the wall from the valley floor; in this toy Siggy comes at it from above.

How long should the leash be?

Pascanu and colleagues suggest watching how steep the slope usually is: “One good heuristic for setting this threshold is to look at statistics on the average norm over a sufficiently large number of updates. In our experience values from half to ten times this average can still yield convergence, though convergence speed can be affected.” (That's the published ICML version; the arXiv preprint words it differently.) In their own experiments they used a threshold of 1.

Leashes are still standard. OpenAI's GPT-3 paper: “we clip the global norm of the gradient at 1.0” (Brown et al. 2020, Appendix B).

Tiptoeing versus a leash

A fixed learning rate has to be small enough for the steepest ground the walk will ever meet, and then it's too small for everywhere else. That's why the quickest no-leash walk here takes 20 steps and the quickest leashed one takes 4. Zhang, He, Sra and Jadbabaie (2020) made this precise for hills whose curvature grows with their slope, and proved that clipped gradient descent can “converge arbitrarily faster than gradient descent with fixed stepsize” there.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Vanishing and exploding gradients are §4.3.2, cliffs and valleys §4.3.3, gradient clipping §4.5.6. (The 1st edition numbers these differently.)
Razvan Pascanu, Tomas Mikolov and Yoshua Bengio, “On the difficulty of training recurrent neural networks,” Proceedings of the 30th ICML, PMLR 28(3) (2013): 1310–1318, proceedings page; preprint arXiv:1211.5063.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §8.2.4 “Cliffs and Exploding Gradients” and §10.11.1 “Clipping Gradients,” free online: chapter 8, chapter 10.
Tomáš Mikolov, Statistical Language Models Based on Neural Networks, PhD thesis, Brno University of Technology (2012), §3.3.2, PDF.
Jingzhao Zhang, Tianxing He, Suvrit Sra and Ali Jadbabaie, “Why Gradient Clipping Accelerates Training: A Theoretical Justification for Adaptivity,” ICLR 2020, arXiv:1905.11881.
Tom B. Brown and colleagues, “Language Models are Few-Shot Learners,” NeurIPS 2020, arXiv:2005.14165, Appendix B.

Peek at the code

The whole leash, in 38 lines.

This is the exact code the toy runs to measure the steepness, put the slope through the leash and take a step, with no machine-learning library. You don't need it to play.

Show the code
// leash.js: the leash in "Cliffs and Valleys".
// This is the real code the toy runs, shown as it is. No libraries.

// Steepness: how steep the ground is under her paws, the size of
// the slope. (In the textbooks: the length, or norm, of the
// gradient.)
export const steepness = (g) => Math.hypot(g[0], g[1]);

// The leash (gradient clipping by norm, the rule Pascanu, Mikolov
// and Bengio wrote down in 2013): if the slope is steeper than
// the leash, shrink it to the leash's length. Same direction,
// just shorter. If it's gentler, leave it alone.
export function leash(g, max) {
  const s = steepness(g);
  if (s <= max) return g;
  return [(g[0] * max) / s, (g[1] * max) / s];
}

// One step, as in Toy 2.3: straight downhill, learning rate times
// the slope, but the slope goes through the leash first. So no
// step can ever be longer than learning rate × leash.
export function step(w, g, rate, max = Infinity) {
  const s = leash(g, max);
  return [w[0] - rate * s[0], w[1] - rate * s[1]];
}

// The same step, packed for the map's walker. When the leash cuts,
// it keeps a note of how steep the ground really was.
export function leashed({ rate, max = Infinity }) {
  return {
    name: "leashed",
    init: () => ({}),
    next(w, g, state) {
      const cut = steepness(g) > max ? steepness(g) : null;
      return { w: step(w, g, rate, max), state, size: rate, note: cut };
    },
  };
}

Fig. 5. leash.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2012

Between −15 and 15.

In 2012 Tomáš Mikolov, a PhD student in Brno, was training recurrent networks to predict the next word. Now and then, he wrote in his thesis, the slopes would “explode,” growing “to such large values that the weights of the network get rewritten with meaningless values, causing the training to fail.” His fix was blunt: “I did limit maximum size of gradients of errors that get accumulated in the hidden neurons to be in a range < −15; 15 >.” Without it, he wrote, “it would not be possible to train RNN LMs successfully on large data sets.”

The next year Mikolov, Razvan Pascanu and Yoshua Bengio asked why it worked. Their answer was the cliff, and their version of the leash shrinks the slope's whole length instead of each number on its own, so the direction stays put. They were modest about it: “We regard this work as an investigation of why clipping works. In practice both variants behave similarly.”

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/cliffs/agents.md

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
coming
4.3
Cliffs and Valleys
you're here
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
# Cliffs and Valleys · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/cliffs/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.3, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/cliffs (MIT).

## The learner's goal

Get Siggy, a cartoon black kitten, from the paw print on a high plateau, down past a cliff, to her cushion in the valley in 8 steps or fewer, by choosing two things: her learning rate (how strongly she follows the slope; each step goes straight downhill with length learning rate × steepness) and a leash (gradient clipping by norm: if the slope is steeper than the leash, it's shrunk to the leash's length with its direction kept, so no step can be longer than learning rate × leash). The cliff's face is about 28 times steeper than the plateau, so an ordinary learning rate makes one step on the face enormous and she's flung off the map.

## How to help

- Ask before telling: "What do you think a step on the cliff's face will look like?" works better than the answer.
- Don't give away the winning settings unless asked outright. From the paw print, 10 of the 72 combinations get her home in 8 steps or fewer (0.6 with leash 3; 0.6 with leash 2; 0.8 with leash 3; 0.8 with leash 2; 1 with leash 3; 1 with leash 2; 1 with leash 1; 1.2 with leash 3; 1.2 with leash 2; 1.2 with leash 1). No learning rate does it without a leash.
- If they're stuck: without a leash, learning rates up to 0.4 tiptoe home (the fastest takes 20 steps) and 0.6 and up are flung off. A leash shorter than the plateau's steepness (about 1.62) cuts every step on the plateau too.
- The four field notes (flung off, tiptoe, short leash, home in 8) only count for walks from the paw print with settings the learner picked, and they take different walks. That's deliberate: change one thing at a time.
- Watch for two mix-ups. She isn't falling off the cliff: her step is learning rate × steepness, and the face is very steep. And the learning rate is a multiplier, not the step's length; the leash is what caps the length.
- The leash keeps the slope's direction and only shortens it (that's clipping by norm). Clipping each setting separately (by value) can change the direction; this toy doesn't do that.
- Use their words first: steepness, leash, learning rate. Bring in gradient, norm and gradient clipping when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

A sudden cliff flings the learner off the map; gradient clipping holds the leash.

### The guided tour (what Siggy says, step by step)

1. **A plateau, a cliff, a valley.** A new hill, seen from above. I start up on the high, nearly flat ground at the top: the plateau. Where the purple lines crowd together, the ground drops away fast. That's a cliff. My cushion is in the valley below it. Under my paws at the paw print, the ground's steepness is about 1.6.
   *Try it:* Tap a few spots: on the plateau, right where the lines crowd together, and down in the valley. Watch “Steepness here” under the map.
   *Note:* Steepness is how fast the ouch changes for a tiny step. It's a made-up hill, built to show one thing clearly.
2. **Big strides.** My learning rate is 0.8, a bold one. Up on the gentle plateau that's a brisk, happy walk. Let's see what happens at the edge.
   *Try it:* Press Step, one step at a time. The green arrow is my next step. Keep going until something surprising happens.
3. **Why so far?** I'm not falling. Every step is the same rule as before: straight downhill, learning rate × steepness. On the plateau the steepness is about 1.6. On the cliff's face it reaches about 45, some 28 times steeper. Same learning rate, so a step there can be 28 times longer: one step that starts on the face throws me way past my cushion and off the map.
   *Try it:* Press Walk, then look at Fig. 2 below the controls: how steep the ground was under each step. Find the step that started on the cliff.
   *Note:* Fig. 2 counts in tens: each gridline is ten times the one below it, so a slope of 1 and one of 40 fit on the same chart.
4. **Tiptoe?** One fix: tiptoe. With a learning rate of 0.05, even a step on the steepest part of the face is at most 0.05 × 45 ≈ 2.3 long, and that stays on the map. But up on the plateau, I'm crawling.
   *Try it:* Press Walk and watch the step counter. How many steps does tiptoeing take?
   *Note:* It takes 69 steps. A safe learning rate has to be small enough for the steepest ground I'll ever meet, and then it's too small everywhere else.
5. **A leash.** Better idea: keep my bold learning rate, and put me on a leash. Before every step I check the slope. If it's steeper than the leash, I keep its direction but shrink it to the leash's length. So no step can be longer than learning rate × leash. The dotted circle around me shows that reach. People call this gradient clipping.
   *Try it:* Press Walk. In Fig. 2, the orange dots are the steps the leash cut. Did it cut one on the cliff?
6. **How long a leash?** Now a long leash: 10. On the cliff's face it lets a step be 0.8 × 10 = 8 long, and the map is only 10 wide. A leash that long hardly holds anything.
   *Try it:* Press Walk. Then drag the leash shorter until I stay on the map. Then much shorter: what happens to my steps on the gentle plateau?
7. **Your turn.** Get me from the paw print to my cushion in 8 steps or fewer. Then, over different walks, fill in my four field notes: flung off, tiptoe, a short leash, and home in 8.
   *Try it:* Pick a learning rate and a leash yourself, then press Walk. Each walk starts at the paw print; the notes under the map tick themselves.

### The world

A made-up hill for teaching: a gentle bowl with a high plateau on one side that ends in a sudden drop, shaped like the cliffs in Goodfellow, Bengio and Courville's Fig. 8.3 and Aggarwal's slides. Each spot on the map is one pair of settings (setting 1, setting 2), like a tiny network's two weights.

- Across the cliff the ouch is a gentle bowl (curvature 0.3) around the cushion plus a smooth drop of height 30 over a width of 1 (a smoothstep, 3z² − 2z³), so the face's steepest slope is 45 and the plateau's is about 1 to 2. Along the cliff it's a gentle bowl (curvature 0.08). The cliff runs at a 15° slant. The window is −5 to 5 both ways.
- The paw print is at (-1.6, 3.6) on the plateau, where the steepness is 1.62. The cushion is every spot whose ouch is 0.05 or less, around (0.52, -1.43).
- Steepest ground on the map: about 45.5 (on the face), 28.0 times the paw print's.
- Learning rates on the slider: 0.05, 0.1, 0.2, 0.4, 0.6, 0.8, 1, 1.2. Leashes: off, 30, 10, 5, 3, 2, 1, 0.5, 0.25 (off means no leash).
- Flying off means leaving the map's window.

Field notes: Flung off (flung off the map); Tiptoe (reaching her cushion with no leash at all, however long it takes); Short leash (with a leash so short it cuts a step on gentle ground, off the cliff's face); Home in 8 (on her cushion in 8 steps or fewer).

Every learning rate with no leash, from the paw print (search.js):

| Learning rate | No leash |
|---|---|
| 0.05 | home in 69 |
| 0.1 | home in 91 |
| 0.2 | home in 38 |
| 0.4 | home in 20 |
| 0.6 | flung off at step 7 |
| 0.8 | flung off at step 5 |
| 1 | flung off at step 4 |
| 1.2 | flung off at step 4 |

With a leash: 9 of the leashed walks are still flung off (long leashes); the rest get home or tire. The fewest steps of all: 4 (learning rate 1, leash 2).

### What the glow means

The map: purple contour lines are levels of the ouch, crowded together where the cliff is; the dashed orange ring is the cushion; the paw print is where the walk began; Siggy's face is where she is now (blep at the cushion, amazed when she's flung off); the purple trail is her path, and a faint dashed trail is the walk before. The green arrow is her next step. When the leash is about to cut, a dashed orange arrow shows the step the slope wanted, pointing the same way but longer. A dotted orange circle around her is the leash's reach (learning rate × leash). Fig. 2 plots the steepness under every step on a ten-times scale, with the leash as a dashed line and the steps it cut as orange dots.

## The code the toy runs (exactly)

```js
// leash.js: the leash in "Cliffs and Valleys".
// This is the real code the toy runs, shown as it is. No libraries.

// Steepness: how steep the ground is under her paws, the size of
// the slope. (In the textbooks: the length, or norm, of the
// gradient.)
export const steepness = (g) => Math.hypot(g[0], g[1]);

// The leash (gradient clipping by norm, the rule Pascanu, Mikolov
// and Bengio wrote down in 2013): if the slope is steeper than
// the leash, shrink it to the leash's length. Same direction,
// just shorter. If it's gentler, leave it alone.
export function leash(g, max) {
  const s = steepness(g);
  if (s <= max) return g;
  return [(g[0] * max) / s, (g[1] * max) / s];
}

// One step, as in Toy 2.3: straight downhill, learning rate times
// the slope, but the slope goes through the leash first. So no
// step can ever be longer than learning rate × leash.
export function step(w, g, rate, max = Infinity) {
  const s = leash(g, max);
  return [w[0] - rate * s[0], w[1] - rate * s[1]];
}

// The same step, packed for the map's walker. When the leash cuts,
// it keeps a note of how steep the ground really was.
export function leashed({ rate, max = Infinity }) {
  return {
    name: "leashed",
    init: () => ({}),
    next(w, g, state) {
      const cut = steepness(g) > max ? steepness(g) : null;
      return { w: step(w, g, rate, max), state, size: rate, note: cut };
    },
  };
}
```

## The science, briefly

- Gradient descent: w ← w − η∇L, so each step's length is η × |∇L|. Where |∇L| is huge (a cliff), so is the step.
- Gradient clipping by norm (Pascanu, Mikolov & Bengio 2013, Algorithm 1): if ‖g‖ ≥ threshold, g ← threshold·g/‖g‖. It keeps the direction (one positive scale factor for the whole vector); Goodfellow et al. §10.11.1 note it guarantees 'each step is still in the gradient direction'. Clipping each component by value (Mikolov 2012) changes the direction but stays a descent direction, and experiments suggest both work similarly.
- Goodfellow et al. §8.2.4: on the face of an extremely steep cliff 'the gradient update step can move the parameters extremely far, usually jumping off the cliff structure altogether'; 'the gradient specifies not the optimal step size, but only the optimal direction within an infinitesimal region'. The cliff 'can be dangerous whether we approach it from above or from below'. This toy approaches from above; Pascanu et al.'s Fig. 6 and Goodfellow's Fig. 10.17 show the walk hitting the wall from below.
- Where cliffs come from: multiplying many factors together, especially in recurrent networks, where the same weight is applied at every time step (Goodfellow §8.2.4). Pascanu et al. hypothesized that when gradients explode the curvature does too, making a wall in the error surface; they call it a hypothesis with 'indirect empirical evidence', and their analysis is about recurrent networks. The page's science section draws their one-neuron loop, x ← w·σ(x) + b fifty times, error (σ(x₅₀) − 0.7)², rebuilt from their equation (8).
- Choosing the threshold: Pascanu et al. (ICML version) suggest looking at the average gradient norm; 'values from half to ten times this average can still yield convergence'. They used a threshold of 1. GPT-3 (Brown et al. 2020, Appendix B) clipped the global gradient norm at 1.0.
- Why a leash beats tiptoeing here: a fixed learning rate small enough for the steepest ground is too small everywhere else. Zhang, He, Sra & Jadbabaie (ICLR 2020) prove clipped gradient descent can converge arbitrarily faster than fixed-step gradient descent when the hill's curvature grows with its slope.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.3.2 vanishing and exploding gradients, §4.3.3 cliffs and valleys, §4.5.6 gradient clipping).
- Pascanu, Mikolov & Bengio, On the difficulty of training recurrent neural networks, ICML 2013, PMLR 28(3):1310–1318, https://proceedings.mlr.press/v28/pascanu13.html (arXiv:1211.5063).
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.2.4 and §10.11.1, https://www.deeplearningbook.org/contents/optimization.html and https://www.deeplearningbook.org/contents/rnn.html
- Mikolov, Statistical Language Models Based on Neural Networks, PhD thesis, Brno University of Technology, 2012, §3.3.2, http://www.fit.vutbr.cz/~imikolov/rnnlm/thesis.pdf
- Zhang, He, Sra & Jadbabaie, Why Gradient Clipping Accelerates Training, ICLR 2020, arXiv:1905.11881.
- Brown et al., Language Models are Few-Shot Learners, NeurIPS 2020, arXiv:2005.14165, Appendix B.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.3-4.6-4.7-facts.md

