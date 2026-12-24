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

Toy 4.6 · about 12 minutes · Aggarwal §4.5

The Optimizer Race

Your goal: race six ways of walking downhill to Siggy's cushion, on five different hills, and show that no one way wins everywhere: win four trophies by picking a hill or a start yourself.

The six racers are real ways people train neural networks. Each feels the slope where it stands; what makes them different is how they turn a slope into a step, and what they remember.

Start
Playing together? Before each race, each of you bets on a racer. Loser picks the next hill.

In the textbook: optimizers · plain gradient descent · momentum · Nesterov · AdaGrad · RMSProp · Adam

THE GOAL
Five hills, six racers.
Win four trophies: a race won by plain GD, by a momentum racer, by a step-size racer, and an upset.

↑ setting 2

3
−3
GD
Mo
Ne
AG
RP
Ad
−3
3

setting 1 →

Step
0
Hill
Bumpy hill
All six on the paw print
Trophies
Plain wins
Momentum wins
Own step sizes win
Upset
0 of 4
Races count once you've picked the hill or tapped a start yourself.
Fig. 1. The hill seen from above. Each spot is a pair of settings (two weights); the height is the ouch, how badly those settings do (darker is higher). Purple rings join spots with the same ouch. the cushion · each letter is a racer, with its own color and dash; all six start stacked on the paw print, and a letter fills in when that racer is home.

Step 6 of 7 · Siggy says

A dip on the way

A small dip on the way down: low ground, but not the bottom. Which racers do you think will stop in it, and which will roll on?

Guess, then press Race. Which racers stop short, and which roll on?

Back
Skip to free play
Next
RACE · everyone starts at the paw print
Race
Step
Skip to the end
Back to the paw print
THE BOARD · home: within 0.01 of the lowest ouch, to the end of the race
GD
Plain gradient descent
learning rate 0.3
ready
Mo
Momentum
learning rate 0.06, keep 0.9
ready
Ne
Nesterov momentum
learning rate 0.06, keep 0.9
ready
AG
AdaGrad
learning rate 0.25
ready
RP
RMSProp
learning rate 0.1, keep 0.9
ready
Ad
Adam
learning rate 0.1, keeps 0.9 and 0.999
ready

We picked each racer's settings once and kept them for every hill, so a win depends on the hill, the start and those choices. We count steps, not computer time.

0.00001
0.0001
0.001
0.01
0.1
1
10
0
100
200
300
step →
ouch above the bottom
Fig. 2. Each racer's ouch above the bottom, step by step, counted in tens (each gridline is ten times the one below). The dashed line is the cushion's height: home means getting under it and staying there.

Start the tour again

Try this

Four trophies, and no favorites.

Pick a hill with the buttons beside Siggy, or tap the map to choose a start, then press Race. A race counts once you've chosen the hill or the start yourself. The trophies tick themselves, under the map and here.

Plain wins

A race won by plain gradient descent (GD).

·

Momentum wins

A race won by momentum or Nesterov (Mo, Ne).

·

Own step sizes win

A race won by AdaGrad, RMSProp or Adam (AG, RP, Ad).

·

Upset

A race on the same hill as one of your other races, from a different start, with a different winner.

·

0 of 4 trophies so far. Pick a hill or tap a start to make a race count.

More to try
On the bumpy hill, tap a start that isn't behind the dip. Does GD still get caught?
On the plateau, tap a start close to the hole. Who wins when the ground isn't flat any more?
On the long valley, tap starts near the middle and far out along the valley floor. When does GD beat Ne?
Race the long valley and the lined-up valley from their paw prints (the paw print turns with the valley). Which racers take exactly the same number of steps on both?

What just happened

You ran a race that has no champion.

All six racers start on the same spot, and each step each one feels the slope where it stands (Nesterov feels it a little ahead). What makes them different is how they turn a slope into a step, and what they remember. Plain gradient descent remembers nothing. Momentum and Nesterov remember their speed, so steady slopes add up and zigzags cancel; Nesterov also feels the ground just ahead before it pushes. AdaGrad, RMSProp and Adam remember how steep each setting has been and size each setting's step by it, which shines on flat ground and when a valley lines up with a setting.

Each trick is someone else's weakness. With the settings we gave them, momentum's speed overshot a simple bowl; the step-size racers' trick faded on a slanted valley; plain steps crawled on flat ground and got caught in a dip. These hills are made up, two settings each, built to show one trick at a time, and different settings would change some winners. People who compare optimizers on real networks find the same thing in bigger letters: which one does best depends on the problem.

