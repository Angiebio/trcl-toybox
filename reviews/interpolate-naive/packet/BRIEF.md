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
All toys › Chapter 6: Bumps that bend space

Toy 6.2 · about 12 minutes · Aggarwal §6.3.4

Connect the Bumps

Your goal: connect Siggy's dots with a curve made of little hills, one on each dot: wide enough to be smooth, not so wide that the sums go shaky. Then find out what to do when the dots wobble.

Start by widening the little hills until the gaps between the dots fill in. On the way you'll meet radial basis functions (the bumps), exact interpolation, ill-conditioning (sums too shaky to trust) and smoothing.

Start
Playing together? Before each move of the width slider, one of you guesses whether the gaps between dots will fill in, the other whether the weights will get shakier. Then move it, and swap.

THE GOAL
A smooth curve through every dot, built from hills.
Too narrow: a picket fence (the faint line).
Too wide: sums too shaky to trust.
Then: dots that wobble.

↑ liveliness (0 very quiet, 10 very lively)

0
5
10
midnight
6 am
noon
6 pm
midnight

time of day →

Through the dots
0
Off her real rhythm
1.483
Shakiness
6,690
Through every dot
Field notes
Picket fence
Hug the rhythm
Shaky
Smooth the wobbles
0 of 4
Your own moves count, even during the tour. The tour's own settings don't.
Fig. 1. Siggy's day (made up: synthetic). her readings · the curve · each bump times its weight · her real rhythm · where a bump sits · orange arrows: where the curve leaves the paper. "Through the dots" is the typical miss on the dots (0 means through every one); "off her real rhythm" is the typical gap from the dashed line over the whole day.

Width 3 hours, a bump on every dot. Off her real rhythm by 1.483. Shakiness 6,690.

Step 6 of 7 · Siggy says

Loosen the grip

What if my curve didn't have to pass through every dot? A leash on the weights, the same idea as in Toy 5.4, lets the curve miss each dot a little in exchange for calmer weights. Then the wobbles can partly cancel instead of being copied.

Raise the leash a notch at a time, and beat today's best curve through every dot. Then keep going past your best: can the weights get calmer while the curve gets worse? What happens to my two busy times?

Another way to loosen up: use a few bumps spread evenly instead of one on every dot (in free play, under Bumps).

Back
Skip to free play
Next
THE DOTS · what the curve has to go on
Exact readings
One day's checks
New day
day no. 28

The best a curve through every dot can do on this day: off by 0.875 (at 1.25 h wide).

BUMP WIDTH · how far each bump reaches (σ, in hours)
Width
3 h

narrow
wide

LEASH · a pull on every weight toward zero (ridge, as in Toy 5.4)
Leash
none

through every dot
calm

SHOW · on the paper

each bump × its weight
her real rhythm

10²
−10²
10⁴
−10⁴
10⁶
−10⁶
10⁸
−10⁸
weight (each faint line is 100× the last)
b1
b2
b3
b4
b5
b6
b7
b8
b9
b10
b11
b12
Fig. 2. Each bump's weight, one bar per bump, earliest in the day on the left, on a scale where each faint line is 100 times the last (so 15 and 15 million both fit). Dashed outlines: the weights before a nudge. Now the biggest is 1,898.
1
10²
10⁴
10⁶
10⁸
10¹⁰
10¹²
10¹⁴
10¹⁶
shakier → (each labeled mark is 100× the last)
shaky
I give up
Fig. 3. Shakiness (the condition number), a worst-case warning: a small slip in the dots can grow about this many times over in the weights, measured as a share of their size. Each labeled mark is 100 times the last. Now: 6,690.

Start the tour again

Try this

Four ways a curve can go, found by you.

Collect Siggy's four field notes with the controls beside the paper. They tick themselves, here and under the paper. Your own moves count, even during the tour; the tour's own settings don't.

Picket fence

Find with exact readings, a bump on every dot and no leash, a width so narrow that the curve sags below 1 between dots.

·

Hug the rhythm

Find with exact readings, a bump on every dot and no leash, a width where "off her real rhythm" (the typical gap) is under 0.1 and the fit isn't shaky.

·

Shaky

Find with exact readings, a bump on every dot and no leash, a width so wide that the shakiness passes 1,000,000.

·

Smooth the wobbles

