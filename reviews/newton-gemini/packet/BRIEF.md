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

Toy 4.7 · about 12 minutes · Aggarwal §4.6

Newton's Shortcut

Your goal: race two Siggies down a hill, one who feels only the slope and one who also feels how the ground curves: find where the curve-reader gets home in one leap, the two places her shortcut goes wrong, and how big the curve gets for a big network.

The curve-reader turns the ground's bend into numbers and leaps. You'll meet a saddle-shaped spot that fools her, and see why big networks don't use her shortcut as it is.

Start
Playing together? Before each walk, one of you guesses where Siggy will end up and the other guesses GD. Closest wins the next tap.

In the textbook: Newton's method · the Hessian · saddle points

THE GOAL
Three hills, two walkers.
Find one leap home, a wrong turn, an overshoot, and a curve too big to store.

↑ gain per week (g)

400
−200
GD
300
900

base: weight at 8 weeks (g) →

Steps
0
Siggy: slope and curve
ready
GD: slope only
ready (learning rate 0.12)
Ready
Field notes
One leap
Wrong way
Overshoot
Too big
0 of 4
Walks count from starts you tap yourself.
Fig. 1. The hill from above: each spot is a pair of settings, and the height is the ouch (darker is higher). Home means inside the orange ring. the cushion (an orange ring) · Siggy's face: Newton, reading slope and curve · GD: plain steps, learning rate 0.12 on this hill · on the double dip, a green band marks where, going up or down the map, the ground curves down like a dome. The real hill of Toy 2.3: how badly a straight line fits Siggy's litter's (synthetic) weigh-ins, a true bowl.

Step 6 of 7 · Siggy says

How big is the curve?

On this map the slope is 2 numbers and the curve is 4: one for each pair of settings. A network with a million settings has a million slope numbers and a million million curve numbers. Plain Newton, done directly, stores that whole table and solves with it, at every step.

Slide the dial. At what size would the curve stop fitting on a one-terabyte drive?

Back
Skip to free play
Next
HOW BIG IS THE CURVE? · one number for every pair of settings
Settings
2
THE SLOPE	2 numbers (8 bytes)
THE CURVE	4 numbers (16 bytes)
STORING THE CURVE	fits on one drive
USING IT ONCE	8 multiplications

2 is this map. A rough estimate for storing the whole table (4 bytes a number) and solving with it directly: about settings³ arithmetic steps, for every single leap. Doubling the settings means four times the storage and about eight times the work.

Start the tour again

Try this

Four field notes, from starts you choose.

Pick a hill with the buttons beside Siggy, tap the map to choose where both walkers start, and press Walk. The dial note needs your own drag. The notes tick themselves, under the map and here.

One leap

A walk on the kittens' bowl, from a start you tapped, where Newton reaches the cushion in one step.

·

Wrong way

A walk on the double dip, from a start you tapped, where Newton stops on the pass between the dips while plain steps reach a dip.

·

Overshoot

A walk on the soft valley, from a start you tapped, where Newton leaps clean off the map.

·

Too big

Turn the dial yourself to a size whose curve wouldn't fit on a one-terabyte drive.

·

0 of 4 field notes so far. Tap the map to choose a start: the walks count from starts you choose.

More to try
On the double dip, tap a start exactly on the middle line (setting 2 = 0). Where does GD end up? Why? (Hint: which way is downhill there?)
On the soft valley, tap a start at about 1.0 in setting 1, then 1.2. What changes between them?
Turn on saddle-free and tap starts near the green band's edge. Does it always find a dip?
On the kittens' bowl, tap the farthest corner of the map. Still one leap?

What just happened

You used the curve, and found its limits.

GD knows which way is downhill but not how far to go, so it needs a learning rate and many steps. Siggy also read how the slope changes, the curve, and from slope plus curve she sketched the ground near her paws as a bowl and leapt to its flat point. The kittens' hill curves exactly the same everywhere, so her sketch was right for the whole hill: one leap. (We count leaps, not work: each of Siggy's leaps costs far more arithmetic than a GD step.)