ON THE BENCH	IN THE TEXTBOOKS
a racer	an optimizer (an optimization algorithm)
GD	(batch) gradient descent
Mo: keeps a running speed	momentum, the heavy-ball method
Ne: feels the ground just ahead	Nesterov momentum (Nesterov accelerated gradient)
AG, RP, Ad: a step size for each setting	adaptive, per-parameter learning rates
keep	the decay rate (β, ρ, μ)
home: within 0.01 of the lowest ouch for the rest of the race	converged to within a tolerance (as far as we watched: 300 steps)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section for the formulas, the history, or what the big comparisons found.

The six racers, exactly

Each step every racer gets the slope g at the spot w where it stands. η is the learning rate. (10⁻⁸ is a tiny number added so nothing ever divides by zero.)

Plain gradient descent: w ← w − η g.
Momentum: v ← β v − η g, then w ← w + v. On a steady slope the steps grow toward η‖g‖ ÷ (1 − β): with β = 0.9, ten times a plain step with the same learning rate (Goodfellow et al. §8.3.2). Here momentum's learning rate is 0.06 and plain's 0.3, so its top speed is twice plain's step.
Nesterov momentum: v ← β v − η ∇f(w + β v), then w ← w + v. The only change: the slope is felt where the coasting would land.
AdaGrad: for each setting, add g² to a running total S; step by η g ÷ (√S + 10⁻⁸). The multiplier η ÷ √S only shrinks; a much steeper slope can still make a longer step.
RMSProp: for each setting, S ← 0.9 · S + 0.1 · g²; step by η g ÷ (√S + 10⁻⁸).
Adam: m ← β₁m + (1 − β₁)g and v ← β₂v + (1 − β₂)g², each corrected for starting at zero; step by α · m̂ ÷ (√v̂ + ε).

The settings here: GD, learning rate 0.3; Mo, learning rate 0.06, keep 0.9; Ne, learning rate 0.06, keep 0.9; AG, learning rate 0.25; RP, learning rate 0.1, keep 0.9; Ad, learning rate 0.1, keeps 0.9 and 0.999. We chose them by hand once so that each racer finishes most races, and never changed them between hills. Kingma and Ba's suggested default for Adam is α = 0.001; we use 0.1 because these maps are small. Change the settings and some winners change: that's part of the lesson.

Who came up with what

Momentum, 1964. Boris Polyak's two-step method, which he himself said “can be called the ‘heavy ball method’” (our translation of his Russian). Rumelhart, Hinton and Williams used it in their 1986 backpropagation work, calling it “an acceleration method” in their Nature paper and a “momentum term” in their book chapter.

Nesterov, 1983 and 2013. Yurii Nesterov's five-page note gave a faster method for smooth convex problems, with a rate of convergence that, he wrote, “cannot be improved” on that class of problems (our translation). The look-ahead form deep learning uses is Sutskever, Martens, Dahl and Hinton's 2013 rewriting: “the NAG update may be rewritten as” momentum with the slope measured at the look-ahead point.

AdaGrad, 2011. Duchi, Hazan and Singer, to find “needles in haystacks in the form of very predictive but rarely seen features.”

RMSProp, 2012. Not a paper: a slide in Geoffrey Hinton's Coursera course, “rmsprop: Divide the gradient by a running average of its recent magnitude,” credited to “Tijmen Tieleman, unpublished.”

Adam, 2015. Kingma and Ba: “the name Adam is derived from adaptive moment estimation.” It combines momentum's average of the slope with RMSProp's average of its square.

Why turning the hill matters to some racers

The lined-up valley is the long valley turned, with its paw print turned too. GD, Mo and Ne treat every direction alike, so their walks simply turn with the hill: from the paw print they finish in exactly the same number of steps on both (70, 63 and 40). AdaGrad, RMSProp and Adam work setting by setting, along the map's own axes, so turning the hill changes everything for them: Adam takes 282 steps on the slanted valley and 51 on the lined-up one.

What the big comparisons say

Goodfellow, Bengio and Courville, asking which optimizer to choose: “Unfortunately, there is currently no consensus on this point.” In the largest comparison we found, Schmidt, Schneider and Hennig (2021) ran fifteen optimizers on eight deep-learning problems, over 50,000 runs, and reported: “Optimizer performance varies greatly across tasks.” They “cannot discern an optimization method clearly dominating across all tested tasks.” Adam, they found, “remains a strong contender.”

