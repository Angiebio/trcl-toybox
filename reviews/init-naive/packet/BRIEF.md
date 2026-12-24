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

Toy 2.7 · about 12 minutes · Aggarwal §2.7.3

Don't Start as Twins

Your goal: give Siggy's two helpers starting numbers that let training teach them different jobs, so she sorts all four things into fun and not fun.

A network learns by nudging its numbers, step by step, but they have to start somewhere. Give both helpers exactly the same starting numbers and they stay identical twins, however long they train; roll dice for them and they can grow apart. Choosing those first numbers is called weight initialization. No math needed: press Start, then Train.

Start
Playing together? One of you picks a start and predicts how many of the four it will get; the other presses Train.

FUN: ONE OR THE OTHER
feather
bag
NOT FUN: NEITHER, OR BOTH
sock
vacuum
THE CATCH

Her two helpers start as twins.

−7.81
−7.01
7.63
3.18
0.34
−1.51
1.00
wiggle
0.00
noise
<0.01
helper A
mood 0.00
>0.99
helper B
mood 0.00
0.18
Siggy
mood 0.00

On the network: the feather wand

Siggy says fun when her score is above 0.5. Orange lines pull up, lilac lines pull down; thicker pulls harder.

0.358
0.181
0.190
0.181
2 of 4 right
steps 0

Step 6 of 8 · Siggy says

Too big

And huge numbers? Then some of my helpers' totals start far from zero, out on the flat ends of their S, where a nudge barely moves the answer (Toy 1.4's flat spots). For that thing, the blame on the helper's own pulls and mood has to come back through the S's slope, so on a flat end almost none gets through. (Its pull out to me can still change.) The start I set up here has 5 of my helpers' 8 answers on a flat end.

Train it for 2,000 steps (four presses), then count the flat ends again. Roll a few more big starts too.

78 of 200 starts with spread 8 got all four right within 2,000 steps, against 183 with spread 0.5. All 122 that didn't finish ended with at least half their helper answers on a flat end. The big ones that did finish were quick (half of them within 27 steps), so a big start is a gamble, not a sure loss.

Back
Skip to free play
Next
START · how the pulls begin; every mood starts at 0
Random
Spread
8.0

Roll new random numbers
dice roll #7

TRAIN · from all four things at once, learning rate 4

Train 500 steps
One step
Reset to this start

FINGERPRINTS · each helper's answer for each thing
Helper
	
	
	
	

helper A	0.50	<0.01	<0.01	<0.01
helper B	0.50	>0.99	0.96	>0.99

Jobs right now · helper A: high for nothing · helper B: high for the feather, bag, vacuum

Twin gap 15.443 · Helper answers on a flat end of the S (slope under 0.01): 5 of 8

Matching fingerprints are a clue. The twin gap checks every number, including each helper's pull out to Siggy, and only 0 means twins.

wiggle →
noise →
Fig. 1. Siggy's map: her score for every mix of wiggle (across) and noise (up), orange where she'd say fun. The four things sit at the corners. Right now she has 2 of the four corners right.
BLAME · on each helper's numbers, added over the four things, right now
Helper
	wiggle →	noise →	mood	→ Siggy
helper A	−under 0.0001	−under 0.0001	+0.0070	+0.0410
helper B	+0.0001	+0.0072	−0.0238	−0.1730

Blame on Siggy's own mood: −0.1369 (her mood belongs to neither helper)

PROGRESS · the ouch, step by step
steps →
ouch
Fig. 2. Siggy's ouch (half each squared miss, added up over the four things) as she trains: 0.744 at the start, no steps yet. Training shrinks the size of her misses; the count of right answers only checks which side of 0.5 she lands, so the two don't always move together.

Start the tour again

Try this

One nudge breaks the tie.

The tour's last step puts Siggy back at the twin start, every pull 0.5. Change just one of her helpers' numbers before you train, and see whether training can pull the helpers apart and get all four right. Then do it with a nudge of 0.05 or less. Then, once it's solved, copy helper A into helper B and train again. The tracker under the network ticks each part.