Find on a wobbly day, a leash or a few bumps that bring the curve closer to her real rhythm than the best curve through every dot can get that day.

·

0 of 4 field notes so far.

More to try
With exact readings and "each bump × its weight" on, widen slowly from 2 to 6 hours. The weighted bumps grow taller and some flip below the floor. What has to happen for their sum to stay calm?
Press Nudge a dot at 2.5 hours, then again at 4. Which moved more, the weights or the curve?
In free play, switch Bumps to "A few, spread evenly" on the wobbly day. How few bumps can you use and still follow her two busy times?
On a wobbly day, can a curve through every dot ever beat a smoothed one? Press New day a few times and look.
With a few bumps and a very narrow width, the curve does something strange between the bumps. Why can't it reach the dots?

What just happened

You built curves out of bumps.

Every curve on the paper was the same recipe: a bell-shaped bump of height 1 on each dot, each stretched or flipped by a weight, all added up. These bells have a useful property: with one sitting on each different reading time and no leash, exactly one set of weights makes the sum pass through every dot. That's exact interpolation.

The width decided everything else. Too narrow, and each bump only covers its own dot: a picket fence. Wide enough, and the bumps overlap into a smooth curve that followed Siggy's real rhythm closely. Wider still, and neighboring bumps became so alike that the weights had to grow huge and cancel each other to keep passing through the dots. The curve stayed fairly calm while the weights screamed, which is why the toy measured how shaky they were and eventually refused to draw.

Then the dots wobbled. Passing through every dot meant copying every wobble, so Siggy loosened her grip: a leash on the weights, or fewer bumps than dots. Her curve stopped touching the dots and got closer to the truth, up to a point: too much leash flattened her busy times.

Two quirks of this recipe. It has no baseline number, so far from every bump the curve sinks toward 0 (that's the picket fence's floor). And the day runs as a strip from midnight to midnight that doesn't wrap around, so the curve's two ends don't have to meet.

ON THE BENCH	IN THE TEXTBOOKS
a bump	a radial basis function (here a Gaussian), one hidden unit of an RBF network
where it sits	its center (prototype, μ)
its width	the bandwidth σ (others write a shape parameter ε or γ)
a bump on every dot, through every dot	exact (strict) interpolation
shakiness	the condition number; very shaky is ill-conditioned
the leash	ridge (Tikhonov) regularization
a few bumps, spread evenly	fewer centers than data points, weights by least squares
off her real rhythm	the error against the true function (knowable only in a made-up world)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play.

The recipe

A bump centered at c with width σ is

φ(x) = exp(−(x − c)² / (2σ²))

which is 1 at its center and fades away on both sides. That is the Gaussian radial basis function, written the way Aggarwal writes it (his eq. 6.1, with σ the "bandwidth"). The curve is a sum of bumps, f(x) = w₁φ₁(x) + w₂φ₂(x) + … , with no extra constant. Far from every bump, it falls back toward zero, which is why narrow bumps slump to the floor between dots.

With a bump on each of the 12 dots, "pass through every dot" is 12 equations in 12 unknown weights. When the dots sit at different hours, the bell-shaped bump guarantees exactly one answer: its table of overlaps is what mathematicians call positive definite, a classical result. Charles Micchelli proved the same kind of guarantee in 1986 for a cousin of the bump, Hardy's multiquadric, settling a conjecture of Richard Franke (Rummage, the lab's history-loving gremlin, tells that story at the bottom of the page).

Other books write the same bump as exp(−(εr)²) or exp(−γr²). It's the same knob on different scales: ε² = γ = 1/(2σ²). So a small ε means a wide bump.

Why wide bumps make shaky sums

The shakiness number is the condition number of the 12 equations, a worst-case warning: a small slip in the dots, measured as a share of their size, can grow about that many times over in the weights, measured as a share of theirs. It doesn't say what any one nudge will do; it bounds the worst. A computer keeps about 16 significant digits, and a condition number of 10ⁿ can use up about n of them. With the exact readings it was 1.71 at 1 hour wide, 533 at 2.5 hours, 1.0 million at 4 hours, and 141 billion at 7 hours, where this toy refuses to draw (its limit is 100 billion).

