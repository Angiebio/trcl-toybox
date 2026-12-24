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

Toy 2.6 · Aggarwal §2.7.2

Squash the Valley

Your goal: get Siggy from the paw print to her cushion in 3 steps or fewer. On the hill as it comes, that's impossible, so first change how you measure age.

Same kittens, same best line, but the hill's shape depends on the ruler you measure age with. On the way you'll meet feature scaling, the reason data scientists standardize their inputs before training.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

→

THE GOAL
Cushion in 3 steps or fewer.
Left: impossible. Right: squashed.

↑ gain per spread (g)

550
−110
280
940

base: weight at 8 weeks (g) →

Step
0
Typical miss
370 g
Stretch
1.0 to 1
Speed limit
1.000
Ready
Fewest steps
birth
—
spread
—
8 wk
—
both
—
Fig. 1. The hill for the ruler you've picked. her cushion (typical miss 60 g or less, the same lines on every hill) · her path · green arrow: her next step. Stretch: how much more sharply the hill curves one way than the other.

Step 6 of 7 · Siggy says

Straight downhill

On a round bowl, downhill points at the bottom from everywhere. No zigzags, no crawling along a crack. And one step size suits every direction at once, because every direction curves the same.

Tap anywhere on the map and walk me down from there. Then try a bigger step size.

Back
Skip to free play
Next
WALK · one step at a time, or let her go
Step
Walk
Back to the paw print
THE RULER · how age is measured (feature preprocessing)
Count age from 8 weeks
(centering)
Count it in spreads, not weeks
(scaling)

This hill: From 8 weeks, in spreads. A spread is 2.58 weeks here, how far ages typically sit from the average.

Nudge gain by 1 and a guess moves up to 1.55 g. Nudge base by 1 and every guess moves 1 g.

Gain is counted in grams per spread.

STEP SIZE · how far each step goes (the learning rate, η)
Step size
0.2

tiny steps
giant leaps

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
Fig. 2. The growth chart, always in weeks from birth. The orange line is the guess where Siggy stands: 450 g at birth, gaining 0 g a week. Change the ruler and watch: the line doesn't move.

Start the tour again

Try this

Paw print to cushion in 3 steps.

Pick a ruler with the two switches beside Siggy, pick a step size, and walk from the paw print. Your fewest steps on each hill are kept here and under the map.

From birth, in weeks

Age from birth, in weeks: the hill as it comes. Stretch 768 to 1.

your fewest —
goal: 3 or fewer

From birth, in spreads

Age in spreads, still counted from birth: scaling alone. Stretch 133 to 1.

your fewest —
goal: 3 or fewer

From 8 weeks, in weeks

