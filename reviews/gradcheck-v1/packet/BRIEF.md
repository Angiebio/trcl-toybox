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
All toys › Chapter 2: How a network finds which way to change

Toy 2.5 · Aggarwal §2.6.3

Check Your Homework

Your goal: check Siggy's homework. She worked out by hand how far her ouch moves when each number is nudged. Nudge them yourself, compare, and decide which of her four answers are right.

On the way you'll meet gradient checking, the test programmers run on their own backpropagation code, and find out why the nudge can't be too big or too small. A seven-step tour with Siggy, then four missions.

Start
Playing together? One of you picks a nudge size and predicts what the check will say; the other runs it.

SIGGY'S HOMEWORK
answer 1.716
mood 0.2089
clue 0.1254
pull 0.1254
RIGHT OR WRONG? CHECK EACH WITH A NUDGE.

Step 6 of 7 · Siggy says

A real mistake

Now my clue. At every nudge size, one way or both, my answer stays at least 78% off. The valley has no bottom: the problem isn't the nudge, it's my working. A good check can't tell me where I went wrong, only that I did.

Try every nudge size on my clue. Then compare the clue's chart with my mood's.

Back
Skip to free play
Next
0.60
clue
x, it wiggles
Siggy: +0.125
3.00
pull
w
Siggy: +0.125
0.00
mood
b
Siggy: +0.209
0.00
should
y
1.80
clue × pull
w × x
1.80
total
+ mood
0.86
answer
S of total
Siggy: +1.716
0.74
ouch
(answer − y)²

clue x, it wiggles = 0.600 Siggy's answer 0.1254

clue
0.60
Nudge by
0.00001 (a hundred-thousandth)
One way: up
Both ways: up and down
ouch with clue + 0.00001
0.7364258624726441
ouch with clue − 0.00001
0.7364133270441955
moved (up minus down)
0.0000125354284486
÷ (2 × 0.00001) = measured slope
0.6268
Siggy's answer
0.1254

off by 80% · probably wrong

The two ouches agree on their first 4 of about 16 digits (grey). Subtracting cancels those, so what moved is known to only about 12 digits.

Missions
1
2
3
4
0 of 4

off by 80%, probably wrong.

a tenth
a hundred-thousandth
a ten-billionth
a quadrillionth
smaller nudges →
probably wrong
uncomfortable
too far for a smooth curve
happy
Fig. 2. How far the measured slope lands from Siggy's answer for the clue, at every nudge size: one way and both ways. The big dot is the check you're running.

Tap any step to look at it; tap clue, pull or mood to change it. Every check is live: change a setting and it runs again.

Start the tour again

Try this

Four missions, one homework.

Each one checks itself as you play, and stays ticked once you've done it. Anything you set yourself counts, during the tour or after it.

Take me to the missions

1

Too big a nudge

Make a one-way check say “probably wrong” (off by more than 1 part in 100) about an answer Siggy got right.

A hint

The answer and the mood are right everywhere. A one-way nudge that's too big cuts the corner of the S. Try a tenth.

·

2

Too small a nudge

With a nudge of a billionth or smaller, make a check of a right answer land more than 1 part in 10,000 off.

A hint

Keep shrinking the nudge. The computer keeps about 16 digits; when the two ouches share almost all of them, only rounding is left.

·

3

The sweet spot

