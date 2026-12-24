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

Toy 5.1 · about 12 minutes · Aggarwal §5.1–5.2

Too Good to Be True

Your goal: pick how wiggly Siggy's curve should be, so it guesses the hollow hidden dots as well as it can, not just the filled ones it practiced on.

Siggy is studying her own zoomies. A curve can memorize its practice dots instead of learning the pattern, and it can go wrong two ways: missing the shape on average, or swinging from day to day.

Start
Playing together? One of you sets the wiggle; the other guesses the hidden miss before you look.

In the textbook: overfitting · bias and variance

THE GOAL
A curve that guesses the hollow dots, not just the filled ones.
You choose one thing: how wiggly it is.
Orange: perfect practice, wild between. Green dashes: what you're after.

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
2.39
Hidden miss
2.53
Too stiff
Field notes
Perfect practice
Too stiff
Sweet spot
Steady and wild days
0 of 4
Your own moves count, even during the tour. The tour's own settings don't.
Fig. 1. One day of checks (made up: synthetic). practice · hidden · the curve · gray ticks: each miss · earlier days · her real rhythm · average curve over every possible day · orange arrows: where the curve leaves the paper (those guesses still count).

Wiggle 1: practice miss 2.39, hidden miss 2.53.

Step 6 of 8 · Siggy says

Another day, another curve

What if I checked myself again tomorrow, at the very same times? Same rhythm, different wobble. Each New day gives me fresh dots and a fresh curve, and the faint lines are the days before.

At wiggle 1, press New day five times. Then slide to 10. Which curves agree with each other, and which go their own way?

