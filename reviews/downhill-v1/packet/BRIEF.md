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

Toy 2.3 · Aggarwal §2.6

Downhill in the Fog

Your goal: get Siggy from the paw print to her cushion in 10 steps or fewer, by choosing how big each step is.

She's lost in the fog and can only feel the slope under her paws. On the way you'll meet gradient descent, the way neural networks learn, and its one big knob: the step size.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

THE GOAL
Paw print → cushion in 10 steps or fewer.
You choose one thing: how big her steps are.

↑ gain per week (g)

400
−200
300
900

base: weight at 8 weeks (g) →

Step
0
Typical miss
370 g
Step size
0.18
Ready
Field notes
Tiny steps
Zigzag
Flew off
Just right
0 of 4
Fig. 1. The hill of guesses: each spot is one line, and lower ground misses less. her cushion (typical miss 60 g or less) · her path · the walk before · green arrow: her next step.

Step 6 of 8 · Siggy says

Too big

Bigger still and... uh oh. Every leap lands higher than the last, and I go flying off the map! On this hill there's a sharp line. Above a step size of 0.15, each zigzag grows instead of shrinking.

Press Walk and watch my typical miss climb. Then find the biggest step size where I still settle down.

Why 0.15? It's 2 divided by how sharply the hill curves across the valley. Toy 2.6, Squash the Valley, is about changing that curve.

Back
Skip to free play
Next
WALK · one step at a time, or let her go
Step
Walk
Back to the paw print
STEP SIZE · how far each step goes (the learning rate, η)
Step size
0.18

tiny steps
giant leaps

Each step is step size × slope, so steep ground makes long strides even when the step size stays the same.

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
Fig. 2. The growth chart. The orange line is the guess where Siggy stands: 450 g at 8 weeks, gaining 0 g a week. The grey ticks are its misses, one per weigh-in.
the way she'll step →
ouch
Fig. 3. The hill under her paws, sliced the way she's about to step. The orange dot is Siggy; the ring is where this step lands: lands 92% past the bottom.

Start the tour again

Try this

Paw print to cushion in 10 steps, and four field notes.

Start each walk from the paw print and pick the step size yourself with the slider beside Siggy. Her notes tick themselves under the map, and here.

Tiny steps

A walk still not on her cushion after 30 steps, and never once overshooting.

·

Zigzag

A walk turning back on herself at least 3 times without flying off.

·

Flew off

A walk leaving the map entirely.

·

Just right

A walk on her cushion in 10 steps or fewer.

·

0 of 4 field notes so far.

More to try
Set the step size to exactly 0.15 and press Walk. What does she do, and for how long?
Lift the fog and tap the map to start her far along the valley, then far across it. Which start is slower with the same step size? Why?
Find a step size that zigzags but still reaches the cushion in 10 steps. Is a little zigzag always bad?
Watch the growth chart during a fly-off. What is the line doing as the typical miss climbs?
Playing together? One of you picks a step size; the other guesses how many steps she'll need before pressing Walk.

What just happened

You tuned gradient descent.

Siggy wanted the line that fits her litter's weights best. Every possible line is a spot on the map, and how badly it misses is how high the ground is there. She couldn't see the whole hill, so she did what training does: felt the slope where she stood, stepped downhill, and repeated.

The only thing you chose was how big each step was. Too small and she crawls. Too big and she overshoots the valley floor, zigzags, or flies off for good. In between there's a window of good step sizes, and finding it is a real part of training neural networks. People call this setting the learning rate, and they tune it on every model.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a guess (a line)	w = (base, gain)	the weights (parameters)
the ouch	L(w)	the loss (here, mean squared error)
typical miss	√L	root mean squared error
the slope under her paws	∇L	the gradient
step size	η	the learning rate
one step downhill	w ← w − η∇L	a gradient descent update
the hill		the loss surface (loss landscape)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas, or the reason the fly-off line is exactly 0.15.

The rule she follows

A guess is a line, grams = base + gain × (weeks − 8). Its ouch is the average squared miss over all 36 weigh-ins. The slope has one number per weight: how fast the ouch grows when you nudge that weight.

∂L/∂base = 2 × average(miss)
∂L/∂gain = 2 × average(miss × (weeks − 8))
w ← w − η ∇L

Goodfellow, Bengio and Courville put the key fact plainly: “the gradient points directly uphill, and the negative gradient points directly downhill.” Stepping against it is called the method of steepest descent, or gradient descent.

Why 0.15? The shape of the hill

