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

Toy 5.4 · about 12 minutes · Aggarwal §5.4

Shrink the Weights

Your goal: tame Siggy's wild curve without taking away its wiggle: put a leash on its weights and find a strength that guesses the hollow quiz dots well.

A leash puts a price on big weights, the numbers that shape Siggy's curve, and calms it down. One leash shrinks them as a group, usually keeping every one; the other, once it's strong enough, sets some to exactly zero, and you'll see why.

Start
Playing together? One of you sets the leash; the other guesses how many terms L1 will keep.

In the textbook: regularization · L2 (ridge) · L1 (the lasso)

THE GOAL
Don't lower the wild curve's wiggle (11).
Put a leash on its weights: L2 or L1.
Find a strength that guesses the hollow dots well.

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

Practice miss
0.74
Quiz miss
1.48
Terms in use
7 of 11
7 terms kept
Kept: u, u², u³, u⁴, u⁵, u⁶, u¹¹
Field notes
Tamed by L2
A few terms
On a corner
Too tight
0 of 4
Your own moves count, even during the tour. The tour's own settings don't.
Fig. 1. Toy 5.1's day 1 (made up: synthetic). practice · quiz · the leashed curve · the same curve with no leash · orange arrows: where the curve leaves the paper (those guesses still count).

L1 leash 0.0032: practice miss 0.74, quiz miss 1.48, 7 terms in use.

Step 6 of 7 · Siggy says

Don't read too much into a zero

Careful, though. On my day, u, u³ and u⁵ rise and fall almost together, and so do u², u⁴ and u⁶. When L1 keeps one, it may drop a look-alike that would have done nearly as well. A zero means "not needed, given the others, at this leash", not "doesn't matter".

Drag one practice dot up or down a little and watch the Kept list under the paper (and the bars in Fig. 2).

Back
Skip to free play
Next
LEASH · a price on big weights (the penalty)
No leash
L2: gentle
L1: drops terms
STRENGTH · how hard the leash pulls (λ, the Greek letter lambda)
Strength
0.0032

loose
tight

Each notch makes the leash about three times stronger: from a billionth (10⁻⁹) up to 10.

weight (bars stop at ±20)
u
u²
u³
u⁴
u⁵
u⁶
u⁷
u⁸
u⁹
u¹⁰
u¹¹
0
0
0
0
Fig. 2. The curve's 11 weights, one bar per term (after each term is rescaled to the same size). A small 0 means exactly zero: the biggest weight is 26.3; 7 of 11 terms in use; dropped: u⁷, u⁸, u⁹, u¹⁰.
DOTS · the practice checks are yours to move

Tap the paper to add a practice dot, drag one to move it, drag it off the paper to remove it.

Back to day 1
Clear the practice dots

Start the tour again

Try this

Two leashes, four field notes.

Collect Siggy's four field notes with the controls beside the paper. They tick themselves, here and under the paper. Your own moves count, even during the tour; the tour's own settings don't.

Tamed by L2

Find an L2 leash whose quiz miss is within 10% of the best any L2 strength on the slider gets.

·

A few terms

Find an L1 leash that keeps 3 terms or fewer, but not none.

·

On a corner

Find an L1 leash length that puts the dot in the two-weight picture (Fig. 4) on a corner of the diamond: one weight exactly zero.

·

Too tight

Find an L1 leash so strong it drops every term: the curve is just a flat line at the average.

·

0 of 4 field notes so far.

More to try
Set L1 at 0.0032 and note which terms survive. Drag the 7:15 am dot up a notch. Did the survivors change?
With L2, find two quite different strengths with nearly the same quiz miss. Do their curves look alike?
Clear the dots and tap in six of your own. With no leash the toy refuses to draw 11 terms. Does a leash fix that? Why can it?
Fig. 4 is a separate two-term curve with its own leash. Choose L2 and shorten that leash all the way. Does either weight reach zero before the circle closes?
At the tightest L1 leash the curve is a flat line. At what height, and why that one?

What just happened

You charged the curve for big weights.

Siggy's wild curve hit every practice dot by balancing enormous weights against each other. Instead of taking away wiggle, you added a price: fit the dots, but pay for big weights. L2 charges by each weight's square, so the biggest weights shrink hardest; the weights shrink as a group (one can even grow for a while as its partners shrink), and on our days none ever landed on exactly zero. L1 charges by each weight's size, the same price per unit for big and small, so for a weight that wasn't earning much, the cheapest choice is zero: its term drops out.