The Nudge button tries one real slip. Lifting the 1:00 pm dot by 0.01 (about 0.5% of its height) moved the weights by up to 0.36 at 2.5 hours wide, and by up to 520 at 4 hours, while the curve moved by at most 0.01 and 0.05. Bengt Fornberg, Elisabeth Larsson and Natasha Flyer describe exactly this: as bumps flatten, the weights "become extremely large in magnitude (some positive and others negative), and a vast amount of numerical cancellation then occurs." Their point is that the curve itself is not the problem: "the only thing that was ill-conditioned was the most immediate numerical algorithm." Their 2011 method computes the same curve without the huge weights. Robert Schaback had shown that for the direct method, "the error and the condition number cannot both be kept small" (1995).

And very wide bumps aren't the end of smoothness. In one dimension, as bumps flatten, the curve heads toward the polynomial of degree 11 or less through all twelve dots (Tobin Driscoll and Bengt Fornberg proved this in 2002 for bump shapes meeting a condition; for the bell shape they observed the condition in their tests but did not prove it). That's the kind of curve Toy 5.1 called too good to be true: it passes through every dot and swings between them. Here its typical gap from her real rhythm is 0.63 between the first reading (1 am) and the last (11 pm), and 3.83 over the whole day, because in the hour before the first reading and after the last it has to guess beyond the dots (extrapolate), and swings wildly. You can watch the bumps drift toward it: a typical gap of 0.026 at 2.5 hours, 0.23 at 4, 0.94 at 6, while between the first and last dot the biggest gap from the polynomial shrinks from 2.92 to 1.96.

Passing through every dot, or not

David Broomhead and David Lowe, who drew these sums as a network in 1988, saw the trap with noisy data: a surface through every training point is possible, "However, all that this accomplishes is a fit to the noise on the training points which may oscillate wildly between the constraining "knots."" They used fewer bumps than points, with weights fitted by least squares. Christopher Bishop's textbook says the same plainly: with noisy targets "exact interpolation is undesirable because this corresponds to an over-fitted solution."

The leash is ridge again, from Toy 5.4: it adds the leash times the sum of the squared weights to the average squared miss, and the fit makes that total as small as it can. It also tames shakiness, because it can't let any weight grow without paying for it. Aggarwal notes that an RBF network's hidden layer usually has fewer units than there are training points: "always less than or equal to the number of training points."

Two honest limits. "Off her real rhythm" needs the true rhythm, which only exists because we made it up. In real work you'd choose the width, the leash or the number of bumps by checking them on readings held back from the fit (a quiz, or taking turns, which is cross-validation: Toy 5.2). And over 200 days we compared each method at its best setting chosen with that truth in hand, so the averages (0.67 against 0.88) are a best case for both.

The data

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule. The dots sit at 1:00 am, 3:00 am, 5:00 am, 7:00 am, 9:00 am, 11:00 am, 1:00 pm, 3:00 pm, 5:00 pm, 7:00 pm, 9:00 pm, 11:00 pm. "Exact readings" are her made-up rhythm itself; "one day's checks" add a bell-curve wobble with a spread of 1 point. We showed you day no. 28 of the first 30 because smoothing's win there (0.88 down to 0.67) is close to the median over 200 days.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Chapter 6, Radial Basis Function Networks; §6.3.4 Application to Interpolation. (The 1st edition numbers it 5.3.4.)
D. S. Broomhead and David Lowe, “Multivariable functional interpolation and adaptive networks,” Complex Systems 2 (1988): 321–355, free online.
Charles A. Micchelli, “Interpolation of scattered data: distance matrices and conditionally positive definite functions,” Constructive Approximation 2 (1986): 11–22, doi:10.1007/BF01893414.
Bengt Fornberg, Elisabeth Larsson and Natasha Flyer, “Stable computations with Gaussian radial basis functions,” SIAM Journal on Scientific Computing 33 (2011): 869–892, doi:10.1137/09076756X.
Tobin A. Driscoll and Bengt Fornberg, “Interpolation in the limit of increasingly flat radial basis functions,” Computers & Mathematics with Applications 43 (2002): 413–422, doi:10.1016/S0898-1221(01)00295-4.
Robert Schaback, “Error estimates and condition numbers for radial basis function interpolation,” Advances in Computational Mathematics 3 (1995): 251–264, doi:10.1007/BF02432002.
Rolland L. Hardy, “Multiquadric equations of topography and other irregular surfaces,” Journal of Geophysical Research 76 (1971): 1905–1915, doi:10.1029/JB076i008p01905; Richard Franke, A Critical Comparison of Some Methods for Interpolation of Scattered Data, Naval Postgraduate School report NPS-53-79-003 (1979), free online.
Christopher M. Bishop, Pattern Recognition and Machine Learning (Springer, 2006), §6.3 Radial Basis Function Networks.