Speed isn't the only race. Wilson and colleagues (2017) found that on their tasks the answers adaptive methods found “generalize worse (often significantly worse) than SGD, even when these solutions have better training performance.” And Adam isn't magic: Reddi, Kale and Kumar (2018) built simple problems where it never reaches the best answer, and found a flaw in its original convergence proof.

You may hear “no free lunch” here. Wolpert and Macready's theorems average over every possible problem, nearly all of them nothing like a real loss surface, so they don't tell us which racer wins on the problems people actually train. The evidence for “no racer always wins” is the comparisons above.

The limits of this race

Our hills have two settings each, exact slopes, and were built by hand, one trick per hill. Real networks have millions of settings, slopes estimated from small batches of data (noisy), learning rates that change during training, and racers tuned for the job. The race shows the tricks honestly, not which optimizer to use on your network.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0, §4.5: momentum §4.5.2, Nesterov §4.5.3, AdaGrad and RMSProp §4.5.4, Adam §4.5.5.
B. T. Polyak, “Some methods of speeding up the convergence of iteration methods,” USSR Computational Mathematics and Mathematical Physics 4(5) (1964): 1–17, doi:10.1016/0041-5553(64)90137-5; the Russian original is free at Math-Net.Ru.
Ilya Sutskever, James Martens, George Dahl and Geoffrey Hinton, “On the importance of initialization and momentum in deep learning,” ICML 2013, PMLR 28(3).
John Duchi, Elad Hazan and Yoram Singer, “Adaptive Subgradient Methods for Online Learning and Stochastic Optimization,” JMLR 12 (2011): 2121–2159, online.
Geoffrey Hinton, with Nitish Srivastava and Kevin Swersky, Neural Networks for Machine Learning (Coursera, 2012), Lecture 6 slides.
Diederik P. Kingma and Jimmy Ba, “Adam: A Method for Stochastic Optimization,” ICLR 2015, arXiv:1412.6980.
Sashank J. Reddi, Satyen Kale and Sanjiv Kumar, “On the Convergence of Adam and Beyond,” ICLR 2018, arXiv:1904.09237.
Robin M. Schmidt, Frank Schneider and Philipp Hennig, “Descending through a Crowded Valley: Benchmarking Deep Learning Optimizers,” ICML 2021, PMLR 139.
Ashia Wilson, Rebecca Roelofs, Mitchell Stern, Nathan Srebro and Benjamin Recht, “The Marginal Value of Adaptive Gradient Methods in Machine Learning,” NeurIPS 2017, proceedings.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §8.3 and §8.5, free online. Gabriel Goh, “Why Momentum Really Works,” Distill (2017), doi:10.23915/distill.00006.

Peek at the code

All six racers, in 110 lines.

This is the exact code the toy runs for every racer, with no machine-learning library. Each one is a small recipe for turning a slope into a step. You don't need it to play.

Show the code
// optimizers.js: the six racers in "The Optimizer Race".
// This is the real code the toy runs, shown as it is. No libraries.
//
// Each step, every racer is handed the same three things: where
// it stands (w), the slope there (g), and its own notes from the
// steps before (s). w and g are pairs, one number per setting:
// [setting 1, setting 2]. It hands back where it goes next and
// its updated notes. That's all an optimizer is.

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const times = (k, a) => [k * a[0], k * a[1]];
const tiny = 1e-8; // keeps a division by zero from ever happening

// Plain gradient descent: straight downhill, learning rate times
// the slope. No memory at all: every step starts from scratch.
export function plain({ rate }) {
  return {
    name: "plain",
    init: () => ({}),
    next: (w, g, s) => ({ w: add(w, times(-rate, g)), state: s }),
  };
}

// Momentum, Polyak's "heavy ball" (1964): keep a running speed.
// Each step the old speed fades a little (keep = 0.9 keeps 90%)
// and the new slope pushes. Pushes that agree pile up; pushes
// that zigzag back and forth cancel out.
export function momentum({ rate, keep = 0.9 }) {
  return {
    name: "momentum",
    init: () => ({ v: [0, 0] }),
    next(w, g, s) {
      const v = add(times(keep, s.v), times(-rate, g));
      return { w: add(w, v), state: { v } };
    },
  };
}