Age from 8 weeks, in weeks: centering alone (Toy 2.3's hill). Stretch 6.7 to 1.

your fewest —
goal: 3 or fewer

From 8 weeks, in spreads

Age from 8 weeks, in spreads: centered and scaled, standardized. Stretch 1.0 to 1.

your fewest —
goal: 3 or fewer

Fewest steps so far on each hill, from the paw print.

More to try
Center without scaling. That's the hill Toy 2.3 walked on. How few steps can you manage?
On the round bowl, set the step size to 0.5 and tap anywhere on the map. Does it still take one step?
Find the speed limit on each hill: the biggest step size that doesn't fly off. Compare it with the stretch.
Flip the switches while watching the growth chart. What changes, and what never does?
Playing together? One of you flips a switch; the other predicts the new shape of the hill before looking.

What just happened

You standardized a feature.

The kittens' weights never changed, and neither did the best line through them. What changed was the ruler for age. Counted from birth in weeks, one knob was far touchier than the other and the two knobs tangled, so the hill was a long, thin, tilted valley, and a single step size had to be tiny to cross it safely. Counted from the middle of the data, in spreads, both knobs became equally touchy and stopped tangling, and the hill became a round bowl.

That's feature preprocessing. Before training, people usually shift each input to average zero and divide by its spread. It doesn't change what the best answer is; it changes how easy the walk to it is.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
count age from 8 weeks	x − x̄	mean-centering
count it in spreads	x / σ	scaling (feature normalization)
both switches on	(x − x̄) / σ	standardization (a z-score)
a spread	σ	the standard deviation
stretch	κ = λmax / λmin	the condition number
the speed limit	2 / λmax	the largest stable learning rate

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section for the reasons behind the shapes, and the numbers for all four hills.

Why the valley was thin, and why it tilted

Thin: a step in gain moves the guess for a 12-week-old twelve times as far as the same step in base, so the hill curves far more sharply in the gain direction. Tilted: counted from birth, every age is positive, so base and gain push every guess the same way and can trade off against each other. Raise one and lower the other, and the guesses in the middle of the data barely change.

LeCun and colleagues describe exactly this case. When all the inputs are positive, the weights “can only all decrease or all increase together,” and “if a weight vector must change direction it can only do so by zigzagging which is inefficient and thus very slow.” And: “a nonzero mean in the input variables creates a very large eigenvalue.” Their advice is to shift each input to average zero and scale them to similar spreads.

The four hills in numbers

A hill's stretch is its condition number: how many times more sharply it curves in its steepest direction than in its gentlest. The speed limit for a fixed step size is 2 ÷ the steepest curvature, and below it, the gentle direction shrinks by at best (κ − 1) ÷ (κ + 1) per step.

HILL	STRETCH Κ	GAIN TOUCHINESS	FEWEST STEPS
From birth, in weeks	768	up to 12 g per week	423
From birth, in spreads	133	up to 4.65 g per spread	90
From 8 weeks, in weeks	6.7	up to 4 g per week	8
From 8 weeks, in spreads	1.0	up to 1.55 g per spread	1

Measured from birth in days instead of weeks, the stretch would be about 36,723. Counted from 8 weeks and in spreads, the stretch is exactly 1 whichever unit you started from: standardized numbers don't care about units.

The same best line on every hill

Changing the ruler rewrites the knobs, not the answer: the best line is 101 g at birth plus 81.3 g a week on all four hills, and the cushion is the same set of lines too. Statisticians call plain least squares “scale equivariant”: rescale an input and the fitted predictions “remain the same” (James and colleagues). That stops being true once a fit adds a penalty for big weights, as ridge regression does, so scaling matters even more there.

With more inputs

Here there's one input plus the base, so centering and scaling make the bowl perfectly round. With several inputs that move together (say, a kitten's age and her length), scaling evens out the curves but leaves a tilt. LeCun and colleagues: it “will not make the error surface spherical, but it will possibly reduce its eccentricity.” Removing the correlations too is called whitening. Synthetic: we made up these weigh-ins for the toy, inside the ranges vets give for healthy kittens (about 90 to 110 g at birth, gaining 50 to 100 g a week in the first months).

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §2.7.2 is Feature Preprocessing; §4.3.1 is about very different slopes in different directions, and §4.5.1 returns to preprocessing for deep networks. (The 1st edition numbers these differently.)
Yann LeCun, Léon Bottou, Genevieve B. Orr and Klaus-Robert Müller, “Efficient BackProp,” in Neural Networks: Tricks of the Trade, LNCS 1524 (Springer, 1998), 9–50, doi:10.1007/3-540-49430-8_2. §4.3 (normalizing the inputs) and §5.3.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §4.3.1 on the condition number, free online.
Gabriel Goh, “Why Momentum Really Works,” Distill (2017), doi:10.23915/distill.00006.
Gareth James, Daniela Witten, Trevor Hastie and Robert Tibshirani, An Introduction to Statistical Learning (Springer, 2013), §6.2.1, doi:10.1007/978-1-4614-7138-7.

Peek at the code

The ruler, in 38 lines.

This is the exact code the toy runs to measure age with each ruler, and to rewrite a line for a new ruler without changing a single guess. The hill itself is hill.js, the same file Toy 2.3 shows. You don't need either to play.

Show the code
// measure.js: how "Squash the Valley" measures age.
// This is the real code the toy runs, shown as it is. No libraries.
// The kittens never change. Only the ruler we measure age with does.

const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;

// The spread: how far ages typically sit from the average age.
// (In the textbooks: the standard deviation.)
const spread = (xs) => {
  const m = mean(xs);
  return Math.sqrt(mean(xs.map((x) => (x - m) ** 2)));
};

// center: count age from the average age, not from birth.
// scale: count it in spreads, not in weeks.
// Both together: standardizing (each age becomes a z-score).
export function ruler(ages, { center = false, scale = false } = {}) {
  const from = center ? mean(ages) : 0;
  const unit = scale ? spread(ages) : 1;
  return {
    from,
    unit,
    measure: (age) => (age - from) / unit,
  };
}

// The same line, written for a different ruler. With age measured
// as (age - from) / unit, the line base + gain × age becomes
//   (base + gain × from) + (gain × unit) × measured age
// so every guess about every kitten stays exactly the same.
export function rewrite([base, gain], r) {
  return [base + gain * r.from, gain * r.unit];
}