Peek at the code

Bumps to curve, in 58 lines.

This is the exact code the toy runs to build a curve from bumps, with no machine-learning library. The matrix arithmetic underneath (a singular value decomposition) is svd.js, shared with Chapter 5's toys. You don't need it to play.

Show the code
// bumps.js: a curve built from bumps. This is the real code
// "Connect the Bumps" runs, shown as it is, with no libraries
// (svd.js beside it does the matrix arithmetic). Each bump is a
// bell shape sitting on a CENTER; the curve is a WEIGHT times
// each bump, all added up. Fitting means choosing the weights.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { solve } from "./svd.js";
import { SHAKY, NONSENSE } from "./fit.js";

// One bump: exactly 1 at its center, fading as you walk away.
// sigma is its width (Aggarwal writes it σ): how far it reaches.
export const bump = (x, center, sigma) =>
  Math.exp(-((x - center) ** 2) / (2 * sigma * sigma));

// Centers spread evenly over [lo, hi], one in the middle of
// each of k equal slices (for "a few bumps", not one per dot).
export const spaced = (k, [lo, hi]) =>
  Array.from({ length: k }, (_, j) => lo + ((j + 0.5) * (hi - lo)) / k);

// Find the weights. centers: where the bumps sit (one on every
// dot, or fewer). leash: 0 to pass through the dots exactly when
// the bumps can; more to trade closeness for calmer weights.
export function fitBumps(dots, { centers, sigma, leash = 0 }) {
  const N = dots.length, k = centers.length;
  if (!N || !k) return { ok: false, status: "empty", N, k };
  // two bumps in the same place can't be told apart
  for (let i = 0; i < k; i++) {
    for (let j = i + 1; j < k; j++) {
      if (Math.abs(centers[i] - centers[j]) < 1e-9) {
        return { ok: false, status: "twins", N, k };
      }
    }
  }
  // A has one row per dot and one column per bump: how much
  // of each bump reaches each dot
  const A = dots.map((d) => centers.map((c) => bump(d.x, c, sigma)));
  const y = dots.map((d) => d.y);
  // rankTol 1e-16: let the condition number speak for itself
  const fit = solve(A, y, { ridge: leash, rankTol: 1e-16 });
  // how shaky: how much a nudge to one dot can be magnified in
  // the weights (with a leash, of the leashed problem)
  const s = fit.s, big = s[0], small = s[k - 1] ?? 0;
  const extra = N * leash;
  const cond = Math.sqrt((big * big + extra)
    / (small * small + extra));
  if (!fit.unique || !(cond <= NONSENSE)) {
    return { ok: false, status: k > N && !leash ? "too-many"
      : "nonsense", N, k, cond };
  }
  const w = fit.w;
  const predict = (x) =>
    centers.reduce((v, c, j) => v + w[j] * bump(x, c, sigma), 0);
  // each bump times its weight, for drawing the curve's parts
  const part = (j) => (x) => w[j] * bump(x, centers[j], sigma);
  return { ok: true, status: cond > SHAKY ? "shaky" : "ok",
    predict, part, weights: w, centers, sigma, leash, cond, N, k };
}

Fig. 4. bumps.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1971–1988

It started with maps of the ground.

In 1971 Rolland Hardy published a way to draw uneven ground from heights measured at scattered points: add up simple curved shapes, each centered on a point, with weights chosen to fit the measurements. He called them multiquadrics, and he and his coworkers used them widely in surveying and mapping.

In 1979 Richard Franke, at the Naval Postgraduate School, put 29 ways of filling in between scattered points through a bake-off. His verdict: “The most impressive method in these tests is the multiquadric method of Hardy. It is consistently best or near best in terms of accuracy, and always results in visually pleasant surfaces.” And then: “Nonetheless, a certain skepticism persists because the method has no apparent mathematical basis to explain its efficacy.” Franke guessed that Hardy's equations could always be solved. In 1986 Charles Micchelli proved it.