// Nesterov momentum, as Sutskever and colleagues wrote it in
// 2013 from Nesterov's 1983 method: coast first, then feel the
// slope where the coasting would land, and correct from there.
// (hill.slope(p) feels the slope at any spot p.)
export function nesterov({ rate, keep = 0.9 }) {
  return {
    name: "nesterov",
    init: () => ({ v: [0, 0] }),
    next(w, g, s, t, hill) {
      const ahead = add(w, times(keep, s.v));
      const v = add(times(keep, s.v), times(-rate, hill.slope(ahead)));
      return { w: add(w, v), state: { v } };
    },
  };
}

// AdaGrad (Duchi, Hazan and Singer, 2011): every setting gets
// its own step size. Add up each setting's squared slopes, and
// divide its step by the square root of its total. Steep
// settings slow down, gentle ones speed up. Totals only grow,
// so the number each slope is multiplied by only ever shrinks
// (a much steeper slope can still make a longer step).
export function adagrad({ rate }) {
  return {
    name: "adagrad",
    init: () => ({ sum: [0, 0] }),
    next(w, g, s) {
      const sum = [s.sum[0] + g[0] ** 2, s.sum[1] + g[1] ** 2];
      const move = [0, 1].map((i) =>
        (-rate * g[i]) / (Math.sqrt(sum[i]) + tiny));
      return { w: add(w, move), state: { sum } };
    },
  };
}

// RMSProp (from Hinton's 2012 lecture slides, never a paper):
// like AdaGrad, but a fading average of squared slopes (90% old,
// 10% new) instead of a total, so old steep ground is forgotten
// and the steps don't shrink forever.
export function rmsprop({ rate, keep = 0.9 }) {
  return {
    name: "rmsprop",
    init: () => ({ avg: [0, 0] }),
    next(w, g, s) {
      const avg = [0, 1].map((i) =>
        keep * s.avg[i] + (1 - keep) * g[i] ** 2);
      const move = [0, 1].map((i) =>
        (-rate * g[i]) / (Math.sqrt(avg[i]) + tiny));
      return { w: add(w, move), state: { avg } };
    },
  };
}

// Adam (Kingma and Ba, 2015): momentum's fading average of the
// slope (m), divided by the square root of RMSProp's fading
// average of its square (v). Both start at zero, so early on
// both are too small; the two "fix" lines scale them up until
// enough steps have passed.
export function adam({ rate, b1 = 0.9, b2 = 0.999 }) {
  return {
    name: "adam",
    init: () => ({ m: [0, 0], v: [0, 0] }),
    next(w, g, s, t) {
      const m = [0, 1].map((i) => b1 * s.m[i] + (1 - b1) * g[i]);
      const v = [0, 1].map((i) => b2 * s.v[i] + (1 - b2) * g[i] ** 2);
      const fix1 = 1 - b1 ** (t + 1), fix2 = 1 - b2 ** (t + 1);
      const move = [0, 1].map((i) =>
        (-rate * (m[i] / fix1)) / (Math.sqrt(v[i] / fix2) + tiny));
      return { w: add(w, move), state: { m, v } };
    },
  };
}

Fig. 3. optimizers.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1964

The heavy ball.

In 1964 the Soviet mathematician Boris Polyak published a way to speed up methods that crawl toward an answer: take a gradient step, plus a share of the step before. He noticed that his rule, in its smooth form, is the same equation as a body moving through a field of force, and named it himself: it “can be called the ‘heavy ball method’.” Because of its inertia, he wrote, the ball doesn't follow the slope exactly but runs along “the bottom of the ravine,” and it will “skip over” small dips. (Quotes are our translations of his Russian.)

He also left practical advice that still sounds modern: the share of the old step is “usually 0.8 to 0.99,” and in his tests the heavy ball gave “a noticeable speed-up (up to tenfold)” over plain gradient steps. In the 1980s neural-network researchers were using the same idea, under the name momentum.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/optimizers/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 4.5
Skip the Queue
Next · Toy 4.7 →
Newton's Shortcut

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
you're here
4.7
Newton's Shortcut
4.8
Keep It Steady

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# The Optimizer Race · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/optimizers/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.6, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/optimizers (MIT).

## The learner's goal

Race six optimizers (ways of walking downhill on a loss surface) from the same start to Siggy's cushion on five made-up hills, and show that no single one wins everywhere: win four trophies, a race won by plain gradient descent, one won by momentum or Nesterov, one won by AdaGrad, RMSProp or Adam, and an upset (the same hill, a different start, a different winner). A racer finishes when it reaches the cushion and stays there for the rest of the race; the first to finish wins. Races count for trophies once the learner has picked the hill or tapped a start herself.

## How to help

