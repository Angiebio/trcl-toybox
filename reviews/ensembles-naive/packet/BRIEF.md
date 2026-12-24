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

Toy 5.6 · about 12 minutes · Aggarwal §5.5.1–5.5.3

Ask the Whole Litter

Your goal: find out when a whole litter of kittens, voting, sorts new things better than one kitten does. Press Start, then tick “Show new things” to see how one kitten does on things it has never seen.

Siggy has forty notes on which things are toys, judged by how much they wiggle and how big they are, and a few of the notes are wrong. The trick is called bagging: give every kitten its own random handful of the notes, let each learn, then take a vote. It often beats one careful learner on new things. Not always, and you'll find out when it doesn't.

Start
Playing together? Before each new world, one of you bets on the lone kitten and the other on the litter.

ONE KITTEN
learns from all 40 notes
OR A LITTER OF 25
…

each from its own handful, then a vote

0
still
wiggly
how much it wiggles →
tiny
huge
↑ how big it is
The map shows the litter of 25's vote: 19 of 200 new things wrong.
Fig. 1. Siggy's map. The wash is the verdict in view: orange says toy, lilac says not a toy. In the litter's view, deeper means more kittens agree and paler means they're split (17 of 25 saying toy is a vote, not a 68% chance); in the lone kitten's view, deeper means a stronger score from that one kitten. Some notes are labeled wrong on purpose.
a toy
not a toy
a ring: the verdict in view disagrees with the label
the border in view
a kitten's border
the lone kitten's
a new thing (toy, not)

Keyboard: arrow keys move a cursor over the map (hold Shift for small moves); Enter or Space asks the kittens about the spot under the cursor.

40 points: 14 a toy, 26 not a toy. The litter of 25 gets 0 of 40 notes wrong.

Step 6 of 7 · Siggy says

Straight-line kittens

Bendy kittens: 24 new things wrong alone, 19 by vote. What happens if each kitten can only draw a straight line?

Switch to “Straight-line kittens” and look at the mistakes. Then switch back.

Back
Skip to free play
Next
MISTAKES · on the notes they learned from, and on new things
WHO	NOTES	NEW THINGS

My lone kitten
	1	24

The litter of 25
	0	19

Notes: 40, each with about a one-in-eight chance of a wrong label (2 wrong in this world). New things: 200, labeled by the real border.

NEW THINGS · what none of the kittens learned from
Show new things (200 the kittens never saw)
THE LITTER · 25 kittens, each from its own handful, then a vote

Asked!

 each kitten's border
 the lone kitten's border

LITTER SIZE · how many kittens vote
Kittens voting
25 kittens

Always an odd number, so the vote can't tie.

WORLDS · new notes, new things, new handfuls

New world
New litter, same world

World 17 · litter 17

KITTENS · what each one can draw
Bendy (little networks)
Straight-line kittens

Start the tour again

Try this

Split, wiser, and the world where it loses.

Three things to find with the bendy litter of 25. They count from the tour's last step on, or in free play, and stay ticked once found.

1

A split decision

Tap a spot on the map where the litter votes 12 to 13 or 13 to 12, as evenly split as 25 kittens can be.

·

2

Where the litter is wiser