Where the curve changes from place to place, the sketch can mislead. On the soft valley, far out, the ground barely curves, so her sketched bowl was huge and she overshot. On the double dip, near the pass, the ground curves down from bottom to top, so her sketch was a pass, and its flat point was the top of the real pass: her jumping rule heads for flat ground without checking whether it's a bottom. And for a big network, the curve is a table with one number for every pair of settings: a million settings means a million million numbers, rebuilt at every step. That's why big networks train with slope-only methods, or with clever ways to use a little of the curve at a time.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the slope	∇L	the gradient
the curve: how the slope changes	H	the Hessian (second derivatives)
Siggy's leap	w ← w − H⁻¹∇L	a Newton step
the pass between two dips		a saddle point
a curve that bends down		negative curvature (a negative eigenvalue of H)
the saddle-free switch	|H|	saddle-free Newton

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section for the formulas, the saddle points, or the cost.

Newton's step, exactly

Near any spot w, the ouch looks like a bowl: L(w + d) ≈ L(w) + ∇L·d + ½ dᵀ H d, where H is the Hessian, the table of second derivatives. Setting this guess's slope to zero gives the step d = −H⁻¹∇L. Goodfellow, Bengio and Courville: “When f is a positive definite quadratic function, Newton's method consists of applying equation 4.12 once to jump to the minimum of the function directly.” There's no learning rate; the curve sets the length.

Newton's sketch is local: it's built from the slope and curve at one spot. The kittens' hill (a straight line scored by squared error) is exactly a bowl, with the same curve everywhere, so the sketch is exact and one Newton step lands on the best line, the same answer as solving the “normal equations” statisticians use. GD needs a learning rate, and from the paw print its good one (0.12) takes 8 steps.

The soft valley's line

The soft valley is log cosh(x) + log cosh(y). Along setting 1, its slope is tanh(x) and its curve is 1 ÷ cosh²(x), so Newton's step takes x to x − sinh(2x) ÷ 2, always to the other side of the middle. It lands closer to the middle only when sinh(2|x|) < 4|x|, that is when |x| < 1.0887; exactly there she bounces between two spots forever, and farther out every leap lands farther away than the last. Setting 2 works the same way. We checked all 81 starts on a grid: Newton went home from exactly the ones inside that square.

Saddle points, and why they matter more in big networks

Newton's method looks for a spot where the slope is zero. “Gradient descent is designed to move ‘downhill’ and is not explicitly designed to seek a critical point. Newton's method, however, is designed to solve for a point where the gradient is zero. Without appropriate modification, it can jump to a saddle point” (Goodfellow et al.). And: “If the eigenvalues of the Hessian are not all positive, for example, near a saddle point, then Newton's method can actually cause updates to move in the wrong direction.”

Gradient descent, by contrast, “is not attracted to saddle points unless the gradient points toward them” (Goodfellow et al.). That happens on the double dip's middle line: there the downhill direction points straight at the pass, with no sideways push into either dip (try it).

Dauphin and colleagues (2014) argued, from theory about random high-dimensional surfaces and from measurements on small networks (trained on 10 × 10 shrunken images), that in big networks saddle points far outnumber bad dips, so this weakness matters. Their fix rescales each direction by the curve's size and keeps the slope's sign, “thereby turning saddle points into repellers, not attractors.” The exact version is “intractable in a high dimensional problem,” so they used a small piece of the curve at a time. On our double dip the switch finds a dip from 30 of 40 band starts: its step always points downhill, but near the band's edges the ground barely curves and the leap goes much too far, landing higher than it started. Exactly on the pass there's no slope at all, so it can't start. Dauphin and colleagues added damping in their experiments for reasons like these.

What the curve costs

A model with d settings has a curve table of d × d numbers, and solving with it takes about d³ arithmetic steps. Goodfellow and colleagues: “Newton's method would require the inversion of a k × k matrix—with computational complexity of O(k³). Also, since the parameters will change with every update, the inverse Hessian has to be computed at every training iteration. As a consequence, only networks with a very small number of parameters can be practically trained via Newton's method.”

The numbers on the dial are rough estimates for that direct way, at 4 bytes a number. Half a million settings fill exactly one terabyte, so a million, the first stop on the dial past it, means 1 trillion curve numbers, 4 TB, rebuilt every step. GPT-3, with 175 billion settings (Brown et al. 2020), would need about 3.06 × 10²² numbers: 123 ZB.