- Ask before telling: "Which racer do you think will like this hill, and why?" works better than the answer.
- Don't hand over where each trophy is unless asked outright. Plain gradient descent wins the round bowl from every start we tried; momentum racers win the long valley from many starts; AdaGrad wins the plateau from most starts; an upset is easiest on the long valley or the lined-up valley (try starts near the middle versus far out).
- The key idea: every racer starts at the same spot and feels the slope wherever it stands (Nesterov feels it a little ahead); they differ in how they turn slopes into steps and in what they remember. Momentum remembers its speed. AdaGrad, RMSProp and Adam remember how steep each setting has been and scale that setting's step by it. Plain gradient descent remembers nothing.
- Watch for over-generalizing. These are made-up hills built to show one trick each, with two settings, exact slopes and settings fixed by hand. Real networks have millions of settings, noisy slopes from mini-batches and tuned learning rates. The honest lesson is that the winner depends on the problem (and the settings), which large benchmarks also find; not that any racer is 'best'.
- Adam is popular, not magic: it lost several races here, and Reddi, Kale & Kumar (2018) built simple convex problems where it fails to converge.
- RMSProp came from a 2012 lecture slide (Hinton's Coursera course), not a paper. Momentum's 'heavy ball' is Polyak's own phrase (1964). The look-ahead form of Nesterov momentum is Sutskever et al.'s 2013 rewriting of Nesterov's 1983 method.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Plain descent, momentum, Nesterov, AdaGrad, RMSProp and Adam race down the same hill.

### The guided tour (what Siggy says, step by step)

1. **Six racers, one hill.** Picture a network with just two settings it can learn. Every spot on this map is one pair of settings, and the height of the ground is the ouch: how badly the network does with them. Six friends are racing downhill to my cushion, the lowest ground. They all start on the paw print. Each step, each racer feels the slope where it stands and turns it into a step by its own rule, and some of them remember earlier steps.
   *Try it:* Press Race and watch the letters run. The board below says who got home when.
   *Note:* Home means getting within 0.01 of the lowest ouch and staying there to the end of the race (300 steps at most). GD is plain gradient descent, the walk from Toy 2.3; the others are optimizers people train neural networks with.
2. **Simple wins the bowl.** A perfectly round bowl. Momentum (Mo) keeps a running speed from step to step. GD remembers nothing at all. Who do you think gets home first? (After the race:) GD, with no memory at all, wins easily: home at step 6. Momentum's speed carries it past the middle, and it swings around before it settles, at step 55.
   *Try it:* Make your guess, then press Race and follow Mo's dashed orange trail. Fig. 2 shows each racer's ouch, step by step.
   *Note:* Fig. 2 counts on a ten-times scale: each gridline is ten times the one below it.
3. **A long valley.** A long, narrow valley lying at a slant: steep across, very gentle along its floor. Nesterov (Ne) keeps a speed like Momentum, but feels the slope where it's about to coast to before it pushes. Who will like this hill? (After the race:) GD drops to the valley floor in a few strides, then crawls along it, because the floor is so gentle: home at step 70. Momentum's gentle pushes along the floor pile up into speed. Nesterov brakes in time and wins at step 40.
   *Try it:* Guess, then press Race and compare GD's trail with Ne's. Where does each one waste steps?
4. **Line it up.** The same valley, turned to line up with setting 1, and my paw print turned with it. AdaGrad, RMSProp and Adam give each setting its own step size. Which racers do you think care which way the valley points? (After the race:) GD, Mo and Ne take exactly the same steps as on the slanted valley, and Ne wins again at step 40. But lined up, the step-size racers do much better: Adam gets home at step 51 instead of 282, and AdaGrad at step 64 instead of not within 300 steps.
   *Try it:* Guess, then press Race and compare the board with the slanted valley's. Who changed, and who didn't?
   *Note:* Their trick works setting by setting, along the map's own axes. On the slanted valley the steep and gentle directions each mix both settings, so the trick can't pull them apart.
5. **A flat table.** Out on this table the ground tilts by less than 0.0001. GD and the momentum racers step learning rate × slope, so think how small that is. AdaGrad, RMSProp and Adam divide each slope by how steep the ground has been. What happens when the ground has been almost flat all along? (After the race:) GD, Mo and Ne hardly move. The step-size racers rescale those tiny slopes into much bigger steps, and AdaGrad wins at step 14. RMSProp reaches the cushion at step 10 but never settles.
   *Try it:* Guess, then press Race and watch RP once it's there. Why can't it sit still?
   *Note:* RMSProp divides each step by a fading average of recent steepness. Near the bottom the slope and that average shrink together, so its steps stay about one learning rate long, too long to stay on a cushion this small.
6. **A dip on the way.** A small dip on the way down: low ground, but not the bottom. Which racers do you think will stop in it, and which will roll on? (After the race:) GD, AdaGrad and RMSProp get caught in the dip and never get out. Momentum carries Mo, Ne and Adam (which has momentum built in) straight through, and Nesterov wins at step 42. Polyak saw this in 1964: thanks to its inertia, he wrote, the heavy ball will “skip over” small dips.
   *Try it:* Guess, then press Race. Which racers stop short, and which roll on?
7. **Your turn.** Five hills, five different stories. Now you run the races. Win my four trophies: a race won by plain GD, one won by a momentum racer, one won by a step-size racer (AdaGrad, RMSProp or Adam), and an upset: the same hill, a different start, a different winner.
   *Try it:* Pick a hill yourself, or tap the map to choose a new start, then press Race. A race counts once you've picked the hill or the start.

### The world

Five made-up hills, each with two settings (setting 1, setting 2), a cushion (ouch within 0.01 of the bottom) and a paw print:
- Round bowl: a perfectly round bowl, as curved one way as every other. Paw print (-2.20, 1.80).
- Long valley: a long, narrow valley, 100 times more curved across than along, lying at a slant. Paw print (-2.60, 0.20).
- Lined-up valley: the same long valley, turned to line up with setting 1, so it's steep in setting 2 and gentle in setting 1. Paw print (-1.63, -2.03).
- Plateau: a round hole in a wide, almost perfectly flat table. Paw print (-2.60, 2.20).
- Bumpy hill: a gentle bowl with one small, narrow dip on the way down. Paw print (-2.60, 1.90).

Six racers, each with the same settings on every hill (chosen by hand once so that each finishes most races):
- GD: Plain gradient descent, learning rate 0.3.
- Mo: Momentum, learning rate 0.06, keep 0.9.
- Ne: Nesterov momentum, learning rate 0.06, keep 0.9.
- AG: AdaGrad, learning rate 0.25.
- RP: RMSProp, learning rate 0.1, keep 0.9.
- Ad: Adam, learning rate 0.1, keeps 0.9 and 0.999.

A race lasts up to 300 steps. Finishing means reaching the cushion and staying there to the end; the first to finish wins; a tie names no winner.

From each hill's paw print (steps to finish; search.js):

| Hill | GD | Mo | Ne | AG | RP | Ad | Winner |
|---|---|---|---|---|---|---|---|
| Round bowl | 6 | 55 | 33 | 65 | 106 | 52 | Plain |
| Long valley | 70 | 63 | 40 | never | 178 | 282 | Nesterov |
| Lined-up valley | 70 | 63 | 40 | 64 | 139 | 51 | Nesterov |
| Plateau | never | never | never | 14 | touched 10, never settled | 64 | AdaGrad |
| Bumpy hill | never | 44 | 42 | never | never | 52 | Nesterov |

Wins from a 9 × 9 grid of starts on each map (starts already at the cushion skipped):

| Hill | starts | GD | Mo | Ne | AG | RP | Ad | none |
|---|---|---|---|---|---|---|---|---|
| Round bowl | 80 | 80 | 0 | 0 | 0 | 0 | 0 | 0 |
| Long valley | 80 | 26 | 0 | 42 | 2 | 0 | 4 | 6 |
| Lined-up valley | 76 | 24 | 0 | 20 | 24 | 0 | 8 | 0 |
| Plateau | 80 | 24 | 0 | 0 | 56 | 0 | 0 | 0 |
| Bumpy hill | 80 | 62 | 1 | 5 | 6 | 4 | 0 | 2 |

Trophies: Plain wins (a race won by plain gradient descent (GD)); Momentum wins (a race won by momentum or Nesterov (Mo, Ne)); Own step sizes win (a race won by AdaGrad, RMSProp or Adam (AG, RP, Ad)); Upset (a race on the same hill as one of your other races, from a different start, with a different winner).

### What the glow means

The map: purple contour lines are levels of the ouch; the orange ring is the cushion; the paw print is the start. Each racer is a lettered token (GD, Mo, Ne, AG, RP, Ad) with its own color and dash pattern, leaving a trail; a token fills in when that racer has finished. The board lists every racer's status at the replayed step in words. Fig. 2 plots each racer's ouch above the bottom, step by step, on a ten-times scale, with the cushion's height as a dashed line.

## The code the toy runs (exactly)

```js
// optimizers.js: the six racers in "The Optimizer Race".
// This is the real code the toy runs, shown as it is. No libraries.
//
// Each step, every racer is handed the same three things: where
// it stands (w), the slope there (g), and its own notes from the
// steps before (s). w and g are pairs, one number per setting:
// [setting 1, setting 2]. It hands back where it goes next and
// its updated notes. That's all an optimizer is.

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const times = (k, a) => [k * a[0], k * a[1]];
const tiny = 1e-8; // keeps a division by zero from ever happening

// Plain gradient descent: straight downhill, learning rate times
// the slope. No memory at all: every step starts from scratch.
export function plain({ rate }) {
  return {
    name: "plain",
    init: () => ({}),
    next: (w, g, s) => ({ w: add(w, times(-rate, g)), state: s }),
  };
}

// Momentum, Polyak's "heavy ball" (1964): keep a running speed.
// Each step the old speed fades a little (keep = 0.9 keeps 90%)
// and the new slope pushes. Pushes that agree pile up; pushes
// that zigzag back and forth cancel out.
export function momentum({ rate, keep = 0.9 }) {
  return {
    name: "momentum",
    init: () => ({ v: [0, 0] }),
    next(w, g, s) {
      const v = add(times(keep, s.v), times(-rate, g));
      return { w: add(w, v), state: { v } };
    },
  };
}

// Nesterov momentum, as Sutskever and colleagues wrote it in
// 2013 from Nesterov's 1983 method: coast first, then feel the
// slope where the coasting would land, and correct from there.
// (hill.slope(p) feels the slope at any spot p.)
export function nesterov({ rate, keep = 0.9 }) {
  return {
    name: "nesterov",
    init: () => ({ v: [0, 0] }),
    next(w, g, s, t, hill) {
      const ahead = add(w, times(keep, s.v));
      const v = add(times(keep, s.v), times(-rate, hill.slope(ahead)));
      return { w: add(w, v), state: { v } };
    },
  };
}

// AdaGrad (Duchi, Hazan and Singer, 2011): every setting gets
// its own step size. Add up each setting's squared slopes, and
// divide its step by the square root of its total. Steep
// settings slow down, gentle ones speed up. Totals only grow,
// so the number each slope is multiplied by only ever shrinks
// (a much steeper slope can still make a longer step).
export function adagrad({ rate }) {
  return {
    name: "adagrad",
    init: () => ({ sum: [0, 0] }),
    next(w, g, s) {
      const sum = [s.sum[0] + g[0] ** 2, s.sum[1] + g[1] ** 2];
      const move = [0, 1].map((i) =>
        (-rate * g[i]) / (Math.sqrt(sum[i]) + tiny));
      return { w: add(w, move), state: { sum } };
    },
  };
}

// RMSProp (from Hinton's 2012 lecture slides, never a paper):
// like AdaGrad, but a fading average of squared slopes (90% old,
// 10% new) instead of a total, so old steep ground is forgotten
// and the steps don't shrink forever.
export function rmsprop({ rate, keep = 0.9 }) {
  return {
    name: "rmsprop",
    init: () => ({ avg: [0, 0] }),
    next(w, g, s) {
      const avg = [0, 1].map((i) =>
        keep * s.avg[i] + (1 - keep) * g[i] ** 2);
      const move = [0, 1].map((i) =>
        (-rate * g[i]) / (Math.sqrt(avg[i]) + tiny));
      return { w: add(w, move), state: { avg } };
    },
  };
}

// Adam (Kingma and Ba, 2015): momentum's fading average of the
// slope (m), divided by the square root of RMSProp's fading
// average of its square (v). Both start at zero, so early on
// both are too small; the two "fix" lines scale them up until
// enough steps have passed.
export function adam({ rate, b1 = 0.9, b2 = 0.999 }) {
  return {
    name: "adam",
    init: () => ({ m: [0, 0], v: [0, 0] }),
    next(w, g, s, t) {
      const m = [0, 1].map((i) => b1 * s.m[i] + (1 - b1) * g[i]);
      const v = [0, 1].map((i) => b2 * s.v[i] + (1 - b2) * g[i] ** 2);
      const fix1 = 1 - b1 ** (t + 1), fix2 = 1 - b2 ** (t + 1);
      const move = [0, 1].map((i) =>
        (-rate * (m[i] / fix1)) / (Math.sqrt(v[i] / fix2) + tiny));
      return { w: add(w, move), state: { m, v } };
    },
  };
}
```

## The science, briefly

- Plain gradient descent: w ← w − η g.
- Momentum (Polyak 1964, the 'heavy ball method'; Rumelhart, Hinton & Williams 1986 called it an acceleration method and a 'momentum term'): v ← βv − η g; w ← w + v. On a steady slope its step grows toward η‖g‖/(1 − β), ten times a plain step with the same learning rate for β = 0.9 (Goodfellow §8.3.2). In this race momentum's rate is 0.06 against plain's 0.3, so its top speed on a steady slope is twice plain's step.
- Nesterov momentum (Sutskever, Martens, Dahl & Hinton 2013, rewriting Nesterov 1983): v ← βv − η ∇f(w + βv); w ← w + v. The slope is felt where the coasting would land. Nesterov's 1983 method is an accelerated method for smooth convex problems with an O(1/k²) guarantee; Goodfellow §8.3.3 notes that with stochastic gradients it does not improve the rate.
- AdaGrad (Duchi, Hazan & Singer 2011): per setting, divide η g by the square root of the running total of that setting's squared slopes (plus 10⁻⁸). Totals only grow, so each setting's multiplier only shrinks (Zeiler 2012; Goodfellow §8.5.1); a steeper slope can still make a longer step.
- RMSProp (Hinton, Coursera Lecture 6e, 2012; credited there to Tijmen Tieleman, unpublished): MeanSquare ← 0.9·MeanSquare + 0.1·g²; divide the slope by √MeanSquare. Never published as a paper.
- Adam (Kingma & Ba 2015, 'adaptive moment estimation'): m ← β₁m + (1−β₁)g; v ← β₂v + (1−β₂)g²; divide m/(1−β₁ᵗ) by √(v/(1−β₂ᵗ)) + ε and step by α times that. Defaults α = 0.001, β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸ (this toy uses α = 0.1 for its small map). Steps are 'approximately bounded' by α. Reddi, Kale & Kumar (2018) found an error in the original convergence proof and simple convex problems where Adam does not converge.
- Per-setting step sizes (AdaGrad, RMSProp, Adam) act along the coordinate axes, so turning the hill changes their walk; plain gradient descent, momentum and Nesterov are unchanged by turning the hill (their walks just turn with it). The lined-up valley is the long valley turned, with its paw print turned too.
- No optimizer always wins: Goodfellow §8.5.4: 'there is currently no consensus'. Schmidt, Schneider & Hennig (ICML 2021; 15 optimizers, 8 problems, over 50,000 runs): 'Optimizer performance varies greatly across tasks' and no method clearly dominates, though Adam 'remains a strong contender'. Wilson et al. (2017) found adaptive methods can generalize worse than SGD on their tasks. The No Free Lunch theorem (Wolpert & Macready 1997) averages over all possible problems, so it says little about the structured problems we actually train on.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.5.2 momentum, §4.5.3 Nesterov, §4.5.4 AdaGrad and RMSProp, §4.5.5 Adam).
- Polyak, Some methods of speeding up the convergence of iteration methods, USSR Comput. Math. Math. Phys. 4(5):1–17 (1964), doi:10.1016/0041-5553(64)90137-5.
- Sutskever, Martens, Dahl & Hinton, On the importance of initialization and momentum in deep learning, ICML 2013, https://proceedings.mlr.press/v28/sutskever13.html
- Duchi, Hazan & Singer, Adaptive Subgradient Methods for Online Learning and Stochastic Optimization, JMLR 12:2121–2159 (2011), https://jmlr.org/papers/v12/duchi11a.html
- Hinton (with Srivastava & Swersky), Neural Networks for Machine Learning, Coursera, Lecture 6 slides (2012), https://www.cs.toronto.edu/~hinton/coursera/lecture6/lec6.pdf
- Kingma & Ba, Adam: A Method for Stochastic Optimization, ICLR 2015, arXiv:1412.6980.
- Reddi, Kale & Kumar, On the Convergence of Adam and Beyond, ICLR 2018, arXiv:1904.09237.
- Schmidt, Schneider & Hennig, Descending through a Crowded Valley: Benchmarking Deep Learning Optimizers, ICML 2021, https://proceedings.mlr.press/v139/schmidt21a.html
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.3 and §8.5, https://www.deeplearningbook.org/contents/optimization.html
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.3-4.6-4.7-facts.md