With the new things showing, tap one that the lone kitten gets wrong and the litter gets right. A tap near a new thing asks about that very thing. (Switch “The map shows” to see each one's rings.)

·

3

A world where the litter loses

With 25 bendy kittens voting, press “New world” (not “New litter”) until, once all 25 have learned, the litter gets more new things wrong than the lone kitten. In our sixty worlds it happened 15 times.

·

0 of 3 found.

More to try
Press “New litter, same world” a few times. Same notes, new handfuls and new starting weights: how much does the litter's score move? How much would one kitten's?
Tick “Show the real border”. Which notes are labeled wrong? Does the litter's border pass closer to the real one than the lone kitten's?
Set the litter to one kitten. Why does it usually do worse than the lone kitten, which is the same kind of network?
With straight-line kittens, turn on each kitten's border. How different are their lines? Try a few worlds: does their vote help in some and hurt in others?
Playing together: each of you predicts how many of the 25 kittens will say “toy” at a spot, then tap it.

What just happened

You asked a crowd, and checked its work.

One kitten, a small neural network, learned from all forty notes and bent its border to fit almost every one, the wrong ones included. On new things it paid for that. A litter of kittens each learned from a bootstrap handful (forty notes drawn at random with replacement) and started from its own random weights, so each kitten saw a slightly different world and wobbled in its own places. That's bagging, short for bootstrap aggregating.

The vote didn't unlearn the wrong notes: each one turns up in most kittens' handfuls, so most kittens learn it (in world 17, the lone kitten learned 2 of the 2 wrong notes and the litter 2). Its gain came in between the notes, where one kitten's border goes this way or that by chance and the vote steadies it. Over sixty worlds, the lone kitten got 46.4 of 200 new things wrong on average and the litter of 25 40.4; the litter won in 43 worlds, tied in 2 and lost in 15.

Straight-line kittens gained nothing on average (91.8 alone, 92.2 as a litter), and did worse than a kitten that always says “not a toy” (67.4 on average). One line can't enclose the round middle; their lines swing about with the handful, but they miss the middle in much the same places, so the vote repeats their mistakes. Averaging calms wobble (variance); it doesn't cure a blind spot every learner shares (bias).

ON THE BENCH	IN THE TEXTBOOKS
a note	a training example (some with label noise)
a new thing	a test example
a kitten's handful	a bootstrap sample (drawn with replacement)
the litter's vote	bagging: bootstrap aggregating, by majority vote
the lone kitten's islands	overfitting (high variance)
a pale spot on the map	where ensemble members disagree
straight-line kittens	a learner too simple for the shape (high bias): logistic regression, whose line can still swing with the data

The science below · optional

For the curious: the method, the numbers, the sources.

You don't need any of this to play. Open a section if you want the details.

Bagging, exactly

Leo Breiman described it in a 1994 technical report and published it in 1996: make many “bootstrap replicates of the learning set”, train a predictor on each, and combine them, by averaging for numbers or by “a plurality vote when predicting a class”. A replicate has as many cases as the original, “drawn at random, but with replacement”, so any one case “may appear repeated times or not at all”. On average about 63% of the cases appear at least once (1 − 1/e) and about 37% are left out. He named it in the same paper: “We call this procedure ‘bootstrap aggregating’ and use the acronym bagging.” The bootstrap itself is Bradley Efron's, from 1979.

The bench's bendy kittens are the little network from Toy 1.8, with 10 tanh units, trained by plain gradient descent for 2500 steps at a rate of 2, on clues re-centered to run from −1 to 1. The straight kittens are logistic regression (Toy 3.1). Each world has 40 notes, about 12% of them labeled wrong on purpose, and 200 new things labeled by the real border. In world 17, where the tour plays, the lone kitten gets 1 of its notes wrong and 24 of the new things; the litter of 25, 19. Straight-line kittens there: 106 alone, 106 as a litter.

Why a vote helps, and when it doesn't

Breiman put the condition plainly: “The vital element is the instability of the prediction method. If perturbing the learning set can cause significant changes in the predictor constructed, then bagging can improve accuracy.” Neural networks are unstable in that sense: change a few notes, or where training starts, and the border moves. Stable methods are another story: bagging “can slightly degrade the performance of stable procedures”, and “Bagging stable classifiers is not a good idea.”

For averaged numbers, there's an exact result: Anders Krogh and Jesper Vedelsby showed in 1995 that, measured by squared error, the crowd's error is the average member's error minus how much the members disagree. Disagreement is what buys the improvement: “We want the networks to disagree!” Copies of one network add nothing. A yes-or-no vote, like the litter's, follows a different rule. Lars Kai Hansen and Peter Salamon pointed out in 1990 that voting helps when each member is right more than half the time and their mistakes are independent; then even members only a little better than chance can lift each other a long way. With members worse than chance, voting makes things worse.

Independence is the catch. Kittens taught from overlapping handfuls make some of the same mistakes, which is one reason the gains level off. The straight-line kittens here get about 46% of new things wrong; if their mistakes were independent, 25 of them voting would do far better. They aren't: every line misses the round middle in much the same places, so the vote repeats the mistake.

How many kittens? Breiman used 50 replicates for classification and found most of the gain within about 10: “More than 25 bootstrap replicates is love's labor lost.” Over our sixty worlds, the average mistakes on new things by litter size were 1: 53.9, 3: 45.3, 5: 43.6, 9: 41.9, 15: 41.4, 25: 40.4 (the lone kitten: 46.4). A litter of one does worse than the lone kitten on average, because a handful covers only about two-thirds of the notes.

Sixty worlds, not one

One world can say anything. So we ran sixty, each with its own notes, wrong labels, new things, handfuls and starting weights (all seeded, so anyone can rerun them: node scripts/ensemble-runs.mjs in the toy box's source). The bendy litter of 25 made fewer mistakes than the lone kitten in 43 of them (72%), tied in 2 and made more in 15. The worlds where it lost: 4, 13, 18, 20, 21, 24, 29, 30, 32, 33, 36, 37, 55, 58, 59. With straight-line kittens it won 20, tied 16 and lost 24: no gain on average. (On a round border the best line is itself unsteady: small changes in the notes can swing it right round. Several lines voting can make a bent border, so a vote of lines can help a lot in one world and hurt in the next, but it seldom solves the circle.) In world 17, a kitten that always said “not a toy” would get 62 of the 200 new things wrong; the straight kittens got 106. That's this toy's small world, with noisy labels and forty notes; how much bagging helps elsewhere depends on how unstable the learner is and how noisy the data are.

Other ways to make a crowd

Aggarwal's chapter on generalization files several ideas under ensemble methods: bagging and subsampling (§5.5.1), choosing among or averaging differently built models (§5.5.2), randomly dropping connections (§5.5.3), and dropout (§5.5.4, Toy 5.5), which trains a huge crowd of thinned networks that share their weights. The batch normalization paper's best ImageNet result (Toy 4.8) was an ensemble too: “For our ensemble, we used 6 networks.”

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Ensemble methods are §5.5 (p. 182): bagging and subsampling §5.5.1, parametric model selection and averaging §5.5.2, randomized connection dropping §5.5.3; the bias-variance trade-off is §5.2.
Leo Breiman, “Bagging predictors,” Machine Learning 24 (1996): 123–140, doi:10.1007/BF00058655; free technical report.
Bradley Efron, “Bootstrap methods: another look at the jackknife,” Annals of Statistics 7 (1979): 1–26, doi:10.1214/aos/1176344552.
Lars Kai Hansen and Peter Salamon, “Neural network ensembles,” IEEE Transactions on Pattern Analysis and Machine Intelligence 12 (1990): 993–1001, doi:10.1109/34.58871.
Anders Krogh and Jesper Vedelsby, “Neural network ensembles, cross validation, and active learning,” Advances in Neural Information Processing Systems 7 (1995), NeurIPS proceedings.
Francis Galton, “Vox populi,” Nature 75 (1907): 450–451, doi:10.1038/075450a0; Kenneth F. Wallis, “Revisiting Francis Galton's forecasting competition,” Statistical Science 29 (2014): 420–424, doi:10.1214/14-STS468.

Peek at the code

Ask the litter, in 136 lines.

This is the exact code the toy runs to make handfuls, teach kittens and count votes, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// ensemble.js: ask the whole litter, the code behind "Ask the
// Whole Litter". Bagging (bootstrap aggregating, Breiman 1996):
// many kittens, each taught from its own handful of the points,
// then a vote. No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: a straight kitten with only one kind in its handful
// says that kind everywhere; its fit described honestly. GPT.)
//
// A point is { x: [x1, x2], c } with c = 1 for a toy, 0 for not.

import { makeNet, run, seeded } from "./mlp.js";
import { logistic, score } from "./linear.js";
export { seeded };

// ---------- a handful: the bootstrap ----------
// Draw as many points as there are, at random, WITH replacement:
// some points get drawn twice or more, some not at all (about
// 37 in 100 are left out, on average). Returns how many copies
// of each point went into the handful.
export function handful(n, rnd) {
  const copies = new Array(n).fill(0);
  for (let k = 0; k < n; k++) copies[Math.floor(rnd() * n)]++;
  return copies;
}
// The handful as a list of points, copies and all.
export const unpack = (points, copies) =>
  points.flatMap((p, i) => Array(copies[i]).fill(p));

// ---------- one bendy kitten: a little network ----------
// The little network from Toy 1.8 (mlp.js): `hidden` tanh units
// and one sigmoid answer, trained by plain gradient descent on
// log loss. First it re-centers each clue so the middle of the
// map is 0 (Toy 2.6's trick: training runs far smoother). The
// training is the same arithmetic as mlp.js's step(), unrolled
// into flat loops so a litter trains in a blink (a test checks
// the two give identical numbers).
export const center = (x) => [2 * x[0] - 1, 2 * x[1] - 1];
export function bendyKitten(points, { hidden, steps, rate, seed }) {
  const net = makeNet({ hidden, bend: "tanh", seed });
  const H = hidden, n = points.length;
  // the clues, re-centered, and the answers, in flat lists
  const X0 = new Float64Array(n), X1 = new Float64Array(n);
  const Y = new Float64Array(n);
  points.forEach((p, j) => {
    [X0[j], X1[j]] = center(p.x);
    Y[j] = p.c;
  });
  const w0 = Float64Array.from(net.units, (u) => u.w[0]);
  const w1 = Float64Array.from(net.units, (u) => u.w[1]);
  const b = Float64Array.from(net.units, (u) => u.b);
  const v = Float64Array.from(net.v);
  let c = net.c;
  const h = new Float64Array(H);
  const g0 = new Float64Array(H), g1 = new Float64Array(H);
  const gb = new Float64Array(H), gv = new Float64Array(H);
  for (let s = 0; s < steps && n > 0; s++) {
    g0.fill(0); g1.fill(0); gb.fill(0); gv.fill(0);
    let gc = 0;
    for (let j = 0; j < n; j++) {
      const x0 = X0[j], x1 = X1[j];
      let z = c;
      for (let i = 0; i < H; i++) {
        h[i] = Math.tanh(w0[i] * x0 + w1[i] * x1 + b[i]);
        z += v[i] * h[i];
      }
      const d = 1 / (1 + Math.exp(-z)) - Y[j]; // its blame
      gc += d;
      for (let i = 0; i < H; i++) {
        gv[i] += d * h[i];
        const dh = d * v[i] * (1 - h[i] * h[i]);
        g0[i] += dh * x0; g1[i] += dh * x1; gb[i] += dh;
      }
    }
    const k = rate / n; // a step downhill, against the blame
    for (let i = 0; i < H; i++) {
      w0[i] -= k * g0[i]; w1[i] -= k * g1[i];
      b[i] -= k * gb[i]; v[i] -= k * gv[i];
    }
    c -= k * gc;
  }
  net.units.forEach((u, i) => { u.w = [w0[i], w1[i]]; u.b = b[i]; });
  net.v = [...v]; net.c = c;
  // its score: above 0 means "toy" (the answer minus a half)
  const sc = (x) => run(net, center(x)).a - 0.5;
  return { kind: "bendy", net, score: sc, says: (x) => sc(x) > 0 };
}

// ---------- one straight kitten: a line ----------
// Logistic regression (Toy 3.1's linear.js), fitted by Newton's
// method with a tiny penalty on big pulls. A line can't bend,
// whatever handful it gets.
export function straightKitten(points) {
  const line = logistic(points, 0.01);
  if (!line) {
    // only one kind in the handful: no line to draw, so say that
    // kind everywhere (it almost never happens with 40 draws)
    const toy = points.length > 0 && points[0].c === 1;
    const sc = () => (toy ? 1 : -1);
    return { kind: "straight", line: null, score: sc, says: () => toy };
  }
  const sc = (x) => score(line, x);
  return { kind: "straight", line, score: sc, says: (x) => sc(x) > 0 };
}

// ---------- the litter ----------
// Each kitten gets its own handful and its own random start;
// the seed makes the whole litter replayable. All the handfuls
// are drawn first, then each kitten learns from its own, so a
// page can teach them one at a time and get the same litter.
export function handfuls(n, size, seed) {
  const rnd = seeded(seed);
  return Array.from({ length: size }, () => handful(n, rnd));
}
export function kitten(points, copies, kind, opts, seed, k) {
  const mine = unpack(points, copies);
  const one = kind === "bendy"
    ? bendyKitten(mine, { ...opts, seed: seed * 101 + k })
    : straightKitten(mine);
  return { ...one, copies };
}
export function litter(points, size, kind, opts, seed) {
  return handfuls(points.length, size, seed)
    .map((copies, k) => kitten(points, copies, kind, opts, seed, k));
}

// The vote at one spot: how many kittens say "toy".
export const votes = (kittens, x) =>
  kittens.reduce((n, k) => n + (k.says(x) ? 1 : 0), 0);
// The litter's answer: what most of them say (use an odd number
// of kittens, so there's never a tie).
export const litterSays = (kittens, x) =>
  2 * votes(kittens, x) > kittens.length;

// How many points a judge gets wrong (a judge is any x => bool).
export const mistakes = (says, points) =>
  points.filter((p) => (says(p.x) ? 1 : 0) !== p.c).length;

Fig. 2. ensemble.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1907

The ox, the crowd, and the middle guess.

At a livestock show in Plymouth, England, a fat ox was put up for a guessing contest: sixpence a card to guess its weight once it was slaughtered and dressed. Francis Galton borrowed the cards afterwards, about 800 of them, 787 readable. In Nature in 1907 he reported the middle guess, the median: “the middlemost estimate is 1207 lb., and the weight of the dressed ox proved to be 1198 lb.” The crowd was within 1 percent.

The story usually told is that the crowd's average was almost exactly right. Galton didn't print an average at first. A reader, R. H. Hooker, estimated one, and in his reply Galton gave it: 1197 lb. A 2014 recheck of Galton's own papers found the median guess was really 1208 lb and the true weight 1197 lb, so the average was spot on and the median 11 lb high. And another reader pointed out that many guessers were butchers and farmers: “not a vox populi, but a vox expertorum.” A crowd is wise when its members know something and err in different directions, as Siggy's litter does in most worlds.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/ensembles/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 5.5
Practice with Missing Whiskers
Next · Toy 5.7 →
Know When to Stop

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
you're here
5.7
Know When to Stop
5.8
Clean Up the Picture

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Ask the Whole Litter · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/ensembles/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.6, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/ensembles (MIT).

## The learner's goal

A cartoon kitten, Siggy, has 40 notes about which things are toys (two features on a map; toys are the "just right" things inside a circle), about one in eight labeled wrong. One kitten (a small neural network) learns from all of them and overfits. A litter of 25 kittens each learn from a bootstrap sample (a handful drawn with replacement) and vote: bagging. Their goal: find out when a whole litter of kittens, voting, sorts new things better than one kitten does. Press Start, then tick “Show new things” to see how one kitten does on things it has never seen. The honest answer: usually, not always, and not for kittens that can only draw straight lines.

## How to help

- Ask before telling: "why might twenty-five rough guesses beat one careful one? When wouldn't they?"
- Don't hand over the challenge answers unless they ask outright. Hints: a split decision is right on the litter's border (the palest part of the wash), tapped with the probe; a new thing the litter gets right and the lone kitten gets wrong is often near a stretch where the lone kitten's border wobbles away from the litter's (a tap near a new thing reads that thing); a world where the litter loses takes a press or two of "New world" with all 25 bendy kittens voting (the tour plays in world 17; world 18 is a loss).
- The challenge counts only the learner's own moves in the tour's last step or free play, with the bendy litter of 25 fully taught.
- Both the lone kitten and the litter usually learn the mislabeled notes (each turns up in most handfuls); the litter's gain is in between the notes. Straight kittens do worse than always saying 'not a toy', and their vote fails because their mistakes are shared, not merely because each is near chance (independent near-chance voters would still improve a lot).
- Keep it honest: bagging mainly reduces variance (wobble from which notes a learner happened to see and where it started), not bias (a blind spot every learner shares). Breiman: "The vital element is the instability of the prediction method." It can slightly hurt stable learners.
- The vote share is a score, not a promise: 17 of 25 kittens saying toy is not a 68% chance.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Bagging: a litter of kittens, each taught from its own handful of notes, votes on new things. Usually better than one kitten, not always.

### The guided tour (what Siggy says, step by step)

1. **One kitten, forty notes.** My kitten learned which things are toys from forty of my notes: toys are the just-right things in the middle of the map. But things fool me sometimes, so each note had about a one-in-eight chance of being labeled wrong (in this world, two are). My kitten is a little network, and it bent its border to fit almost every note, wrong ones included. Look for little islands.
   *Try it:* Tick “Show new things”: two hundred things my kitten has never seen. A ring means it gets that one wrong.
2. **A handful each.** Now a whole litter, and each kitten gets its own handful of my notes. To make a handful, draw a note at random forty times, putting it back each time. Usually about 25 different notes come up, some of them twice or more, and about 15 never do. That's called a bootstrap sample.
   *Try it:* Press “Next kitten's handful” a few times. Faded notes were left out; “×2” means drawn twice. Does every kitten get the same handful?
3. **Ask the litter.** Each kitten learns from its own handful, starting from its own random weights, so each draws its own wobbly border, wrong in its own places. Then they vote: a thing is a toy if most of the litter says so. Where the kittens agree, the map's color is deep; where they're split, it's pale. This is bagging, short for bootstrap aggregating.
   *Try it:* Press “Ask the litter” and watch twenty-five borders pile up. Then compare: who gets fewer new things wrong, my lone kitten or the litter?
4. **How big a litter?** A litter of one usually does worse than my lone kitten: it only saw about two-thirds of my notes. As the litter grows, the vote steadies. Over sixty worlds, the gains were big at first and small after about nine kittens. One world on its own can be bumpy, though.
   *Try it:* Slide the litter size from 1 up to 25 and watch the mistakes on new things.
5. **Not every world.** One world proves nothing. Each new world has new notes, wrong ones in new places, and new things to test on. I tried sixty worlds: the litter of twenty-five made fewer mistakes on new things in most of them, but not all.
   *Try it:* Press “New world” a few times. Does the litter win every time?
6. **Straight-line kittens.** Now a litter of kittens who can only draw straight lines. One line can't go round the just-right middle, so every one of them gets a lot wrong, often more than a kitten that just said “not a toy” every time. Their lines swing about from handful to handful, but they all miss the round middle in much the same places, so the vote mostly repeats their mistakes. Over sixty worlds the straight litter won some and lost some, and gained nothing on average. A litter calms wobbly guesses; it can't fix a blind spot every kitten shares.
   *Try it:* Switch to “Straight-line kittens” and look at the mistakes. Then switch back.
7. **Your turn.** Three things for you, and from here on they count, with my bendy litter of twenty-five. Find a spot where the litter is split as evenly as it can be. Find a new thing my lone kitten gets wrong and the litter gets right. And find a world where the litter loses.
   *Try it:* Tap the map to ask the litter about any spot. The tracker under the map counts what you've found.

### The world

The map is the unit square; the real border is a circle of radius 0.3 around (0.5, 0.5), toys inside. Each world (seeded) has 40 practice notes at random spots, labeled by the circle, about 12% flipped on purpose, and 200 new things labeled by the circle itself. A bendy kitten is a two-layer network with 10 tanh units, trained by plain gradient descent for 2500 steps at rate 2, on clues re-centered to -1..1; a straight kitten is logistic regression. The lone kitten learns from all 40 notes; litter kitten k learns from its own bootstrap handful. Litter sizes on the slider: 1, 3, 5, 9, 15, 25 (odd, so votes never tie). Over 60 worlds (litter seed = world seed), mistakes on the 200 new things, on average: bendy lone 46.4; bendy litters by size 1: 53.9, 3: 45.3, 5: 43.6, 9: 41.9, 15: 41.4, 25: 40.4; the bendy litter of 25 beat the lone kitten in 43 worlds, tied 2, lost 15 (worlds 4, 13, 18, 20, 21, 24, 29, 30, 32, 33, 36, 37, 55, 58, 59). Straight lone 91.8, straight litter of 25 92.2: no help on average (won 20, tied 16, lost 24); a straight kitten gets nearly half the new things wrong, barely better than chance, so voting can't reliably help. The tour plays in world 17.

### What the glow means

The map's wash is the verdict in view (the lone kitten's, or the litter's vote): orange says toy, lilac not a toy, deeper where the litter agrees and paler where it's split. Faint lines are each voting kitten's own border; the dashed line is the lone kitten's. Small dots are the new things, ringed where the verdict in view is wrong. In the handful step, faded notes were left out of that kitten's handful and "x2" marks a note drawn twice.

## The code the toy runs (exactly)

```js
// ensemble.js: ask the whole litter, the code behind "Ask the
// Whole Litter". Bagging (bootstrap aggregating, Breiman 1996):
// many kittens, each taught from its own handful of the points,
// then a vote. No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: a straight kitten with only one kind in its handful
// says that kind everywhere; its fit described honestly. GPT.)
//
// A point is { x: [x1, x2], c } with c = 1 for a toy, 0 for not.

import { makeNet, run, seeded } from "./mlp.js";
import { logistic, score } from "./linear.js";
export { seeded };

// ---------- a handful: the bootstrap ----------
// Draw as many points as there are, at random, WITH replacement:
// some points get drawn twice or more, some not at all (about
// 37 in 100 are left out, on average). Returns how many copies
// of each point went into the handful.
export function handful(n, rnd) {
  const copies = new Array(n).fill(0);
  for (let k = 0; k < n; k++) copies[Math.floor(rnd() * n)]++;
  return copies;
}
// The handful as a list of points, copies and all.
export const unpack = (points, copies) =>
  points.flatMap((p, i) => Array(copies[i]).fill(p));

// ---------- one bendy kitten: a little network ----------
// The little network from Toy 1.8 (mlp.js): `hidden` tanh units
// and one sigmoid answer, trained by plain gradient descent on
// log loss. First it re-centers each clue so the middle of the
// map is 0 (Toy 2.6's trick: training runs far smoother). The
// training is the same arithmetic as mlp.js's step(), unrolled
// into flat loops so a litter trains in a blink (a test checks
// the two give identical numbers).
export const center = (x) => [2 * x[0] - 1, 2 * x[1] - 1];
export function bendyKitten(points, { hidden, steps, rate, seed }) {
  const net = makeNet({ hidden, bend: "tanh", seed });
  const H = hidden, n = points.length;
  // the clues, re-centered, and the answers, in flat lists
  const X0 = new Float64Array(n), X1 = new Float64Array(n);
  const Y = new Float64Array(n);
  points.forEach((p, j) => {
    [X0[j], X1[j]] = center(p.x);
    Y[j] = p.c;
  });
  const w0 = Float64Array.from(net.units, (u) => u.w[0]);
  const w1 = Float64Array.from(net.units, (u) => u.w[1]);
  const b = Float64Array.from(net.units, (u) => u.b);
  const v = Float64Array.from(net.v);
  let c = net.c;
  const h = new Float64Array(H);
  const g0 = new Float64Array(H), g1 = new Float64Array(H);
  const gb = new Float64Array(H), gv = new Float64Array(H);
  for (let s = 0; s < steps && n > 0; s++) {
    g0.fill(0); g1.fill(0); gb.fill(0); gv.fill(0);
    let gc = 0;
    for (let j = 0; j < n; j++) {
      const x0 = X0[j], x1 = X1[j];
      let z = c;
      for (let i = 0; i < H; i++) {
        h[i] = Math.tanh(w0[i] * x0 + w1[i] * x1 + b[i]);
        z += v[i] * h[i];
      }
      const d = 1 / (1 + Math.exp(-z)) - Y[j]; // its blame
      gc += d;
      for (let i = 0; i < H; i++) {
        gv[i] += d * h[i];
        const dh = d * v[i] * (1 - h[i] * h[i]);
        g0[i] += dh * x0; g1[i] += dh * x1; gb[i] += dh;
      }
    }
    const k = rate / n; // a step downhill, against the blame
    for (let i = 0; i < H; i++) {
      w0[i] -= k * g0[i]; w1[i] -= k * g1[i];
      b[i] -= k * gb[i]; v[i] -= k * gv[i];
    }
    c -= k * gc;
  }
  net.units.forEach((u, i) => { u.w = [w0[i], w1[i]]; u.b = b[i]; });
  net.v = [...v]; net.c = c;
  // its score: above 0 means "toy" (the answer minus a half)
  const sc = (x) => run(net, center(x)).a - 0.5;
  return { kind: "bendy", net, score: sc, says: (x) => sc(x) > 0 };
}

// ---------- one straight kitten: a line ----------
// Logistic regression (Toy 3.1's linear.js), fitted by Newton's
// method with a tiny penalty on big pulls. A line can't bend,
// whatever handful it gets.
export function straightKitten(points) {
  const line = logistic(points, 0.01);
  if (!line) {
    // only one kind in the handful: no line to draw, so say that
    // kind everywhere (it almost never happens with 40 draws)
    const toy = points.length > 0 && points[0].c === 1;
    const sc = () => (toy ? 1 : -1);
    return { kind: "straight", line: null, score: sc, says: () => toy };
  }
  const sc = (x) => score(line, x);
  return { kind: "straight", line, score: sc, says: (x) => sc(x) > 0 };
}

// ---------- the litter ----------
// Each kitten gets its own handful and its own random start;
// the seed makes the whole litter replayable. All the handfuls
// are drawn first, then each kitten learns from its own, so a
// page can teach them one at a time and get the same litter.
export function handfuls(n, size, seed) {
  const rnd = seeded(seed);
  return Array.from({ length: size }, () => handful(n, rnd));
}
export function kitten(points, copies, kind, opts, seed, k) {
  const mine = unpack(points, copies);
  const one = kind === "bendy"
    ? bendyKitten(mine, { ...opts, seed: seed * 101 + k })
    : straightKitten(mine);
  return { ...one, copies };
}
export function litter(points, size, kind, opts, seed) {
  return handfuls(points.length, size, seed)
    .map((copies, k) => kitten(points, copies, kind, opts, seed, k));
}

// The vote at one spot: how many kittens say "toy".
export const votes = (kittens, x) =>
  kittens.reduce((n, k) => n + (k.says(x) ? 1 : 0), 0);
// The litter's answer: what most of them say (use an odd number
// of kittens, so there's never a tie).
export const litterSays = (kittens, x) =>
  2 * votes(kittens, x) > kittens.length;

// How many points a judge gets wrong (a judge is any x => bool).
export const mistakes = (says, points) =>
  points.filter((p) => (says(p.x) ? 1 : 0) !== p.c).length;
```

## The science, briefly

- Bagging (Breiman, 1994 technical report; 1996 journal article): "We call this procedure 'bootstrap aggregating' and use the acronym bagging." Replicates are drawn "at random, but with replacement"; each leaves out about 37% of the cases (1 - 1/e = 0.632 appear). Classification aggregates by plurality vote.
- Breiman: "The vital element is the instability of the prediction method"; bagging "can slightly degrade the performance of stable procedures"; "Bagging stable classifiers is not a good idea." He used 50 replicates for classification and found most of the gain by 10: "More than 25 bootstrap replicates is love's labor lost."
- Krogh & Vedelsby 1995 (averaged numerical answers, squared error): ensemble error = average member error minus average disagreement (ambiguity); "We want the networks to disagree!" Hansen & Salamon 1990: voting helps when members are right more than half the time with independent errors.
- Efron 1979 introduced the bootstrap. Galton 1907 (Vox Populi) reported the median of 787 guesses at an ox's weight, 1207 lb vs 1198 lb; the mean (1197 lb) came later, in his reply to R. H. Hooker. Wallis 2014, from Galton's papers: median 1208, true weight 1197.
- Aggarwal files bagging and subsampling (§5.5.1), parametric model selection and averaging (§5.5.2), randomized connection dropping (§5.5.3) and dropout (§5.5.4, Toy 5.5) under ensemble methods.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.5 Ensemble Methods, p. 182: §5.5.1 Bagging and Subsampling, §5.5.2 Parametric Model Selection and Averaging, §5.5.3 Randomized Connection Dropping; §5.2 the bias-variance trade-off).
- Breiman 1996, Bagging predictors, Machine Learning 24:123-140, doi:10.1007/BF00058655 (free: https://www.stat.berkeley.edu/~breiman/bagging.pdf).
- Efron 1979, doi:10.1214/aos/1176344552; Hansen & Salamon 1990, doi:10.1109/34.58871; Krogh & Vedelsby 1995, NIPS 7.
- Galton 1907, Vox Populi, Nature 75:450-451, doi:10.1038/075450a0; Wallis 2014 (a recheck of Galton's data).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.8-12.3-5.6-facts.md