That doesn't mean curvature is useless for big networks. Multiplying the curve by one direction costs about as much as one slope (Pearlmutter 1994), without ever building the table, and methods built on that (Hessian-free optimization, Martens 2010), on running estimates (BFGS and L-BFGS), or on curvature approximations by layer (K-FAC) use some of the curve's information. Aggarwal's §4.7 covers the fast approximations.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0: §4.6 the Newton method, §4.6.1 in the quadratic bowl, §4.6.2 in a non-quadratic function, §4.6.3 the saddle-point problem, §4.7 fast approximations.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §4.3.1, §8.2.3 and §8.6.1, free online: chapter 4, chapter 8.
Yann Dauphin, Razvan Pascanu, Caglar Gulcehre, Kyunghyun Cho, Surya Ganguli and Yoshua Bengio, “Identifying and attacking the saddle point problem in high-dimensional non-convex optimization,” NeurIPS 2014, arXiv:1406.2572.
Barak A. Pearlmutter, “Fast Exact Multiplication by the Hessian,” Neural Computation 6(1) (1994): 147–160, doi:10.1162/neco.1994.6.1.147. James Martens, “Deep learning via Hessian-free optimization,” ICML 2010.
Tjalling J. Ypma, “Historical Development of the Newton–Raphson Method,” SIAM Review 37(4) (1995): 531–551, doi:10.1137/1037125; Peter Deuflhard, “A Short History of Newton's Method,” Documenta Mathematica, Extra Volume ISMP (2012): 25–30, doi:10.4171/dms/6/7.
Tom B. Brown and colleagues, “Language Models are Few-Shot Learners,” NeurIPS 2020, arXiv:2005.14165 (GPT-3's 175 billion parameters).

Peek at the code

The whole shortcut, in 56 lines.

This is the exact code the toy runs for Siggy's leap, and for the saddle-free switch, with no machine-learning library. On a two-setting map the curve is four numbers, and solving with it is two little equations. You don't need it to play.

Show the code
// newton.js: the shortcut in "Newton's Shortcut".
// This is the real code the toy runs, shown as it is. No libraries.
//
// The curve under her paws is four numbers, [[a, b], [b, c]] (in
// the textbooks, the Hessian). a: how fast the slope along setting
// 1 changes when you nudge setting 1. c: the same for setting 2.
// b: how a nudge to one setting changes the slope along the other.

// Solve  curve × d = slope  for the step d: two equations, two
// unknowns. "Which step would undo this slope, if the curve under
// my paws stayed exactly the same all the way?"
export function solve([[a, b], [, c]], [g1, g2]) {
  const det = a * c - b * b;
  return [(c * g1 - b * g2) / det, (a * g2 - b * g1) / det];
}

// Newton's step: fit a bowl to the slope and the curve right here,
// then jump to where that bowl's slope is zero. On a true bowl
// that's the bottom. If the ground curves down in some direction,
// the "bowl" is really a pass or a dome, and its flat point is the
// top of the pass. No learning rate anywhere.
export function newtonStep(w, g, curve) {
  const d = solve(curve, g);
  return [w[0] - d[0], w[1] - d[1]];
}

// The saddle-free version (Dauphin and colleagues, 2014): wherever
// the ground curves down, pretend it curves up just as sharply, so
// the step always points downhill. Split the curve into its two
// main directions, make both curvatures positive, put it back.
export function flipDown([[a, b], [, c]]) {
  const mid = (a + c) / 2, half = Math.hypot((a - c) / 2, b);
  const big = Math.abs(mid + half), small = Math.abs(mid - half);
  const t = Math.atan2(2 * b, a - c) / 2; // the first main direction
  const co = Math.cos(t), si = Math.sin(t);
  const ab = (big - small) * co * si;
  return [[big * co * co + small * si * si, ab],
    [ab, big * si * si + small * co * co]];
}

// Packed for the map's walker: hill.curve(w) reads the curve. If
// the curve has no bend at all in some direction (det is 0), there
// is no single flat point to jump to: stay put, and say so.
export function newton({ saddleFree = false } = {}) {
  return {
    name: saddleFree ? "saddle-free" : "newton",
    init: () => ({}),
    next(w, g, state, t, hill) {
      const c = saddleFree ? flipDown(hill.curve(w)) : hill.curve(w);
      const [[a, b], [, d]] = c;
      const flat = Math.abs(a * d - b * b) < 1e-12;
      if (flat) return { w, state, note: "flat" };
      return { w: newtonStep(w, g, c), state };
    },
  };
}

Fig. 3. newton.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1669 to 1740

Newton's method, by three people.

Isaac Newton wrote down the first version around 1669, in a tract that wasn't published until 1711. The historian Tjalling Ypma, who read the originals, says it was “given only in the context of solving a polynomial equation,” and “No calculus is used in the presentation”: Newton rewrote the polynomial again and again, by hand. In 1690 Joseph Raphson made it an iteration you simply repeat, still with algebra. Then in 1740 Thomas Simpson wrote it with calculus, for any equation, and for two equations in two unknowns, which is the version Siggy uses, two settings at a time. Three years before that, in 1737, he had given what Ypma calls maybe the first example of finding the maximum of a function of several variables by setting its slope to zero.

Simpson's name mostly fell away. Ypma thinks the likely culprit is an influential 1831 book by Joseph Fourier, which named the method after Newton alone and never mentioned Raphson or Simpson. His suggestion: call it the Newton–Raphson–Simpson method.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/newton/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 4.6
The Optimizer Race
Next · Toy 4.8 →
Keep It Steady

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
4.6
The Optimizer Race
4.7
Newton's Shortcut
you're here
4.8
Keep It Steady

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Newton's Shortcut · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/newton/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.7, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/newton (MIT).

## The learner's goal

Two walkers start from the same spot: Siggy, a cartoon black kitten, uses Newton's method (she reads the slope and the curve of the ground, the Hessian, fits a bowl and jumps to its flat point, with no learning rate), and GD uses plain gradient descent (slope only, with a good fixed learning rate per hill). The learner collects four field notes, each from a start she taps: Newton reaching the cushion in one step on a true bowl (the kittens' line-fit hill from Toy 2.3); Newton stopping on the pass (a saddle point) of a double dip while GD reaches a dip; Newton overshooting off the map on a soft valley where the ground barely curves far out; and the curvature dial set to a model size whose curvature table won't fit on a one-terabyte drive.