Two years later David Broomhead and David Lowe, at the Royal Signals and Radar Establishment in Malvern, England, drew the same kind of sum as a network: one hidden unit for each center, and learning that was “equivalent to the solution of a set of linear equations.” Toy 6.1 has their network.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/interpolate/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 6.1
Bumps That Bend Space
Next · Toy 7.1 →
Siggy Remembers

Chapter 6 · Radial Basis Function Networks

6.1
Bumps That Bend Space
6.2
Connect the Bumps
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Connect the Bumps · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/interpolate/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 6.2, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/interpolate (MIT).

## The learner's goal

Siggy, a cartoon black kitten, has twelve readings of how lively she is, one every two hours (synthetic). The learner's goal: connect Siggy's dots with a curve made of little hills, one on each dot: wide enough to be smooth, not so wide that the sums go shaky. Then find out what to do when the dots wobble. Each "bump" is a bell-shaped radial basis function; a bump on every dot with weights solved so the curve passes through every dot is exact interpolation (Aggarwal §6.3.4). The toy shows how the width trades smoothness against shakiness (ill-conditioning), and why noisy data are better smoothed (a weight penalty, or fewer bumps) than passed through.

## How to help

- Ask before telling: "What happens between two dots when the bumps are much narrower than the gap?" works better than the answer.
- Don't hand over the settings. With exact readings, widths 0.25, 0.35, 0.5 hours give a picket fence; 1.5, 2, 2.5, 3 hours hug her real rhythm within 0.1 without turning shaky; from 4 hours it is shaky; from 7 hours the toy refuses to draw. On a wobbly day the toy shows the best any curve through every dot can do that day; a leash or a few bumps beat it (on all 200 days we tried).
- The four field notes count only for what the learner sets after a tour step's preset: a picket fence (exact readings, a bump on every dot, no leash, the curve sagging below 1 between dots); hugging the rhythm (same, with 'off her real rhythm', the typical gap, under 0.1 and not shaky); a shaky fit (same, shakiness past a million); and a wobbly day smoothed (a leash or a few bumps) closer to her real rhythm than the best curve through every dot can get that day.
- Common mix-ups: a bump is always a positive hill of height 1; its weight stretches or flips it, and all the weights are solved together, so a weight is not its dot's height; wide bumps make the WEIGHTS huge and cancelling while the curve itself stays fairly calm (the Nudge button shows both); the shakiness number (a condition number) is a worst-case warning about how much a small slip in the dots can grow in the weights, as a share of their size, not how wiggly the curve looks; when readings wobble, fitting every wobble can hide the rhythm, but too much smoothing erases real structure too, and in real life the width and leash would be checked on held-back readings (Toy 5.2), because 'off her real rhythm' needs a truth only a made-up world has.
- Use their words first: bumps, width, weights, shaky, leash. Bring in radial basis function, Gaussian, interpolation, condition number, ill-conditioning, ridge regularization when they're ready.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: filling in a growth chart between clinic visits. Exact measurements can be joined up; noisy ones need a smoother line.

## What the toy shows

Put a bump on every reading and connect the dots: too narrow and the curve sags between them, too wide and it turns shaky.

### The guided tour (what Siggy says, step by step)

1. **Connect the dots.** Twelve readings of how lively I am, one every two hours. These are exact: my real rhythm with no wobble at all, which only a made-up world can give you. I'll put a bump on every dot: a little hill of height 1, tallest right on its dot. Each bump gets a weight that stretches it, shrinks it or flips it upside down, and I choose all twelve weights together so that their sum, the orange curve, passes through every dot.
   *Try it:* My bumps start very narrow. Look between the dots. Then widen the bumps until the gaps fill in.
2. **Adding up the bumps.** Here's each bump times its weight: the thin purple curves. Where they overlap, they add up to the orange curve. These bell-shaped bumps have a useful property: with one sitting on each of twelve different hours, exactly one set of weights makes the sum land on every dot. The dashed green line is my real rhythm, the thing I'm trying to draw.
   *Try it:* Find a width where the orange curve hugs the dashed green line. 'Off my real rhythm', under the paper, is the typical gap between them.