Check the pull or the mood (where Siggy's answer is right) and get the measured slope within 1 part in a billion.

A hint

Both ways cancels most of the bend. Then look for the bottom of the valley on the chart.

·

4

Grade the homework

Mark each of Siggy's four answers right or wrong on her homework sheet. Careful: a bug can hide at one setting and show at another.

A hint

An answer is right if a good check matches it at every setting you try. Try the pull with a mood that isn't 0.

·

0 of 4 missions done so far.

More to try
Check Siggy's answer step both ways with a nudge of a tenth. It matches almost perfectly. Why? (Hint: her ouch is the miss squared, a parabola, and a both-ways nudge is exact on a parabola at any size.)
On the chart, follow both lines down from the left. The both-ways line falls about twice as steeply as the one-way line. That's the difference between “error like the nudge” and “error like the nudge squared”.
Siggy's clue answer is wrong, but it can look right. Find a setting where a good check matches it. (Her working is in the science section, under the spoiler.)
Set the clue to 0 and check the pull. Siggy's answer is 0, and so is every measurement. Does a zero tell you anything about her working?
Playing together? One of you sets a mood and a nudge, the other predicts whether the pull's check will say “happy” before you look.

What just happened

You checked a gradient.

Siggy worked out, by hand, how far her ouch moves per tiny nudge of each number: the slopes that backpropagation computes. You didn't trust her working. You nudged each number and measured. A nudge that's too big gives a bent answer, because the relay's curve isn't a straight line. A nudge that's too small gives a noisy answer, because the computer keeps only about 16 digits of every number, and when two nearly equal ouches are subtracted most of those digits cancel. Nudging both ways cancels most of the bend, so a moderate nudge, both ways, is the honest witness.

A right answer agrees with a good check at every setting. A wrong one doesn't, whatever the nudge: its gap stays put. And a check at one setting can miss a bug that hides there, so careful programmers check at several.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
Siggy's homework	∂L/∂w	the analytic gradient (what backpropagation computes)
nudge and divide		a finite difference (a numerical gradient)
one way	(L(w+h) − L(w))/h	a forward (one-sided) difference
both ways	(L(w+h) − L(w−h))/2h	a centered (central) difference
the gap, as a share	|a − n| / max(|a|, |n|)	the relative error
too big a nudge bends it	O(h), O(h²)	truncation error
too small a nudge drowns		round-off error; catastrophic cancellation
about 16 digits	ε ≈ 2.2 × 10⁻¹⁶	double precision (IEEE 754 binary64)
checking homework with nudges		gradient checking

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

One way and both ways, in symbols

To measure the slope of the ouch L at a number w, nudge it by a small h:

one way: (L(w + h) − L(w)) / h    both ways: (L(w + h) − L(w − h)) / 2h

Stanford's CS231n course notes call the first “(bad, do not use)” and the second “(use instead)”: “the first formula has an error on order of O(h), while the second formula only has error terms on order of O(h²)”. In plain words, make the nudge ten times smaller and one way lands about ten times closer, both ways about a hundred times closer, until rounding takes over. On a parabola, like the ouch as a function of Siggy's answer, the both-ways nudge is exact at any size.

Aggarwal's own teaching slides use the one-way form, with a small ε. It works too; it just needs a smaller nudge to reach the same accuracy, and that brings rounding closer.

Why a tiny nudge drowns: about 16 digits

JavaScript, which runs this toy, stores every number as an IEEE 754 double: the language's rulebook says its numbers are “the double-precision floating point IEEE 754-2019 binary64 values”. A double keeps 53 binary digits, about 16 decimal digits. The gap between 1 and the next number a double can hold is about 2.2 × 10⁻¹⁶. Even 0.1 + 0.2 comes out as 0.30000000000000004, because 0.1 has no exact binary form.

When two nearly equal numbers are subtracted, their shared leading digits cancel. David Goldberg's classic guide puts it this way: “cancellation can cause many of the accurate digits to disappear, leaving behind mainly digits contaminated by rounding error.” A 2018 survey of automatic differentiation adds that the nudge-and-divide method “commits both cardinal sins of numerical analysis: ‘thou shalt not add small numbers to big numbers’, and ‘thou shalt not subtract numbers which are approximately equal’.”

So the error falls as the nudge shrinks (less bend), then rises (more rounding). Numerical analysts choose a nudge near the square root of the machine's precision for one way (about 10⁻⁸) and near its cube root for both ways (about 6 × 10⁻⁶). For Siggy's mood, both ways does best around a ten-thousandth to a hundred-thousandth, within 1 part in 10 billion. The very smallest nudges depend on a number's last digits, which browsers are allowed to round slightly differently, so your chart's right-hand end may not match a friend's exactly. The valley's shape will.

The rule of thumb, and where it comes from

The gap shown on the bench is the relative error from the CS231n notes, |a − n| / max(|a|, |n|): how far apart the two slopes are, as a share of the bigger one. Their scale: “relative error > 1e-2 usually means the gradient is probably wrong”, “1e-2 > relative error > 1e-4 should make you feel uncomfortable”, “1e-4 > relative error is usually okay for objectives with kinks. But if there are no kinks (e.g. use of tanh nonlinearities and softmax), then 1e-4 is too high”, and “1e-7 and less you should be happy.” Siggy's relay has no kinks (corners), so the toy uses the strict reading.

Aggarwal's slides (for his first edition) use a different ratio, |Ge − Ga| / |Ge + Ga|, which “should be less than 10⁻⁶”, or 10⁻³ “if ReLU is used”. Each threshold belongs to its own formula. The notes also warn that errors build up in deep networks, so a looser gap can be fine for a check that runs through many layers.

The same notes warn that a check “is performed at a particular (and usually random), single point”, so passing there doesn't make the gradient “correctly implemented globally”. That's mission 4's sneaky bug.

Siggy's homework, worked out (spoilers for mission 4)

With clue x, pull w, mood b and should y: the total z = w·x + b, her answer a = σ(z), the ouch L = (a − y)². The true slopes are ∂L/∂a = 2(a − y), ∂L/∂b = 2(a − y)·σ(z)(1 − σ(z)), ∂L/∂x = 2(a − y)·σ(z)(1 − σ(z))·w and ∂L/∂w = 2(a − y)·σ(z)(1 − σ(z))·x.

Her answer and mood are right. For the clue, she multiplied by the clue where the pull belongs: a multiplication passes each input the other input's value (Toy 2.1, step 3). For the pull, she worked out the S's slope at w·x, forgetting the mood. While the mood is exactly 0 those are the same, so the bug hides at the starting setting and shows anywhere else.

Why networks don't learn by nudging

A both-ways check costs two extra runs of the whole network for every number it checks. Real networks have millions of numbers, while one backward sweep finds every slope at once (Toy 2.1). So programmers use nudges to test their backpropagation on a few numbers, not to train. The CS231n notes advise checking “a few dimensions for every separate parameter”.

Paul Werbos, one of backpropagation's pioneers, gave the same advice in 1990: “it is a good idea to test one's gradient calculations using explicit perturbations in order to be sure that there is no bug in one's code.”

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0, §2.6.3 “Checking the Correctness of Gradient Computation”. His first-edition slides, with the ratio and thresholds quoted above: charuaggarwal.net.
Stanford CS231n course notes, “Gradient checks”.
Atılım Güneş Baydin, Barak A. Pearlmutter, Alexey Andreyevich Radul and Jeffrey Mark Siskind, “Automatic differentiation in machine learning: a survey,” Journal of Machine Learning Research 18 (2018): 1–43, jmlr.org (§2.1, on truncation and round-off).
David Goldberg, “What every computer scientist should know about floating-point arithmetic,” ACM Computing Surveys 23, no. 1 (1991): 5–48, doi:10.1145/103162.103163.
Shi, Xuan, Oztoprak and Nocedal, “On the numerical performance of finite-difference-based methods for derivative-free optimization,” Optimization Methods and Software 38, no. 2 (2023): 289–311, doi:10.1080/10556788.2022.2121832 (the square-root and cube-root nudges).
Paul J. Werbos, “Backpropagation through time: what it does and how to do it,” Proceedings of the IEEE 78, no. 10 (1990): 1550–1560, doi:10.1109/5.58337.
ECMAScript language specification, “The Number Type”.

Peek at the code

The checker, in 60 lines.

This is the exact code the toy runs, with no machine-learning library. oneWay and bothWays are the two checks, gap is the share that's compared, verdict is the rule of thumb, and sharedDigits counts the digits that cancel. It uses run from Toy 2.1's graph.js to work the relay forward. You don't need it to play.

Show the code
// check.js: check a worked-out slope by experiment. Nudge one
// number a tiny bit, see how far the end moves, divide by the
// nudge, and compare. The real code Toy 2.5 runs. No libraries.

import { run } from "./graph.js";

// The nudges the toy offers, a tenth down to a quadrillionth.
// Written out (1e-5, not 10 ** -5): in JavaScript those two can
// differ in the last digit, and down here the last digit counts.
export const NUDGES = [1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7,
  1e-8, 1e-9, 1e-10, 1e-11, 1e-12, 1e-13, 1e-14, 1e-15];

const endAt = (g, ins, nudge, end) => run(g, ins, nudge).value[end];

// One way: nudge up by h, see how far the end moved, divide by h.
export function oneWay(graph, inputs, id, h, end) {
  const up = endAt(graph, inputs, { [id]: h }, end);
  const here = endAt(graph, inputs, {}, end);
  return { up, down: here, moved: up - here, slope: (up - here) / h };
}

// Both ways: nudge up by h and down by h, and divide what moved
// by the whole distance between them, 2h. The bend's error on
// one side cancels most of the other side's.
export function bothWays(graph, inputs, id, h, end) {
  const up = endAt(graph, inputs, { [id]: h }, end);
  const down = endAt(graph, inputs, { [id]: -h }, end);
  return { up, down, moved: up - down, slope: (up - down) / (2 * h) };
}

// How far apart two slopes are, as a share of the bigger one.
// (Stanford's CS231n notes call it the relative error.)
export function gap(a, b) {
  if (a === b) return 0;
  return Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b));
}