Too loose a leash leaves the curve wild; too tight flattens it into a line. In between, the curve keeps Siggy's two busy times and stops chasing every wobble. Neural networks use the same two penalties on their weights; Aggarwal notes that L1's zeros are like dropping connections from the network.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the leash		a penalty (regularization)
strength	λ	the regularization parameter
L2, a gentle leash	½·λ·Σw²	ridge regression; with plain gradient descent, weight decay
L1, a leash that drops terms	λ·Σ|w|	the lasso
terms in use		nonzero coefficients (sparsity)
the quiz dots		a validation set (choosing λ)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play.

What the leash adds

Without a leash, the curve's weights make the average squared miss on the practice dots as small as possible. A leash adds a price for the weights:

L2: ½·average(miss²) + ½·λ·(w₁² + w₂² + … )
L1: ½·average(miss²) + λ·(|w₁| + |w₂| + … )

Two details matter. First, each term (u, u², …) is rescaled to average 0 and typical size 1 on the practice dots before the price is charged; otherwise a term that happens to be numerically small would need a big weight and be punished unfairly. Second, the curve's starting level, its average height, is never leashed: leashing it would pull the whole curve toward zero liveliness for no reason. Robert Tibshirani's lasso paper and The Elements of Statistical Learning both do it this way.

Why exactly zero? Two ways to see it

The picture. Tibshirani drew it in 1996 for two weights: “The elliptical contours of this function … are centred at the OLS estimates; the constraint region is the rotated square. The lasso solution is the first place that the contours touch the square, and this will sometimes occur at a corner, corresponding to a zero coefficient.” For ridge, “there are no corners for the contours to hit and hence zero solutions will rarely result.” Fig. 4 draws that picture from this toy's numbers: a stronger leash means a smaller diamond (or circle), and the dot is where the smallest ring that reaches it touches. Note his words “sometimes” and “rarely”: zeros aren't guaranteed, and with more than two weights there are many more corners and edges.