Back
Skip to free play
Next
WIGGLE · how bendy the curve may be (the polynomial's degree, d)
Wiggle
1

stiff
wild

0 is a flat line, 1 a straight line, 2 can bend once, 3 twice, and so on.

DAYS · same hours, fresh wobble
New day
Ten more days
Clear the faint days

day 1

Show her real rhythm, and the average curve over every possible day
0
1
2
3
4
typical miss
wiggle →
0
1
2
3
4
5
6
7
8
9
10
11
practice miss
hidden miss
Fig. 2. The typical miss at every wiggle, on the dots on the paper now. The shaded band is your wiggle; an arrow at the top means off the chart.

Start the tour again

Try this

Four field notes, one wiggle slider.

Collect Siggy's four field notes with the controls beside the paper. They tick themselves, here and under the paper. Your own moves count, even during the tour; the tour's own settings don't.

Perfect practice

Find a curve whose practice miss is 0.00: through every practice dot.

·

Too stiff

Find a wiggle of 3 or less, too stiff to make two humps.

·

Sweet spot

Find a wiggle where "Sweet spot" shows under the paper: its hidden miss is within 10% of the best any wiggle gets on these dots.

·

Steady and wild days

Find 5 day-curves on the paper at a wiggle of 3 or less (press New day), then the same days at a wiggle of 9 or more.

·

0 of 4 field notes so far.

More to try
At a wiggle of 11, drag the practice dot at 7:15 am up by one notch. How far does the curve move near midnight? Now try the same at a wiggle of 3.
Clear the practice dots and tap in five of your own. What's the biggest wiggle the toy will draw? Why that one?
Press Ten more days at a wiggle of 6. Do the faint curves agree more in the middle of the day or at its ends?
Turn on her real rhythm at a wiggle of 1. Is the average curve (purple dots) close to it? Would more days help?
Press New day ten times at a wiggle of 11, then at 6, keeping an eye on the hidden miss. How often does 11 win? (Compare with "What we found" once you've solved it.)

What just happened

You caught a model memorizing.

Siggy wanted a curve that predicts how lively she is at any hour. A curve that's too stiff can't make her two busy times, so it misses everywhere. A curve with enough wiggle to hit every practice dot copies one day's wobble along with her rhythm, and it swoops wildly between the checks it saw: on day 1, going from a wiggle of 6 to 11 made practice perfect and the hidden miss 3.8 times worse. That's the evidence of overfitting, and only the hidden dots could show it, because the practice score never stops rewarding more wiggle.

One catch. The moment you used the hidden dots to pick your sweet spot, they stopped being a fair final test: they became a quiz, and the winner's quiz score flatters it a little. A fair final grade needs checks nobody used to choose. That's Toy 5.2.

Fresh days showed why. A stiff curve is wrong in the same way every day (bias). A very wiggly one is closer on average but different every day (variance). The best wiggle balances the two, and nothing removes the third part, the day-to-day wobble in Siggy herself. Neural networks face exactly this trade: a bigger network is like more wiggle, and the hidden dots are why people test on data the network never trained on.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
practice dots	(xᵢ, yᵢ)	the training data
hidden dots		the test data (held out); once used to choose, a validation set
wiggle	d	the polynomial's degree (model complexity)
the curve	ŷ = b + w₁u + w₂u² + … + w_d u^d	the fitted model
typical miss	√(average of miss²)	root mean squared error (RMSE)
practice miss / hidden miss		training error / test error
too stiff		underfitting (high bias)
too good to be true		overfitting (high variance)
her real rhythm	f(x)	the true function
the day-to-day wobble	σ²	noise (irreducible error)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. Open a section if you want the formulas, or the history.

How the curve is chosen

The hour is first squeezed into u, running from −1 at midnight to 1 at the next midnight, so no term starts out huge. A curve with wiggle d is a starting level plus a weight times each term:

ŷ = b + w₁u + w₂u² + … + w_d u^d

Least squares picks the weights that make the average squared miss on the practice dots as small as possible. The typical miss on screen is the square root of that average, back in liveliness points. With 12 practice dots at 12 different times, a wiggle of 11 has 12 numbers to choose, exactly enough to pass through all 12 dots. (In the code, each power of u is first recentered and rescaled, so the leash in Toy 5.4 can treat every term evenly; it's the same curve, written with different numbers.)

Why can't the practice miss go up as you add wiggle? Every curve with wiggle 5 is also a curve with wiggle 6 (with the u⁶ weight at zero), so the best wiggle-6 curve can always do at least as well on the practice dots. That's why the practice score can never choose the wiggle for you.

Bias, variance and the wobble

For squared misses there's an exact split. Average over every day you might have been given, and the squared miss at a new check is:

bias² + variance + noise

Bias is how far the average curve (over all those days) sits from the real rhythm. Variance is how much one day's curve strays from that average. Noise is the spread of the checks themselves around the real rhythm, here 1 point; no curve can remove it, so even Siggy's real rhythm would have a typical miss of 1 on new checks. Stuart Geman, Elie Bienenstock and René Doursat brought this to neural networks in 1992: “whereas incorrect models lead to high bias, truly model-free inference suffers from high variance.” They wrote that there is “often” a trade-off between the two, and that's the honest word: it's a pattern, not a law.

Fig. 3 is worked out exactly, not estimated. A least-squares curve is a weighted sum of the dots' heights, so the average curve over all days is the curve fitted to the real rhythm itself, and its day-to-day spread follows from the wobble's size. On these hours, bias² falls from a wiggle of 3 to 8 while variance rises at every step, and their total (plus the wobble) is lowest at a wiggle of 6. Past 8 the bias creeps up again near midnight, where the curve has the fewest checks to hold it.

Aggarwal's own slides make the same point with five points and two models, a straight line and a fourth-degree polynomial: “Zero error on training data but wildly varying predictions.” And they tie it to networks: “Choosing a neural network with fewer units per layer enforces economy.”

Polynomials and neural networks

A polynomial is the simplest model with a complexity dial, which is why the textbooks start here. Geman and colleagues said the same of networks in 1992: with enough hidden units “the network will interpolate the data,” and “there is then the danger of a significant variance contribution.”

One modern twist. Very large networks are now often trained until they fit their training data exactly, and many still do well on new data. Mikhail Belkin and colleagues (2019) found that past the point where a model can just fit every training example, test error can fall again, a “double descent” curve. Our slider stops exactly at that point, a wiggle of 11 for 12 dots, where the classic U-shape is the right story.

A cousin worth knowing: Runge's phenomenon. Forcing a high-degree polynomial through evenly spaced points, even with no wobble at all, can make it swing wildly near the ends. Carl Runge made that famous in 1901 (Charles Méray had noticed it earlier). Our checks are noisy and unevenly spaced, so it's a cousin of what happens here, not the same thing. Near the ends of the day small changes swing the curve enormously, and the hidden check at 11:45 pm even asks it to guess past the last practice check, at 11:30.

The data, and the numbers behind the warnings

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule. Each check is Siggy's real rhythm plus a wobble drawn from a bell curve with a spread of 1 point, from a seeded generator, so day 1 is the same day for everyone. Day 1 is simply the first day the generator made; our tests check it's typical. One more honest limit: our curves don't know that midnight comes round again, so the two ends of the day can disagree. Its wiggle-11 curve misses the hidden dots 3.8 times as badly as its best wiggle does; on the middle half of 1,000 days, that ratio ran from 3.2 to 8.7.

High-degree polynomials are numerically delicate: their terms (u, u³, u⁵ …) look almost alike. The toy solves least squares through a singular value decomposition rather than the textbook shortcut, which would square the problem's sensitivity, and it measures how close to the edge each fit is. If you squeeze dots together or ask for more wiggle than the dots can pin down, it says “shaky” or refuses to draw rather than drawing nonsense.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §5.1 Introduction, §5.1.2 Example: Polynomial Regression, §5.2 The Bias-Variance Trade-Off. (The 1st edition numbers these 4.1–4.2.) His slides are at charuaggarwal.net.
Stuart Geman, Elie Bienenstock and René Doursat, “Neural networks and the bias/variance dilemma,” Neural Computation 4 (1992): 1–58, doi:10.1162/neco.1992.4.1.1.
Trevor Hastie, Robert Tibshirani and Jerome Friedman, The Elements of Statistical Learning, 2nd ed. (Springer, 2009), §7.3, free online.
Mikhail Belkin, Daniel Hsu, Siyuan Ma and Soumik Mandal, “Reconciling modern machine-learning practice and the classical bias–variance trade-off,” PNAS 116 (2019): 15849–15854, doi:10.1073/pnas.1903070116.
Lloyd N. Trefethen, Approximation Theory and Approximation Practice (SIAM, 2013), ch. 13, on Runge's phenomenon.
Freeman Dyson, “A meeting with Enrico Fermi,” Nature 427 (2004): 297, doi:10.1038/427297a; Jürgen Mayer, Khaled Khairy and Jonathon Howard, “Drawing an elephant with four complex parameters,” American Journal of Physics 78 (2010): 648–649, doi:10.1119/1.3254017.
Marine Parker and colleagues, “Daily rhythms in food intake and locomotor activity in a colony of domestic cats,” Animal Biotelemetry 7 (2019): 25, doi:10.1186/s40317-019-0188-0; and “Comparison of locomotor and feeding rhythms between indoor and outdoor cats living in captivity,” Animals 12 (2022): 2440, doi:10.3390/ani12182440. Where our made-up day borrows its shape.

Peek at the code

Fitting a curve, in 124 lines.

This is the exact code the toy runs to fit a curve and score it, with no machine-learning library. This toy uses polyTerms, fitCurve with no leash, and miss; the leash parts are Toy 5.4's. The matrix arithmetic sits beside it in svd.js, on GitHub. You don't need it to play.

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

Fig. 4. fit.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1953

With four parameters, an elephant.

In the spring of 1953 a young physicist, Freeman Dyson, rode the bus from Ithaca to Chicago with a package of graphs. His team's calculations of mesons scattering off protons matched Enrico Fermi's measurements, and he hoped Fermi would be impressed. Fermi wasn't: the theory, he said, had neither a clear physical picture nor a precise mathematical formalism. When Dyson pointed to the agreement with the measurements, Fermi asked how many arbitrary parameters they had used. Four, said Dyson.

“I remember my friend Johnny von Neumann used to say,” Fermi replied, “with four parameters I can fit an elephant, and with five I can make him wiggle his trunk.” With that, Dyson wrote fifty years later, the conversation was over. The saying travels secondhand (von Neumann's words, as Fermi remembered them, as Dyson told it), but the point stands: agreement with the data you tuned on proves little. In 2010 three scientists actually drew the elephant, from four complex numbers, eight numbers in all.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/too-good/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 4.8
Keep It Steady
Next · Toy 5.2 →
Hide Some Answers

Chapter 5 · Teaching Deep Learners to Generalize

5.1
Too Good to Be True
you're here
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
5.8
Clean Up the Picture

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Too Good to Be True · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/too-good/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/too-good (MIT).

## The learner's goal

Siggy, a cartoon black kitten, logged how lively she was at 12 times of day (the filled practice dots); 12 more checks were hidden from her (hollow dots). The learner's goal: pick how wiggly Siggy's curve should be, so it guesses the hollow hidden dots as well as it can, not just the filled ones it practiced on. The wiggle slider is the degree of a polynomial fitted by least squares (0 = a flat line, 1 = a straight line, up to 11). Along the way they meet overfitting (a wiggle of 11 passes through every practice dot and misses the hidden ones badly), underfitting, and bias and variance (by refitting on fresh days from the same made-up world).

## How to help

- Ask before telling: "What do you think the hidden miss will do if you add more wiggle?" works better than the answer.
- Don't hand over the sweet spot. On day 1 it's a wiggle of 6, 7, 8 (within 10% of the lowest hidden miss, 1.40 at 6); on other days or with moved dots it shifts.
- If they're stuck on "too stiff": a wiggle of d can turn around at most d − 1 times, and two humps with a dip between need three turns, so a wiggle of 3 or less can't do it.
- The four field notes count only for wiggles the learner sets (and days they ask for) after a tour step's preset; moving dots alone doesn't count: a perfect practice score (0.00), a wiggle of 3 or less, the sweet spot, and five day-curves at once at a wiggle of 3 or less and again at 9 or more (New day or Ten days, then the slider).
- Watch for the common mix-ups: a perfect practice score doesn't tell you how well a curve predicts (here, going from wiggle 6 to 11 made practice perfect and the hidden miss several times worse); the practice miss can never go up as the wiggle rises (each curve can copy the one before), so it can't choose the wiggle; variance here means how much the curve changes from day to day, not how noisy the dots are (the dots' own wobble is a third, separate part).
- After they solve it, Siggy notices she chose the sweet spot by looking at the hidden dots, which makes them less hidden. That's the next toy (5.2); you can ask them why it matters.
- Use their words first: practice dots, hidden dots, wiggle, typical miss, too stiff, too wiggly. Bring in training data, test data, polynomial degree, RMSE, underfitting, overfitting, bias and variance when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

A wiggly curve that passes through every dot, and fails on the next one: overfitting, bias and variance.

### The guided tour (what Siggy says, step by step)

1. **Siggy's busy day.** I'm studying my own zoomies! Each filled dot is a check on how lively I was at that hour, from 0 (very quiet) to 10 (bouncing off the walls). The hollow dots are checks my lab partner kept hidden from me. I want a curve that guesses my liveliness at any hour, so the hidden dots are the real test.
   *Try it:* Move the wiggle slider and watch both misses under the chart: practice (the filled dots) and hidden (the hollow ones).
   *Note:* A miss is how far the curve is from a dot: if the curve guesses 7 and I scored 4, that's a miss of 3. The typical miss combines all of them, counting big misses extra (it's the square root of the average squared miss). Lower is better.
2. **Too stiff.** A straight line can only tilt. It slices right through my dawn and dusk peaks. It misses the practice dots about as badly as the hidden ones: it isn't memorizing anything, it just can't make the shape.
   *Try it:* Try wiggles 1, 2 and 3. Can any of them make two humps?
   *Note:* To make two humps with a dip between, a curve has to turn around three times. A wiggle of 2 can bend once, 3 twice, 4 three times, so it takes a wiggle of 4 or more. That's why the field note counts 3 or less as too stiff.
3. **Bendy enough.** At a wiggle of 4 the curve can finally turn three times, and both misses drop. A bit more wiggle and it follows my morning and evening peaks nicely.
   *Try it:* Slide up from 4, one notch at a time. Where does the hidden miss stop getting better?
4. **Too good to be true.** Wiggle 11! My practice miss is 0.00: the curve goes through every single practice dot. Perfect! ...But look at the hidden dots. Between my checks it swoops off the paper, and it misses the hidden dots worse than my flat line from step 1 did. Hitting every dot means it copied my day's wobble too, and the wobble won't be there tomorrow.
   *Try it:* Drag one practice dot up or down a little. Watch how far the curve swings. (Or tap the paper to add a dot.)
   *Note:* With 12 practice dots, a wiggle of 11 has exactly enough freedom to hit all 12. That's not a sign it's right; it's a sign it can hit anything.
5. **The practice score can't tell.** Here's every wiggle at once (Fig. 2). The practice miss never goes up: a wigglier curve can always copy the one before it, and then some. The hidden miss zigzags down as the curve learns my two humps, has a low spot, then climbs and shoots up at the end. If I only looked at practice, I'd always wiggle more.
   *Try it:* Find the wiggle where the hidden line in Fig. 2 is lowest. Is it the one with the best practice score?
   *Note:* Careful: once I use the hidden dots to pick my wiggle, they stop being a fair final test. They've become a quiz, and the winner's score flatters it a little. Toy 5.2 is about exactly that.
6. **Another day, another curve.** What if I checked myself again tomorrow, at the very same times? Same rhythm, different wobble. Each New day gives me fresh dots and a fresh curve, and the faint lines are the days before.
   *Try it:* At wiggle 1, press New day five times. Then slide to 10. Which curves agree with each other, and which go their own way?
7. **Bias and variance.** Now you can see my real rhythm (green dashes), which only the toy knows, and the purple dots: my average curve over every possible day. How far that average sits from my rhythm is bias: a stiff curve's average misses my humps. How far one day's curve strays from the average is variance. Fig. 3 adds them up, with my wobble, as squared misses.
   *Try it:* Set wiggle 3, then 8. Watch the purple dots move toward my rhythm while the orange part of Fig. 3, the day-to-day spread, grows.
   *Note:* Fig. 3 is worked out exactly from the toy's rule for making days, not estimated from a few days.
8. **Your turn.** Fill in my four field notes: a perfect practice score, a curve too stiff for two humps, the sweet spot for the hidden dots, and five days stiff next to five days wild.
   *Try it:* Your own moves count, even during the tour; the tour's own settings don't. For the days: set a wiggle of 3 or less, add five days, then slide to 9 or more.

### The world

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule.

Siggy's real rhythm (known to the toy, shown only when asked) is 2 + 5·bump(hour, 6.5, 1.9) + 5.8·bump(hour, 19, 2.3), where bump(h, at, w) = exp(−((h − at)/w)²/2): busy near dawn and dusk, quiet at midday and midnight, on a 0–10 liveliness scale. Each day's checks are that rhythm plus a bell-curve wobble with spread 1, from a seeded generator (day 1 is the default; New day walks on to 2, 3, 4 ...); a check can, rarely, wobble a little past 0 or 10.

- Practice hours: 12:30 am, 2:00 am, 4:45 am, 7:15 am, 9:15 am, 10:45 am, 1:00 pm, 3:15 pm, 5:15 pm, 7:45 pm, 9:30 pm, 11:30 pm.
- Hidden hours: 1:15 am, 3:15 am, 5:45 am, 8:00 am, 10:00 am, 11:45 am, 2:00 pm, 4:15 pm, 6:30 pm, 8:30 pm, 10:15 pm, 11:45 pm.
- The curve: a polynomial of degree d (the wiggle) in u, the hour rescaled to run from −1 to 1, fitted by least squares through an SVD. With 12 practice dots, d can be at most 11 for one answer; with fewer dots the toy refuses to draw and says why.
- The typical miss is the root mean square of the misses, in liveliness points. On a new day, no curve can expect better than 1.

Day 1 (practice miss / hidden miss) at each wiggle: 0: 2.40 / 2.52; 1: 2.39 / 2.53; 2: 2.37 / 2.43; 3: 2.29 / 2.45; 4: 1.35 / 2.15; 5: 1.21 / 2.13; 6: 0.73 / 1.40; 7: 0.67 / 1.41; 8: 0.31 / 1.51; 9: 0.31 / 1.57; 10: 0.18 / 1.56; 11: 0.00 / 5.37.

Over 1,000 days at these hours: the hidden miss was lowest at wiggle 6 on 444 days and at 6, 7 or 8 on 776; the wiggle-11 curve (perfect practice) did worse on the hidden dots than a flat line on 933 days and was the worst of all twelve wiggles on 868.

Bias² + variance + wobble at a random time on a new day (exact, squared misses): 0: 3.66 + 0.08 + 1.00; 1: 3.33 + 0.16 + 1.00; 2: 3.30 + 0.23 + 1.00; 3: 3.30 + 0.31 + 1.00; 4: 1.34 + 0.39 + 1.00; 5: 1.06 + 0.47 + 1.00; 6: 0.14 + 0.57 + 1.00; 7: 0.12 + 0.69 + 1.00; 8: 0.09 + 0.88 + 1.00; 9: 0.21 + 1.35 + 1.00; 10: 0.98 + 4.77 + 1.00; 11: 0.94 + 76.92 + 1.00. Lowest total at wiggle 6.

Field notes: Perfect practice (a curve whose practice miss is 0.00: through every practice dot); Too stiff (a wiggle of 3 or less, too stiff to make two humps); Sweet spot (a wiggle where "Sweet spot" shows under the paper: its hidden miss is within 10% of the best any wiggle gets on these dots); Steady and wild days (5 day-curves on the paper at a wiggle of 3 or less (press New day), then the same days at a wiggle of 9 or more).

### What the glow means

The paper: filled purple dots are practice checks, hollow dots are hidden checks, the orange line is the fitted curve, gray ticks are each dot's miss (dashed for hidden dots), small orange triangles mark where the curve leaves the paper. Faint lilac lines are earlier days' curves. With 'show her real rhythm' on, green dashes are the true rule and purple dots the average curve over every possible day. Siggy's face: amazed at the perfect-practice surprise, blep when all four notes are found.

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

- Least squares: choose the weights w to minimize the average squared miss, (1/N)·Σ(curve(xᵢ) − yᵢ)². The toy solves it through a singular value decomposition, which stays accurate when the polynomial's terms are nearly copies of each other.
- With N practice dots, a polynomial of degree N − 1 can pass through all of them (N numbers, N dots). Practice error can never rise with degree, because each lower-degree curve is also a curve of higher degree.
- Bias–variance for squared error (Geman, Bienenstock & Doursat 1992): expected squared miss on new data = bias² + variance + noise. Bias: how far the average fit over all training sets is from the truth; variance: how much fits vary from training set to training set; noise: the data's own spread, which no model removes. Geman et al. say there is 'often' a trade-off; it isn't a law.
- Aggarwal's own slide example (1st ed., Ch. 4; 2nd-ed §5.1–5.2): a linear model vs an order-4 polynomial fitted to five points, 'Zero error on training data but wildly varying predictions'. He links polynomial order to network size: 'Choosing a neural network with fewer units per layer enforces economy.'
- Modern caveat: very large neural networks trained to fit their data exactly can still do well on new data; past the point of interpolation, test error can fall again ('double descent', Belkin, Hsu, Ma & Mandal 2019). Our slider stops at the interpolation point, where the classic U-shaped story holds.
- Runge's phenomenon (Runge 1901; Méray earlier) is a cousin: forcing a high-degree polynomial through equally spaced, noise-free points can swing wildly near the ends. Here the points are noisy and the fit is least squares.
- History drawer: 'with four parameters I can fit an elephant, and with five I can make him wiggle his trunk', a saying Enrico Fermi attributed to John von Neumann, as Freeman Dyson recalled it (Nature, 2004) from a 1953 meeting.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.1 Introduction, §5.1.2 Example: Polynomial Regression, §5.2 The Bias-Variance Trade-Off).
- Geman, Bienenstock & Doursat, Neural networks and the bias/variance dilemma, Neural Computation 4(1):1–58 (1992), doi:10.1162/neco.1992.4.1.1.
- Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed., Springer 2009, §7.3, https://hastie.su.domains/ElemStatLearn/
- Belkin, Hsu, Ma & Mandal, Reconciling modern machine-learning practice and the classical bias–variance trade-off, PNAS 116(32):15849–15854 (2019), doi:10.1073/pnas.1903070116.
- Dyson, A meeting with Enrico Fermi, Nature 427:297 (2004), doi:10.1038/427297a; Mayer, Khairy & Howard, Drawing an elephant with four complex parameters, Am. J. Phys. 78:648 (2010), doi:10.1119/1.3254017.
- Parker et al., Daily rhythms in food intake and locomotor activity in a colony of domestic cats, Animal Biotelemetry 7:25 (2019), doi:10.1186/s40317-019-0188-0 (the shape our made-up world borrows).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.1-5.2-5.4-facts.md