Take me to the challenge

0 of 3 parts done so far.

More to try
Change Siggy's own mood (tap her) instead of a helper's number. Do the helpers come apart? Why not?
Start fresh from twins and try a nudge of +0.01 on a pull into a helper, then (fresh again) on a helper's mood. Give each four presses of Train. Did the helpers come apart? Did she get all four?
Train twins until they're stuck at three of four, then nudge one number. Does training get out of that? (Look at how many helper answers are on a flat end.)
Roll five big starts (spread 8) and five with spread 0.5, giving each four presses of Train. How many of each get all four? Does your count look like ours?
After a solve, read the line under the fingerprints. What job did each helper learn? Why does that pair of jobs solve the puzzle?
Playing together? One of you rolls a random start; the other guesses from the fingerprints alone whether it will get all four.

What just happened

The start decided what training could do.

When every pull started at the same number, Siggy's two helpers saw the same clues, gave the same answers, got the same blame and took the same steps, so they stayed exact copies of each other however long they trained. Two copies of one helper do the work of one, and one helper can only split the map with one straight line. That's why the twins got stuck at three of four.

Random starts make the helpers different from the first step, so training can pull them into different jobs. Even one small nudge was enough. But the size of the randomness matters: tiny starts are nearly twins and slow to separate, and big ones put helpers out on the flat ends of their S, where almost no blame gets through, so they get stuck more often. Recipes like Glorot's pick a spread from the size of each layer. None of it is a guarantee; it changes the odds.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
how the numbers start	w⁽⁰⁾	weight initialization
twins	w_A = w_B	a symmetric start (identical hidden units)
a random start	w ~ U(−s, s)	random initialization, which breaks symmetry
the spread	s	the scale of the initialization
Glorot's spreads	√(6 / (nin + nout))	Glorot (Xavier) normalized initialization
a flat end of the S	σ′(z) < 0.01	a saturated unit
the twin gap	max |w_A − w_B|	(our measure of how far from symmetric)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

Why twins stay twins

Backprop gives helper j the blame δⱼ = δout · vⱼ · hⱼ(1 − hⱼ) for each thing, where vⱼ is its pull into Siggy and hⱼ its answer. If helper A's numbers equal helper B's, then hA = hB and vA = vB for every thing, so δA = δB, and every pull's blame (δ times what came in) matches too. One step changes both helpers by the same amounts, so they're still equal after it, and after the next, forever. The toy checks this in floating point: the twin gap stays exactly 0.

Ian Goodfellow, Yoshua Bengio and Aaron Courville put it this way: “If two hidden units with the same activation function are connected to the same inputs, then these units must have different initial parameters. If they have the same initial parameters, then a deterministic learning algorithm applied to a deterministic cost and model will constantly update both of these units in the same way.” Learning from a few examples at a time (mini-batches) doesn't break the tie, because both twins see the same examples; randomness that differs from helper to helper does, and dropout (Toy 5.5) is their example of that, though they add that even then “it is usually best to initialize each unit to compute a different function.” Our tests check both.

The twin start here has a second tie too: inside each helper, the pull from wiggle equals the pull from noise. That's why the twins' scores land on the same 0.67 for three things. But helper twins fail even without it: our tests try thousands of twin pairs with unequal clue pulls, and none gets all four.

A twin start doesn't stop all learning. Siggy's own pulls and mood still move (with sigmoid helpers, her two pulls move in lockstep), so here the twins reach three of four. What can't happen is the helpers becoming different from each other. All zeros is the extreme: every helper says 0.5 to everything, so does Siggy, and for these four things the misses cancel, so nothing moves at all. (The toy's slider stops at 0.1.)

Why one helper can't do this puzzle