// The CS231n notes' rule of thumb for that share, for a smooth
// curve like this one (corners, like ReLU's, loosen it).
export function verdict(share) {
  if (share > 1e-2) return "probably wrong";
  if (share > 1e-4) return "uncomfortable";
  if (share > 1e-7) return "too far for a smooth curve";
  return "happy";
}

// The computer keeps about 16 significant digits of any number.
// When two nearly equal numbers are subtracted, the leading
// digits they share cancel, and only the rest are left.
export function sharedDigits(a, b) {
  if (a === b) return 16; // every digit cancels: nothing is left
  const [p, q] = [a, b].map((v) => Math.abs(v).toPrecision(16));
  if (Math.sign(a) !== Math.sign(b) || p.length !== q.length) return 0;
  let n = 0, seen = false;
  for (let i = 0; i < p.length && p[i] === q[i]; i++) {
    if (p[i] >= "1" && p[i] <= "9") seen = true;
    if (seen && p[i] >= "0" && p[i] <= "9") n++;
  }
  return n;
}

Fig. 3. check.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1977 to 1985

The mathematician who made computers agree.

Before the 1980s, different kinds of computers handled numbers like 0.1 or 3.75 (floating-point numbers, specialists say) in different ways. A program written in a standard language could, in the words of the ACM's biography of Kahan, “give very different results when recompiled and run on another computer.”