## How to help

- Ask before telling: "What do you think Newton will do where the ground curves like a dome?" works better than the answer.
- The key idea: gradient descent uses the slope and a learning rate; Newton's method also uses the curve to sketch the ground near where it stands as a bowl, and jumps to the sketch's flat point. Where the curve is the same everywhere (the kittens' line-fit hill), the sketch is exact and one step lands on the bottom; where the curve changes, the sketch can mislead. The curve does tell a bottom from a pass; Newton's jumping rule just doesn't check. Steps here are counted, not work: a Newton step costs much more.
- Hints if stuck: on the kittens' bowl any start works (81 of 81 starts we tried land in one step). On the double dip, start a little above or below the middle line (setting 2 around ±0.25), not exactly on it: on the middle line the downhill direction points at the pass, so GD ends there too and the note won't tick. On the soft valley, start farther than about 1.09 from the middle in either setting. On the dial, 500,000 settings fill exactly one terabyte; a million is the first stop past it.
- Watch for 'Newton always goes downhill' and 'Newton finds the minimum'. Newton finds a point where the slope is zero: a bottom, a pass (saddle) or a peak. Goodfellow et al.: 'Without appropriate modification, it can jump to a saddle point.'
- Watch for 'big networks can't use curvature at all'. They can't afford the full curvature table (d² numbers, about d³ work to solve), but there are cheap ways to use pieces of it: a Hessian-vector product costs about as much as one gradient (Pearlmutter 1994), which powers Hessian-free optimization and other approximations (Aggarwal §4.7).
- The saddle-free switch is Dauphin et al.'s idea (2014): use the absolute values of the curvatures. Its step points downhill, but a long leap can still land higher (near the band's edges, where the ground barely curves), and exactly on the pass there's no slope, so it can't start. Dauphin et al. used damping in practice.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Use the curve of the hill, not just its slope, and watch saddle points play tricks.

### The guided tour (what Siggy says, step by step)

