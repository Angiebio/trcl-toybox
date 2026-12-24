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
All toys › Chapter 1: One neuron, then a few

Toy 1.6 · about 8 minutes · Aggarwal §1.3.3

The Ouch Meter

Your goal: drag Siggy's guess until her ouch meters show five special readings, and see how differently each one scores a mistake.

Each meter is a loss function: the scorekeeper that tells a network how wrong it was, so training knows which way to go. You'll meet squared error, hinge loss and log loss (also called cross-entropy).

Start
Playing together? One of you predicts which meter will cry loudest; the other drags Siggy's lean.

THREE METERS
FIVE READINGS

On the fence · Right, but not by enough · Hinge stops caring · Too right?! · A confident mistake

It was
the toy mouse
a toy (truth +1)
She leaned
“not a toy”, fairly sure
0
1
2
3
4
off the dial
Squared
12.25
0
1
2
3
4
Hinge
3.50
0
1
2
3
4
Log loss
2.58
0
1
2
3
4
On her chance
0.85
−4
−2
0
2
4
0
1
2
3
4
5
her lean → (toy)
ouch
squared
hinge
log loss
squared, on her chance

lean −2.5
·
how right −2.5
·
chance of “toy” 0.08
·
given to the truth 0.08
slope of log loss: −0.92 downhill: lean more toward “toy”

Fig. 1. Siggy's ouch. Across: her lean, from sure it's not a toy (−4) to sure it's a toy (4). Up: how much each meter says ouch. The dots ride each curve at her lean; a hollow dot at the top means that reading is higher than the graph shows (its meter has the number). The green dash is the slope of one curve, and learning heads downhill, against it. An arrow at the top means the curve keeps climbing.

Step 6 of 7 · Siggy says

From leans to chances

My sigmoid tail turns my lean into a chance of “toy”: lean 0 gives 0.50, lean 2 gives 0.88, and the rest goes to “not a toy”. Once the truth is out, we score the chance I gave to what really appeared. Log loss is minus the log of that chance. Make me wrong by 4 and I gave the truth only 0.02: log loss reads 4.02, and it would keep climbing if the graph went further. Squared error on that chance, the dashed lilac bonus meter, can never pass 1: here it reads 0.96. So when the guess is a chance, log loss is the one that really punishes a confident mistake.

Make me wrong by 4 (with the mouse, a lean of −4). Compare log loss with the lilac bonus meter.