In 1977 a mathematician named William Kahan joined an IEEE effort to write one standard for computer arithmetic. Most people expected the committee to adopt an existing company's approach. Instead, Kahan persuaded it to adopt a new design based on his work for Intel. It became the standard called IEEE 754 in 1985, and it's why the numbers in this toy keep about 16 digits.

He won the Turing Award in 1989. Its citation calls him “one of the foremost experts on floating-point computations” who “dedicated himself to ‘making the world safe for numerical computations!’” He takes personal credit for just two pieces of the standard: a flag that says “this answer was rounded”, and NaN, “Not a Number”, for answers like 0 ÷ 0.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/gradcheck/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 2 · The Backpropagation Algorithm

2.1
Pass the Blame
2.2
Backprop by Hand
2.3
Downhill in the Fog
2.4
A Few at a Time
2.5
Check Your Homework
you're here
2.6
Squash the Valley
2.7
Don't Start as Twins
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Check Your Homework · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/gradcheck/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 2.5, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/gradcheck (MIT).

## The learner's goal

Check Siggy's homework. Siggy, a cartoon black kitten, worked out by hand how far her "ouch" (loss) moves per tiny nudge of four steps in her decision relay: her answer, her mood, the clue and her pull (the gradient, as backpropagation would compute it). The learner nudges a number a tiny bit, sees how far the ouch moves, divides by the nudge, and decides whether each of Siggy's answers is right. On the way: a nudge that's too big gives a bent answer, one that's too small drowns in the computer's rounding, and nudging both ways is far more accurate. Four missions: make a one-way check call a right answer "probably wrong"; make a tiny nudge (a billionth or smaller) do the same; get within 1 part in a billion on the pull or the mood; and grade all four homework answers.