Fig. 1 on the bench shows it live: with twins, the orange region is always one side of a straight line. With twin helpers, Siggy's total is c + (vA + vB) · σ(w₁·wiggle + w₂·noise + b), so her answer only ever rises or falls with one number, w₁·wiggle + w₂·noise + b. Every “fun” region she can draw is one side of a straight line on Toy 1.8's map. No straight line puts the feather and the bag on one side and the sock and the vacuum on the other, so twins can get at most three of the four.

What we measured, and its limits

Each count on this page is out of 200 random starts (dice rolls 1 to 200), trained with a learning rate of 4 on all four things at once, and “solved” means all four on the right side of 0.5 within 2,000 steps.

Spread 0.1: 23 of 200 solved; half of those within 1,634 steps.
Spread 0.5: 183 of 200 solved; half of those within 303 steps.
Spread 1: 162 of 200 solved; half of those within 124 steps.
Spread 2: 132 of 200 solved; half of those within 67 steps.
Spread 4: 105 of 200 solved; half of those within 34 steps.
Spread 8: 78 of 200 solved; half of those within 27 steps.
Glorot's spreads (1.22 and 1.41): 158 of 200; half of those within 98 steps.

Too small and too big both hurt, in different ways. Tiny starts are nearly twins, and they separate slowly. Big starts break the tie hard (Goodfellow and colleagues: “Larger initial weights will yield a stronger symmetry-breaking effect”), and the big starts that got there were fast, but fewer of them finished: “Large weights may also result in extreme values that cause the activation function to saturate, causing complete loss of gradient through saturated units.” In our runs, all 122 spread-8 starts that didn't finish ended with half or more of their helper answers on a flat end. The tiny starts that didn't finish ended differently: none of them had a flat end; they were still nearly twins.

This is one tiny network, four examples, sigmoid helpers and one learning rate. The best spread for it isn't the best spread for anything else, and a run that isn't solved within 2,000 steps might be solved later.

The recipes: Glorot, He, LeCun

Yann LeCun, Léon Bottou, Genevieve Orr and Klaus-Robert Müller (1998) put the goal plainly: “If weights are all very large then the sigmoid will saturate resulting in small gradients that make learning slow. If weights are very small then gradients will also be very small.” They suggested drawing each weight with a standard deviation of 1/√m, where m is the number of inputs to the neuron.

Xavier Glorot and Yoshua Bengio (2010) balanced the signal going forward against the blame coming back, and suggested a variance of 2 / (nin + nout) for each layer: their “normalized initialization”, drawn evenly from −√6/√(nin + nout) to +√6/√(nin + nout). That's the toy's “Glorot's spreads”. (The toy's spread s means a draw from −s to +s; as a standard deviation that's s/√3, so 1.22 is about 0.71.) It's often called Xavier initialization, after his first name. They derived it assuming neurons work in their straight middle stretch, studying sigmoid, tanh and softsign, so for sigmoid helpers like Siggy's it's a starting point, not an exact fit.

Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun (2015) redid the calculation for ReLU neurons, which pass nothing below zero, and got a standard deviation of √(2/n) with biases at 0. On a 30-layer network their start trained while the “Xavier” start they compared against stalled; the 30-layer network still did worse than their 14-layer one.

And the honest caveat, again from Goodfellow and colleagues: “these optimal criteria for initial weights often do not lead to optimal performance,” so in practice the scale is treated as something to tune.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Initialization is §2.7.3; preprocessing and initialization for deep networks, §4.5.1. (The 1st edition numbers these differently.)
David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, “Learning internal representations by error propagation,” in Parallel Distributed Processing, vol. 1 (MIT Press, 1986), 318–362. Symmetry breaking is on p. 330.
Yann LeCun, Léon Bottou, Genevieve B. Orr and Klaus-Robert Müller, “Efficient BackProp,” in Neural Networks: Tricks of the Trade (Springer, 1998), 9–50, doi:10.1007/3-540-49430-8_2.
Xavier Glorot and Yoshua Bengio, “Understanding the difficulty of training deep feedforward neural networks,” AISTATS 2010, PMLR 9:249–256.
Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun, “Delving deep into rectifiers,” ICCV 2015, 1026–1034, doi:10.1109/ICCV.2015.123.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §8.4, parameter initialization strategies.