Back
Skip to free play
Next
THE TRUTH · what was really in the grass (the label, y)
The toy mouse (a toy)
The big dog next door (not a toy)
ON THE GRAPH · which meters to show
Squared (squared error, on her raw lean)
Hinge (the support vector machine's loss)
Log loss (cross-entropy)
Squared, on her chance (the Brier score; a bonus meter)
THE GREEN DASH · show the slope of
Squared
Hinge
Log loss
Squared, on her chance

Start the tour again

Try this

Five readings on three meters.

Drag Siggy's lean (and flip the truth if you like) until the meters show each reading below. The tour is practice; readings count from its last step on, or in free play, and stay ticked once found.

1

On the fence

Her lean is exactly 0: squared and hinge both say 1, and log loss says 0.69.

·

2

Right, but not by enough

She leans the right way, and hinge still says ouch.

·

3

Hinge stops caring

Hinge says 0, but log loss still says more than 0.1.

·

4

Too right?!

She's right, and squared still says 1 or more.

·

5

A confident mistake

She leaned the wrong way, and squared, hinge and log loss all read 3 or more (the lilac bonus meter doesn't count).

·

0 of 5 readings found so far.

More to try
Make her wrong by 4. Which meter yells loudest? Now show “squared, on her chance” and make her wrong by 4 again. Which one is quietest now?
Find a lean where squared and hinge agree exactly. Is there more than one?
Watch the green dash for squared when she's right by 3. Which way would learning push her: surer, or less sure? Is that what you'd want?
Show the slope of hinge, then of log loss, when she's right by 2. Which one is still pushing?
Bonus: readings 3 and 4 can light up together. Find where, and say why.
Playing together: one of you picks a reading, the other has to find it without looking at the list.

What just happened

You compared three ways to score a mistake.

Siggy made a guess, the truth came out, and each meter turned “how right she was” into an ouch. They agree on the basics: leaning the wrong way hurts, and the surer she was, the more it hurts. They disagree about everything else. Squared error even scolds her for being right by a lot. Hinge loss stops caring once she's right by 1. Log loss never quite stops caring, but gets gentle.

That matters because training heads downhill on whatever meter it's given. Each example asks for its own nudge, and training balances those requests across many examples; the meter decides what each one asks for. Squaring the raw lean pulls even right answers back toward exactly 1. Hinge stops asking once an example is right by enough. Log loss keeps asking for a little more certainty, and when the guess is a chance, it never lets a confident mistake off lightly.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
her lean	ŷ	the prediction (a score)
the truth	y = +1 or −1	the label
how right she was	m = y·ŷ	the margin
ouch	L	the loss
squared	(y − ŷ)² = (1 − m)²	squared error (least squares)
hinge	max(0, 1 − m)	hinge loss (support vector machines)
log loss	ln(1 + e−m)	logistic loss, the same as cross-entropy
chance of “toy”	σ(ŷ)	the predicted probability of the positive class
chance given to the truth	σ(m)	the predicted probability of the true class
slope of the ouch	dL/dŷ	the gradient

The science below · optional

For the curious: the formulas and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history.

The formulas

With the truth y = +1 (a toy) or −1 (not), her lean ŷ, and how right she was m = y·ŷ:

squared: (y − ŷ)² = (1 − m)²
hinge: max(0, 1 − m)
log loss: ln(1 + e−m) = −ln σ(m)
squared on her chance: (1 − σ(m))²

At m = 0, on the fence, they read 1, 1, 0.69 (that's ln 2) and 0.25. Hinge is 0 from m = 1 on. Squared is 0 only at m = 1 exactly, and back to 1 at m = 2. When she's wrong by 3, they read 16.00, 4.00 and 3.05. Aggarwal's §1.3.3, Common Loss Functions, is where the book introduces them.

Why squaring the raw lean is awkward

Squared error is the natural choice for guessing a number: Adrien-Marie Legendre published least squares in 1805, to fit the orbits of comets. For a yes-or-no answer, though, it has a strange habit. In Christopher Bishop's words, it “penalizes predictions that are ‘too correct’ in that they lie a long way on the correct side of the decision boundary.” You saw it: right by 3, and squared still said 4, and downhill from there means being less sure. It also says 0 at a lean of exactly 1 for the mouse, even though her chance of “toy” there is only 0.73. And because it grows with the square of the miss, one wildly wrong example can drown out many others. Squared error on a chance (the lilac curve) doesn't have these problems: it's a perfectly good way to grade a chance, Brier's, below.

Hinge: the support vector machine's loss

In 1995 Corinna Cortes and Vladimir Vapnik introduced the “soft margin” support vector machine. Each example gets some slack ξ, the amount by which it misses being right by a margin of 1: y(w·x + b) ≥ 1 − ξ. At the best solution each slack is exactly max(0, 1 − m), which is the hinge on Siggy's meter. The word “hinge” doesn't seem to appear in their paper; the name came later, and Bishop explains it is “so-called because of its shape.” One more caution: some writers use “hinge loss” for a version with its corner at m = 0 instead of 1 (the perceptron's loss). This toy's hinge is the margin-1 kind.

Hinge's flat side has a payoff: examples safely beyond the margin on the right side contribute nothing. The ones that shape the boundary are those on the margin, inside it, or on the wrong side.

Log loss is cross-entropy, and why it pairs with a sigmoid

The sigmoid turns her lean into her chance of “toy”, σ(ŷ), which leaves 1 − σ(ŷ) for “not a toy”. Once the truth is out, the chance she gave to it is σ(m). Then −ln σ(m) = ln(1 + e−m): the log loss on the meter is the cross-entropy of that chance. Different books write it with 0/1 labels or ±1 labels, and those formulas agree. A different log base just changes the units: in base 2 a 50/50 guess costs exactly 1 instead of 0.69. The meter uses natural logs.

Its slope is the reason it's used. With a sigmoid and log loss, the push on her lean is the gap between her chance of “toy” and the truth written as 1 (a toy) or 0 (not), so when she's confidently wrong the push stays strong instead of fading: Toy 1.1's flat ends don't trap her. Squared error on a chance can go quiet in exactly that situation. The textbook Deep Learning warns that squared error “can fail to train the model to change its output, even when the model makes highly confident incorrect predictions.”

Scoring a chance: which meter punishes a confident mistake most?

It depends what you're scoring. On her raw lean, squared error grows fastest. When the guess is a chance from 0 to 1, squared error can never cost more than 1, but log loss has no ceiling. Beyond the end of the graph, a chance of 0.01 for what actually happened costs 4.61, and 0.001 costs 6.91. That's why log loss is the one that really punishes confident mistakes about chances, and why forecasters care which score they're graded by.

The dashed lilac curve, squared error on her chance, is the usual modern form of Glenn Brier's 1950 score for weather forecasts. Brier's original added the error for both outcomes (rain and no rain), so it runs from 0 to 2, exactly twice the one-outcome version.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Common loss functions §1.3.3; least squares §3.2.2, support vector machines §3.2.3, logistic regression §3.2.4, and a comparison of the models §3.2.5.
Corinna Cortes and Vladimir Vapnik, “Support-vector networks,” Machine Learning 20 (1995): 273–297, doi:10.1007/BF00994018.
Christopher M. Bishop, Pattern Recognition and Machine Learning (Springer, 2006), free PDF from Microsoft Research. Least squares for classification §4.1.3; the hinge and logistic errors §7.1.2.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §6.2.2, free online.
Glenn W. Brier, “Verification of forecasts expressed in terms of probability,” Monthly Weather Review 78 (1950): 1–3, doi:10.1175/1520-0493(1950)078<0001:VOFEIT>2.0.CO;2.
I. J. Good, “Rational decisions,” Journal of the Royal Statistical Society, Series B 14 (1952): 107–114, doi:10.1111/j.2517-6161.1952.tb00104.x.
Tilmann Gneiting and Adrian E. Raftery, “Strictly proper scoring rules, prediction, and estimation,” Journal of the American Statistical Association 102 (2007): 359–378, doi:10.1198/016214506000001437.
Claudio Gentile and Manfred K. Warmuth, “Linear hinge loss and average margin,” NeurIPS 1998, PDF.

Peek at the code

Every ouch, in 44 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// ouch.js: ways to say how wrong Siggy was.
// This is the real code the toy runs, shown as it is. No libraries.

// Her guess is a lean: above 0 leans "toy", below 0 leans "not a
// toy", and the further from 0, the more strongly she leans.
// The truth is +1 for a toy and -1 for anything else.

// How right she was: her lean times the truth. Positive means she
// leaned the right way; the bigger, the more sure and right.
export const howRight = (lean, truth) => lean * truth;

// The sigmoid from Toy 1.1. shareFor(lean) is her chance of "toy";
// shareFor(howRight) is the chance she gave to what really appeared.
export const shareFor = (m) => 1 / (1 + Math.exp(-m));

// Each loss turns "how right" (m) into an ouch.
export const losses = {
  // the truth minus her lean, squared (always the same as this)
  squared: (m) => (1 - m) ** 2,
  // zero once she's right by at least 1, then stops caring
  hinge: (m) => Math.max(0, 1 - m),
  // log loss: minus the log of the chance she gave the truth
  log: (m) => Math.log(1 + Math.exp(-m)),
  // squared again, but on the chance she gave the truth (0 to 1)
  share: (m) => (1 - shareFor(m)) ** 2,
};

// The slope of each ouch as "how right" changes: how steeply the
// ouch tilts. Learning heads downhill, against the slope.
// null means a sharp corner (hinge at m = 1).
export const slopes = {
  squared: (m) => -2 * (1 - m),
  hinge: (m) => (m === 1 ? null : m < 1 ? -1 : 0),
  log: (m) => -1 / (1 + Math.exp(m)),
  share: (m) => -2 * shareFor(m) * (1 - shareFor(m)) ** 2,
};

// On the graph, across is her lean, not "how right". Since how
// right = lean x truth, the slope on her lean is the truth times
// the slope above (for the dog, every slope flips its sign).
export function slopeOnLean(key, lean, truth) {
  const m = slopes[key](howRight(lean, truth));
  return m === null ? null : truth * m;
}

Fig. 2. ouch.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1950

How do you grade “a 70% chance of rain”?

In 1950, Glenn Brier of the U.S. Weather Bureau wanted a fair way to grade forecasts that came with a chance attached, like “a 70% chance of rain.” His score was squared error: for each forecast, compare the chance given to each outcome with what happened (1 if it did, 0 if it didn't), square the differences and add them up. A perfect forecaster scores 0.

He was worried about forecasters “hedging” or “playing the system,” and he wanted a score that rewarded honesty. A forecaster, he wrote, “is fooling nobody but himself if he thinks he can beat the verification system by putting down only zeros and unities when his forecasting skill does not justify such statements of extreme confidence.” Two years later the statistician I. J. Good proposed scoring a forecast by the logarithm of the chance it gave to what actually happened: the idea behind the log loss on Siggy's third meter.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/loss/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 1.5
Sharing Out the Certainty
Next · Toy 1.8 →
The XOR Heartbreak

Chapter 1 · An Introduction to Neural Networks

1.1
To Pounce or Not to Pounce
1.2
Siggy's Perceptron
1.3
Why Bias?
1.4
Pick Your Activation
1.5
Sharing Out the Certainty
1.6
The Ouch Meter
you're here
1.7
Layers of Whiskers
coming
1.8
The XOR Heartbreak
1.9
Draw a Digit

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# The Ouch Meter · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/loss/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.6, about 8 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/loss (MIT).

## The learner's goal

A cartoon kitten guessed whether something was a toy; her guess is a "lean" from −4 (sure it's not) to 4 (sure it is), and the truth is the toy mouse (+1) or the big dog next door (−1). Three meters (squared error, hinge loss, log loss) show how much each says "ouch". The learner drags her lean (and may flip the truth) to find five readings: On the fence (her lean is exactly 0: squared and hinge both say 1, and log loss says 0.69); Right, but not by enough (she leans the right way, and hinge still says ouch); Hinge stops caring (hinge says 0, but log loss still says more than 0.1); Too right?! (she's right, and squared still says 1 or more); A confident mistake (she leaned the wrong way, and squared, hinge and log loss all read 3 or more (the lilac bonus meter doesn't count)).

## How to help

- Ask before telling: "what do you think squared will say if she's right by 3?"
- Everything depends on "how right she was", her lean times the truth (the margin). Help them see that flipping the truth mirrors the curves. Her chance of "toy" is σ(lean); the chance she gave to what really appeared is σ(how right). Keep those apart: the prediction doesn't depend on knowing the answer.
- The green dash is the slope of one loss: how steeply the ouch changes as the lean moves. Learning heads downhill, against the slope (the readout says which way in words). Don't call the slope "the direction learning pushes".
- Don't give positions for readings unless they ask. Hints: on the fence is lean 0; hinge stops caring from how-right 1 on; squared is back to 1 at how-right 2; all three meters pass 3 only when she's wrong by 3 or more.
- A reading counts only when the learner's own drag or truth flip makes it, in the challenge step (the tour's last) or free play, and stays found. The fifth reading counts squared, hinge and log loss only; the lilac bonus meter (squared on her chance) can never reach 3.
- Be careful with the claim "log loss punishes confident mistakes most": it's true when the guess is a chance (log loss is unbounded; squared error on a chance is at most 1), but on a raw lean squared error grows fastest. The toy shows both (the dashed lilac bonus curve is squared error on her chance).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

How wrong was she? Squared, hinge and log loss each say 'ouch' differently.

### The guided tour (what Siggy says, step by step)

1. **How wrong was I?** Something rustled in the grass and I had to guess: toy or not? My guess is a lean. Above zero I lean “toy”, below zero “not a toy”, and the further from zero, the more strongly I lean. Then out it came: the toy mouse. My ouch meter says how wrong I was.
   *Try it:* Drag my lean along the graph. Where does the ouch meter read zero?
2. **Now it's the dog.** Same kind of guess, different truth. What matters is how right I was: my lean times the truth, +1 for a toy and −1 for anything else. Here I leaned “toy” and it was the big dog, so how right I was is negative. Ouch.
   *Try it:* Switch the truth back to the mouse, then to the dog again. What happens to the curve? Where is its bottom?
3. **Too right hurts?** The squared meter is (1 − how right)². It's happiest when I'm right by exactly 1. But keep going, totally right and very sure, and it says ouch again! That's because we wrote “toy” as the number +1, and squared error treats +1 as an exact number to hit, so +3 counts as overshooting by 2. For a yes-or-no question that's strange: being surer of the right answer shouldn't hurt.
   *Try it:* Make me right by 3 (with the mouse, that's a lean of +3). What does squared say? Then make me wrong by 3.
4. **Right by enough is enough.** The hinge meter is kinder to confidence. Once I'm right by 1 or more, it reads zero and stops caring. When I'm wrong, it grows in a straight line. Its graph bends at one spot, like a door on a hinge, which is where the name comes from.
   *Try it:* Find the spot where hinge stops caring. Then compare hinge with squared when I'm very wrong.
5. **Never quite done.** Log loss never quite reaches zero: the more right I am, the smaller it gets, forever. When I'm wrong, it grows almost in a straight line. It's the usual partner for a sigmoid answer like my tail in Toy 1.1. The green dash shows its slope: how steeply the ouch changes as my lean moves. Learning heads downhill, against the slope, and a steeper hill means a stronger nudge.
   *Try it:* Drag right until log loss reads under 0.1. Is it zero yet? Keep going and watch the slope shrink.
6. **From leans to chances.** My sigmoid tail turns my lean into a chance of “toy”: lean 0 gives 0.50, lean 2 gives 0.88, and the rest goes to “not a toy”. Once the truth is out, we score the chance I gave to what really appeared. Log loss is minus the log of that chance. Make me wrong by 4 and I gave the truth only 0.02: log loss reads 4.02, and it would keep climbing if the graph went further. Squared error on that chance, the dashed lilac bonus meter, can never pass 1: here it reads 0.96. So when the guess is a chance, log loss is the one that really punishes a confident mistake.
   *Try it:* Make me wrong by 4 (with the mouse, a lean of −4). Compare log loss with the lilac bonus meter.
7. **Your turn: five readings.** Now the challenge, and from here on your finds count. Find five readings on my three meters: on the fence (my lean exactly 0); right, but hinge still says ouch; hinge says 0 while log loss is still over 0.1; right, and squared still says 1 or more; and wrong, with squared, hinge and log loss all at 3 or more.
   *Try it:* Drag my lean, and flip the truth if you like. The tracker under the graph ticks each reading you find.

### The world

Her lean runs from -4 to 4 in steps of 0.1. With m = lean × truth: on the fence (m = 0) the meters read squared 1.00, hinge 1.00, log loss 0.69, squared, on her chance 0.25; right by 1: squared 0.00, hinge 0.00, log loss 0.31, squared, on her chance 0.07; right by 3: squared 4.00, hinge 0.00, log loss 0.05, squared, on her chance 0.00; wrong by 3: squared 16.00, hinge 4.00, log loss 3.05, squared, on her chance 0.91. The dials run from 0 to 4; past that the needle pins and says "off the dial", and the number keeps counting.

### What the glow means

No glowing kitten here: the meters' needles and the dots on the graph are the readout. The green dash on the graph is the slope of one chosen loss (how hard, and which way, learning would push her lean).

## The code the toy runs (exactly)

```js
// ouch.js: ways to say how wrong Siggy was.
// This is the real code the toy runs, shown as it is. No libraries.

// Her guess is a lean: above 0 leans "toy", below 0 leans "not a
// toy", and the further from 0, the more strongly she leans.
// The truth is +1 for a toy and -1 for anything else.

// How right she was: her lean times the truth. Positive means she
// leaned the right way; the bigger, the more sure and right.
export const howRight = (lean, truth) => lean * truth;

// The sigmoid from Toy 1.1. shareFor(lean) is her chance of "toy";
// shareFor(howRight) is the chance she gave to what really appeared.
export const shareFor = (m) => 1 / (1 + Math.exp(-m));

// Each loss turns "how right" (m) into an ouch.
export const losses = {
  // the truth minus her lean, squared (always the same as this)
  squared: (m) => (1 - m) ** 2,
  // zero once she's right by at least 1, then stops caring
  hinge: (m) => Math.max(0, 1 - m),
  // log loss: minus the log of the chance she gave the truth
  log: (m) => Math.log(1 + Math.exp(-m)),
  // squared again, but on the chance she gave the truth (0 to 1)
  share: (m) => (1 - shareFor(m)) ** 2,
};

// The slope of each ouch as "how right" changes: how steeply the
// ouch tilts. Learning heads downhill, against the slope.
// null means a sharp corner (hinge at m = 1).
export const slopes = {
  squared: (m) => -2 * (1 - m),
  hinge: (m) => (m === 1 ? null : m < 1 ? -1 : 0),
  log: (m) => -1 / (1 + Math.exp(m)),
  share: (m) => -2 * shareFor(m) * (1 - shareFor(m)) ** 2,
};

// On the graph, across is her lean, not "how right". Since how
// right = lean x truth, the slope on her lean is the truth times
// the slope above (for the dog, every slope flips its sign).
export function slopeOnLean(key, lean, truth) {
  const m = slopes[key](howRight(lean, truth));
  return m === null ? null : truth * m;
}
```

## The science, briefly

- With truth y = ±1, lean ŷ and margin m = yŷ: squared (y − ŷ)² = (1 − m)²; hinge max(0, 1 − m); log loss ln(1 + e^−m) = −ln σ(m), the cross-entropy of the sigmoid's chance for the true class; squared on that chance (1 − σ(m))² (the Brier score).
- Squared error penalizes predictions that are 'too correct' (Bishop 2006, §4.1.3).
- Hinge is the soft-margin SVM's loss: at the optimum the slack ξ = max(0, 1 − y·f(x)) (Cortes & Vapnik 1995; Bishop eqs. 7.44–7.45). Some writers' 'hinge' has its corner at 0 (the perceptron loss); this toy's is the margin-1 kind.
- With a sigmoid and log loss, the gradient with respect to the score is (chance of the positive class − truth as 0/1), so it doesn't stall when confidently wrong (Bishop eq. 4.91; Goodfellow et al. §6.2.2.2). Gradient descent moves against the gradient.
- Squaring the raw score is what penalizes 'too correct' answers; squared error on a probability (the Brier score) is a proper scoring rule (Gneiting & Raftery 2007).
- Brier (1950) scored probability forecasts by squared error (his original sums both outcomes, range 0 to 2); Good (1952) proposed the logarithmic score.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.3.3 common loss functions; §3.2.2–3.2.5 least squares, SVM, logistic regression, comparison).
- Cortes & Vapnik 1995, doi:10.1007/BF00994018.
- Bishop 2006, Pattern Recognition and Machine Learning, §4.1.3 and §7.1.2 (free PDF from Microsoft Research).
- Goodfellow, Bengio & Courville 2016, Deep Learning, §6.2.2, https://www.deeplearningbook.org/contents/mlp.html
- Brier 1950, doi:10.1175/1520-0493(1950)078<0001:VOFEIT>2.0.CO;2; Good 1952, doi:10.1111/j.2517-6161.1952.tb00104.x; Gneiting & Raftery 2007, doi:10.1198/016214506000001437.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.4-1.5-1.6-facts.md