The arithmetic. In the simplest case, when the terms don't overlap at all, the lasso takes each no-leash weight and moves it toward zero by λ, stopping at zero if it gets there; ridge divides it by 1 + λ, which never reaches zero. That's “soft-thresholding”, and it's the soft function in the code below: if a weight's pull from the dots is no bigger than the leash, it becomes exactly zero. Aggarwal's slides explain L1's pull the same way, through each training step pushing every weight toward zero by the same amount. (An ordinary step can overshoot zero; methods built on soft-thresholding, like this toy's, are what land exactly on it.)

What a zero does and doesn't mean

On Siggy's day, u, u³ and u⁵ rise and fall almost together, and so do the even powers. Hui Zou and Trevor Hastie (2005) put the consequence plainly: with a group of highly correlated variables, “the lasso tends to select only one variable from the group and does not care which one is selected.” So a dropped term isn't proof it's useless; a look-alike may be carrying its share. Nudge a dot, and the survivors can swap.

Ridge's history, and choosing λ

Arthur Hoerl and Robert Kennard introduced ridge regression in 1970 for data whose predictors overlap, where plain least squares is “sensitive to a number of ‘errors’.” Their argument is a bias–variance one: “it is possible to move to k > 0, take a little bias, and substantially reduce the variance.” Under their assumptions, they proved some positive amount always lowers the average error in estimating the weights, across repeated samples; it promises no particular amount and nothing about any one quiz. The amount has to be chosen, today usually by validation, as you did with the quiz dots. The name comes from Hoerl's earlier “ridge analysis” of response surfaces, not from a ridge in the curve. The same mathematics had grown up separately in the Soviet Union, in Andrey Tikhonov's work on unstable “inverse problems” (1943, 1963); in neural networks, The Elements of Statistical Learning notes, penalizing the sum of squares “is known as weight decay.” With plain gradient descent the two are the same; with adaptive optimizers such as Adam they are not, and Ilya Loshchilov and Frank Hutter (2019) proposed keeping them separate.

The data and the numbers

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule. The dots are Toy 5.1's day 1. L2 is solved exactly through a singular value decomposition. L1 follows the lasso's exact path (it bends only where a term joins or leaves), and the answer is checked with sweeps of soft-thresholding, which must leave every weight where it is; if they can't settle, the toy says so under the paper and holds back the field notes. The strength slider runs from 10⁻⁹ to 10, each notch about 3.16 times the last.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §5.4 Penalty-Based Regularization, §5.4.2 L₁-Regularization, §5.4.3 L₁- or L₂-Regularization? (The 1st edition numbers these 4.4.) His slides are at charuaggarwal.net.
Arthur E. Hoerl and Robert W. Kennard, “Ridge regression: biased estimation for nonorthogonal problems,” Technometrics 12 (1970): 55–67, doi:10.1080/00401706.1970.10488634.
Robert Tibshirani, “Regression shrinkage and selection via the lasso,” Journal of the Royal Statistical Society B 58 (1996): 267–288, doi:10.1111/j.2517-6161.1996.tb02080.x; and “… a retrospective,” 73 (2011): 273–282, doi:10.1111/j.1467-9868.2011.00771.x.
Hui Zou and Trevor Hastie, “Regularization and variable selection via the elastic net,” Journal of the Royal Statistical Society B 67 (2005): 301–320, doi:10.1111/j.1467-9868.2005.00503.x.
Trevor Hastie, Robert Tibshirani and Jerome Friedman, The Elements of Statistical Learning, 2nd ed. (Springer, 2009), §3.4 and Fig. 2.11, free online.

Peek at the code

Both leashes, in 124 lines.

This is the exact code the toy runs, with no machine-learning library. Look for soft: the line if (Math.abs(rho) <= lam) return 0; is where L1 drops a term. L2 is the ridge option passed to solve in svd.js, and the exact L1 path is in path.js, both on GitHub. You don't need it to play.

Show the code
// fit.js: fit a curve to dots. This is the real code the
// Chapter 5 toys run, shown as it is, with no libraries (svd.js
// beside it does the matrix arithmetic). A curve is a starting
// level plus a WEIGHT times each of a few TERMS.

import { solve, polish, balanced } from "./svd.js";
import { lassoPath, onPath } from "./path.js";

const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;

// A polynomial's terms: u, u², u³, ... up to its degree. u is the
// hour squeezed to run from −1 to 1, so no term starts out huge.
export function polyTerms(degree, [lo, hi]) {
  const names = [];
  for (let k = 1; k <= degree; k++) names.push(k === 1 ? "u" : `u^${k}`);
  return {
    degree,
    names,
    of(x) {
      const u = (2 * (x - lo)) / (hi - lo) - 1;
      const t = [];
      for (let k = 1; k <= degree; k++) t.push(u ** k);
      return t;
    },
  };
}

// The L1 leash, one weight at a time. rho is how much this term
// could still explain. If that's no more than the leash, lam, the
// weight becomes exactly zero. That is why L1 drops whole terms.
export function soft(rho, lam) {
  if (Math.abs(rho) <= lam) return 0;
  return rho > 0 ? rho - lam : rho + lam;
}

// One sweep through the weights. r holds the misses left over.
function sweepL1(Z, r, w, lam) {
  const N = Z.length;
  let moved = 0;
  for (let j = 0; j < w.length; j++) {
    let rho = 0, size = 0;
    for (let i = 0; i < N; i++) {
      rho += Z[i][j] * (r[i] + Z[i][j] * w[j]);
      size += Z[i][j] * Z[i][j];
    }
    if (!size) continue;
    const nw = soft(rho / N, lam) / (size / N);
    for (let i = 0; i < N; i++) r[i] -= Z[i][j] * (nw - w[j]);
    moved = Math.max(moved, Math.abs(nw - w[j]));
    w[j] = nw;
  }
  return moved;
}

// A curve this delicate can't be trusted: a hair's nudge to one
// dot could swing it wildly, and past NONSENSE the computer's
// own rounding would swamp the answer.
export const SHAKY = 1e6, NONSENSE = 1e11;

// leash: "none", "l2" (a gentle pull on every weight) or "l1".
// lam: how strong the leash is. start: weights to begin from.
export function fitCurve(dots, { terms, leash = "none", lam = 0,
  start = null }) {
  const N = dots.length, p = terms.names.length;
  if (!N) return { ok: false, status: "empty" };
  const level = mean(dots.map((d) => d.y));
  const y = dots.map((d) => d.y - level);
  // Rescale every term to average 0 and typical size 1 on these
  // dots, so a leash pulls on each one equally. The starting
  // level is never leashed.
  const raw = dots.map((d) => terms.of(d.x));
  const mu = [], sd = [];
  for (let j = 0; j < p; j++) {
    mu.push(mean(raw.map((t) => t[j])));
    sd.push(Math.sqrt(mean(raw.map((t) => (t[j] - mu[j]) ** 2))));
  }
  const Z = raw.map((t) =>
    t.map((v, j) => (sd[j] > 1e-12 ? (v - mu[j]) / sd[j] : 0)));

  let w, status = "ok", cond = 1;
  if (leash === "l1" && lam > 0) {
    // Start from the exact path (path.js: loosen the leash from
    // "all zero" to here), then check it the honest way: a sweep
    // of soft-thresholding must leave every weight where it is.
    const path = lassoPath(Z, y, { lamMin: lam }).corners;
    w = onPath(path, lam) ?? (start ? start.slice() : Z[0].map(() => 0));
    const r = y.map((v, i) =>
      v - Z[i].reduce((a, z, j) => a + z * w[j], 0));
    const still = 1e-9 * Math.max(1, ...w.map(Math.abs));
    let moved = sweepL1(Z, r, w, lam);
    for (let s = 1; s <= 20000 && moved > still; s++) {
      moved = sweepL1(Z, r, w, lam);
      const exact = s % 25 === 0 && polish(Z, y, lam, w);
      if (exact) { w = exact; moved = 0; }
    }
    if (!balanced(Z, y, w, lam, 1e-6)) status = "slow";
  } else {
    const ridge = leash === "l2" ? lam : 0;
    const fit = solve(Z, y, { ridge });
    if (!fit.unique) return { ok: false, status: "too-few", p, N };
    w = fit.w;
    if (!ridge) cond = fit.cond;
    if (cond > NONSENSE) return { ok: false, status: "too-few", p, N };
    if (cond > SHAKY) status = "shaky";
  }
  const predict = (x) => {
    const t = terms.of(x);
    let v = level;
    for (let j = 0; j < p; j++) {
      if (w[j] && sd[j] > 1e-12) v += (w[j] * (t[j] - mu[j])) / sd[j];
    }
    return v;
  };
  const used = w.filter((v) => v !== 0).length;
  return { ok: true, status, predict, weights: w, level, used, cond,
    p, N, leash, lam };
}

// The typical miss: the square root of the average squared miss,
// in the same units as the dots.
export function miss(predict, dots) {
  if (!dots.length) return NaN;
  return Math.sqrt(mean(dots.map((d) => (predict(d.x) - d.y) ** 2)));
}

Fig. 5. fit.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1996

A gentler name than a garrote.

In 1996 the statistician Robert Tibshirani published a method he called the lasso: the “least absolute shrinkage and selection operator.” It “shrinks some coefficients and sets others to 0.” His most direct inspiration was Leo Breiman's “non-negative garrote,” which also shrank and dropped terms, in two stages. Tibshirani combined the stages into one and, as he wrote fifteen years later, “as a Canadian I also wanted a gentler name.”

It wasn't an instant hit. “After publication, the paper did not receive much attention until years later,” he recalled, guessing that computers were slow, that the advantages of sparsity “were not immediately appreciated (by me or the community),” and that there was no easy way yet to share software. The line in the code above that returns zero is where it happens.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/shrink/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 5.3
Judging a Model
Next · Toy 5.5 →
Practice with Missing Whiskers

Chapter 5 · Teaching Deep Learners to Generalize

5.1
Too Good to Be True
5.2
Hide Some Answers
5.3
Judging a Model
5.4
Shrink the Weights
you're here
5.5
Practice with Missing Whiskers
5.6
Ask the Whole Litter
5.7
Know When to Stop
5.8
Clean Up the Picture

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Shrink the Weights · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/shrink/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.4, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/shrink (MIT).

## The learner's goal

Siggy, a cartoon black kitten, has a wild curve (a polynomial of degree 11) through 12 practice checks of how lively she was (synthetic); 12 hollow checks are her quiz. The learner's goal: tame Siggy's wild curve without taking away its wiggle: put a leash on its weights and find a strength that guesses the hollow quiz dots well. The leash is a penalty on the weights: L2 (ridge, ½·λ·Σw²) shrinks every weight; L1 (lasso, λ·Σ|w|) shrinks and sets some exactly to zero, dropping terms. A two-weight picture shows why L1 makes exact zeros (the diamond's corners).

## How to help

- Ask before telling: "What do you think happens to the biggest bar if you tighten the leash?" works better than the answer.
- Don't hand over the strengths. On day 1, L2's quiz miss is within 10% of its best at 10⁻⁷, 3.2 × 10⁻⁷, 10⁻⁴; L1 keeps 3 or fewer terms (but some) at 0.32, 1; the two-weight dot (Fig. 4, its own leash-length slider) sits on a corner at lengths 5%, 10%, 15%, 20%.
- The four field notes count only for leashes the learner sets after a tour step's preset: L2 within 10% of its best quiz miss; L1 with 1 to 3 terms in use; L1 with the Fig. 4 dot on a corner of the diamond (exactly one of the two weights zero; Fig. 4 has its own leash-length slider); L1 dropping every term (a flat line).
- Common mix-ups: L1 doesn't always zero weights (only when the leash is strong enough); a zero means 'not needed given the other terms at this leash', not 'doesn't matter' (u, u³, u⁵ are near look-alikes, so L1 may keep one and drop another); ridge shrinks but essentially never zeroes; the diamond picture is for two weights (with 11 there are many more corners and edges).
- The leash is chosen with the hollow quiz dots here, which is fine for choosing; for an honest final score you'd need a sealed test set (Toy 5.2).
- Use their words first: leash, strength, weights, terms in use, dropped. Bring in regularization, penalty, λ, ridge (L2), lasso (L1), sparsity and weight decay when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

L2 and L1 regularization: a gentle leash, and a leash that drops whole terms.

### The guided tour (what Siggy says, step by step)

1. **Remember this curve?** We made up 12 checks of how lively I was through a day. The curve learns from the filled dots; I'll use the hollow ones as a quiz to choose with. This is my wild wiggle-11 curve from Too Good to Be True: perfect on practice, terrible on the quiz. Each bar in Fig. 2 is one term's weight: how much of one shape (u, u², u³ ..., where u is the hour squeezed to run from −1 to 1) goes into the curve. A negative weight flips its shape. This time I'll keep the wiggle and put the weights on a leash.
   *Try it:* Look at Fig. 2. How many bars run off the chart? Then pick L2 and drag the leash strength.
   *Note:* A miss is the gap between the curve and a dot, in liveliness points. The typical miss combines them all, counting big gaps extra. Lower is better. It never includes the leash's price.
2. **A gentle leash on every weight.** The L2 leash adds a cost for big weights: their squares, added up. The weights get pulled toward zero as a group, the biggest hardest. Even the faintest leash on the slider, a billionth, calms the curve a little, and the hidden miss drops.
   *Try it:* Drag the strength up a notch at a time. Each notch makes the leash about three times stronger. Watch the curve settle and the bars shrink.
3. **How tight?** Fig. 3 shows every strength at once. The practice miss rises as the leash tightens: the curve can't chase every dot anymore. The quiz miss (the hollow dots) drops fast, wobbles along the middle, and rises again at the top, where the leash is so tight the curve goes nearly flat.
   *Try it:* Find the strength where the quiz line in Fig. 3 is lowest, and set it.
   *Note:* I'm choosing the leash with the hollow dots, so they're my quiz now. A sealed envelope (Toy 5.2) would give the honest final score.
4. **A leash that drops terms.** Now the L1 leash: a cost for each weight's size, not its square. It pulls every weight toward zero with the same force, small ones too, and a weight that can't pull back hard enough lands on exactly zero. Its term is dropped from the curve.
   *Try it:* Drag the strength up and count the terms in use, under the paper, as bars vanish. Then switch to L2 at the same strength. Any bars at exactly zero?
5. **Why exactly zero?** Fig. 4 is a curve with just two terms, u and u², so every pair of weights fits on a map. The purple rings join pairs with equal practice miss around the no-leash best (the plus). The green diamond is every pair an L1 leash of this length allows; the dot is the best pair inside. Shorten the leash and the diamond shrinks, until the dot catches on a corner, on an axis, where one weight is exactly zero.
   *Try it:* Shorten the leash with the slider under Fig. 4 and watch the dot. Then pick L2: its shape is a circle, with no corners to catch on.
   *Note:* Here the leash is a length rather than a strength: the shape holds every pair of weights small enough to fit. Every length matches some strength. It's a picture for two terms; with 11 there are many more corners and edges, which is why zeros come up so often.
6. **Don't read too much into a zero.** Careful, though. On my day, u, u³ and u⁵ rise and fall almost together, and so do u², u⁴ and u⁶. When L1 keeps one, it may drop a look-alike that would have done nearly as well. A zero means "not needed, given the others, at this leash", not "doesn't matter".
   *Try it:* Drag one practice dot up or down a little and watch the Kept list under the paper (and the bars in Fig. 2).
7. **Your turn.** Fill in my four field notes: L2 at its best for the quiz, L1 down to a few terms, the two-weight dot on a corner, and a leash so tight it drops everything.
   *Try it:* Your own moves count, even during the tour; the tour's own settings don't. The notes under the paper tick themselves.

### The world

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule.

Day 1 of Toy 5.1: practice checks at 12:30 am, 2:00 am, 4:45 am, 7:15 am, 9:15 am, 10:45 am, 1:00 pm, 3:15 pm, 5:15 pm, 7:45 pm, 9:30 pm, 11:30 pm; quiz checks at 1:15 am, 3:15 am, 5:45 am, 8:00 am, 10:00 am, 11:45 am, 2:00 pm, 4:15 pm, 6:30 pm, 8:30 pm, 10:15 pm, 11:45 pm. Each check is the rhythm plus a bell-curve wobble of spread 1. The learner can drag, add and remove practice dots.

- The curve: a polynomial of degree 11 in u (the hour squeezed to run from −1 to 1). Before leashing, each power of u is rescaled to average 0 and typical size 1 on the practice dots, and the starting level (intercept) is never leashed (as Tibshirani 1996 and ESL §3.4.1 do). The weights in Fig. 2 are for those rescaled terms.
- L2 minimizes ½·mean(miss²) + ½·λ·Σw², solved exactly through the SVD. L1 minimizes ½·mean(miss²) + λ·Σ|w|, solved by following the exact lasso path and checked with a sweep of soft-thresholding.
- Strengths on the slider: none, then 10⁻⁹, 3.2 × 10⁻⁹, 10⁻⁸, 3.2 × 10⁻⁸, 10⁻⁷, 3.2 × 10⁻⁷, 10⁻⁶, 3.2 × 10⁻⁶, 10⁻⁵, 3.2 × 10⁻⁵, 10⁻⁴, 3.2 × 10⁻⁴, 0.001, 0.0032, 0.01, 0.032, 0.1, 0.32, 1, 3.2, 10 (each notch ×√10).

Day 1 at each strength (L2 practice / quiz / terms; L1 practice / quiz / terms): none: 0.00 / 5.37 / 11; 0.00 / 5.37 / 11 · 10⁻⁹: 0.04 / 4.36 / 11; 0.00 / 5.37 / 11 · 3.2 × 10⁻⁹: 0.08 / 3.17 / 11; 0.00 / 5.37 / 11 · 10⁻⁸: 0.13 / 2.01 / 11; 0.00 / 5.36 / 11 · 3.2 × 10⁻⁸: 0.17 / 1.49 / 11; 0.00 / 5.34 / 11 · 10⁻⁷: 0.20 / 1.32 / 11; 0.00 / 5.28 / 11 · 3.2 × 10⁻⁷: 0.26 / 1.39 / 11; 0.01 / 5.08 / 11 · 10⁻⁶: 0.31 / 1.56 / 11; 0.03 / 4.46 / 11 · 3.2 × 10⁻⁶: 0.34 / 1.62 / 11; 0.10 / 2.57 / 11 · 10⁻⁵: 0.36 / 1.58 / 11; 0.18 / 1.41 / 10 · 3.2 × 10⁻⁵: 0.42 / 1.47 / 11; 0.23 / 1.27 / 10 · 10⁻⁴: 0.58 / 1.42 / 11; 0.33 / 1.58 / 8 · 3.2 × 10⁻⁴: 0.76 / 1.49 / 11; 0.34 / 1.54 / 8 · 0.001: 0.90 / 1.60 / 11; 0.40 / 1.47 / 8 · 0.0032: 1.06 / 1.78 / 11; 0.74 / 1.48 / 7 · 0.01: 1.28 / 2.04 / 11; 0.94 / 1.64 / 6 · 0.032: 1.49 / 2.23 / 11; 1.21 / 2.00 / 6 · 0.1: 1.65 / 2.24 / 11; 1.58 / 2.17 / 4 · 0.32: 1.83 / 2.19 / 11; 2.15 / 2.25 / 2 · 1: 2.03 / 2.21 / 11; 2.36 / 2.48 / 1 · 3.2: 2.18 / 2.28 / 11; 2.40 / 2.52 / 0 · 10: 2.28 / 2.38 / 11; 2.40 / 2.52 / 0.

Over 200 days at the same hours: the best L2 strength halved the no-leash quiz miss on 176; L2 zeroed a weight at some strength on 0; the best L1 strength dropped at least one term on 197, keeping a median of 7 of 11.

Fig. 4's two-term curve (u and u², same dots): no-leash weights 0.219 and -0.332.

Field notes: Tamed by L2 (an L2 leash whose quiz miss is within 10% of the best any L2 strength on the slider gets); A few terms (an L1 leash that keeps 3 terms or fewer, but not none); On a corner (an L1 leash length that puts the dot in the two-weight picture (Fig. 4) on a corner of the diamond: one weight exactly zero); Too tight (an L1 leash so strong it drops every term: the curve is just a flat line at the average).

### What the glow means

The paper: filled dots practice, hollow dots are the quiz; the orange line is the leashed curve and the faint lilac line the no-leash curve. Fig. 3: practice (purple) and quiz (orange) misses at every strength for the chosen leash. Fig. 2: each term's weight as a bar (purple up, lilac down; a small 0 where a weight is exactly zero; arrows where a bar runs past ±20). Fig. 4: rings of equal practice miss around the no-leash best (+), the green diamond (L1) or circle (L2) of allowed weights, and the orange dot, the best pair inside.

## The code the toy runs (exactly)

```js
// fit.js: fit a curve to dots. This is the real code the
// Chapter 5 toys run, shown as it is, with no libraries (svd.js
// beside it does the matrix arithmetic). A curve is a starting
// level plus a WEIGHT times each of a few TERMS.

import { solve, polish, balanced } from "./svd.js";
import { lassoPath, onPath } from "./path.js";

const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;

// A polynomial's terms: u, u², u³, ... up to its degree. u is the
// hour squeezed to run from −1 to 1, so no term starts out huge.
export function polyTerms(degree, [lo, hi]) {
  const names = [];
  for (let k = 1; k <= degree; k++) names.push(k === 1 ? "u" : `u^${k}`);
  return {
    degree,
    names,
    of(x) {
      const u = (2 * (x - lo)) / (hi - lo) - 1;
      const t = [];
      for (let k = 1; k <= degree; k++) t.push(u ** k);
      return t;
    },
  };
}

// The L1 leash, one weight at a time. rho is how much this term
// could still explain. If that's no more than the leash, lam, the
// weight becomes exactly zero. That is why L1 drops whole terms.
export function soft(rho, lam) {
  if (Math.abs(rho) <= lam) return 0;
  return rho > 0 ? rho - lam : rho + lam;
}

// One sweep through the weights. r holds the misses left over.
function sweepL1(Z, r, w, lam) {
  const N = Z.length;
  let moved = 0;
  for (let j = 0; j < w.length; j++) {
    let rho = 0, size = 0;
    for (let i = 0; i < N; i++) {
      rho += Z[i][j] * (r[i] + Z[i][j] * w[j]);
      size += Z[i][j] * Z[i][j];
    }
    if (!size) continue;
    const nw = soft(rho / N, lam) / (size / N);
    for (let i = 0; i < N; i++) r[i] -= Z[i][j] * (nw - w[j]);
    moved = Math.max(moved, Math.abs(nw - w[j]));
    w[j] = nw;
  }
  return moved;
}

// A curve this delicate can't be trusted: a hair's nudge to one
// dot could swing it wildly, and past NONSENSE the computer's
// own rounding would swamp the answer.
export const SHAKY = 1e6, NONSENSE = 1e11;

// leash: "none", "l2" (a gentle pull on every weight) or "l1".
// lam: how strong the leash is. start: weights to begin from.
export function fitCurve(dots, { terms, leash = "none", lam = 0,
  start = null }) {
  const N = dots.length, p = terms.names.length;
  if (!N) return { ok: false, status: "empty" };
  const level = mean(dots.map((d) => d.y));
  const y = dots.map((d) => d.y - level);
  // Rescale every term to average 0 and typical size 1 on these
  // dots, so a leash pulls on each one equally. The starting
  // level is never leashed.
  const raw = dots.map((d) => terms.of(d.x));
  const mu = [], sd = [];
  for (let j = 0; j < p; j++) {
    mu.push(mean(raw.map((t) => t[j])));
    sd.push(Math.sqrt(mean(raw.map((t) => (t[j] - mu[j]) ** 2))));
  }
  const Z = raw.map((t) =>
    t.map((v, j) => (sd[j] > 1e-12 ? (v - mu[j]) / sd[j] : 0)));

  let w, status = "ok", cond = 1;
  if (leash === "l1" && lam > 0) {
    // Start from the exact path (path.js: loosen the leash from
    // "all zero" to here), then check it the honest way: a sweep
    // of soft-thresholding must leave every weight where it is.
    const path = lassoPath(Z, y, { lamMin: lam }).corners;
    w = onPath(path, lam) ?? (start ? start.slice() : Z[0].map(() => 0));
    const r = y.map((v, i) =>
      v - Z[i].reduce((a, z, j) => a + z * w[j], 0));
    const still = 1e-9 * Math.max(1, ...w.map(Math.abs));
    let moved = sweepL1(Z, r, w, lam);
    for (let s = 1; s <= 20000 && moved > still; s++) {
      moved = sweepL1(Z, r, w, lam);
      const exact = s % 25 === 0 && polish(Z, y, lam, w);
      if (exact) { w = exact; moved = 0; }
    }
    if (!balanced(Z, y, w, lam, 1e-6)) status = "slow";
  } else {
    const ridge = leash === "l2" ? lam : 0;
    const fit = solve(Z, y, { ridge });
    if (!fit.unique) return { ok: false, status: "too-few", p, N };
    w = fit.w;
    if (!ridge) cond = fit.cond;
    if (cond > NONSENSE) return { ok: false, status: "too-few", p, N };
    if (cond > SHAKY) status = "shaky";
  }
  const predict = (x) => {
    const t = terms.of(x);
    let v = level;
    for (let j = 0; j < p; j++) {
      if (w[j] && sd[j] > 1e-12) v += (w[j] * (t[j] - mu[j])) / sd[j];
    }
    return v;
  };
  const used = w.filter((v) => v !== 0).length;
  return { ok: true, status, predict, weights: w, level, used, cond,
    p, N, leash, lam };
}

// The typical miss: the square root of the average squared miss,
// in the same units as the dots.
export function miss(predict, dots) {
  if (!dots.length) return NaN;
  return Math.sqrt(mean(dots.map((d) => (predict(d.x) - d.y) ** 2)));
}
```

## The science, briefly

- Ridge regression (Hoerl & Kennard 1970) adds small positive amounts to the diagonal of X′X: 'take a little bias, and substantially reduce the variance'. They proved some k > 0 always beats least squares in expected squared error, but not which k; in practice it's chosen by validation. The name comes from Hoerl's 'ridge analysis' of response surfaces.
- The same mathematics is Tikhonov regularization, from Soviet work on unstable inverse problems (1943, 1963); Hoerl and Kennard don't cite it. In neural networks an L2 penalty 'is known as weight decay' (ESL §3.4.1); the two are equivalent for plain (stochastic) gradient descent but not for adaptive optimizers such as Adam (Loshchilov & Hutter, ICLR 2019).
- The lasso (Tibshirani 1996), 'least absolute shrinkage and selection operator': 'It shrinks some coefficients and sets others to 0.' Its geometry (his Fig. 3): elliptical contours centered at least squares meet a 'rotated square'; 'this will sometimes occur at a corner, corresponding to a zero coefficient'; ridge's disk has no corners, so zeros 'rarely' result.
- With uncorrelated standardized terms, the lasso is soft-thresholding: each least-squares weight moves toward zero by λ and stops at zero; ridge divides it by 1 + λ (Tibshirani 1996, eq. 3). That's the soft() function in the code.
- With strongly correlated terms the lasso 'tends to select only one variable from the group and does not care which one is selected' (Zou & Hastie 2005). On Siggy's day the odd powers (u, u³, u⁵ …) resemble one another, and so do the even ones (u², u⁴ …); an odd and an even power behave quite differently (u and u² have correlation near 0 here).
- Aggarwal's slides: 'L1-regularization leads to sparse parameter learning … L2-regularization generally provides better performance.' He explains L1 sparsity through the update rule (each step pushes every weight toward zero by the same amount), not the diamond.
- History: Tibshirani's retrospective (2011) says his most direct influence was Breiman's non-negative garrote, that 'as a Canadian I also wanted a gentler name', and that the paper 'did not receive much attention until years later.'

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.4 Penalty-Based Regularization, §5.4.2 L1-Regularization, §5.4.3 L1- or L2-Regularization?).
- Hoerl & Kennard, Ridge regression: biased estimation for nonorthogonal problems, Technometrics 12(1):55–67 (1970), doi:10.1080/00401706.1970.10488634.
- Tibshirani, Regression shrinkage and selection via the lasso, JRSS B 58(1):267–288 (1996), doi:10.1111/j.2517-6161.1996.tb02080.x; and the retrospective, JRSS B 73(3):273–282 (2011), doi:10.1111/j.1467-9868.2011.00771.x.
- Zou & Hastie, Regularization and variable selection via the elastic net, JRSS B 67(2):301–320 (2005), doi:10.1111/j.1467-9868.2005.00503.x.
- Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed., §3.4, https://hastie.su.domains/ElemStatLearn/
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.1-5.2-5.4-facts.md