Peek at the code

Every start, and learning from all four, in 83 lines.

This is the exact code the toy runs, with no machine-learning library: twins, random and glorot make the starts, twinGap measures how alike the helpers are, and trainStep adds up each thing's blame from Toy 2.2's backprop and takes one step. You don't need it to play.

Show the code
// init.js: how Siggy's network starts, and how it learns from
// there. This is the real code the toy runs, shown as it is.
// No libraries. (It borrows backward and step from Toy 2.2.)
import { backward, step } from "../../widgets/net/backprop.js";

// Two clues feed two helpers; the helpers feed Siggy. Every
// neuron uses the S. A network is two layers of pulls and
// moods, the same shape Toys 1.7 and 2.2 use.
const layers = (pullA, pullB, moodA, moodB, toSiggy) => [
  { pull: [pullA, pullB], mood: [moodA, moodB], bend: "sigmoid" },
  { pull: [toSiggy], mood: [0], bend: "sigmoid" },
];

// Start 1: twins. Every pull the same number, every mood 0.
export function twins(value) {
  const v = value;
  return layers([v, v], [v, v], 0, 0, [v, v]);
}

// The dice: the same seed always rolls the same numbers, so
// a start you liked can be rolled again. (mulberry32)
export function dice(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Start 2: random. Each pull is drawn evenly from -spread to
// +spread (one spread for the helpers' pulls, one for
// Siggy's). Moods start at 0: random pulls already break
// the tie, so the moods don't need to.
export function random(spreads, seed) {
  const [s1, s2] = Array.isArray(spreads) ? spreads
    : [spreads, spreads];
  const roll = dice(seed);
  const pick = (s) => (roll() * 2 - 1) * s;
  const a = [pick(s1), pick(s1)], b = [pick(s1), pick(s1)];
  return layers(a, b, 0, 0, [pick(s2), pick(s2)]);
}

// Glorot and Bengio's 2010 rule for how wide to spread one
// layer of pulls: the square root of 6 / (neurons before +
// neurons after). Clues to helpers: 2 before, 2 after, so
// about 1.22. Helpers to Siggy: 2 and 1, so about 1.41.
export const glorot = (before, after) =>
  Math.sqrt(6 / (before + after));

// How alike are the two helpers? The biggest difference
// between helper A's numbers and helper B's: their two pulls
// in, their moods, and their pulls out to Siggy. 0 = twins.
export function twinGap([h, o]) {
  const A = [...h.pull[0], h.mood[0], o.pull[0][0]];
  const B = [...h.pull[1], h.mood[1], o.pull[0][1]];
  return Math.max(...A.map((a, i) => Math.abs(a - B[i])));
}

// One step of learning from all four things at once. Each
// thing's blame comes from backprop (Toy 2.2); the blames
// for each pull and mood are added up over the four, then
// every number moves a little against its total blame.
// It returns the new network, with the old network's ouch
// and blame: the ones that made this step.
export function trainStep(net, things, rate) {
  let ouch = 0, sum = null;
  for (const t of things) {
    const b = backward(net, t.clues, [t.want]);
    ouch += b.loss;
    sum = sum ? add(sum, b) : b;
  }
  return { net: step(net, sum, rate), ouch, blame: sum };
}

// Add two things' blames, pull by pull and mood by mood.
const add = (a, b) => ({
  blamePull: a.blamePull.map((L, l) => L.map((r, j) =>
    r.map((g, i) => g + b.blamePull[l][j][i]))),
  blameMood: a.blameMood.map((L, l) => L.map((g, j) =>
    g + b.blameMood[l][j])),
});

Fig. 3. init.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1986

One more problem, readily overcome.

The long version of the 1986 backpropagation work is a chapter by David Rumelhart, Geoffrey Hinton and Ronald Williams in a two-volume book called Parallel Distributed Processing. On page 330 there's a short paragraph with an italic heading, Symmetry breaking. It begins: “Our learning procedure has one more problem that can be readily overcome and this is the problem of symmetry breaking. If all weights start out with equal values and if the solution requires that unequal weights be developed, the system can never learn.”

They explained it the way you just saw it: the helpers get identical blame, so they change identically. They called the equal start “a kind of local maximum.” In this toy the twins do travel downhill together; what training can't do is pull them apart. And their fix was one sentence long: “We counteract this problem by starting the system with small random weights.” Forty years later, how small and how random are still research questions.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/init/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 2.6
Squash the Valley
Next · Toy 3.1 →
Four Ways to Draw a Line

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
2.6
Squash the Valley
2.7
Don't Start as Twins
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Don't Start as Twins · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/init/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 2.7, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/init (MIT).

## The learner's goal

Choose how Siggy's little network starts, so that training can teach her two helpers different jobs and she gets all four things right. The network has two clues (wiggle, noise; each 0 or 1), two helper neurons and Siggy, a cartoon kitten, as the output; every neuron is a sigmoid. The puzzle is Toy 1.8's exclusive-or: a thing is fun if it wiggles or makes noise, but not both. The topic is weight initialization: a symmetric start (every weight equal) keeps the hidden units identical forever, random starts break the symmetry, and the scale of the randomness matters.

## How to help

- Ask before telling. "What do you notice about helper A's fingerprint and helper B's?" works better than "they're twins".
- The core idea: with identical starting numbers, the two helpers get identical blame from backprop and take identical steps, so they stay identical however long they train. Two identical helpers act like one, and one helper can only draw one straight line, which can't solve this puzzle (Toy 1.8). So twins top out at three of four.
- A helper's numbers are its two pulls in, its mood and its pull out to Siggy; all four must match for twins, and changing any one of them breaks the tie. Mini-batches don't break the tie (both twins see the same examples); per-unit randomness such as dropout does. Random biases aren't needed; random weights suffice. Changing Siggy's own mood doesn't break the tie either: it belongs to neither helper.
- The challenge has three parts. (1) From the twin start (every pull 0.5, moods 0), change exactly one helper number, then train until all four are right. (2) The same with a change of 0.05 or less: from this start every helper number nudged by ±0.05 got there within a few hundred steps in our tests. (3) After a solve, press "Copy helper A into helper B" and train 500 more steps: the twin gap stays 0 and she falls back to three of four or fewer. Please don't hand over which number to change; any helper number works.
- If they nudge AFTER the twins have trained to their plateau, it won't help within thousands of steps: by then the helpers sit on the flat ends of their S. Editing a number makes the current network a new start, so for the challenge they should press the challenge step again (or set Twins) to get a fresh twin start before nudging.
- Say what was measured: "not solved within 2,000 steps" is not "impossible". Random starts usually work here but not always; give the counts below rather than "always" or "never". For big starts, say "fewer finished", not "they get stuck because": the unfinished ones all ended with helpers saturated, which is what we measured.
- Toy words first: pull (weight), mood (bias), helper (hidden unit), answer (activation), ouch (loss), blame (gradient), start (initialization), spread (initialization scale), twins (a symmetric initialization), flat end of the S (saturation).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Start every weight the same and the hidden neurons never learn to differ.

### The guided tour (what Siggy says, step by step)

1. **Fun, but not too much.** A thing is fun if it wiggles or makes noise, but not both: the feather and the paper bag are fun, the sock is boring, the robot vacuum is too much. Each helper multiplies each clue by a pull, adds its mood and squeezes the total through an S; I do the same with my helpers' answers. My score runs from 0 to 1, and above 0.5 I say fun (a score, not a promise). Training can teach my two helpers two different jobs. But this time every pull starts at the same number: 0.5.
   *Try it:* Press “Train 500 steps” a few times. How many of the four do I get right?
2. **Twins.** Stuck at 3 of 4: the vacuum scores 0.67, above 0.5, so I call it fun. Look at my helpers: the same pulls in, the same mood, the same pull out to me, so the same answer for every thing. They're twins! Two copies of one helper are really just one helper, and one helper can only cut my map of the four things with one straight line. On the map the feather and the bag sit in opposite corners, and no straight cut keeps those two together with the other two outside.
   *Try it:* Compare helper A's fingerprint with helper B's, and look at my map. Then read the twin gap: the biggest difference between any of their numbers. Matching fingerprints are a clue; a twin gap of 0 is the proof.
3. **Same blame, same change.** Why don't they drift apart? Same pulls in, same mood, same pull out to me: backpropagation hands them exactly the same blame, so every step changes them by exactly the same amount. Same start, same lessons, same change, forever. My own mood and my two pulls still learn, so my score does change. What can't change is my helpers becoming different.
   *Try it:* Take one step and compare the blame on A's numbers with B's. Then pick a different shared value with the slider and train again. Still twins?
4. **Roll the dice.** The fix, used since the 1980s: roll dice for every pull. The spread sets the range: at spread 1, each pull gets its own random number between −1 and +1. Now my helpers differ from the very first step, so their blame differs too, and training can pull them into two different jobs.
   *Try it:* Press Train. Then roll a few new random starts with the same spread and give each four presses of Train (2,000 steps). Do they all get there?
   *Note:* We rolled 200 random starts with this spread (1): 162 got all four right within 2,000 steps. The others weren't solved within 2,000 steps, so random isn't a guarantee, only a much better bet.
5. **Too small.** What if the random numbers are tiny? Then my helpers start almost as twins: the start I set up here has them within 0.03 of each other. Training can pull them apart, but slowly.
   *Try it:* Train this start (spread 0.1) for 2,000 steps: press Train four times. How many does it get?
   *Note:* Only 23 of 200 starts this small got all four right within 2,000 steps.
6. **Too big.** And huge numbers? Then some of my helpers' totals start far from zero, out on the flat ends of their S, where a nudge barely moves the answer (Toy 1.4's flat spots). For that thing, the blame on the helper's own pulls and mood has to come back through the S's slope, so on a flat end almost none gets through. (Its pull out to me can still change.) The start I set up here has 5 of my helpers' 8 answers on a flat end.
   *Try it:* Train it for 2,000 steps (four presses), then count the flat ends again. Roll a few more big starts too.
   *Note:* 78 of 200 starts with spread 8 got all four right within 2,000 steps, against 183 with spread 0.5. All 122 that didn't finish ended with at least half their helper answers on a flat end. The big ones that did finish were quick (half of them within 27 steps), so a big start is a gamble, not a sure loss.