// And back again, to birth and weeks.
export function unwrite([base, gain], r) {
  return [base - (gain / r.unit) * r.from, gain / r.unit];
}

Fig. 3. measure.js, imported into this page from the same file the bench uses.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/scaling/agents.md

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
coming
2.5
Check Your Homework
coming
2.6
Squash the Valley
you're here
2.7
Don't Start as Twins
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Squash the Valley · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/scaling/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 2.6, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/scaling (MIT).

## The learner's goal

Help Siggy, a cartoon black kitten, get from the paw print to her cushion at the bottom of a hill in 3 steps or fewer. The hill is the "ouch" (mean squared error) of a straight line fitted to her litter's weekly weights, and its shape depends on how age is measured. Measured from birth in weeks it's a long thin tilted valley where 3 steps is impossible; two switches, center (count age from 8 weeks) and scale (count it in spreads, standard deviations), together make it a perfectly round bowl. The lesson is feature preprocessing (standardization).

## How to help

- Ask before telling: "What do you think the hill will look like if age is measured from 8 weeks?" works better than the answer.
- Don't hand over the answer unless asked outright: both switches on, with a step size of 0.3, 0.4, 0.5, 0.6. At 0.5 she lands on the cushion in 1 step.
- A good surprise to protect: scaling alone is not enough here (the valley stays tilted), because measuring age from birth, far from the data, couples the two knobs. Let them find it.
- The tracker only counts walks from the paw print with a step size the learner picked.
- Use their words first: ruler, spread, touchy knob, stretch, speed limit. Bring in feature scaling, standardization, z-score, mean-centering, condition number and learning rate when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Feature scaling turns a long thin valley into a round bowl, and descent gets easy.

### The guided tour (what Siggy says, step by step)

1. **A long, thin valley.** Same kittens, same lines, same cushion as before. One change: I'm counting age from birth, the way you'd write it on a growth chart. And look at my hill! It's a long, thin, tilted valley.
   *Try it:* Press Walk. I drop into the valley fast... and then?
2. **Touchy knobs.** Why so thin? Nudge my gain by 1 gram a week and my guess for a 12-week-old moves 12 grams. Nudge my base by 1 gram and every guess moves just 1. One knob is far touchier than the other, so the hill is steep one way and nearly flat the other.
   *Try it:* Tap a few spots along the bottom of the valley and watch the growth chart. Do those lines fit almost equally well? What do they have in common?
3. **The speed limit.** Bigger steps, then? Across the valley the hill is so steep that bigger steps throw me right out. Here the speed limit is about 0.014: any step size above it, and each zigzag grows. Below it, the long way down takes hundreds of steps.
   *Try it:* Press Walk and watch me fly. Then try step sizes just under the limit, and count.
4. **Change the units?** Gain is touchy because age runs up to 12 weeks. So let me measure age in spreads instead: a spread is how far ages typically sit from the average, about 2.6 weeks here. That should fix it... Huh. It's better, but the valley is still long and tilted.
   *Try it:* Walk me down. Then flip 'in spreads' off and on and compare the two valleys.
5. **Count from the middle.** Here's the tilt. Counted from birth, every age is positive, so raising the base and lowering the gain cancel out in the middle of our weigh-ins: the knobs step on each other's toes. Count age from 8 weeks, the middle of the data, and they stop. Both switches on: a perfectly round bowl!
   *Try it:* Walk me down. Every step points straight at my cushion.
6. **Straight downhill.** On a round bowl, downhill points at the bottom from everywhere. No zigzags, no crawling along a crack. And one step size suits every direction at once, because every direction curves the same.
   *Try it:* Tap anywhere on the map and walk me down from there. Then try a bigger step size.
7. **Your turn.** Get me from the paw print to my cushion in 3 steps or fewer. On the hill as it comes, counted from birth, it can't be done: we checked every step size. So squash the valley first.
   *Try it:* Use the two switches and the step size, then press Walk. The tracker under the map keeps your best on each hill.

### The world

Synthetic: we made up these weigh-ins for the toy, inside the ranges vets give for healthy kittens (about 90 to 110 g at birth, gaining 50 to 100 g a week in the first months).

A guess is a line: grams = base + gain × (measured age). The four hills differ only in how age is measured; every hill has the same best line (100.6 g at birth, 81.3 g a week) and the same cushion (lines with a typical miss of 60 g or less). The paw print, a flat 450 g line, is at (450, 0) on every hill. Step sizes on the slider: 0.001, 0.002, 0.003, 0.005, 0.007, 0.01, 0.012, 0.013, 0.014, 0.02, 0.03, 0.05, 0.07, 0.1, 0.12, 0.14, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2.