## How to help

- Ask before telling. "What happens to the gap if you make the nudge ten times smaller?" works better than the answer.
- Don't reveal which homework answers are wrong unless the learner asks outright. Two are right and two are wrong, and one of the wrong ones is only wrong when the mood isn't 0 (it hides at the starting setting). Hints, in order: (1) check each answer both ways with a nudge around a ten-thousandth; (2) a right answer matches a good check at every setting; (3) try the pull with a different mood.
- Mission hints: (1) one way, a nudge of a tenth, on the answer or the mood; (2) any check of a right answer with a nudge of a billionth or smaller, as long as it lands more than 1 part in 10,000 off (the one-way check at a trillionth usually does); (3) both ways, a ten-thousandth or a hundred-thousandth, on the mood (or the pull while the mood is 0).
- The gap is a share, not a difference: |measured − Siggy's| / the bigger of the two (CS231n's relative error). Its rule of thumb: above 1 in 100 probably wrong; 1 in 10,000 to 1 in 100 uncomfortable; below 1 in 10,000 is okay only where the curve has corners (this relay has none); below 1 in 10 million, happy.
- Too small a nudge isn't a bug in the toy. The computer keeps about 16 significant digits (IEEE 754 doubles); two nearly equal ouches share most of them, and subtracting cancels the shared digits, leaving rounding. The panel greys the shared digits. The very smallest nudges can give slightly different numbers in different browsers; the valley's shape is the same.
- Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks). Missions 1 to 3 count only on an answer Siggy got right at that setting and that isn't zero.
- Toy words first: homework (analytic gradient), nudge and divide (finite difference), one way (forward difference), both ways (centered difference), the gap (relative error), too big bends it (truncation error), too small drowns (round-off error, catastrophic cancellation). Bring in textbook words when they're ready.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly; the toy needs no calculus.

## What the toy shows

Is the slope right? Wiggle the input a tiny bit and compare.

### The guided tour (what Siggy says, step by step)

1. **My homework.** Remember my vacuum relay from Pass the Blame? I worked out, by hand, how far my ouch moves per tiny nudge of four of its steps: my answer, my mood, the clue and my pull. My answers are in green. Is my homework right? I'm not sure, and I'd like to find out without asking anyone.
   *Try it:* Tap my mood to see my answer for it. Then tap the other green steps.
2. **Nudge and divide.** Here's my check: nudge my mood up by a hundredth and see how far my ouch moves. It moved 0.002083. Divide by the nudge, 0.01, and I measure 0.2083 per unit of nudge. My homework says 0.2089. Close, but off by 1 part in 348.
   *Try it:* Change the nudge to a thousandth. Does the measurement land closer to my homework, or further?
3. **Too big a nudge bends it.** Smaller lands closer: about ten times closer for each step down. Bigger is worse. A tenth lands off by 1 part in 35, and by the rule of thumb in Stanford's course notes that says “probably wrong”! The trouble is the nudge, not my homework: my S curves, so a straight-line measurement over a big nudge cuts the corner. The chart shows the gap for every nudge size.
   *Try it:* Drag the nudge smaller, one step at a time, and follow the orange dot down the chart.
4. **Nudge both ways.** A better trick: nudge up and down, and divide what moved by the whole distance, twice the nudge. The corner I cut on one side mostly cancels the corner on the other. With a hundredth, both ways lands off by 1 part in 1.7 million, and each step smaller lands about a hundred times closer.
   *Try it:* Switch between one way and both ways. Which line on the chart drops faster?