7. **A recipe for the spread.** So the spread matters. In 2010 Xavier Glorot and Yoshua Bengio worked out a recipe that picks it from how many neurons sit on each side of a layer of pulls: for me that's 1.22 for my helpers' pulls and 1.41 for mine. In 2015 Kaiming He and colleagues worked one out for ReLU neurons. A recipe is a good first guess, not a promise: the textbooks say to tune the spread.
   *Try it:* Press “Glorot's spreads”, then roll a few starts and give each four presses of Train.
   *Note:* 158 of 200 Glorot starts got all four right within 2,000 steps. On this tiny network spread 0.5 did better (183). The recipe was worked out for neurons with a slope of 1 in the middle; my S's is 0.25.
8. **Your turn: one nudge.** Back to twins, every pull 0.5. Before you train, change just one of my helpers' numbers (a helper's numbers are its two pulls in, its mood and its pull out to me). Can training pull my helpers apart from there and get all four? How small a nudge will do? When you've solved it, look at what each helper learned, then copy helper A into helper B and train again.
   *Try it:* Tap a line or a helper on the network, change that one number (the nudge buttons help), then train. The tracker under the network ticks each part.

### The world

Four things, clues [wiggle, noise], and what Siggy should say (1 fun, 0 not fun):

| Thing | wiggle | noise | should |
|---|---|---|---|
| the sock | 0 | 0 | 0 |
| the feather wand | 1 | 0 | 1 |
| the paper bag | 0 | 1 | 1 |
| the robot vacuum | 1 | 1 | 0 |