1. **Slope, and curve.** This is the kittens' hill from Toy 2.3. Each spot is one guess at a straight line through my litter's weigh-ins: left to right is the line's weight at 8 weeks, bottom to top its weekly gain, and darker means bigger misses. My cushion, the orange ring, holds the best lines. GD, the lettered walker, is plain gradient descent: it feels only the slope and steps downhill. I'll also feel how the slope changes as I move, the curve of the ground. From slope and curve I sketch the ground near my paws as a bowl, and jump to where my sketch is flat. That's Newton's method.
   *Try it:* Press Step once. Watch where each of us lands.
2. **One leap.** One step, and I'm on my cushion, at the very best line. GD, with a good learning rate (0.12), takes 8 steps. No learning rate for me at all: the curve tells me how far to go.
   *Try it:* Tap a new start anywhere on the map and press Step. Does one leap work from everywhere?
   *Note:* Fig. 2 slices the hill along my leap: the real ground (purple) and the bowl I sketched (green, dashed). Here they're the same curve everywhere, because a straight-line fit scored by squared error curves exactly the same everywhere: my sketch from one spot is right for the whole hill. It's the answer statisticians get by solving for the best line directly.
3. **A soft valley.** A new hill, still one single valley: a bowl near the bottom, but nearly straight farther out. My sketch only knows the ground near my paws. What do you think happens when I sketch from out here? (After the walk:) Out at the paw print the ground barely curves, so the bowl I sketched was enormous, with its bottom far, far away. I leapt way past the real one.
   *Try it:* Guess, then press Step. Then tap a start closer to the middle and try again.
   *Note:* On this hill Newton heads home from anywhere within about 1.09 of the middle in both settings, and overshoots from farther out. GD, feeling only the slope, gets home from all of them.
4. **Two dips and a pass.** Two dips with a pass between them, and we both start just above the middle. Point to where you think each of us will end up. (After the walk:) GD slid down into a dip, inside the orange ring at step 5. I went straight for the pass and stopped there. From the pass, walking left or right is uphill, but walking up or down the map is downhill, and my curve knew that. My jumping rule just doesn't check: it jumps to wherever my sketch is flat, and a pass is flat.
   *Try it:* Guess, then press Walk. Then look at Fig. 2: along my first leap, the bowl I sketched is upside down, and I jumped to its top.
5. **The shaded band.** In the shaded band, going up or down the map, the ground curves down like a dome: those are the shoulders of the pass. Start me in the middle of the band, a little off the middle line, and Newton takes me to the pass. Start me well outside it and I find a dip. Dauphin and colleagues' fix: wherever the ground curves down, pretend it curves up just as much. Then my step at least points downhill.
   *Try it:* Turn on the saddle-free version and press Walk from the paw print. Then tap a start near the band's edge and try it again.
   *Note:* Pointing downhill isn't landing downhill: near the band's edges the ground barely curves, so even the saddle-free leap can go much too far. From 40 starts in the band, it reached a dip from 30. And exactly on the pass there's no slope at all, so it can't start.
6. **How big is the curve?** On this map the slope is 2 numbers and the curve is 4: one for each pair of settings. A network with a million settings has a million slope numbers and a million million curve numbers. Plain Newton, done directly, stores that whole table and solves with it, at every step.
   *Try it:* Slide the dial. At what size would the curve stop fitting on a one-terabyte drive?
7. **Your turn.** Fill in my four field notes, each from a start you choose: one leap on the kittens' bowl, the wrong way on the double dip, an overshoot on the soft valley, and a size on the dial whose curve is too big to store.
   *Try it:* Pick a hill, tap the map to choose my start, then press Walk. The notes under the map tick themselves.

### The world

Three hills. Each spot on a map is one pair of settings; the height is the ouch (the loss).
- The kittens' bowl: The real hill of Toy 2.3: how badly a straight line fits Siggy's litter's (synthetic) weigh-ins, a true bowl. Paw print (450, 0); GD's learning rate there: 0.12.
- Double dip: A made-up hill for teaching: two dips with a pass between them, x² + (y² − 1)². Paw print (0.4, 0.4); GD's learning rate there: 0.1.
- Soft valley: A made-up hill for teaching: log cosh(x) + log cosh(y), curved like a bowl near the bottom and nearly straight far from it. Paw print (1.6, 0.6); GD's learning rate there: 1.