3. **Too much of a good thing.** Wider bumps reach further, so neighbors overlap more and more, until they look almost like copies of each other. To still land on every dot, the weights have to get big, some up and some down, and cancel each other out. Watch the weights in Fig. 2 and my shakiness number in Fig. 3.
   *Try it:* Widen to 4 hours or more, until I say Shaky. Then press Nudge a dot: it lifts the 1 pm dot by one hundredth of a point.
   *Note:* Shakiness is a warning number (the condition number): in the worst case, a small slip in the dots can grow about that many times over in the weights, measured as a share of their size. Past a million, a computer that keeps 16 digits can lose about 6 of them. Nudge shows what one real change does.
4. **When I can't trust my own sums.** Wider still, and my curve starts drifting toward the one polynomial of degree 11 or less that passes through all twelve dots: the too-wiggly curve from Toy 5.1. The weights head into the millions. A computer keeps about 16 digits, and a fit this shaky can use most of them up, so past a point I'd rather not draw than draw nonsense.
   *Try it:* Keep widening until I refuse to draw. Then come back to a width I trust.
   *Note:* The trouble is the recipe, not the curve: mathematicians have found other ways to work out the very same curve without the huge weights.
5. **Real checks wobble.** Now one real-looking day: checks at the same twelve hours, each with that day's wobble on top of my rhythm. A bump on every dot still passes through every one of them, wobbles and all. I've worked out the best any curve through every dot can do today; it's under The dots.
   *Try it:* Try every width. How close to my real rhythm can a curve through all twelve dots get?
6. **Loosen the grip.** What if my curve didn't have to pass through every dot? A leash on the weights, the same idea as in Toy 5.4, lets the curve miss each dot a little in exchange for calmer weights. Then the wobbles can partly cancel instead of being copied.
   *Try it:* Raise the leash a notch at a time, and beat today's best curve through every dot. Then keep going past your best: can the weights get calmer while the curve gets worse? What happens to my two busy times?
   *Note:* Another way to loosen up: use a few bumps spread evenly instead of one on every dot (in free play, under Bumps).
7. **Your turn.** Four field notes: a picket fence, a curve that hugs my rhythm without getting shaky, a shaky one, and a wobbly day smoothed closer to my rhythm than any curve through every dot can get that day.
   *Try it:* Use the controls yourself. The notes under the paper tick themselves.

### The world

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule.

The same made-up rhythm as Chapter 5 (busy near dawn and dusk). Twelve dots at 1:00 am, 3:00 am, 5:00 am, 7:00 am, 9:00 am, 11:00 am, 1:00 pm, 3:00 pm, 5:00 pm, 7:00 pm, 9:00 pm, 11:00 pm: either her real rhythm exactly ("exact readings"), or one day's checks, the rhythm plus a bell-curve wobble of spread 1 (the page opens on day no. 28, chosen from the first 30 days because smoothing's win there is close to the median over 200 days; New day steps through others).

- A bump: φ(x) = exp(−(x − c)² / (2σ²)), tallest (1) at its center c, with width σ in hours. The curve is Σ wⱼ φⱼ(x), no constant term.
- A bump on every dot: twelve bumps on the twelve dots, weights solved exactly (twelve equations, twelve unknowns), through the SVD.
- A few bumps: 3 to 11 spread evenly over the day, weights by least squares.
- Leash: adds leash × |w|² to the average squared miss (ridge), stops 0.00001, 0.0001, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1.
- Width stops (hours): 0.25, 0.35, 0.5, 0.7, 1, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 10.
- Shakiness: the condition number of the system solved (with a leash, of the leashed least-squares problem): a worst-case bound on how much a small relative change in the dots can grow, relatively, in the weights. Shaky past 1,000,000; the toy refuses past 100,000,000,000.
- Nudge: lifts the 1:00 pm dot by 0.01.

Exact readings, a bump on every dot (width h: shakiness / biggest weight / off her real rhythm): 0.25: 1.00 / 7.80 / 3.675; 0.35: 1.00 / 7.80 / 3.141; 0.5: 1.00 / 7.80 / 2.194; 0.7: 1.07 / 7.60 / 0.959; 1: 1.71 / 6.51 / 0.197; 1.25: 3.29 / 5.65 / 0.126; 1.5: 7.34 / 5.18 / 0.097; 2: 52 / 5.68 / 0.054; 2.5: 533 / 16 / 0.026; 3: 6,690 / 128 / 0.041; 3.5: 87,021 / 1,389 / 0.114; 4: 1.0 million / 14,061 / 0.230; 5: 97 million / 874,266 / 0.559; 6: 4.8 billion / 30 million / 0.944; 7: refused (141 billion); 8: refused (2.7 trillion); 10: refused (390 trillion). The best is 2.5 hours (off by 0.026).