Network 2-2-1, every neuron total = Σ input × pull + mood, answer = σ(total). Siggy calls a thing fun when her answer is above 0.5. Training: every step adds up each pull's and mood's blame over all four things (half the squared miss, as in Toy 2.2) and moves every number by −4 × its blame. One press of Train is 500 steps.

Starts: Twins (every pull the same value, 0.1 to 2; moods 0). Random (each pull drawn evenly from −spread to +spread, spread 0.1 to 8; moods 0; a numbered dice roll so a start can be repeated). Glorot's spreads (1.22 for the helpers' pulls, 1.41 for Siggy's, from √(6/(neurons before + neurons after))).

Measured (dice rolls 1–200, "solved" = all four right within 2,000 steps): spread 0.1: 23/200 (median 1634 steps); spread 0.5: 183/200 (median 303 steps); spread 1: 162/200 (median 124 steps); spread 2: 132/200 (median 67 steps); spread 4: 105/200 (median 34 steps); spread 8: 78/200 (median 27 steps); Glorot's spreads: 158/200 (median 98). From twins (0.5) alone: never, at most 3 of 4.

### What the glow means

Lines are pulls (orange positive, lilac negative, thicker is bigger), labeled with their values; each neuron shows its answer for the thing selected under the network, and its mood under it. Siggy says fun when her score is above 0.5 (each thing under the network shows her score, with a tick or cross for right or wrong). The fingerprints table shows each helper's answer for all four things, and a line under it names what each helper is high for (its job). Matching fingerprints are only a clue: two helpers can answer alike but have different pulls out to Siggy. The twin gap is the biggest difference between any of helper A's numbers and helper B's (two pulls in, mood, pull out); only 0 means twins. Fig. 1, Siggy's map, colors her score over every mix of wiggle and noise, orange where she says fun; with twins the orange region is always one side of a straight line. The flat-end count is how many of the helpers' eight answers sit where the S's slope is under 0.01.