From each paw print (search.js):
- The kittens' bowl: Newton home in 1; GD home in 8; saddle-free Newton home in 1.
- Double dip: Newton stops at (0.00, 0.00), the pass; GD home in 5; saddle-free Newton home in 1.
- Soft valley: Newton flies off at step 1; GD home in 2; saddle-free Newton flies off at step 1.

Across starts: on the kittens' bowl Newton lands in one step from all 81 starts tried. On the soft valley Newton heads home exactly when both |x| and |y| are below 1.0887 (where sinh(2x) = 4x; checked on 81 of 81 starts), and GD gets home from all 81. On the double dip, from 40 starts in the middle of the dome band (|y| ≤ 0.35, y ≠ 0) Newton stops on the pass every time and GD reaches a dip every time; from 54 starts outside the band (|y| > 0.6) Newton reaches a dip every time; saddle-free Newton reaches a dip from 30 of the 40 band starts and leaps off from the rest. A walk counts as stopped when its last step is shorter than 1e-9.

The dial (4 bytes per number): 2 settings: curve 4 numbers, 16 bytes, roughly 8 multiplications; 100 settings: curve 10,000 numbers, 40 KB, roughly 1 million multiplications; 10,000 settings: curve 100 million numbers, 400 MB, roughly 1 trillion multiplications; 1 million settings: curve 1 trillion numbers, 4 TB, roughly 10¹⁸ multiplications; 100 million settings: curve about 10¹⁶ numbers, 40 PB, roughly 10²⁴ multiplications; 1 billion settings: curve about 10¹⁸ numbers, 4 EB, roughly 10²⁷ multiplications; 175 billion settings: curve about 3.06 × 10²² numbers, 123 ZB, roughly 5.36 × 10³³ multiplications. The first size whose curve exceeds 1 TB: 1 million.

Field notes: One leap (a walk A walk on the kittens' bowl, from a start you tapped, where Newton reaches the cushion in one step.); Wrong way (a walk A walk on the double dip, from a start you tapped, where Newton stops on the pass between the dips while plain steps reach a dip.); Overshoot (a walk A walk on the soft valley, from a start you tapped, where Newton leaps clean off the map.); Too big (a walk Turn the dial yourself to a size whose curve wouldn't fit on a one-terabyte drive.).

### What the glow means

The map: purple contour lines are levels of the ouch; the orange ring is the cushion; the paw print is the start. Siggy's face is Newton (blep at home, amazed when she flies off, puzzled when she stops on the pass); the lettered GD token and its dashed trail are plain gradient descent. On the double dip a green-shaded band marks where the ground curves like a dome from bottom to top (12y² − 4 < 0). Fig. 2 slices the hill along Newton's leap: the real ouch (solid purple) and the bowl Newton guessed from the slope and curve where she stood (dashed green); the ring is where the leap lands, the guessed bowl's flat point.

## The code the toy runs (exactly)

```js
// newton.js: the shortcut in "Newton's Shortcut".
// This is the real code the toy runs, shown as it is. No libraries.
//
// The curve under her paws is four numbers, [[a, b], [b, c]] (in
// the textbooks, the Hessian). a: how fast the slope along setting
// 1 changes when you nudge setting 1. c: the same for setting 2.
// b: how a nudge to one setting changes the slope along the other.

// Solve  curve × d = slope  for the step d: two equations, two
// unknowns. "Which step would undo this slope, if the curve under
// my paws stayed exactly the same all the way?"
export function solve([[a, b], [, c]], [g1, g2]) {
  const det = a * c - b * b;
  return [(c * g1 - b * g2) / det, (a * g2 - b * g1) / det];
}

// Newton's step: fit a bowl to the slope and the curve right here,
// then jump to where that bowl's slope is zero. On a true bowl
// that's the bottom. If the ground curves down in some direction,
// the "bowl" is really a pass or a dome, and its flat point is the
// top of the pass. No learning rate anywhere.
export function newtonStep(w, g, curve) {
  const d = solve(curve, g);
  return [w[0] - d[0], w[1] - d[1]];
}

// The saddle-free version (Dauphin and colleagues, 2014): wherever
// the ground curves down, pretend it curves up just as sharply, so
// the step always points downhill. Split the curve into its two
// main directions, make both curvatures positive, put it back.
export function flipDown([[a, b], [, c]]) {
  const mid = (a + c) / 2, half = Math.hypot((a - c) / 2, b);
  const big = Math.abs(mid + half), small = Math.abs(mid - half);
  const t = Math.atan2(2 * b, a - c) / 2; // the first main direction
  const co = Math.cos(t), si = Math.sin(t);
  const ab = (big - small) * co * si;
  return [[big * co * co + small * si * si, ab],
    [ab, big * si * si + small * co * co]];
}

// Packed for the map's walker: hill.curve(w) reads the curve. If
// the curve has no bend at all in some direction (det is 0), there
// is no single flat point to jump to: stay put, and say so.
export function newton({ saddleFree = false } = {}) {
  return {
    name: saddleFree ? "saddle-free" : "newton",
    init: () => ({}),
    next(w, g, state, t, hill) {
      const c = saddleFree ? flipDown(hill.curve(w)) : hill.curve(w);
      const [[a, b], [, d]] = c;
      const flat = Math.abs(a * d - b * b) < 1e-12;
      if (flat) return { w, state, note: "flat" };
      return { w: newtonStep(w, g, c), state };
    },
  };
}
```

