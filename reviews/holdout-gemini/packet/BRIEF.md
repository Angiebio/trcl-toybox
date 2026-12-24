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

Toy 5.2 · about 12 minutes · Aggarwal §5.3

Hide Some Answers

Your goal: choose how wiggly Siggy's curve should be using only her notebook, then open the sealed envelope once to see how it really does.

Careful builders keep three jobs apart: fitting a curve, choosing its wiggle with a quiz (or by taking turns), and judging the result on a sealed envelope opened only at the end. And you'll see what peeking does.

Start
Playing together? One of you holds the envelope; the other may open it only after choosing the wiggle.

In the textbook: hold-out testing · validation, including k-fold cross-validation

THE GOAL
Choose the wiggle with the notebook only (40 checks).
Then open the envelope (20 more), once.
Four field notes to collect on the way.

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
1.50
Turns' average
1.64
Envelope
1.55
Opened
Field notes
Quiz pick
Luck of the draw
Honest score
Caught flattering
0 of 4
Your own moves count, even during the tour. The tour's own settings don't.
Fig. 1. Siggy's notebook (made up: synthetic). practice · quiz (sitting out) · envelope · the curve · in Take turns, each group has its own shape · orange arrows: where the curve leaves the paper.

Wiggle 4. Turns' average: 1.64. Envelope: 1.55.

Step 6 of 8 · Siggy says

Just one more peek

It's open now, and it's so tempting. What if I tried lots of curves, different wiggles practiced on different handfuls of my notebook, and kept whichever one the envelope likes best? Each peek, my favorite's envelope score can only get better...

Press Peek 10 more twice. In Fig. 3, watch my favorite's envelope score (gold) against its real miss on new checks (green).