## The code the toy runs (exactly)

```js
// init.js: how Siggy's network starts, and how it learns from
// there. This is the real code the toy runs, shown as it is.
// No libraries. (It borrows backward and step from Toy 2.2.)
import { backward, step } from "../../widgets/net/backprop.js";

// Two clues feed two helpers; the helpers feed Siggy. Every
// neuron uses the S. A network is two layers of pulls and
// moods, the same shape Toys 1.7 and 2.2 use.
const layers = (pullA, pullB, moodA, moodB, toSiggy) => [
  { pull: [pullA, pullB], mood: [moodA, moodB], bend: "sigmoid" },
  { pull: [toSiggy], mood: [0], bend: "sigmoid" },
];

// Start 1: twins. Every pull the same number, every mood 0.
export function twins(value) {
  const v = value;
  return layers([v, v], [v, v], 0, 0, [v, v]);
}

// The dice: the same seed always rolls the same numbers, so
// a start you liked can be rolled again. (mulberry32)
export function dice(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Start 2: random. Each pull is drawn evenly from -spread to
// +spread (one spread for the helpers' pulls, one for
// Siggy's). Moods start at 0: random pulls already break
// the tie, so the moods don't need to.
export function random(spreads, seed) {
  const [s1, s2] = Array.isArray(spreads) ? spreads
    : [spreads, spreads];
  const roll = dice(seed);
  const pick = (s) => (roll() * 2 - 1) * s;
  const a = [pick(s1), pick(s1)], b = [pick(s1), pick(s1)];
  return layers(a, b, 0, 0, [pick(s2), pick(s2)]);
}

// Glorot and Bengio's 2010 rule for how wide to spread one
// layer of pulls: the square root of 6 / (neurons before +
// neurons after). Clues to helpers: 2 before, 2 after, so
// about 1.22. Helpers to Siggy: 2 and 1, so about 1.41.
export const glorot = (before, after) =>
  Math.sqrt(6 / (before + after));

// How alike are the two helpers? The biggest difference
// between helper A's numbers and helper B's: their two pulls
// in, their moods, and their pulls out to Siggy. 0 = twins.
export function twinGap([h, o]) {
  const A = [...h.pull[0], h.mood[0], o.pull[0][0]];
  const B = [...h.pull[1], h.mood[1], o.pull[0][1]];
  return Math.max(...A.map((a, i) => Math.abs(a - B[i])));
}

// One step of learning from all four things at once. Each
// thing's blame comes from backprop (Toy 2.2); the blames
// for each pull and mood are added up over the four, then
// every number moves a little against its total blame.
// It returns the new network, with the old network's ouch
// and blame: the ones that made this step.
export function trainStep(net, things, rate) {
  let ouch = 0, sum = null;
  for (const t of things) {
    const b = backward(net, t.clues, [t.want]);
    ouch += b.loss;
    sum = sum ? add(sum, b) : b;
  }
  return { net: step(net, sum, rate), ouch, blame: sum };
}

// Add two things' blames, pull by pull and mood by mood.
const add = (a, b) => ({
  blamePull: a.blamePull.map((L, l) => L.map((r, j) =>
    r.map((g, i) => g + b.blamePull[l][j][i]))),
  blameMood: a.blameMood.map((L, l) => L.map((g, j) =>
    g + b.blameMood[l][j])),
});
```