## The science, briefly

- Newton's step: w ← w − H⁻¹∇L, with H the Hessian (the curve). 'When f is a positive definite quadratic function, Newton's method consists of applying equation 4.12 once to jump to the minimum of the function directly' (Goodfellow et al. §4.3.1). For least squares that's the normal equations' answer.
- Newton solves for a point where the slope is zero, so 'Without appropriate modification, it can jump to a saddle point' and 'unmodified Newton's method' is attracted to maxima too (Goodfellow §8.2.3). Dauphin et al. (2014): if an eigenvalue is negative, 'the Newton step moves along the eigenvector in a direction opposite to the gradient descent step'.
- Dauphin, Pascanu, Gulcehre, Cho, Ganguli & Bengio (NeurIPS 2014) 'argue' that in high dimensions saddle points, not local minima, are the main obstacle, from random-function theory and measurements on small networks (10×10 downsampled MNIST and CIFAR-10); their saddle-free Newton uses |H| and is 'intractable' in full, so they work in a small Krylov subspace.
- Cost: 'Newton's method would require the inversion of a k × k matrix—with computational complexity of O(k³)... only networks with a very small number of parameters can be practically trained via Newton's method' (Goodfellow §8.6.1). A million parameters means 10¹² curvature numbers, 4 TB at 4 bytes each.
- Ways around the cost: Hessian-vector products cost about one gradient (Pearlmutter 1994); Hessian-free / truncated Newton with conjugate gradient (Martens 2010); quasi-Newton BFGS and L-BFGS (Aggarwal §4.7.2); K-FAC (Martens & Grosse 2015). Second-order methods also need much bigger mini-batches, because multiplying by H⁻¹ amplifies noise (Goodfellow §8.1.3).
- History (Ypma 1995): Newton (1669, polynomials, algebraic, published 1711), Raphson (1690, iterative), Simpson (1740, calculus form, systems of two equations; 1737, a maximum found by setting the gradient to zero). Ypma suggests 'Newton–Raphson–Simpson'.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.6 the Newton method, §4.6.1 the quadratic bowl, §4.6.2 a non-quadratic function, §4.6.3 the saddle-point problem, §4.7 fast approximations).
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §4.3.1, §8.2.3 and §8.6.1, https://www.deeplearningbook.org/contents/optimization.html
- Dauphin et al., Identifying and attacking the saddle point problem in high-dimensional non-convex optimization, NeurIPS 2014, arXiv:1406.2572.
- Pearlmutter, Fast Exact Multiplication by the Hessian, Neural Computation 6(1):147–160 (1994), doi:10.1162/neco.1994.6.1.147.
- Martens, Deep learning via Hessian-free optimization, ICML 2010.
- Ypma, Historical Development of the Newton–Raphson Method, SIAM Review 37(4):531–551 (1995), doi:10.1137/1037125.
- Brown et al., Language Models are Few-Shot Learners, NeurIPS 2020, arXiv:2005.14165 (GPT-3's 175 billion parameters).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.3-4.6-4.7-facts.md

