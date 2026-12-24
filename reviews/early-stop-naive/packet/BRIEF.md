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
All toys › Chapter 5: Learning the lesson, not the answers

Toy 5.7 · about 12 minutes · Aggarwal §5.6

Know When to Stop

Your goal: keep the curve that does best on a quiz Siggy never practices on, and decide how long to wait for a better one before you stop training.

Press Start, then Play, and watch two misses: how far Siggy's curve is from the dots it practices on, and from a quiz it never practices on (in liveliness points; lower is better). On the way you'll meet overfitting during training, early stopping, patience, and why the quiz that picked the moment can't also be the judge.

Start
Playing together? Turn off stopping by patience. One of you watches the curve and Fig. 2 and shouts “stop!”; the other presses Stop here, then Keep training to check the call.

THE GOAL
Keep the curve with the lowest quiz miss so far (orange),
not practice (purple).
How long should you wait for a better one?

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

Fig. 1. Siggy's notebook (made up: synthetic). practice · quiz (never trained on) · envelope · the network's curve now · the curve a stop kept · orange arrows: where the curve leaves the paper.

0
0.5
1
1.5
2
2.5
3
3.5
typical miss
practice steps →
1
10
100
1,000
10,000
practice
quiz

Fig. 2. Misses as training goes on, lower is better (each mark along the bottom is ten times more steps, so equal stretches of training look wide early and tiny late; step 0's misses are under the paper): practice, quiz; the green ring is the quiz's best so far, the green flag a stop. Now no checks yet.

Step
0
Practice miss
1.89
Quiz miss
1.98
Field notes
Overtrained
Too impatient
Patient
Honest score
0 of 4
Your own moves count, even during the tour. Runs the tour loads for you don't.

Step 6 of 7 · Siggy says

Every world wobbles differently

One world is one story. In some, the quiz bottoms out early; in others it dips, rises and dips again. Over 200 made-up worlds, patience 30 usually kept exactly the same curve as patience 3, but when they differed, patience 30's usually did better on fresh checks. It never stopped sooner, so it always cost at least as many steps.

Press New world, then race fairly in that one world: run patience 3 and note where I stop and what I keep, then Start over, set 30, and run again. Did the extra waiting buy a different curve?

Prechelt's own count, over 1,296 training runs: waiting longer bought about 4% better results for about 4 times the training.

Back
Skip to free play
Next
TRAINING · one step downhill on the practice dots at a time
Play
Start over
Speed 
slow
medium
fast

Training speeds up as it goes and stops by itself at 50,000 steps.

STOP BY PATIENCE · early stopping, keeping the best curve
stop by myself when the quiz stops improving
Patience
10 checks

I check the quiz every 10 steps, so patience 10 means 100 steps without a new best (a new lowest quiz miss). If the quiz goes 1.0, 1.2, 1.1, that's two checks without a new best, even though the last one improved.

THE STOP · what was kept, and what came after
Stop here, keep the best so far

Stopping by patience is on: I'll stop myself and keep the best curve.

THE SEALED ENVELOPE · the test set: open it once, after stopping
Open the envelope

Sealed. It opens once you've stopped, to score the curve you kept.

WORLDS · a fresh notebook, quiz, envelope and starting network
New world
world no. 15

Start the tour again

Try this

Too long, too soon, just right, and an honest score.

Collect Siggy's four field notes with the controls beside the paper. They tick themselves, here and under the paper. Your own moves count, even during the tour; the tour's own settings don't.

Overtrained

Turn off stopping by patience and press Play. Train past 20,000 steps, until the quiz miss is at least 0.2 above its best.

·

Too impatient

Turn on stopping by patience with 3 checks or fewer and let it stop. Then press Keep training until the quiz beats the curve it kept.

·

Patient

Let stopping by patience stop on its own with a patience of 30 checks or more, keeping the best curve it saw.

·

Honest score

After a stop, open the sealed envelope to score the curve that was kept.

·

0 of 4 field notes so far.

More to try
Turn off stopping by patience and use “Stop here, keep the best so far” by eye. How close can you get to the quiz's best? Then keep training: were you early or late?
With patience 1, press New world a few times. How often do I give up in the first 100 steps?
Open the envelope at a stop, then keep training to 50,000 steps. Judged by the real miss (shown with the envelope) or by how jagged the orange curve gets, is the end curve better or worse than the one you kept? In real life there's no real miss, and you mustn't use the envelope to pick which curve to keep.
Watch the curve on the paper around the moment the quiz turns around. Where does it start to bend toward single dots?

What just happened

You stopped a learner before it learned too much.

Siggy's network practiced on 20 checks, one small step at a time, on all 20 at once. Here every step fit those 20 a little better, so its practice miss fell steadily, all the way to 0.50, below the 0.92 that her real rhythm itself scores on those dots: by then it was fitting the wobble. Its quiz, 10 checks it never trained on, told a different story: better for a while, then worse for a long stretch, as the curve bent toward single practice dots. That's overfitting, happening as training goes on.

So she watched the quiz, kept a copy of the best curve she'd seen, and stopped once the quiz hadn't beaten it for a while: her patience. Too little patience and a small early rise fooled her into quitting with a nearly flat line. More patience rode out the wobbles, for more steps.

Then the catch. The quiz chose the moment, so the kept curve's quiz miss was the best of many looks, which tends to flatter it. The honest score came from the sealed envelope, which played no part: the same lesson as Toy 5.2, with training time as the setting being chosen.

ON THE BENCH	IN THE TEXTBOOKS
a step	one gradient-descent update (here on all 20 practice checks: one epoch)
practice checks / the quiz / the sealed envelope	training set / validation set / test set
stopping when the quiz stops improving	early stopping
patience	patience: evaluations allowed without a new best
keeping the best curve	restoring the best weights (a checkpoint)
the kept curve's quiz miss	validation error at the chosen step (optimistic on average: it was used to choose)
the real miss	the true generalization error (unknowable outside a made-up world)

The science below · optional

For the curious: the rule and the sources.

You don't need any of this to play.

The rule, exactly

Every 10 steps, measure the quiz miss. If it's the lowest so far, save a copy of the network and reset a counter; if not, add one to the counter. When the counter reaches the patience, stop and hand back the saved copy. That's Algorithm 7.1 in Ian Goodfellow, Yoshua Bengio and Aaron Courville's Deep Learning, where p is “the ‘patience,’ the number of times to observe worsening validation set error before giving up”; in their loop, as in this toy, the counter resets only on a new best. They call early stopping “probably the most commonly used form of regularization in deep learning.”

Rolling back to the best copy is a choice, not part of stopping itself. The popular Keras library's early-stopping tool keeps the last weights unless you ask it to restore the best (its restore_best_weights setting is off by default), and its patience defaults to 0.

Why the quiz turns around

Neural networks tend to pick up the broad, smooth shape of the data first and the fine, jagged detail later. Nasim Rahaman and colleagues called this the spectral bias, “lower frequencies are learned first”, and noted that with high-frequency noise in the targets “the validation loss dips early in the training” (2019; they studied networks with a different bend, ReLU, on their own tasks, so it's a tendency, not a law). Siggy's two busy times are the smooth shape; the day-to-day wobble is the jagged part, so the quiz improves while the shape is learned and worsens once the wobble is.

For a simple linear model with squared error trained by plain gradient descent, Goodfellow and coauthors show that stopping early acts much like an L2 penalty on the weights, the leash of Toy 5.4: both shrink the weights most in the directions the data pin down least. The two match exactly only when the step size, the number of steps and the leash strength are tied together in a particular way (and, for other models, only “under the quadratic approximation of the objective function”); in general they give different weights. Both use the quiz to choose a setting, but early stopping tries every stopping time in a single run, where a leash needs a run for each strength.

Not always a U

Real quiz curves are bumpy. Lutz Prechelt, comparing stopping rules in 1998: “Real validation error curves almost always have more than one local minimum. The above curve exhibits as many as 16 local minima before severe overfitting begins at about epoch 400.” That's why a patience of 1 is risky: in this toy's world no. 15 it quit at step 20, keeping the step-10 curve, almost flat, whose real miss was 2.13; patience 30 stopped at step 4,080 and kept the lowest quiz miss of the whole run, from step 3,780, with a real miss of 1.25.

And some curves come back down. Preetum Nakkiran and colleagues found that in large networks trained on data with some wrong labels, the test error can fall, rise and then fall again with longer training (“epoch-wise double descent”), so “stopping the training when the test error starts to increase may not always be the best strategy.” Siggy's small network on clean-ish data shows the classic U; big modern models don't always.

Patience, measured

Across 200 made-up worlds: patience 30 never stopped sooner than patience 3 (it can't: it waits at least as long) and kept exactly the same curve in 178 worlds. Judged by the real miss on fresh checks, which only a made-up world can tell us, its curve was better in 20 and worse in 2. Patience 1 found the run's lowest quiz miss in 142 worlds, patience 30 in 169, patience 100 in 183.

Prechelt's own experiment, 1,296 training runs on 12 problems, came to a similar trade-off: slower stopping rules “allow for small improvements in generalization (here: about 4% on average), but cost much more training time (here: about factor 4 longer on average).”

Why the kept curve's quiz miss flatters, and what careful people do

A quiz miss for a network fixed in advance is a fair estimate (a little noisy). The quiz miss of the step picked because it was lowest tends not to be: the pick favours moments when the quiz's own luck was kind. That's the model-selection lesson of Toy 5.2, applied to one setting, how long to train. Our 200 worlds show the tendency: 65% of kept curves had a quiz miss lower (better-looking) than their real miss, against 44% at a step fixed in advance, and 53% for the envelope, which is fair but still has luck of its own.

Two more habits from the textbooks. Prechelt kept a separate test set to judge his stopping rules. And because early stopping holds data back from training, Goodfellow and coauthors describe retraining afterwards on the training and validation data together (Siggy's practice and quiz checks, never the envelope) for the number of steps the quiz picked (their Algorithm 7.2), while warning there's no perfect way to know whether to match the steps or the passes through the data.

The data and the network

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule. Every check is her made-up rhythm plus a bell-curve wobble with a spread of 1 point. Each world has 30 notebook checks (20 practice, 10 quiz, chosen by a seeded shuffle) and an envelope of 20, each spread one to a slice of the day.

The network has one input (the hour), 24 helpers that each bend it with tanh, and one output. It starts as a nearly flat line near the practice average: wide random pulls and moods so the helpers' bends spread across the day, and small random says in the answer. Each step is plain gradient descent on half the average squared miss over the practice checks, step size 0.1 (the same as 0.05 on the average squared miss itself), up to 50,000 steps. The quiz is checked every 10 steps. We showed you world no. 15 of the first 30 because it shows each part of the story plainly: an early stumble that fools a patience of 1, a clear best at step 3,780, and a quiz miss 1.31 above its best by step 20,000. Not every world is that tidy; the averages above are over 200.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §5.6 Early Stopping, §5.6.1 Understanding Early Stopping from the Variance Perspective. (The 1st edition numbers these 4.6 and 4.6.1.)
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §7.8 Early Stopping, free online.
Lutz Prechelt, “Early stopping — but when?” in Neural Networks: Tricks of the Trade, LNCS 1524 (Springer, 1998): 55–69, doi:10.1007/3-540-49430-8_3.
Nasim Rahaman and colleagues, “On the spectral bias of neural networks,” ICML 2019, arXiv:1806.08734.
Preetum Nakkiran and colleagues, “Deep double descent: where bigger models and more data hurt,” ICLR 2020, arXiv:1912.02292.
N. Morgan and H. Bourlard, “Generalization and parameter estimation in feedforward nets: some experiments,” Advances in Neural Information Processing Systems 2 (1990): 630–637, free online.
Keras, EarlyStopping (patience, restore_best_weights).

Peek at the code

The network and its watcher, in 101 lines.

This is the exact code the toy runs to train the network and decide when to stop, with no machine-learning library. You don't need it to play.

Show the code
// net.js: a small network that learns a curve one step at a
// time, and a watcher that knows when to stop it. This is the
// real code "Know When to Stop" runs, shown as it is, with no
// libraries. One number in (the hour), 24 helpers that each
// bend it with tanh, one number out.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)

import { seeded, gauss } from "../../widgets/fit/rng.js";

// The hour, squeezed to run from -1 (midnight) to 1 (midnight).
const squeeze = (hour) => hour / 12 - 1;

// A fresh network. Helper j has a pull a[j] and a mood b[j],
// spread out widely at random so the helpers bend in different
// places across the day, and a say v[j] in the answer, small at
// first. c is where the answer starts: the practice average, so
// her first guess is nearly a flat line near that average.
export function makeNet({ helpers = 24, seed = 1, level = 0 }) {
  const r = seeded(seed);
  const net = { a: [], b: [], v: [], c: level, steps: 0 };
  for (let j = 0; j < helpers; j++) {
    net.a.push(4 * gauss(r));
    net.b.push(3.2 * gauss(r));
    net.v.push(0.1 * gauss(r));
  }
  return net;
}

// Her guess at one hour: each helper's bent total, weighed by
// its say, added to c.
export function guess(net, hour) {
  const u = squeeze(hour);
  let y = net.c;
  for (let j = 0; j < net.a.length; j++) {
    y += net.v[j] * Math.tanh(net.a[j] * u + net.b[j]);
  }
  return y;
}

// The typical miss: the square root of the average squared miss.
export function miss(net, dots) {
  let s = 0;
  for (const d of dots) s += (guess(net, d.x) - d.y) ** 2;
  return Math.sqrt(s / dots.length);
}

// One step downhill on the practice dots only: work out how a
// nudge to each number would change HALF the average squared
// miss (backpropagation, Toy 2.2; the half just tidies the
// slope), then move every number `rate` times that, the other
// way.
export function step(net, dots, rate = 0.1) {
  const H = net.a.length, n = dots.length;
  const ga = new Array(H).fill(0), gb = new Array(H).fill(0);
  const gv = new Array(H).fill(0);
  let gc = 0;
  for (const d of dots) {
    const u = squeeze(d.x);
    const h = net.a.map((a, j) => Math.tanh(a * u + net.b[j]));
    let y = net.c;
    for (let j = 0; j < H; j++) y += net.v[j] * h[j];
    const e = (y - d.y) / n; // this dot's share of the blame
    gc += e;
    for (let j = 0; j < H; j++) {
      gv[j] += e * h[j];
      const back = e * net.v[j] * (1 - h[j] * h[j]);
      ga[j] += back * u;
      gb[j] += back;
    }
  }
  for (let j = 0; j < H; j++) {
    net.a[j] -= rate * ga[j];
    net.b[j] -= rate * gb[j];
    net.v[j] -= rate * gv[j];
  }
  net.c -= rate * gc;
  net.steps++;
  if (!Number.isFinite(net.c)) throw new Error("net.js: blew up");
}

export const copy = (net) => ({ a: [...net.a], b: [...net.b],
  v: [...net.v], c: net.c, steps: net.steps });

// The watcher: after every check of the quiz, keep a copy of the
// best network so far; stop when the quiz hasn't beaten that
// best for `patience` checks in a row.
export function watcher(patience) {
  return { patience, best: Infinity, at: 0, kept: null,
    since: 0, stopped: false };
}
export function look(w, net, quizMiss) {
  if (quizMiss < w.best) {
    w.best = quizMiss;
    w.at = net.steps;
    w.kept = copy(net);
    w.since = 0;
  } else if (++w.since >= w.patience) {
    w.stopped = true;
  }
  return w.stopped;
}

Fig. 3. net.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1989

The test set that was really a quiz.

In 1989 two speech-recognition researchers, N. Morgan at the International Computer Science Institute in Berkeley and H. Bourlard at Philips Research in Brussels, reported experiments on how big a network should be. Their most significant result, they wrote, was that “it was possible to greatly reduce the sensitivity to the choice of network size by directly observing the network performance on an independent test set during the course of learning.” They stopped iterating when it showed “no new test set performance improvement”, and said they had already found that necessary in their speech research.

One twist: the set they called “test” is what we'd call the quiz now, the validation set. And they kept a third set, “absolutely independent of the training procedure”, which they called “validation”: Siggy's sealed envelope. The words swapped places since; the idea didn't. And the idea is older than this study: mathematicians fitting unstable “inverse problems” to noisy measurements had studied stopping an iterative fit early since at least the 1970s.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/early-stop/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 5.6
Ask the Whole Litter
Next · Toy 5.8 →
Clean Up the Picture

Chapter 5 · Teaching Deep Learners to Generalize

5.1
Too Good to Be True
5.2
Hide Some Answers
5.3
Judging a Model
5.4
Shrink the Weights
5.5
Practice with Missing Whiskers
5.6
Ask the Whole Litter
5.7
Know When to Stop
you're here
5.8
Clean Up the Picture

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Know When to Stop · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/early-stop/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.7, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/early-stop (MIT).

## The learner's goal

Siggy, a cartoon black kitten, has a notebook of 30 checks of how lively she was (synthetic): 20 practice checks and 10 quiz checks her network never trains on, plus a sealed envelope of 20. The learner's goal: keep the curve that does best on a quiz Siggy never practices on, and decide how long to wait for a better one before you stop training. In the page's world they watch the practice miss keep falling while the quiz miss falls and then, for a long stretch, rises (overfitting during training); stop with a patience rule that keeps the best curve so far (early stopping); see too little patience quit too soon; and open the envelope only after stopping, because the quiz that chose the moment tends to flatter the curve it chose.

## How to help

- Ask before telling: "If practice keeps getting better, why might the quiz get worse?" works better than the answer.
- Don't hand over the stops. On the page's world no. 15: the quiz's best is at step 3,780; patience 1 stops at step 20 keeping step 10 (nearly a flat line), patience 30 stops at 4,080 keeping step 3,780.
- The four field notes count only for the learner's own moves after a tour preset: Overtrained (past 20,000 steps with the quiz at least 0.2 above its best), Too impatient (an auto-stop with patience 3 or less, then Keep training until the quiz beats the kept curve), Patient (an auto-stop with patience 30 or more), Honest score (open the envelope after a stop).
- Common mix-ups: a miss is lower-is-better (the typical gap, in liveliness points); patience counts checks with no NEW BEST, not checks where the quiz went up (1.0, 1.2, 1.1 is two checks without a new best); keeping (restoring) the best curve is a separate choice from stopping (Keras doesn't by default); the kept curve's quiz miss tends to be optimistic because the quiz chose it, while the untouched envelope is independent (with luck of its own); a U-shaped quiz curve is common, not guaranteed (several dips, or even a second descent in big models with noisy labels); early stopping acts much like an L2 leash in simple linear models, but the two generally shrink weights differently; if you retrain at the end, use the practice and quiz checks together and keep the envelope separate.
- Use their words first: practice, quiz, sealed envelope, patience, keep the best. Bring in training/validation/test set, early stopping, overfitting, regularization, epoch and checkpoint when they're ready.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: studying for an exam with past papers; at some point more drilling of the same questions just memorizes them.

## What the toy shows

Watch the practice miss and the quiz miss part ways, keep the best curve so far, and decide how long to wait before you stop.

### The guided tour (what Siggy says, step by step)

1. **Practice makes perfect?** My notebook has 30 checks of how lively I was. 20 are practice (the filled dots) and 10 are a quiz (the hollow ones) that my network never trains on. My network has 24 helpers, each bending the hour its own way, and it starts out as a nearly flat line near my average. Every step nudges all of them to fit the practice dots a little better.
   *Try it:* Press Play. Watch my practice miss (purple) and my quiz miss (orange) in Fig. 2.
   *Note:* A miss is how far my curve's guesses are from the dots, in liveliness points, with big misses counting extra. Lower is better. Each mark along the bottom of Fig. 2 is ten times more steps than the last, so equal stretches of training look wide early and tiny late.
2. **The quiz turns around.** Here, practice keeps getting better, step after step. The quiz got better for a while too, and then, for a long stretch, it got worse. Late in training my curve bends toward single practice dots, wobbles and all: quirks of those 20 dots that don't help me guess fresh ones.
   *Try it:* Let it play to the end, 50,000 steps. The green ring in Fig. 2 marks the quiz's best so far.
3. **A rule for stopping.** Stopping at the very best moment takes hindsight. Here's a rule that doesn't: I check my quiz every 10 steps and keep a copy of the best curve so far. When the quiz hasn't beaten that best for a while, I stop and keep the copy. How long 'a while' is, counted in checks, is my patience.
   *Try it:* Set patience to 1 check, then press Play. Where do I stop?
   *Note:* Patience counts checks without a new best, a new lowest quiz miss. If the quiz goes 1.0, 1.2, 1.1, that's two checks without a new best, even though the last one improved.
4. **Patience.** Real quiz curves wobble. Lutz Prechelt, who compared stopping rules in 1998, showed a real one with 16 dips before it truly turned around. More patience rides out the wobbles, at the price of training longer.
   *Try it:* Set patience to 30 checks and press Play from the start.
5. **Is the quiz miss honest now?** I've stopped with patience 30 and kept my best curve. But my quiz chose which moment to keep: of all the moments I checked, I kept the one where the quiz looked best, partly by luck. So the quiz miss of the kept curve tends to make it look better than it really is. The sealed envelope's 20 checks played no part in choosing: an independent score, though it has some luck of its own.
   *Try it:* Press Open the envelope, and compare it with the quiz.
   *Note:* Opening it also shows something nobody gets in real life: the curve's real miss on brand-new checks, worked out from my true rhythm.
6. **Every world wobbles differently.** One world is one story. In some, the quiz bottoms out early; in others it dips, rises and dips again. Over 200 made-up worlds, patience 30 usually kept exactly the same curve as patience 3, but when they differed, patience 30's usually did better on fresh checks. It never stopped sooner, so it always cost at least as many steps.
   *Try it:* Press New world, then race fairly in that one world: run patience 3 and note where I stop and what I keep, then Start over, set 30, and run again. Did the extra waiting buy a different curve?
   *Note:* Prechelt's own count, over 1,296 training runs: waiting longer bought about 4% better results for about 4 times the training.
7. **Your turn.** Four field notes: overtrain me on purpose, catch an impatient stop, make a patient one, and open the envelope only after stopping.
   *Try it:* Use the controls yourself. The notes under the paper tick themselves.

### The world

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule.

The same made-up rhythm as Chapter 5 (busy near dawn and dusk), each check that rhythm plus a bell-curve wobble of spread 1. Each world has its own seeded notebook, quiz, envelope and starting network; the page opens on world no. 15, chosen from the first 30 because it shows each part of the story plainly (New world steps through others).

- The network: one input (the hour, squeezed to −1..1), 24 tanh helpers, one output; it starts as a nearly flat line near the practice average (wide random input weights and shifts so the bends spread across the day, small random output weights). Plain gradient descent on half the average squared miss over the 20 practice checks, step size 0.1 (the same as 0.05 on the average squared miss itself), up to 50,000 steps.
- The quiz is checked every 10 steps. Patience (in checks): 1, 3, 10, 30, 100. With stopping by patience on, training stops after that many checks in a row without a new best and keeps the best curve seen. "Stop here" does the same by hand. Keep training carries on after a stop.
- The envelope opens only after a stop and scores the kept curve. The real miss (only a made-up world knows it) is the curve's expected typical miss on brand-new checks.

World no. 15: practice miss 1.89 at the start, 0.50 at 50,000 steps (it never rises between checks). The quiz is 1.98 at the start, best 0.84 at step 3,780, 2.15 at step 20,000 and 3.14 at the end. Real miss of the best-quiz curve 1.25, of the end curve 1.78; the envelope scores the best-quiz curve 1.31. Stops: patience 1: stop 20, kept step 10, real 2.13, beaten by the quiz at step 100; patience 3: stop 40, kept step 10, real 2.13, beaten by the quiz at step 100; patience 10: stop 3,880, kept step 3,780, real 1.25; patience 30: stop 4,080, kept step 3,780, real 1.25; patience 100: stop 4,780, kept step 3,780, real 1.25.

Over 200 worlds (survey.json): the best-quiz curve beat the end curve on real miss in 193 (1.26 vs 1.70 on average). Average real miss of the kept curve by patience: 1: 1.36 (median stop 380); 3: 1.33 (median stop 420); 10: 1.27 (median stop 550); 30: 1.26 (median stop 780); 100: 1.25 (median stop 1,540). Patience 30 vs 3: same curve 178; judged by real miss, better 20, worse 2. Kept curve's quiz below its real miss in 130 worlds (mean 1.16 vs 1.26); the envelope in 106 (mean 1.24); a quiz at the fixed step 1,000 in 88 (mean 1.32 vs 1.27).

Field notes: Overtrained (Turn off stopping by patience and press Play. Train past 20,000 steps, until the quiz miss is at least 0.2 above its best.); Too impatient (Turn on stopping by patience with 3 checks or fewer and let it stop. Then press Keep training until the quiz beats the curve it kept.); Patient (Let stopping by patience stop on its own with a patience of 30 checks or more, keeping the best curve it saw.); Honest score (After a stop, open the sealed envelope to score the curve that was kept.).

### What the glow means

The paper: filled purple dots are practice checks, hollow dots the quiz, gold squares the envelope once it's open; the orange line is the network's curve now, and after a stop green dashes show the curve that was kept (they stay put if training goes on). Fig. 2: practice miss (purple) and quiz miss (orange), each labeled at its newest point, against steps on a powers-of-ten axis (equal stretches of training look wide early and tiny late); a green ring marks the quiz's best so far, a green flag a stop, a thin orange line the step now.

## The code the toy runs (exactly)

```js
// net.js: a small network that learns a curve one step at a
// time, and a watcher that knows when to stop it. This is the
// real code "Know When to Stop" runs, shown as it is, with no
// libraries. One number in (the hour), 24 helpers that each
// bend it with tanh, one number out.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)

import { seeded, gauss } from "../../widgets/fit/rng.js";

// The hour, squeezed to run from -1 (midnight) to 1 (midnight).
const squeeze = (hour) => hour / 12 - 1;

// A fresh network. Helper j has a pull a[j] and a mood b[j],
// spread out widely at random so the helpers bend in different
// places across the day, and a say v[j] in the answer, small at
// first. c is where the answer starts: the practice average, so
// her first guess is nearly a flat line near that average.
export function makeNet({ helpers = 24, seed = 1, level = 0 }) {
  const r = seeded(seed);
  const net = { a: [], b: [], v: [], c: level, steps: 0 };
  for (let j = 0; j < helpers; j++) {
    net.a.push(4 * gauss(r));
    net.b.push(3.2 * gauss(r));
    net.v.push(0.1 * gauss(r));
  }
  return net;
}

// Her guess at one hour: each helper's bent total, weighed by
// its say, added to c.
export function guess(net, hour) {
  const u = squeeze(hour);
  let y = net.c;
  for (let j = 0; j < net.a.length; j++) {
    y += net.v[j] * Math.tanh(net.a[j] * u + net.b[j]);
  }
  return y;
}

// The typical miss: the square root of the average squared miss.
export function miss(net, dots) {
  let s = 0;
  for (const d of dots) s += (guess(net, d.x) - d.y) ** 2;
  return Math.sqrt(s / dots.length);
}

// One step downhill on the practice dots only: work out how a
// nudge to each number would change HALF the average squared
// miss (backpropagation, Toy 2.2; the half just tidies the
// slope), then move every number `rate` times that, the other
// way.
export function step(net, dots, rate = 0.1) {
  const H = net.a.length, n = dots.length;
  const ga = new Array(H).fill(0), gb = new Array(H).fill(0);
  const gv = new Array(H).fill(0);
  let gc = 0;
  for (const d of dots) {
    const u = squeeze(d.x);
    const h = net.a.map((a, j) => Math.tanh(a * u + net.b[j]));
    let y = net.c;
    for (let j = 0; j < H; j++) y += net.v[j] * h[j];
    const e = (y - d.y) / n; // this dot's share of the blame
    gc += e;
    for (let j = 0; j < H; j++) {
      gv[j] += e * h[j];
      const back = e * net.v[j] * (1 - h[j] * h[j]);
      ga[j] += back * u;
      gb[j] += back;
    }
  }
  for (let j = 0; j < H; j++) {
    net.a[j] -= rate * ga[j];
    net.b[j] -= rate * gb[j];
    net.v[j] -= rate * gv[j];
  }
  net.c -= rate * gc;
  net.steps++;
  if (!Number.isFinite(net.c)) throw new Error("net.js: blew up");
}

export const copy = (net) => ({ a: [...net.a], b: [...net.b],
  v: [...net.v], c: net.c, steps: net.steps });

// The watcher: after every check of the quiz, keep a copy of the
// best network so far; stop when the quiz hasn't beaten that
// best for `patience` checks in a row.
export function watcher(patience) {
  return { patience, best: Infinity, at: 0, kept: null,
    since: 0, stopped: false };
}
export function look(w, net, quizMiss) {
  if (quizMiss < w.best) {
    w.best = quizMiss;
    w.at = net.steps;
    w.kept = copy(net);
    w.since = 0;
  } else if (++w.since >= w.patience) {
    w.stopped = true;
  }
  return w.stopped;
}
```

## The science, briefly

- Goodfellow, Bengio & Courville, Deep Learning §7.8: early stopping is 'probably the most commonly used form of regularization in deep learning'. Algorithm 7.1 defines p, 'the "patience," the number of times to observe worsening validation set error before giving up', with a counter that resets only on a new best, and returns the best parameters. For 'a simple linear model with a quadratic error function and simple gradient descent' it can be equivalent to L2 regularization when the settings are matched in a particular way (and only approximately in general); both use validation data to pick a setting, but early stopping tries every stopping time in one run. Algorithm 7.2: retrain on the training and validation data together for the chosen number of steps (the test set stays separate).
- Prechelt (1998): 'Real validation error curves almost always have more than one local minimum' (16 in his example); over 1,296 runs, slower stopping criteria gave 'about 4% on average' better generalization for 'about factor 4 longer' training.
- Keras EarlyStopping: patience defaults to 0 and restore_best_weights defaults to False.
- Rahaman et al. (2019), the spectral bias: 'lower frequencies are learned first'; with high-frequency noise 'the validation loss dips early in the training' (studied for ReLU networks).
- Nakkiran et al. (2020): epoch-wise double descent in large models with label noise; 'stopping the training when the test error starts to increase may not always be the best strategy.'
- History: Morgan & Bourlard (NIPS 2, 1989; published 1990) stopped training when an independent set showed 'no new test set performance improvement'; their 'test' set is today's validation set and their 'validation' set today's test set. Stopping iterations early in inverse problems goes back at least to Strand (1974), on Landweber's 1951 iteration.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.6 Early Stopping, §5.6.1 Understanding Early Stopping from the Variance Perspective).
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §7.8, https://www.deeplearningbook.org/contents/regularization.html
- Prechelt, Early Stopping — But When?, Neural Networks: Tricks of the Trade, LNCS 1524 (1998) 55–69, doi:10.1007/3-540-49430-8_3.
- Rahaman et al., On the Spectral Bias of Neural Networks, ICML 2019, arXiv:1806.08734.
- Nakkiran et al., Deep Double Descent, ICLR 2020, arXiv:1912.02292.
- Morgan & Bourlard, Generalization and Parameter Estimation in Feedforward Nets: Some Experiments, NIPS 2 (1990) 630–637.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.7-6.1-6.2-facts.md