5. **Too small a nudge drowns.** So smaller is always better? No! The computer keeps only about 16 digits of every number. With a tiny nudge, the two ouches agree on almost all of them, and subtracting cancels the digits they share. What's left is mostly rounding. Here, both ways does best around a ten-thousandth, within 1 part in 10 billion. One way, at a quadrillionth, my check lands more than 10% off.
   *Try it:* Keep shrinking the nudge and watch the grey digits take over. Where does the chart start climbing again?
6. **A real mistake.** Now my clue. At every nudge size, one way or both, my answer stays at least 78% off. The valley has no bottom: the problem isn't the nudge, it's my working. A good check can't tell me where I went wrong, only that I did.
   *Try it:* Try every nudge size on my clue. Then compare the clue's chart with my mood's.
7. **Your turn.** Four missions. Make a one-way nudge call a right answer wrong. Make a tiny nudge do it too. Find the sweet spot. And grade my homework, all four answers. Be warned: one of my mistakes is sneaky.
   *Try it:* Tap a step, pick a nudge, check. Mark my answers on the homework sheet. The missions below tick themselves.

### The world

**The relay** (Toy 2.1's vacuum relay): clue x (0 to 1), pull w (-6 to 6), mood b (-4 to 4), should y (0 = stay put, 1 = pounce). total z = w·x + b; answer a = σ(z); ouch L = (a − y)². Tap a step to see it; clue, pull and mood have sliders; should has two choices.
At the start (x = 0.6, w = 3, b = 0, y = 0), Siggy's answers: answer 1.716, mood 0.2089, clue 0.1254, pull 0.1254.

**The check panel:** a nudge size slider (15 sizes, a tenth down to a quadrillionth), one way (up) or both ways (up and down). It shows the ouch(es), what moved, the measured slope next to Siggy's answer, and the gap in words with the rule-of-thumb verdict. For the mood at the start, one way with a tenth is 2.9% off; both ways with a ten-thousandth is about 1 part in 20 billion off.

**The chart:** the gap at every nudge size for the picked step, one way and both ways, over bands for the rule of thumb. A right answer makes a valley; a wrong one makes a line that never comes down.

**The homework sheet:** the four answers, each with "right" and "wrong" buttons for the learner's grade.

**Missions:**
1. Too big a nudge: Make a one-way check say “probably wrong” (off by more than 1 part in 100) about an answer Siggy got right.
2. Too small a nudge: With a nudge of a billionth or smaller, make a check of a right answer land more than 1 part in 10,000 off.
3. The sweet spot: Check the pull or the mood (where Siggy's answer is right) and get the measured slope within 1 part in a billion.
4. Grade the homework: Mark each of Siggy's four answers right or wrong on her homework sheet. Careful: a bug can hide at one setting and show at another.

### What the glow means

Circles show values; Siggy's homework answers are the green "Siggy:" lines under four steps. The picked step has an orange ring. In the check panel, grey digits are the ones the two ouches share (they cancel when subtracted); in the slope rows, green digits are where the measured slope and Siggy's answer agree and orange where they part. On the chart, the orange dashed line is one way, the purple line both ways, and the big dot is the check in use.

## The code the toy runs (exactly)

```js
// check.js: check a worked-out slope by experiment. Nudge one
// number a tiny bit, see how far the end moves, divide by the
// nudge, and compare. The real code Toy 2.5 runs. No libraries.

import { run } from "./graph.js";

// The nudges the toy offers, a tenth down to a quadrillionth.
// Written out (1e-5, not 10 ** -5): in JavaScript those two can
// differ in the last digit, and down here the last digit counts.
export const NUDGES = [1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7,
  1e-8, 1e-9, 1e-10, 1e-11, 1e-12, 1e-13, 1e-14, 1e-15];

const endAt = (g, ins, nudge, end) => run(g, ins, nudge).value[end];

// One way: nudge up by h, see how far the end moved, divide by h.
export function oneWay(graph, inputs, id, h, end) {
  const up = endAt(graph, inputs, { [id]: h }, end);
  const here = endAt(graph, inputs, {}, end);
  return { up, down: here, moved: up - here, slope: (up - here) / h };
}

// Both ways: nudge up by h and down by h, and divide what moved
// by the whole distance between them, 2h. The bend's error on
// one side cancels most of the other side's.
export function bothWays(graph, inputs, id, h, end) {
  const up = endAt(graph, inputs, { [id]: h }, end);
  const down = endAt(graph, inputs, { [id]: -h }, end);
  return { up, down, moved: up - down, slope: (up - down) / (2 * h) };
}

// How far apart two slopes are, as a share of the bigger one.
// (Stanford's CS231n notes call it the relative error.)
export function gap(a, b) {
  if (a === b) return 0;
  return Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b));
}

// The CS231n notes' rule of thumb for that share, for a smooth
// curve like this one (corners, like ReLU's, loosen it).
export function verdict(share) {
  if (share > 1e-2) return "probably wrong";
  if (share > 1e-4) return "uncomfortable";
  if (share > 1e-7) return "too far for a smooth curve";
  return "happy";
}

// The computer keeps about 16 significant digits of any number.
// When two nearly equal numbers are subtracted, the leading
// digits they share cancel, and only the rest are left.
export function sharedDigits(a, b) {
  if (a === b) return 16; // every digit cancels: nothing is left
  const [p, q] = [a, b].map((v) => Math.abs(v).toPrecision(16));
  if (Math.sign(a) !== Math.sign(b) || p.length !== q.length) return 0;
  let n = 0, seen = false;
  for (let i = 0; i < p.length && p[i] === q[i]; i++) {
    if (p[i] >= "1" && p[i] <= "9") seen = true;
    if (seen && p[i] >= "0" && p[i] <= "9") n++;
  }
  return n;
}
```

## The science, briefly

- One way: (L(w + h) − L(w)) / h has error of order h. Both ways: (L(w + h) − L(w − h)) / 2h has error of order h² (CS231n gradient-check notes; Baydin et al. 2018, eq. 2). On a parabola the both-ways nudge is exact.
- As h shrinks, truncation error falls and round-off error rises (Baydin et al. 2018, §2.1). The usual best nudge is near √ε ≈ 1.5 × 10⁻⁸ for one way and ∛ε ≈ 6 × 10⁻⁶ for both ways, ε = 2⁻⁵² (Shi, Xuan, Oztoprak & Nocedal 2023).
- CS231n's relative error |a − n| / max(|a|, |n|) and thresholds (1e-2, 1e-4, 1e-7). Aggarwal's first-edition slides use |G_e − G_a| / |G_e + G_a| < 10⁻⁶ (10⁻³ with ReLU) and a one-sided difference. Different formulas, different thresholds.
- A check at one point doesn't prove the gradient is right everywhere (CS231n, "gradcheck during a characteristic mode of operation").
- JavaScript numbers are IEEE 754 binary64 doubles (ECMAScript spec, the Number type); 0.1 + 0.2 = 0.30000000000000004. Math.exp is "implementation-approximated", so the tiniest nudges can differ by browser.
- Werbos (1990): "it is a good idea to test one's gradient calculations using explicit perturbations in order to be sure that there is no bug in one's code."

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §2.6.3 "Checking the Correctness of Gradient Computation" (p. 60); first-edition slides: http://www.charuaggarwal.net/Chap3slides.pdf
- Stanford CS231n, "Neural Networks Part 3", gradient checks: https://cs231n.github.io/neural-networks-3/#gradcheck
- Baydin, Pearlmutter, Radul & Siskind, "Automatic differentiation in machine learning: a survey", JMLR 18 (2018), https://jmlr.org/papers/v18/17-468.html
- Goldberg, "What every computer scientist should know about floating-point arithmetic", ACM Computing Surveys 23(1) (1991) 5–48, doi:10.1145/103162.103163
- Shi, Xuan, Oztoprak & Nocedal, Optimization Methods and Software 38(2) (2023) 289–311, doi:10.1080/10556788.2022.2121832
- Werbos, "Backpropagation through time: what it does and how to do it", Proc. IEEE 78(10) (1990) 1550–1560, doi:10.1109/5.58337
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.5-4.2-4.5-facts.md