For a straight-line fit scored by squared error, the hill is a perfect bowl with the same curvature everywhere. This one curves 6.67 times more sharply across the valley (the gain direction) than along it (the base direction). Its curvatures are 2 and 13.33.

LeCun and colleagues worked out what a fixed step does on a bowl. In one direction, the ideal step is 1 ÷ curvature, which lands on the bottom in one go. Between 1× and 2× that, the walk “will oscillate around” the bottom “but will eventually converge.” Above 2×, it ends up “farther … than before. Divergence results.” With one step size for every direction, the sharpest curve sets the limit: η must stay below 2 ÷ 13.33 = 0.15. Siggy starts overshooting the valley floor above 1 ÷ 13.33 ≈ 0.075.

At exactly 0.15, each step across the valley lands exactly as far out on the other side, and she bounces back and forth for as long as you let her.

Which single step is best depends on what you mean. 1 ÷ the sharpest curve kills the zigzag fastest. Over many steps, the fastest fixed step balances the gentle and sharp directions, 2 ÷ (sum of the two curvatures), here about 0.13.

One bowl here, many dips in real networks

Our hill has exactly one bottom, so a good step size always finds it. The hills of real neural networks are not like that. They can have many dips, flat plateaus and saddle-shaped passes, and in practice training settles for “a value of f that is very low but not necessarily minimal” (Goodfellow et al.). Later toys in Chapter 4 walk on stranger ground.

The data, and why age counts from 8 weeks

Synthetic: we made up these weigh-ins for the toy, inside the ranges vets give for healthy kittens (about 90 to 110 g at birth, gaining 50 to 100 g a week in the first months). The best line is 751 g at 8 weeks, gaining 81.3 g a week, with a typical miss of 45.6 g. Run backward to birth it gives 101 g, a stand-in for birth weight rather than a measurement, since nobody weighed these kittens before 4 weeks.

We count age from 8 weeks, the litter's average age, rather than from birth. That choice changes the shape of the hill a great deal without changing the best line at all. Toy 2.6, Squash the Valley, is all about it.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Gradient-descent details are §2.6, least-squares regression §3.2.2, and the effect of very different slopes in different directions §4.3.1. (The 1st edition numbers these differently.)
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §4.3, free online.
Yann LeCun, Léon Bottou, Genevieve B. Orr and Klaus-Robert Müller, “Efficient BackProp,” in Neural Networks: Tricks of the Trade, LNCS 1524 (Springer, 1998), 9–50, doi:10.1007/3-540-49430-8_2. §5.1 is the step-size theory.
Gabriel Goh, “Why Momentum Really Works,” Distill (2017), doi:10.23915/distill.00006. A beautiful interactive look at the same bowl, and the next idea after this one.
Augustin Cauchy, “Méthode générale pour la résolution des systèmes d'équations simultanées,” Comptes rendus hebdomadaires des séances de l'Académie des sciences 25 (1847): 536–538, scan at the Internet Archive; and Claude Lemaréchal, “Cauchy and the gradient method,” Documenta Mathematica, Extra Volume ISMP (2012): 251–254, doi:10.4171/dms/6/27.
Sherry Lynn Sanderson, “Feeding Practices in Small Animals,” Merck Veterinary Manual, online; Susan Little, “Playing Mum: successful management of orphaned kittens,” Journal of Feline Medicine and Surgery 15 (2013): 201–210, doi:10.1177/1098612X13477542. Where our made-up kittens' ranges come from.

Peek at the code

The whole hill, in 42 lines.

This is the exact code the toy runs to score a guess, feel the slope and take a step, with no machine-learning library. You don't need it to play.

Show the code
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

Fig. 4. hill.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1847

It started with the orbit of a heavenly body.

In October 1847 the French mathematician Augustin Cauchy published a three-page note in the Paris Academy's weekly reports. Astronomers had to solve many equations at once, with six unknowns describing an orbit, and the usual algebra often couldn't be done at all. His idea, in his words: to find the values that make a function zero, “it will suffice to make the function decrease indefinitely, until it vanishes.” Change each unknown against its slope, take a step, and repeat.

He didn't use a fixed step size like Siggy's slider. He suggested searching along the line for the lowest point, or just taking a step small enough that the function went down. He also promised a fuller paper. Lemaréchal, reading the note in 2012, found that it “does not seem to exist,” and that Cauchy mentioned convergence only “sloppily.” Nearly 180 years later, the same idea trains neural networks.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/downhill/agents.md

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
you're here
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
# Downhill in the Fog · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/downhill/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 2.3, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/downhill (MIT).