| Hill (how age is measured) | Stretch (κ) | Speed limit (2/λmax) | Gain touchiness | Fewest steps from the paw print |
|---|---|---|---|---|
| From birth, in weeks | 768 | 0.0140 | up to 12.00 g per unit | 423 (at 0.013) |
| From birth, in spreads | 133 | 0.0869 | up to 4.65 g per unit | 90 (at 0.07) |
| From 8 weeks, in weeks | 6.7 | 0.1500 | up to 4.00 g per unit | 8 (at 0.12) |
| From 8 weeks, in spreads | 1.0 | 1.0000 | up to 1.55 g per unit | 1 (at 0.5) |

Only "From 8 weeks, in spreads" (standardized age) can reach the cushion in 3 steps or fewer: step sizes 0.3, 0.4, 0.5, 0.6.

### What the glow means

The map: contour lines are levels of the ouch; the dashed orange ring is the cushion (the same set of lines on every hill, so it's a thin needle on the stretched hill and a circle on the round one); the paw print is the start; Siggy's face is where she is; the green arrow is her next step; a faint dashed trail is the previous walk on the same hill. The growth chart shows the line for her current spot and never changes when the ruler does.

## The code the toy runs (exactly)

```js
// measure.js: how "Squash the Valley" measures age.
// This is the real code the toy runs, shown as it is. No libraries.
// The kittens never change. Only the ruler we measure age with does.

const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;

// The spread: how far ages typically sit from the average age.
// (In the textbooks: the standard deviation.)
const spread = (xs) => {
  const m = mean(xs);
  return Math.sqrt(mean(xs.map((x) => (x - m) ** 2)));
};

// center: count age from the average age, not from birth.
// scale: count it in spreads, not in weeks.
// Both together: standardizing (each age becomes a z-score).
export function ruler(ages, { center = false, scale = false } = {}) {
  const from = center ? mean(ages) : 0;
  const unit = scale ? spread(ages) : 1;
  return {
    from,
    unit,
    measure: (age) => (age - from) / unit,
  };
}

// The same line, written for a different ruler. With age measured
// as (age - from) / unit, the line base + gain × age becomes
//   (base + gain × from) + (gain × unit) × measured age
// so every guess about every kitten stays exactly the same.
export function rewrite([base, gain], r) {
  return [base + gain * r.from, gain * r.unit];
}

// And back again, to birth and weeks.
export function unwrite([base, gain], r) {
  return [base - (gain / r.unit) * r.from, gain / r.unit];
}
```

## The science, briefly

- Feature preprocessing (Aggarwal §2.7.2): mean-centering and scaling each input to unit variance (standardization, z-scores); whitening also removes correlations.
- For a linear least-squares fit, the loss's curvature (Hessian) is proportional to the inputs' second-moment matrix, here (2/n)[[n, Σx], [Σx, Σx²]] with an intercept. Uncentered positive ages couple base and gain (a tilted valley); a large age scale makes one direction much steeper. With one input plus an intercept, centering and scaling make the Hessian exactly 2I: a round bowl.
- LeCun et al. (1998, §4.3, §5.3): normalize inputs to mean zero and similar variances; a nonzero input mean creates a very large eigenvalue; convergence time grows with the condition number λmax/λmin.
- Gradient descent with one fixed step size converges only below 2/λmax, and then the slow direction shrinks by about (κ − 1)/(κ + 1) per step at best (Goh 2017). κ = 768 from birth vs 1 standardized.
- Scaling changes the walk, not the best line: plain least squares is scale equivariant (James et al., ISLR §6.2.1); regularized fits such as ridge are not.
- Standardizing a single input makes the bowl round here. With several correlated inputs, scaling reduces the stretch but doesn't remove it (LeCun et al.: it 'will not make the error surface spherical, but it will possibly reduce its eccentricity').

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.7.2 Feature Preprocessing, §4.3.1 the effect of gradient ratios, §4.5.1 preprocessing and initialization).
- LeCun, Bottou, Orr & Müller, Efficient BackProp, 1998, doi:10.1007/3-540-49430-8_2, §4.3 and §5.3.
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §4.3.1 (condition number), https://www.deeplearningbook.org/contents/numerical.html
- Goh, Why Momentum Really Works, Distill 2017, doi:10.23915/distill.00006.
- James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, §6.2.1 (scale equivariance of least squares).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.3-2.4-2.6-facts.md