Back
Skip to free play
Next
WIGGLE · how bendy the curve may be (the polynomial's degree, d)
Wiggle
4

stiff
wild

THE SEALED ENVELOPE · the test set: open it once, at the end
Open the envelope
Seal a new envelope

Wiggle 4, on all 40 checks: the envelope says 1.55. Its real miss on new checks, which only the toy knows: 1.53.

PEEK · try a curve, check the envelope, keep the favorite
Peek once
Peek 10 more
0
0.5
1
1.5
2
typical miss
peeks →
1
10
20
favorite's envelope score
its real miss
the wobble: no curve's real miss goes lower
Fig. 3. After each peek: No peeks yet.
0
0.5
1
1.5
2
2.5
3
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
practice miss
turns' average each turn
Fig. 2. The typical miss at every wiggle. The shaded band is your wiggle; an arrow at the top means off the chart.

Start the tour again

Try this

Choose fairly, test once, then break the rule on purpose.

Collect Siggy's four field notes with the controls beside the paper. They tick themselves, here and under the paper. Your own moves count, even during the tour; the tour's own settings don't.

Quiz pick

Find the wiggle with the lowest quiz miss, set by you with One quiz on.

·

Luck of the draw

Find two different quiz picks, after reshuffling which checks are in the quiz.

·

Honest score

Find the envelope opened only after you set the wiggle the turns pick.

·

Caught flattering

Find 20 or more peeks, and a favorite whose envelope score beats its real miss.

·

0 of 4 field notes so far.

More to try
With One quiz, reshuffle until the quiz picks a wiggle of 0, a flat line. What happened to the curve's practice dots to make that look best?
Reshuffle the groups in Take turns several times. How often does the turns' pick change, compared with a single quiz?
Open the envelope at the turns' pick, then seal a new one and open it at the same wiggle. Do the two envelopes agree? Which is right?
After 20 peeks, seal a new envelope and open it: the toy also tests your old favorite, exactly as it was, on the fresh checks. Does the fresh envelope agree with the old one or with the real miss?
Is the real miss ever below the dashed line in Fig. 3? Is the envelope score? Why can one go there and not the other?

What just happened

You kept three jobs apart.

Siggy's practice score could never choose the wiggle: more wiggle never makes it worse. So she hid some answers from herself. A single quiz worked, but it depended on which checks happened to land in it. Taking turns let every check be quizzed once and averaged out that luck. Then she fitted the chosen wiggle to all 40 notebook checks, envelope still sealed, and only then opened it, once, for an independent score of the curve she'd chosen.

When she peeked (tried curve after curve and kept the one the envelope liked best), the envelope stopped being a test. Her curves still learned only from the notebook, but the envelope was choosing the winner, so it had become one more quiz, and the winner of a quiz looks better than it is, partly by luck. Nothing about the checks changed; what changed is that they were used twice. That's why careful work keeps a test set "in a vault", and why a peeked score needs fresh data to check it.

ON THE BENCH	IN THE TEXTBOOKS
practice checks	the training set
the quiz	a validation set (hold-out)
taking turns	k-fold cross-validation (here k = 5)
choosing the wiggle	model selection (tuning a hyperparameter)
the sealed envelope	the test set (held out until the end)
opening it once	model assessment
peeking	tuning on the test set (selection bias)
the real miss	the true generalization error (unknowable outside a made-up world)

The science below · optional

For the curious: the method and the sources.

You don't need any of this to play.

Choosing and judging are two different jobs

Trevor Hastie, Robert Tibshirani and Jerome Friedman name them in The Elements of Statistical Learning: model selection, “estimating the performance of different models in order to choose the best one,” and model assessment, “having chosen a final model, estimating its prediction error … on new data.” With enough data, they split it three ways: training, validation and test. “Ideally, the test set should be kept in a ‘vault,’ and be brought out only at the end of the data analysis.” If you keep choosing by the test set, “the test set error of the final chosen model will underestimate the true test error, sometimes substantially.”

Siggy's notebook does both of the first two jobs: the quiz (or the turns) chooses, the practice checks fit. The envelope is the vault.

Taking turns: k-fold cross-validation

Split the data into k groups. Each takes one turn as the quiz while the model trains on the rest. Here every check's quiz miss is squared, the 40 squares are averaged, and the square root of that is the turns' typical miss, so every check counts once. Typical choices of k are 5 or 10. Once the wiggle is chosen, the final curve trains on everything.

Two honest limits. For each wiggle, cross-validation estimates how well fitting at that wiggle does on average, over notebooks like yours, more than how well your one curve will do. And once it has picked the wiggle, its own score is a little rosy too, for the same reason the peeked envelope is: it helped choose. A study of exactly this in gene-expression classifiers found that “using CV to compute an error estimate for a classifier that has itself been tuned using CV gives a significantly biased estimate of the true error” (Varma and Simon, 2006). The fix is the envelope, or a second layer of turns around the first (nested cross-validation).

The same book's favorite warning: choosing which measurements to use by looking at all the data, then cross-validating, once gave a 3% error estimate for a classifier whose true error was 50%. Every choosing step has to happen inside the turns.

Who came up with this?

Setting part of a sample aside goes back at least to S. C. Larson, who split an education study in 1931. Mervyn Stone's 1974 paper, the one usually cited for cross-validation, says so itself: “The concept of such assessment is an old one.” His own description of the hold-out idea is lovely: a “cautious statistician who sets aside a randomly selected part of his sample without looking at it and then plays without inhibition on what is left.” Stone's step was to use cross-validation to choose a predictor and then assess that choice with a second layer, “a ‘two-deep’ analysis.” Seymour Geisser is credited with splitting the data into k groups (1975).

For health students: internal and external validation

The TRIPOD statement for reporting clinical prediction models (Collins and colleagues, 2015) puts it in clinic terms. Performance measured on the data a model was built from (“apparent performance”) “will tend to give an optimistic estimate of performance, owing to overfitting.” Cross-validation and bootstrapping are internal validation, “a necessary part of model development.” And it is “strongly recommended” to evaluate the model “in other participant data than was used for the model development”: external validation, in new times, places or patients. Siggy's envelope is fresh checks from the same made-up world, like a held-out test set; external validation goes further, testing the finished model where the world itself may be different, such as another hospital.

The data, the real miss, and our own slip

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule. Every check is Siggy's real rhythm plus a bell-curve wobble with a spread of 1 point. The notebook's 40 checks and the envelope's 20 each fall one to a slice of the day, so no stretch is left empty. A peek fits a curve of a random wiggle from 3 to 8 to a random 30 of the notebook.

The real miss is the typical miss a curve would make on brand-new checks: √(wobble² + the average squared gap between the curve and her real rhythm over the whole day), averaged over 480 evenly spaced times. No curve can beat the wobble, 1, on new checks, but a small envelope can be lucky, so an envelope score below 1 is possible even without peeking. At the turns' pick (wiggle 6), this world's first envelope says 1.12 and the real miss is 1.12.

We showed you world no. 12 of the first 30 we made because it makes the effects easy to see while staying typical on both counts: one honest look lands close to the truth, and 20 peeks flatter by about the average amount (1.02 against a real 1.18). Across 200 worlds, one honest look scored below the real miss in 105 and above it in 95, averaging 1.16 against 1.17; after 50 peeks the favorite's score was below its real miss in 154, averaging 1.03 against 1.18. So one flattering score proves nothing on its own; peeking makes flattery the usual result.

Our own slip, since this toy is about honesty: when we built Toy 1.9, Draw a Digit, a bug in the part that picked its settings meant its test score was seen twice during development before the fix. We wrote that down in its fact packet.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §5.3 Generalization Issues in Model Tuning and Evaluation, §5.3.1 Evaluating with Hold-Out and Cross-Validation. (The 1st edition numbers these 4.3 and 4.3.1.)
Trevor Hastie, Robert Tibshirani and Jerome Friedman, The Elements of Statistical Learning, 2nd ed. (Springer, 2009), §7.2 and §7.10, free online.
M. Stone, “Cross-validatory choice and assessment of statistical predictions,” Journal of the Royal Statistical Society B 36 (1974): 111–147, doi:10.1111/j.2517-6161.1974.tb00994.x.
Sudhir Varma and Richard Simon, “Bias in error estimation when using cross-validation for model selection,” BMC Bioinformatics 7 (2006): 91, doi:10.1186/1471-2105-7-91; Gavin C. Cawley and Nicola L. C. Talbot, “On over-fitting in model selection and subsequent selection bias in performance evaluation,” JMLR 11 (2010): 2079–2107, free online.
Cynthia Dwork and colleagues, “The reusable holdout: preserving validity in adaptive data analysis,” Science 349 (2015): 636–638, doi:10.1126/science.aaa9375. How to look at a holdout more than once, safely.
Gary S. Collins, Johannes B. Reitsma, Douglas G. Altman and Karel G. M. Moons, “Transparent reporting of a multivariable prediction model for individual prognosis or diagnosis (TRIPOD),” BMJ 350 (2015): g7594, doi:10.1136/bmj.g7594.
James Bennett and Stan Lanning, “The Netflix Prize,” Proceedings of KDD Cup and Workshop (2007).

Peek at the code

Quizzes and turns, in 55 lines.

This is the exact code the toy runs to deal the quiz and the turns, score each wiggle, and work out the real miss, with no machine-learning library. It's part of measure.js; the curve fitting itself is fit.js (Toy 5.1 shows it). You don't need it to play.

Show the code
/** Which dots are in the quiz: `count` of n, chosen by a seeded shuffle. Returns a Set of indexes. */
export function quizOf(n, count, seed) {
  return new Set(shuffle(n, seeded(seed)).slice(0, count));
}

/** Deal n dots into k folds, as evenly as possible, by a seeded shuffle. Returns each dot's fold. */
export function foldsOf(n, k, seed) {
  const fold = new Array(n);
  shuffle(n, seeded(seed)).forEach((idx, r) => { fold[idx] = r % k; });
  return fold;
}

/**
 * k-fold cross-validation at each degree: each fold takes a turn as the quiz while the curve
 * practices on the rest. `average` pools every quiz miss (each dot is quizzed exactly once);
 * `perFold` keeps each turn's own typical miss, for the faint lines on the chart.
 */
export function crossValidate(dots, fold, degrees, domain) {
  const k = Math.max(...fold) + 1;
  return degrees.map((degree) => {
    const fit = fitter({ degree, domain });
    let total = 0, ok = true;
    const perFold = [];
    for (let f = 0; f < k; f++) {
      const quiz = dots.filter((_, i) => fold[i] === f), rest = dots.filter((_, i) => fold[i] !== f);
      const m = fit(rest);
      if (!m.ok) { ok = false; perFold.push(NaN); continue; }
      const sq = quiz.reduce((a, d) => a + (m.predict(d.x) - d.y) ** 2, 0);
      total += sq;
      perFold.push(Math.sqrt(sq / quiz.length));
    }
    return { degree, ok, average: ok ? Math.sqrt(total / dots.length) : NaN, perFold };
  });
}

/** The lowest finite value's index (ties go to the simpler, earlier one). */
export function argmin(values) {
  let best = -1;
  values.forEach((v, i) => { if (Number.isFinite(v) && (best < 0 || v < values[best])) best = i; });
  return best;
}

/** Evenly spaced points across a domain, for averaging over "any time of day". */
export const grid = ([lo, hi], n = 480) => Array.from({ length: n }, (_, i) => lo + ((i + 0.5) / n) * (hi - lo));

/**
 * The typical miss you'd expect at a random time on a brand-new day: the world's wobble plus how
 * far the curve sits from the world's true rule, averaged over the whole domain.
 * √(noise² + average over x of (curve(x) − rule(x))²)
 */
export function expectedMiss(predict, { rule, noise, domain }) {
  const xs = grid(domain);
  const off = xs.reduce((a, x) => a + (predict(x) - rule(x)) ** 2, 0) / xs.length;
  return Math.sqrt(noise * noise + off);
}
Fig. 4. From measure.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2006–2009

A grand prize, and a quiz that wasn't the exam.

In 2006 Netflix offered a grand prize to anyone who could predict its customers' movie ratings 10% better than its own system. Teams sent in predictions for about 3 million hidden ratings. Netflix scored half of them, the “quiz” half, and posted that score on a public leaderboard. The other half, the “test” half, it kept secret, and that's the one that decided the prize. Why? In its own words, to make it “difficult for you to simply train and optimize against ‘the answer oracle’.” Teams could ask the quiz only once a day.

It ended in 2009 with a photo finish. On the public quiz half, a team called The Ensemble led by 0.0001. On the secret test half, they and BellKor's Pragmatic Chaos tied to four decimal places, 0.8567. The rules broke a tie by whoever submitted first; BellKor had sent its entry about 20 minutes before The Ensemble's. Nobody needed to have overfit the quiz for the lesson to land: the score everyone watched was never the score that counted.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/holdout/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 5.1
Too Good to Be True
Next · Toy 5.3 →
Judging a Model

Chapter 5 · Teaching Deep Learners to Generalize

5.1
Too Good to Be True
5.2
Hide Some Answers
you're here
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
# Hide Some Answers · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/holdout/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 5.2, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/holdout (MIT).

## The learner's goal

Siggy, a cartoon black kitten, has a notebook of 40 checks on how lively she was at different hours (synthetic), and her lab partner sealed 20 more in an envelope. The learner's goal: choose how wiggly Siggy's curve should be using only her notebook, then open the sealed envelope once to see how it really does. They hold out a quiz (hold-out validation), take turns (5-fold cross-validation), open the envelope once (an honest test-set score), and then peek: try many curves and keep the one the envelope likes best, and watch its envelope score flatter it.

## How to help

- Ask before telling: "Why can't the practice miss choose the wiggle for you?" works better than the answer.
- Don't hand over the picks. With the first quiz the lowest quiz miss is at wiggle 7; the turns (first grouping) pick 6. Other shuffles differ, which is the point of the "luck of the draw" note.
- The four field notes count only for what the learner does after a tour step's preset: setting the quiz's pick with One quiz on; reshuffling until two different quiz picks have appeared; setting the turns' pick and only then opening the envelope (an honest score); and peeking 20 or more times until the favorite's envelope score beats its real miss.
- The real miss (shown after opening, and in Fig. 3) is something only a made-up world can give: the curve's expected typical miss on brand-new checks, worked out from Siggy's true rhythm. In real life nobody sees it; the envelope is our best stand-in, which is why it must not help choose.
- Common mix-ups: an untouched envelope gives an independent estimate that can still be lucky or unlucky (about right on average, a touch low since a typical miss is a square root); peeking doesn't train the curve (it still learns only from the notebook) and doesn't necessarily pick a worse one, it makes the envelope a quiz, so the winner's score flatters it; for each wiggle, cross-validation estimates how well fitting at that wiggle does on average over notebooks like this one, and once it has picked the winner, the winner's score is a little rosy too.
- Use their words first: notebook, quiz, taking turns, sealed envelope, peeking. Bring in training set, validation set, hold-out, k-fold cross-validation, test set and selection bias when they're ready.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). For health students: this is internal versus external validation of a prediction model (the TRIPOD statement).

## What the toy shows

Hold-out and cross-validation: test on what the model never saw.

### The guided tour (what Siggy says, step by step)

1. **Siggy's notebook.** Here's my notebook: 40 checks on how lively I was, from the same made-up rhythm as last time. My lab partner also sealed 20 more checks in an envelope. My plan: choose my curve's wiggle using only the notebook, then open the envelope once to see how I really did.
   *Try it:* Move the wiggle. With every dot in practice, the practice miss never goes up (Fig. 2). So how can I choose?
   *Note:* Each dot is how lively I was at one hour; the orange curve is my guess. If it guesses 4 and I scored 6, that's a miss of 2. The typical miss combines them all, counting big misses extra. Lower is better.
2. **Hide some answers.** Idea! I'll hide a quarter of my own notebook from my curve. The 10 hollow dots are my quiz: the curve practices on the other 30 and never sees them. Now the quiz miss can tell me when I've wiggled too far.
   *Try it:* Find the wiggle with the lowest quiz miss in Fig. 2, and set it.
3. **The luck of the draw.** Hmm. Which ten checks landed in my quiz was pure luck. If I'd hidden a different ten, would I still pick the same wiggle?
   *Try it:* Press Reshuffle a few times. Watch where the quiz line in Fig. 2 bottoms out. Does it stay put?
4. **Take turns.** Fairer: take turns. I deal my notebook into five groups of 8 (the five shapes). Each group sits out once as the quiz while the curve practices on the other 32, and then I put all 40 quiz misses together into one typical miss. Every check gets quizzed exactly once, so one unlucky group can't decide alone.
   *Try it:* Slide Turn from 1 to 5 to watch each group sit out. Then find the wiggle with the lowest average.
   *Note:* This is k-fold cross-validation, with k = 5. When you've chosen, the final curve practices on all 40 checks.
5. **The sealed envelope.** Now the envelope: 20 checks that played no part in choosing. I'll choose my wiggle with the turns first, then open it, once. Whatever it says is an honest score for the curve I chose.
   *Try it:* Set the wiggle the turns pick, then press Open the envelope.
   *Note:* When you open it, the toy also shows something nobody sees in real life: the curve's real miss on new checks, worked out from my true rhythm.
6. **Just one more peek.** It's open now, and it's so tempting. What if I tried lots of curves, different wiggles practiced on different handfuls of my notebook, and kept whichever one the envelope likes best? Each peek, my favorite's envelope score can only get better...
   *Try it:* Press Peek 10 more twice. In Fig. 3, watch my favorite's envelope score (gold) against its real miss on new checks (green).
7. **The envelope stopped being a test.** The envelope's checks didn't change; I did. My curves still learned only from the notebook, but I used the envelope to pick a winner, so it became one more quiz, and a winner's quiz score flatters it. The cure is checks that played no part in choosing: a fresh envelope. Real labs slip too. When we built Toy 1.9, a bug meant we saw its test score twice before we fixed it, and we wrote that down.
   *Try it:* Press Seal a new envelope, choose with the turns again, and open it once.
8. **Your turn.** Fill in my four field notes: a quiz pick, the luck of the draw, an honest score from the envelope, and peeking caught flattering.
   *Try it:* Use the wiggle, the quiz, the turns and the envelope yourself. The notes under the paper tick themselves.

### The world

Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule.

The same made-up rhythm as Toy 5.1 (busy near dawn and dusk), each check that rhythm plus a bell-curve wobble of spread 1. The page shows world no. 12, chosen from the first 30 because it shows the typical case on both counts that matter here (an honest look lands close to the truth; peeking flatters by about the average amount).

- Notebook: 40 checks, one at a random time in each equal slice of the day. Envelope: 20 checks, the same way. Reseal draws a fresh envelope.
- Wiggle: the polynomial degree, 0 to 8, least squares.
- One quiz: 10 of the 40 sit out (a seeded shuffle; Reshuffle draws another). Take turns: 5 groups of 8; each sits out once; the average pools all 40 quiz misses. The final curve practices on all 40.
- A peek: a curve of a random wiggle from 3 to 8, practiced on a random 30 of the notebook, scored on the open envelope. The favorite is the best envelope score so far.

On the page's world: the first 20 quiz shuffles pick wiggles 0, 5, 6, 7; the turns pick 6. At each wiggle, fitted to all 40 (practice / envelope / real miss): 0: 2.07 / 1.97 / 2.15; 1: 1.96 / 1.91 / 2.07; 2: 1.96 / 1.93 / 2.07; 3: 1.95 / 1.96 / 2.07; 4: 1.50 / 1.55 / 1.53; 5: 1.37 / 1.53 / 1.44; 6: 0.96 / 1.12 / 1.12; 7: 0.96 / 1.12 / 1.12; 8: 0.96 / 1.12 / 1.11. After 20 peeks the favorite's envelope score is 1.02 and its real miss 1.18.

Over many made-up worlds: across 10 shuffles, a single quiz picked 4.02 different wiggles on average and the turns 2.38 (60 worlds). Opening the envelope once for the turns' pick: average envelope score 1.16 vs real miss 1.17, flattering in 105 of 200 worlds. After 50 peeks: 1.03 vs 1.18, flattering in 154 of 200.

Field notes: Quiz pick (the wiggle with the lowest quiz miss, set by you with One quiz on); Luck of the draw (two different quiz picks, after reshuffling which checks are in the quiz); Honest score (the envelope opened only after you set the wiggle the turns pick); Caught flattering (20 or more peeks, and a favorite whose envelope score beats its real miss).

### What the glow means

The paper: filled purple dots practice; hollow dots are the quiz (or the group sitting out this turn); in Take turns each group has its own shape; gold squares are the envelope's checks once it's open. The orange line is the curve (or, after a peek, the peeked favorite). Fig. 2: practice miss (purple), quiz miss or the turns' average (orange, with each turn faint), and once the envelope is open, its score at every wiggle (gold). Fig. 3: the favorite's envelope score (gold) and real miss (green) after each peek; the dashed line is the wobble, the lowest real miss any curve could expect.

## The code the toy runs (exactly)

```js
// widgets/fit/measure.js · how good is a curve? Misses on practice and hidden dots, misses at every
// wiggle and every leash strength (the error-versus-complexity charts), hold-out quizzes and k-fold
// cross-validation, the exact bias and variance of a fit, and the miss you'd expect on a new day.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: everything here is built on fit.js's fitCurve and miss. A FITTER is any function
// dots → model (with .ok and .predict); the polynomial one is fitter({ degree, domain, leash, lam }).
// Later toys bring their own: radial bumps (Toy 6.2) through the same fitCurve with other terms, a
// small network trained step by step (Toy 5.7) as any object with .predict. Charts only need numbers.
//
// Philosophical: a curve can't grade itself on the dots it learned from. Every function in this
// file is a different way of asking it about dots it didn't see, and the last one asks the only
// judge who can't be fooled: the world's own rule, which we know because we made the world up.

import { fitCurve, polyTerms, miss } from "./fit.js";
import { seeded, shuffle } from "./rng.js";

/** A polynomial fitter: dots → fitted model. */
export const fitter = ({ degree, domain, leash = "none", lam = 0 }) => {
  const terms = polyTerms(degree, domain);
  return (dots) => fitCurve(dots, { terms, leash, lam });
};

/** The leash strengths on every Chapter 5 slider: none, then 10⁻⁹ to 10, each notch ×√10 (about 3.16). */
export const LEASH = [0, ...Array.from({ length: 21 }, (_, i) => Number((10 ** (-9 + i / 2)).toPrecision(2)))];

/** Practice and hidden misses at each degree (the classic error-versus-complexity chart). */
export function byDegree(practice, hidden, degrees, domain, opts = {}) {
  return degrees.map((degree) => {
    const m = fitter({ degree, domain, ...opts })(practice);
    return m.ok
      ? { degree, ok: true, status: m.status, practice: miss(m.predict, practice), hidden: hidden.length ? miss(m.predict, hidden) : NaN, model: m }
      : { degree, ok: false, status: m.status, practice: NaN, hidden: NaN, model: m };
  });
}

/** Practice and hidden misses at each leash strength, for one degree and one kind of leash. */
export function byLeash(practice, hidden, { degree, domain, leash, lams = LEASH }) {
  return lams.map((lam) => {
    const m = fitter({ degree, domain, leash: lam ? leash : "none", lam })(practice);
    return m.ok
      ? { lam, ok: true, status: m.status, practice: miss(m.predict, practice), hidden: hidden.length ? miss(m.predict, hidden) : NaN, used: m.used, model: m }
      : { lam, ok: false, status: m.status, practice: NaN, hidden: NaN, used: NaN, model: m };
  });
}

/** Which dots are in the quiz: `count` of n, chosen by a seeded shuffle. Returns a Set of indexes. */
export function quizOf(n, count, seed) {
  return new Set(shuffle(n, seeded(seed)).slice(0, count));
}

/** Deal n dots into k folds, as evenly as possible, by a seeded shuffle. Returns each dot's fold. */
export function foldsOf(n, k, seed) {
  const fold = new Array(n);
  shuffle(n, seeded(seed)).forEach((idx, r) => { fold[idx] = r % k; });
  return fold;
}

/**
 * k-fold cross-validation at each degree: each fold takes a turn as the quiz while the curve
 * practices on the rest. `average` pools every quiz miss (each dot is quizzed exactly once);
 * `perFold` keeps each turn's own typical miss, for the faint lines on the chart.
 */
export function crossValidate(dots, fold, degrees, domain) {
  const k = Math.max(...fold) + 1;
  return degrees.map((degree) => {
    const fit = fitter({ degree, domain });
    let total = 0, ok = true;
    const perFold = [];
    for (let f = 0; f < k; f++) {
      const quiz = dots.filter((_, i) => fold[i] === f), rest = dots.filter((_, i) => fold[i] !== f);
      const m = fit(rest);
      if (!m.ok) { ok = false; perFold.push(NaN); continue; }
      const sq = quiz.reduce((a, d) => a + (m.predict(d.x) - d.y) ** 2, 0);
      total += sq;
      perFold.push(Math.sqrt(sq / quiz.length));
    }
    return { degree, ok, average: ok ? Math.sqrt(total / dots.length) : NaN, perFold };
  });
}

/** The lowest finite value's index (ties go to the simpler, earlier one). */
export function argmin(values) {
  let best = -1;
  values.forEach((v, i) => { if (Number.isFinite(v) && (best < 0 || v < values[best])) best = i; });
  return best;
}

/**
 * A curve with just two terms (powers `pick` of u, default u and u²), on the same dots and
 * rescaled exactly as fit.js rescales: small enough to draw every possible answer on a flat map.
 * Returns { G, c, ols, names, at(kind, lam) → weights, budget(kind, w) } where the practice error
 * is ½·(w − ols)ᵀ G (w − ols) plus a constant.
 */
export function twoTerms(dots, domain, pick = [1, 2]) {
  const deg = Math.max(...pick);
  const all = polyTerms(deg, domain);
  const terms = { degree: deg, names: pick.map((k) => all.names[k - 1]), of: (x) => { const t = all.of(x); return pick.map((k) => t[k - 1]); } };
  const N = dots.length;
  const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
  const raw = dots.map((d) => terms.of(d.x));
  const mu = [0, 1].map((j) => mean(raw.map((t) => t[j])));
  const sd = [0, 1].map((j) => Math.sqrt(mean(raw.map((t) => (t[j] - mu[j]) ** 2))));
  const Z = raw.map((t) => t.map((v, j) => (v - mu[j]) / sd[j]));
  const ybar = mean(dots.map((d) => d.y));
  const G = [0, 1].map((j) => [0, 1].map((k) => Z.reduce((a, z) => a + z[j] * z[k], 0) / N));
  const c = [0, 1].map((j) => Z.reduce((a, z, i) => a + z[j] * (dots[i].y - ybar), 0) / N);
  const at = (kind, lam) => fitCurve(dots, { terms, leash: lam ? kind : "none", lam }).weights;
  const ols = at("none", 0);
  const budget = (kind, w) => (kind === "l1" ? Math.abs(w[0]) + Math.abs(w[1]) : Math.hypot(w[0], w[1]));
  // the practice error, up to a constant: ½ (w − ols)ᵀ G (w − ols)
  const err = (w) => { const a = w[0] - ols[0], b = w[1] - ols[1]; return 0.5 * (G[0][0] * a * a + 2 * G[0][1] * a * b + G[1][1] * b * b); };
  /**
   * The leash as a length (Tibshirani's own way of writing it: "subject to Σ|w| ≤ t"): the best pair
   * of weights whose size fits within `len`. L1: the lowest error on the diamond's four edges (each a
   * straight segment, so the best point on it has a closed form). L2: the point on the circle where
   * (G + μI) w = G·ols, found by halving μ until |w| = len. Exact up to rounding.
   */
  const within = (kind, len) => {
    if (len <= 0) return [0, 0];
    if (budget(kind, ols) <= len) return ols.slice();
    const Gols = [G[0][0] * ols[0] + G[0][1] * ols[1], G[1][0] * ols[0] + G[1][1] * ols[1]];
    if (kind === "l1") {
      const corners = [[len, 0], [0, len], [-len, 0], [0, -len]];
      let best = null;
      for (let k = 0; k < 4; k++) {
        const A = corners[k], B = corners[(k + 1) % 4], d = [B[0] - A[0], B[1] - A[1]];
        const Gd = [G[0][0] * d[0] + G[0][1] * d[1], G[1][0] * d[0] + G[1][1] * d[1]];
        const t = Math.max(0, Math.min(1, -(Gd[0] * (A[0] - ols[0]) + Gd[1] * (A[1] - ols[1])) / (Gd[0] * d[0] + Gd[1] * d[1])));
        // land exactly on a corner when the best point is one (so a zero is exactly zero)
        const w = t === 0 ? A.slice() : t === 1 ? B.slice() : [A[0] + t * d[0], A[1] + t * d[1]];
        if (!best || err(w) < err(best)) best = w;
      }
      return best;
    }
    const solveMu = (mu) => {
      const a = G[0][0] + mu, b = G[0][1], dd = G[1][1] + mu, det = a * dd - b * b;
      return [(dd * Gols[0] - b * Gols[1]) / det, (a * Gols[1] - b * Gols[0]) / det];
    };
    let lo = 0, hi = 1;
    while (Math.hypot(...solveMu(hi)) > len) hi *= 2;
    for (let k = 0; k < 200; k++) { const mid = (lo + hi) / 2; if (Math.hypot(...solveMu(mid)) > len) lo = mid; else hi = mid; }
    return solveMu(hi);
  };
  return { G, c, names: terms.names, ols, at, within, budget, err };
}

/** Evenly spaced points across a domain, for averaging over "any time of day". */
export const grid = ([lo, hi], n = 480) => Array.from({ length: n }, (_, i) => lo + ((i + 0.5) / n) * (hi - lo));

/**
 * The typical miss you'd expect at a random time on a brand-new day: the world's wobble plus how
 * far the curve sits from the world's true rule, averaged over the whole domain.
 * √(noise² + average over x of (curve(x) − rule(x))²)
 */
export function expectedMiss(predict, { rule, noise, domain }) {
  const xs = grid(domain);
  const off = xs.reduce((a, x) => a + (predict(x) - rule(x)) ** 2, 0) / xs.length;
  return Math.sqrt(noise * noise + off);
}

/**
 * Bias and variance of a fitter, exactly, for checks at fixed hours with fresh wobble each day.
 * A least-squares fit is a weighted sum of the dots' heights, so its average over all possible
 * days is the fit to the rule itself, and its day-to-day spread is noise² × Σ(weight²). Averaged
 * over the domain: { bias2, variance, noise2, total = bias2 + variance + noise2 } (squared misses).
 */
export function biasVariance(hours, fit, { rule, noise, domain }) {
  const mean = fit(hours.map((x) => ({ x, y: rule(x) })));
  if (!mean.ok) return null;
  const unit = hours.map((_, i) => fit(hours.map((x, k) => ({ x, y: k === i ? 1 : 0 }))));
  const xs = grid(domain);
  let bias2 = 0, variance = 0;
  for (const x of xs) {
    bias2 += (mean.predict(x) - rule(x)) ** 2;
    variance += noise * noise * unit.reduce((a, m) => a + m.predict(x) ** 2, 0);
  }
  bias2 /= xs.length; variance /= xs.length;
  return { bias2, variance, noise2: noise * noise, total: bias2 + variance + noise * noise, mean };
}
```

## The science, briefly

- Model selection vs model assessment (Hastie, Tibshirani & Friedman, ESL §7.2): choose with training and validation data; assess the chosen model once on a test set kept 'in a vault'. If the test set is used repeatedly to choose, 'the test set error of the final chosen model will underestimate the true test error, sometimes substantially.'
- Hold-out goes back at least to Larson (1931). Stone (1974) used cross-validation to choose a predictor and assessed that choice with a second, outer layer ('two-deep', today's nested cross-validation); he credits Mosteller & Tukey (1968) for leave-one-out's first clear statement. Geisser (1975) is credited with splitting into k groups.
- k-fold cross-validation (ESL §7.10): typical k is 5 or 10. It estimates the average error of the fitting procedure over training sets, not the error of the one model you trained (ESL p. 242). Once it has picked a setting, its own score is optimistic (Varma & Simon 2006; Cawley & Talbot 2010): model selection must be redone inside any assessment.
- ESL §7.10.2 'the wrong and right way': choosing predictors on all the data, then cross-validating, gave 3% CV error where the true error was 50%.
- Reusing a holdout safely needs special methods (Dwork et al. 2015, the reusable holdout).
- For health students: TRIPOD (Collins et al. 2015) separates apparent performance (optimistic), internal validation (bootstrapping or cross-validation), and external validation on new participants.
- History drawer: the Netflix Prize (2006–2009) split its hidden answers into a public 'quiz' half for the leaderboard and a secret 'test' half that decided the prize, 'making it difficult for you to simply train and optimize against the answer oracle.' The two leaders tied on the test half (RMSE 0.8567); the earlier submission won.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.3 Generalization Issues in Model Tuning and Evaluation, §5.3.1 Evaluating with Hold-Out and Cross-Validation).
- Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed., §7.2, §7.10, https://hastie.su.domains/ElemStatLearn/
- Stone, Cross-validatory choice and assessment of statistical predictions, JRSS B 36(2):111–147 (1974), doi:10.1111/j.2517-6161.1974.tb00994.x.
- Varma & Simon, Bias in error estimation when using cross-validation for model selection, BMC Bioinformatics 7:91 (2006), doi:10.1186/1471-2105-7-91; Cawley & Talbot, JMLR 11:2079–2107 (2010).
- Collins, Reitsma, Altman & Moons, the TRIPOD Statement, BMJ 350:g7594 (2015), doi:10.1136/bmj.g7594.
- Bennett & Lanning, The Netflix Prize, KDD Cup and Workshop 2007.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.1-5.2-5.4-facts.md