## The learner's goal

Help Siggy, a cartoon black kitten, walk down a foggy hill to her cushion at the bottom in 10 steps or fewer, by choosing her step size (the learning rate). The hill is the "ouch" (mean squared error) of a straight line fitted to her litter's weekly weights; each spot on the map is one line. Along the way the learner meets gradient descent and finds that a step can be too small (a crawl), too big (a zigzag or a fly-off), or just right.

## How to help

- Ask before telling: "What do you think happens if she takes bigger steps?" works better than the answer.
- Don't give away the winning step sizes unless asked outright. From the paw print, 4 of the 20 slider settings get her to the cushion in 10 steps or fewer (0.1, 0.11, 0.12, 0.13).
- If they're stuck: a step size that zigzags a little is fine. Anything above 0.15 flies off, and very small ones take dozens of steps.
- The four field notes (tiny steps, zigzag, flew off, just right) only count for walks that start at the paw print with a step size the learner picked. That's deliberate: change one thing at a time.
- Use their words first: slope, step size, ouch, typical miss. Bring in gradient, learning rate, loss and mean squared error when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Gradient descent: feel the slope under your paws and take a step. How big a step?

### The guided tour (what Siggy says, step by step)

1. **A hill made of guesses.** These dots are my littermates and me, weighed every week. I want the straight line that fits our weights best. Here's the trick: every spot on this map is one line. Across is how heavy the line says we are at 8 weeks; up is how much it says we gain each week. Low ground means small misses.
   *Try it:* Tap a few spots on the map and watch the line on the growth chart change. Find somewhere high and somewhere low.
2. **Then the fog rolls in.** But down on the hill, I can't see any of that. The fog is thick. All I can feel is which way the ground tilts under my paws. So I'll do the simplest thing there is: step the way it tilts down most steeply.
   *Try it:* Press Step a few times. The fog clears only where I've walked, and the line on the chart gets better.
3. **Steep ground, long strides.** Did you see? My first steps were long and my later ones short, and I never changed my step size. Each step is the slope times my step size. On steep ground I stride; near the flat bottom I shuffle.
   *Try it:* Press Walk and let me go all the way. How many steps did it take? The counter under the map keeps score.
4. **Baby steps.** What if I'm extra careful? Tiny steps, so I never slip. I'll get there... eventually. Very eventually.
   *Try it:* Press Walk and watch the counter. Then drag the step size smaller still and walk again. That's one of my field notes, under the map.
5. **Giant leaps.** Okay, bigger steps! But now I overshoot the valley floor, land on the far slope, and bounce back. Zig, zag. The hill is much steeper across the valley than along it, so one step size is a giant leap one way and a small step the other.
   *Try it:* Press Step slowly and watch the cross-section, Fig. 3: the ring is where each step lands. Does it land past the bottom?
6. **Too big.** Bigger still and... uh oh. Every leap lands higher than the last, and I go flying off the map! On this hill there's a sharp line. Above a step size of 0.15, each zigzag grows instead of shrinking.
   *Try it:* Press Walk and watch my typical miss climb. Then find the biggest step size where I still settle down.
   *Note:* Why 0.15? It's 2 divided by how sharply the hill curves across the valley. Toy 2.6, Squash the Valley, is about changing that curve.
7. **Lift the fog.** Here's what you can see and I can't: the hill is a long oval. Steep across, gentle along. One step size has to suit both directions at once, which is why there's no perfect step size, only good ones.
   *Try it:* Lift the fog and try a few step sizes. Tap the map to start me somewhere new.
8. **Your turn.** Now get me from the paw print to my cushion in 10 steps or fewer. And fill in my field notes on the way: tiny steps, a zigzag, a fly-off, and just right.
   *Try it:* Pick a step size and press Walk. The notes under the map tick themselves. Back to the paw print starts me over.

### The world

Synthetic: we made up these weigh-ins for the toy, inside the ranges vets give for healthy kittens (about 90 to 110 g at birth, gaining 50 to 100 g a week in the first months).

Four kittens (Siggy, Pip, Moss, Juniper) weighed at 4 to 12 weeks old, 36 weigh-ins. A guess is a line: grams = base + gain × (weeks − 8). The map's two axes are the two weights: base (the line's weight at 8 weeks, in grams) and gain (grams per week). Age is counted from 8 weeks, the litter's average age, which makes the hill a tidy oval (Toy 2.6 shows why).