## The science, briefly

- Symmetry: if two hidden units share activation, inputs and parameters, backprop gives them identical gradients, so a deterministic update keeps them identical (Goodfellow, Bengio & Courville 2016, §8.4). Here δ_j = δ_out·v_j·h_j(1−h_j) is equal for twins, so all their pulls' gradients are equal.
- Twins can't solve XOR: Siggy's output is a monotone function of one linear total w1·x1 + w2·x2 + b, so her 'fun' region is a half-plane.
- Rumelhart, Hinton & Williams (1986, PDP vol. 1, p. 330): "If all weights start out with equal values and if the solution requires that unequal weights be developed, the system can never learn." Their fix: "starting the system with small random weights." They called the equal start "a kind of local maximum" (not "an unstable equilibrium").
- Scale: LeCun et al. 1998 (std 1/√m for normalized inputs); Glorot & Bengio 2010 normalized initialization, Var = 2/(n_in + n_out), drawn from U[−√6/√(n_in+n_out), +√6/√(n_in+n_out)], derived under a linear-regime assumption for sigmoid/tanh/softsign; He et al. 2015 for ReLU, std √(2/n_in), biases 0. Goodfellow et al.: these criteria "often do not lead to optimal performance"; the scale is tuned in practice.
- With all weights and biases zero, this toy's four examples make every gradient exactly zero (the misses cancel), so nothing moves. In general the output layer can still learn from a symmetric start; only the hidden units can't become different.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.7.3 Initialization, p. 66; §4.5.1).
- Rumelhart, Hinton & Williams 1986, in Parallel Distributed Processing vol. 1, pp. 318–362 (p. 330).
- LeCun, Bottou, Orr & Müller 1998, Efficient BackProp, doi:10.1007/3-540-49430-8_2.
- Glorot & Bengio 2010, PMLR 9:249–256, https://proceedings.mlr.press/v9/glorot10a.html
- He, Zhang, Ren & Sun 2015, ICCV, doi:10.1109/ICCV.2015.123.
- Goodfellow, Bengio & Courville 2016, Deep Learning §8.4, https://www.deeplearningbook.org/contents/optimization.html
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.7-4.4-5.5-facts.md