Nudge at 2.5 h: weights move by up to 0.36, the curve by at most 0.010. At 4 h: weights by up to 520, the curve by at most 0.048.

Very wide bumps head toward the polynomial of degree at most 11 through all twelve dots (off her real rhythm by 0.63 between the first and last reading, 3.83 over the whole day, because beyond the readings it extrapolates): between the first and last dot, the biggest gap from that polynomial shrinks from 2.92 at 2.5 h to 1.96 at 6 h.

The wobbly day no. 28: the best curve through every dot is off by 0.88 (width 1.25 h); the best with a leash or a few bumps is off by 0.67; 101 of the 305 leash or few-bump settings beat the best curve through every dot. Over 200 days, smoothing beat the best curve through every dot on 200; on average 0.67 against 0.88 (both chosen with the real rhythm, which only a made-up world allows).

Field notes: Picket fence (with exact readings, a bump on every dot and no leash, a width so narrow that the curve sags below 1 between dots); Hug the rhythm (with exact readings, a bump on every dot and no leash, a width where "off her real rhythm" (the typical gap) is under 0.1 and the fit isn't shaky); Shaky (with exact readings, a bump on every dot and no leash, a width so wide that the shakiness passes 1,000,000); Smooth the wobbles (on a wobbly day, a leash or a few bumps that bring the curve closer to her real rhythm than the best curve through every dot can get that day).

### What the glow means

The paper: purple dots are the readings; the orange line is the curve; thin purple curves are the separate bumps, each times its weight (the 'each bump × its weight' switch; a bump on its own is always a positive hill of height 1); the dashed green line is her real rhythm; small green marks on the floor show where bumps sit; with Nudge on, a faint lilac line is the curve from before the nudge; gray ticks show how far a smoothed curve misses each dot. Fig. 2: the weights as bars on a powers-of-ten scale (each faint line 100 times the last), with the weights from before a nudge as dashed outlines. Fig. 3: shakiness on a powers-of-ten gauge, marked where it turns shaky and where the toy gives up.

## The code the toy runs (exactly)

```js
// bumps.js: a curve built from bumps. This is the real code
// "Connect the Bumps" runs, shown as it is, with no libraries
// (svd.js beside it does the matrix arithmetic). Each bump is a
// bell shape sitting on a CENTER; the curve is a WEIGHT times
// each bump, all added up. Fitting means choosing the weights.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)

import { solve } from "./svd.js";
import { SHAKY, NONSENSE } from "./fit.js";

// One bump: exactly 1 at its center, fading as you walk away.
// sigma is its width (Aggarwal writes it σ): how far it reaches.
export const bump = (x, center, sigma) =>
  Math.exp(-((x - center) ** 2) / (2 * sigma * sigma));

// Centers spread evenly over [lo, hi], one in the middle of
// each of k equal slices (for "a few bumps", not one per dot).
export const spaced = (k, [lo, hi]) =>
  Array.from({ length: k }, (_, j) => lo + ((j + 0.5) * (hi - lo)) / k);

// Find the weights. centers: where the bumps sit (one on every
// dot, or fewer). leash: 0 to pass through the dots exactly when
// the bumps can; more to trade closeness for calmer weights.
export function fitBumps(dots, { centers, sigma, leash = 0 }) {
  const N = dots.length, k = centers.length;
  if (!N || !k) return { ok: false, status: "empty", N, k };
  // two bumps in the same place can't be told apart
  for (let i = 0; i < k; i++) {
    for (let j = i + 1; j < k; j++) {
      if (Math.abs(centers[i] - centers[j]) < 1e-9) {
        return { ok: false, status: "twins", N, k };
      }
    }
  }
  // A has one row per dot and one column per bump: how much
  // of each bump reaches each dot
  const A = dots.map((d) => centers.map((c) => bump(d.x, c, sigma)));
  const y = dots.map((d) => d.y);
  // rankTol 1e-16: let the condition number speak for itself
  const fit = solve(A, y, { ridge: leash, rankTol: 1e-16 });
  // how shaky: how much a nudge to one dot can be magnified in
  // the weights (with a leash, of the leashed problem)
  const s = fit.s, big = s[0], small = s[k - 1] ?? 0;
  const extra = N * leash;
  const cond = Math.sqrt((big * big + extra)
    / (small * small + extra));
  if (!fit.unique || !(cond <= NONSENSE)) {
    return { ok: false, status: k > N && !leash ? "too-many"
      : "nonsense", N, k, cond };
  }
  const w = fit.w;
  const predict = (x) =>
    centers.reduce((v, c, j) => v + w[j] * bump(x, c, sigma), 0);
  // each bump times its weight, for drawing the curve's parts
  const part = (j) => (x) => w[j] * bump(x, centers[j], sigma);
  return { ok: true, status: cond > SHAKY ? "shaky" : "ok",
    predict, part, weights: w, centers, sigma, leash, cond, N, k };
}
```

## The science, briefly

- Aggarwal 2nd ed. eq. 6.1 writes the Gaussian basis function as exp(−‖x − μ‖² / (2σ²)), with σ the bandwidth; §6.3.4 is 'Application to Interpolation'. Other books write exp(−(εr)²) or exp(−γr²): the same knob, with ε² = γ = 1/(2σ²), so small ε means a wide bump.
- With distinct points the Gaussian interpolation matrix is positive definite, so exactly one set of weights passes through every dot (a classical result). Micchelli (1986) proved the same kind of guarantee for Hardy's multiquadrics, settling a conjecture of Franke.
- Wide bumps: the matrix becomes very ill-conditioned and the weights 'become extremely large in magnitude (some positive and others negative), and a vast amount of numerical cancellation then occurs' (Fornberg, Larsson & Flyer 2011), who add that 'the only thing that was ill-conditioned was the most immediate numerical algorithm'. In 1-D, as bumps flatten, the interpolant tends to the lowest-degree polynomial through all the points under conditions Driscoll & Fornberg (2002) prove (for Gaussians they observed, but did not prove, the condition). Schaback (1995): for the direct method, 'the error and the condition number cannot both be kept small'.
- Noisy data: Broomhead & Lowe (1988) wrote that a surface passing exactly through every training point is possible, 'However, all that this accomplishes is a fit to the noise on the training points which may oscillate wildly between the constraining "knots."' They used fewer centers than points with least squares. Bishop (PRML §6.3): exact interpolation of noisy targets 'is undesirable because this corresponds to an over-fitted solution'. A weight penalty (ridge, Toy 5.4) is the other cure.
- History drawer: Hardy (1971) mapped irregular surfaces from scattered points with sums of multiquadrics; Franke's 1979 comparison of 29 methods found Hardy's 'consistently best or near best in terms of accuracy' while 'a certain skepticism persists because the method has no apparent mathematical basis'; Micchelli proved it always solvable (1986); Broomhead & Lowe made it a network (1988).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (Ch. 6, eq. 6.1; §6.3.4 Application to Interpolation).
- Broomhead & Lowe, Multivariable functional interpolation and adaptive networks, Complex Systems 2:321–355 (1988), https://www.complex-systems.com/abstracts/v02_i03_a05/
- Micchelli, Interpolation of scattered data, Constructive Approximation 2:11–22 (1986), doi:10.1007/BF01893414.
- Fornberg, Larsson & Flyer, Stable computations with Gaussian radial basis functions, SIAM J. Sci. Comput. 33(2):869–892 (2011), doi:10.1137/09076756X.
- Driscoll & Fornberg, Interpolation in the limit of increasingly flat radial basis functions, Comput. Math. Appl. 43:413–422 (2002), doi:10.1016/S0898-1221(01)00295-4.
- Schaback, Error estimates and condition numbers for radial basis function interpolation, Adv. Comput. Math. 3:251–264 (1995), doi:10.1007/BF02432002.
- Hardy, Multiquadric equations of topography and other irregular surfaces, J. Geophys. Res. 76(8):1905–1915 (1971), doi:10.1029/JB076i008p01905; Franke, A Critical Comparison of Some Methods for Interpolation of Scattered Data, NPS-53-79-003 (1979), https://hdl.handle.net/10945/35052
- Bishop, Pattern Recognition and Machine Learning, Springer 2006, §6.3.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.7-6.1-6.2-facts.md