- The paw print, her first guess: a flat line at 450 g (base 450, gain 0).
- The best line: 751.3 g at 8 weeks, gaining 81.3 g a week (it meets birth at 100.6 g). Its typical miss (root mean squared error) is 45.6 g.
- The cushion: every line whose typical miss is 60 g or less.
- Step sizes on the slider: 0.002, 0.005, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2.
- The hill curves 6.67 times more sharply across the valley (gain) than along it (base). Fly-off line: 0.15 (2 ÷ the steepest curvature). Overshooting starts above 0.075.

Field notes: Tiny steps (still not on her cushion after 30 steps, and never once overshooting); Zigzag (turning back on herself at least 3 times without flying off); Flew off (leaving the map entirely); Just right (on her cushion in 10 steps or fewer).

What every step size does from the paw print (search.js):

| Step size | What happens |
|---|---|
| 0.002 | still walking after 300 steps |
| 0.005 | cushion in 204 steps |
| 0.01 | cushion in 102 steps |
| 0.02 | cushion in 51 steps |
| 0.03 | cushion in 34 steps |
| 0.04 | cushion in 25 steps |
| 0.05 | cushion in 20 steps |
| 0.06 | cushion in 16 steps |
| 0.07 | cushion in 14 steps |
| 0.08 | cushion in 12 steps |
| 0.09 | cushion in 11 steps |
| 0.1 | cushion in 10 steps, 1 turn back |
| 0.11 | cushion in 9 steps, 1 turn back |
| 0.12 | cushion in 8 steps, 2 turns back |
| 0.13 | cushion in 8 steps, 7 turns back |
| 0.14 | cushion in 12 steps, 11 turns back |
| 0.15 | still walking after 300 steps (bouncing across the valley) |
| 0.16 | flies off the map after 12 steps |
| 0.18 | flies off the map after 4 steps |
| 0.2 | flies off the map after 3 steps |

### What the glow means

The map: purple contour lines are levels of the ouch; the dashed orange ring is the cushion; the paw print is where the walk began; Siggy's face is where she is now (blep at the cushion, amazed when she flies off); the purple trail is her path; the green arrow is the step she's about to take; a faint dashed trail is the previous walk. Fog hides the hill except where she's walked. The growth chart shows the line for her current spot, with grey misses to each weigh-in. The cross-section shows the hill along her next step's direction and where the step lands.

## The code the toy runs (exactly)

```js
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
```

## The science, briefly

- Gradient descent: w ← w − η∇L. The gradient ∇L points uphill fastest; the negative gradient points downhill fastest (Goodfellow, Bengio & Courville, Deep Learning, §4.3).
- For this line fit, L(base, gain) = mean of (base + gain·x − y)², with x = weeks − 8. ∂L/∂base = 2·mean(miss), ∂L/∂gain = 2·mean(miss·x).
- The loss is a quadratic bowl with constant curvature (Hessian) [[2, 0], [0, 13.333]], eigenvalues 2 and 13.333. Constant-step gradient descent converges if and only if η < 2/λmax = 0.15; it overshoots the steep direction when η > 1/λmax = 0.075 (LeCun et al. 1998, §5.1).
- The best single fixed step for a quadratic bowl is 2/(λmin + λmax), which shrinks the error by (κ − 1)/(κ + 1) per step, κ = λmax/λmin (Goh 2017). LeCun's 'optimal' 1/λmax is a different sense of best.
- A straight-line fit scored by squared error has one bottom. Real neural networks' loss surfaces can have many local minima, flat regions and saddle points; gradient descent finds a good low point, not necessarily the lowest (Goodfellow et al. §4.3).
- History: Cauchy proposed stepping against the partial derivatives in 1847, to solve the equations for a heavenly body's orbit; he chose each step by a line search or 'small enough', not a fixed learning rate, and never proved it converges (Lemaréchal 2012).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.6 gradient-descent details, §3.2.2 least-squares regression, §4.3.1 the effect of gradient ratios).
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §4.3, https://www.deeplearningbook.org/contents/numerical.html
- LeCun, Bottou, Orr & Müller, Efficient BackProp, 1998, doi:10.1007/3-540-49430-8_2.
- Goh, Why Momentum Really Works, Distill 2017, doi:10.23915/distill.00006.
- Cauchy, Méthode générale pour la résolution des systèmes d'équations simultanées, Comptes rendus 25 (1847): 536–538, https://archive.org/details/comptesrendusheb25acad; Lemaréchal, Cauchy and the gradient method, Documenta Math. Extra Vol. ISMP (2012) 251–254, doi:10.4171/dms/6/27.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.3-2.4-2.6-facts.md

