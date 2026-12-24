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

Toy 4.8 · about 10 minutes · Aggarwal §4.8

Keep It Steady

Your goal: keep Siggy's six numbers steady while the layers before her keep changing them, so her S-curve still gives her six things clearly different answers. Press Start, then “The layers before her learn”.

The fix is called batch normalization: a simple re-centering trick that works remarkably well, though researchers still argue about why.

Start
Playing together? One of you presses “The layers before her learn”; the other predicts how many different answers Siggy will give.

NOT THIS
piled up on a flat end
THIS
spread along the steep middle
0
0.5
1
↑ her answer
−10
0
10
the total going into her S →
flat
flat
steep middle

Different answers, to two decimals: 6 of 6
training step 0

0.75
0.71
0.62
0.57
0.48
0.38

Try this
steady ×3
· 0 so far
undo it
newcomer
0 of 3
Fig. 1. Siggy's own S-curve. Each picture sits at the total going into her S (across) and her answer (up); the chips below print every answer, to two decimals. In the shaded steep middle, different totals get clearly different answers; out on the flat ends, they all get nearly the same one.

Step 6 of 6 · Siggy says

Your turn

Three things for you, and from here on they count. Keep my six answers clearly different through three training moves in a row. Undo my steadying for this batch with my own dials, so every steadied total matches my total. And, after some training, make a newcomer's own total matter once the network is in use.

The tracker under my S counts what you've done. Every control is on the bench now.

Back
Free play
TRAINING · the layers before her keep learning

The layers before her learn
New batch

KEEP IT STEADY · batch normalization
Keep it steady: take away the batch's average, divide by its spread
SIGGY'S BATCH · her totals, and what goes into her S
Her total · from the layers before her
Steadied · into her S-curve
mouse
0.90
0.90
feather
0.50
0.50
laser dot
1.10
1.10
yarn
−0.10
−0.10
box
−0.50
−0.50
sock
0.30
0.30

This batch: spread 0.55, average 0.37
Steadied: spread 0.55, average 0.37

HER OWN DIALS · learned in a real network (gamma, beta)
Stretch (γ)
1.0
Shift (β)
0.0

After steadying, each total is multiplied by the stretch, then the shift is added.

TRAINING OR IN USE · this batch's numbers, or saved ones
Training
In use

Running averages: spread 1.00, average 0.00, from 0 batches of training (each new batch counts for a tenth).

Start the tour again

Try this

Steady, undone, and one at a time.

Three things to do with the controls next to Siggy. They count from the tour's last step on, or in free play, and stay ticked once done.

1

Steady through the storm

Press “The layers before her learn” 3 times in a row, and after every press her six answers must all be different, to two decimals, as the chips under her S print them. (Two things you drag to exactly the same total will always get the same answer, so they count as one.)

·

2

Undo it

With “keep it steady” on, set her stretch and shift so every steadied total is within 0.2 of her total, for the batch on the bench. The batch's spread and average are printed under the bars.

·

3

Make a newcomer count

With “keep it steady” on and at least one training move made, switch to “In use” and steady the bumblebee with the running averages (not its own numbers). Then drag its total so her answer moves by 0.10 or more.

·

0 of 3 done.

More to try
Turn the stretch down to 0. What does every thing get? How many different answers are left?
With steadying on, drag one total far from the others. What happens to the other five steadied totals?
Undo her steadying for one batch, then press “New batch”. Do the same dials still undo it? Why not?
Press “The layers before her learn” a few times, then switch straight to “In use” with the running averages. Have they caught up with where her totals are now?
Find a thing that stays in after “New batch”. Did its steady number change, even though its total didn't?
Playing together: one of you sets a stretch and shift; the other guesses the spread and average of her steadied totals before looking.

What just happened

You kept a layer on level ground.

Siggy's totals depended on the layers before her, and every time they learned, her totals moved. Sometimes they all landed on a flat end of her S-curve, where different totals give nearly the same answer and a nudge hardly changes anything, so learning gets almost no signal. Batch normalization took each batch's average away and divided by its spread just before her S, so however the layers before her shifted and stretched all six, her steadied totals kept an average of 0 and a spread of 1. Only the changes that weren't a shift or a stretch, the little reshuffle, came through.

Her own stretch and shift (γ and β) then let her choose a different spread and average. With the dials at one batch's spread and average she even got that batch's totals back: batch norm can learn to do nothing at all. One pair of dials can't do that for every batch at once, though. And because a steadied total depends on the batch, a network in use steadies with averages saved during training, so each thing's answer depends on that thing alone.

Why does this help a network learn? The people who introduced it in 2015 said it stops each layer from chasing a moving target. That explanation has been challenged, and the question is still open. What isn't in doubt is that it often makes deep networks train faster and more reliably.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
her total for a thing	xi	a unit's pre-activation for example i
a batch	B = {x₁ … xm}	a mini-batch
the batch's average, spread	μB, σB	mini-batch mean and standard deviation
keep it steady	x̂ = (x − μB) / √(σB² + ε)	normalization
her stretch and shift	y = γx̂ + β	learned scale and shift (β replaces the bias)
her answer	g(y), here the sigmoid	the unit's activation (a score, not a probability)
running averages	E[x], Var[x]	moving (population) statistics, used at inference
the layers before her learn		the change the 2015 paper called internal covariate shift

The science below · optional

For the curious: the formula, the argument, the sources.

You don't need any of this to play. Open a section if you want the formula or the history.

The formula

For one unit's totals over a mini-batch x₁ … xm, Ioffe and Szegedy's Algorithm 1 is:

μB = (1/m) Σ xi    σB² = (1/m) Σ (xi − μB)²
x̂i = (xi − μB) / √(σB² + ε)    yi = γx̂i + β

σB² is the variance; the spread on the bench is its square root, the standard deviation. ε is a tiny constant (here, as in PyTorch, 0.00001) so a batch with no spread can't divide by zero. Because of it the steadied spread comes out a hair under 1 (it prints as 1.00), and if all six totals are equal they all become 0. After the dials, the average is β and the spread is very nearly γ. Each unit is steadied on its own, with its own γ and β, learned by gradient descent. Only the average and the spread change: the shape of the totals' spread (bunched, lopsided, two clumps) stays as it was. Nothing is made bell-shaped.

The paper puts batch norm on a unit's total “immediately before the nonlinearity”, as this toy does with Siggy's S. That also makes her usual bias pointless, since taking the average away cancels it: in their words, “the role of the bias is subsumed by β”. And setting γ = √(σB² + ε) and β = μB gives back the original totals; the paper's words are that with the population's statistics “we could recover the original activations, if that were the optimal thing to do.” A real network learns one γ and β for all its batches, so it can choose to undo the steadying on average, not batch by batch.

With the first batch, Siggy gave 4, 2, 1, 6, 1, 5 different answers (of six) at the toy's 6 training moments without steadying, and 6 at every one with it.

What the training button does, and doesn't

No network trains in this toy. “The layers before her learn” steps through 6 made-up moments, each of which shifts all her totals by one amount, stretches them all by another (always a positive stretch), and nudges each thing a little on its own (by up to 0.04 of a total, before the stretch). Batch norm cancels a shared shift and a shared stretch exactly (apart from the tiny ε), which is why the steadied totals barely moved; the per-thing nudges come straight through, as changes that matter should.

Real training is messier. Earlier layers can move each total its own way, change which thing scores highest, and change the shape of the whole spread. Batch norm only re-centers and re-scales; everything else gets through. So this button shows the kind of change batch norm handles best. It isn't evidence that batch norm makes training steady in general.

Why does it help? An honest argument

Sergey Ioffe and Christian Szegedy introduced batch normalization in 2015. They named the problem they were solving “internal covariate shift”: “the change in the distribution of network activations due to the change in network parameters during training”. That's what you saw when the layers before Siggy learned. Their idea was that a layer learns more easily if the numbers coming into it stop moving around. It worked: one of their image networks matched the old accuracy in less than half the training steps. (The often-quoted “14 times fewer steps” came from batch norm together with a five times larger learning rate and several other changes.) They also noted it lets networks use S-shaped units without getting stuck on the flat ends.

In 2018, Shibani Santurkar, Dimitris Tsipras, Andrew Ilyas and Aleksander Mądry tested that explanation. They added random noise right after each batch norm layer, noise that changed at every step, so the numbers moved around even more than without batch norm. Training went almost exactly as well. They concluded that the steadiness of the numbers “has little to do with the success of BatchNorm”, and argued that it helps by making the loss landscape smoother, so each step downhill is more predictable and bigger steps are safe. Another 2018 study (Bjorck and colleagues) found it mainly lets networks train with larger learning rates.

So: it works, very widely, and the first explanation of why is in doubt. The newer explanations are well supported for the networks they tested, and still being studied. That's a normal, healthy state for a young science. It's also why this toy shows what batch norm does (keeps the numbers steady) and doesn't promise that steadiness is the reason it helps.

Training versus use

During training, each batch is steadied by its own average and spread, so a thing's steadied total depends on its batch-mates, as you saw. The 2015 paper notes the training network is “no longer producing deterministic values for a given training example”, and says that in their experiments “we found this effect to be advantageous to the generalization of the network”, enough that dropout (Toy 5.5) could often be removed or turned down. Why, exactly, they left for further study.

In use, the paper wants “the output to depend only on the input, deterministically”, so it switches to the population's statistics instead of the batch's, whether one example arrives or a thousand. Libraries keep running averages during training. PyTorch counts each new batch as a tenth (its “momentum”, 0.1) and starts at average 0 and variance 1, as this toy does; Keras's momentum of 0.99 means the same kind of thing the other way round, the share of the old value kept. Forgetting to switch a network into use mode (PyTorch's model.eval()) is a classic bug: it keeps steadying by whatever batch it's handed. The toy's “its own numbers” option is that bug taken to the extreme, a batch of one. When batches are tiny, or every item in a batch is alike, batch norm works less well; that's one reason for its cousin layer normalization, which steadies across one example's units instead and works the same in training and in use.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Batch normalization is §4.8 (p. 150); layer normalization §8.3.1 (p. 281).
Sergey Ioffe and Christian Szegedy, “Batch normalization: accelerating deep network training by reducing internal covariate shift,” ICML 2015, PMLR 37:448–456; arXiv:1502.03167.
Shibani Santurkar, Dimitris Tsipras, Andrew Ilyas and Aleksander Mądry, “How does batch normalization help optimization?” NeurIPS 2018, arXiv:1805.11604.
Johan Bjorck, Carla Gomes, Bart Selman and Kilian Q. Weinberger, “Understanding batch normalization,” NeurIPS 2018, arXiv:1806.02375.
Jimmy Lei Ba, Jamie Ryan Kiros and Geoffrey E. Hinton, “Layer normalization” (2016), arXiv:1607.06450.
Ali Rahimi and Ben Recht, “Reflections on random kitchen sinks” (the text of their NIPS 2017 Test of Time talk), arg min blog.
PyTorch, torch.nn.BatchNorm1d; Keras, BatchNormalization.

Peek at the code

Batch norm, in 67 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// batchnorm.js: keeping a layer's numbers steady, the code
// behind "Keep It Steady". Batch normalization (Ioffe and
// Szegedy, 2015), for one neuron's numbers. No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: "spread" means the standard deviation, as on the page;
// the variance is named as the variance; the epsilon's effect is
// said plainly. GPT's and Gemini's reviews.)

// A tiny number added before taking a square root, so a batch
// whose numbers are all the same can't make us divide by zero.
// (PyTorch's default is the same: 0.00001.)
export const EPS = 1e-5;

// A batch's average (mean) and its variance: the average of the
// squared distances from the average, adding them up and
// dividing by how many there are, as in the 2015 paper's
// Algorithm 1. The spread you see on the page, the standard
// deviation, is the variance's square root.
export function batchStats(xs) {
  const n = xs.length;
  if (n === 0) throw new Error("A batch needs at least one number");
  const mean = xs.reduce((s, x) => s + x, 0) / n;
  const variance = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n;
  return { mean, variance, n };
}

// Keep it steady: take away the average, then divide by the
// spread (the square root of the variance, with that tiny EPS
// added first). The batch now has average 0 and a spread just
// under 1 (all six the same? then they all become 0). Then
// the layer's own stretch (gamma) and shift (beta), which
// training learns like a weight and a bias.
export function normalize(xs, { mean, variance }, gamma = 1, beta = 0) {
  const sd = Math.sqrt(variance + EPS);
  return xs.map((x) => gamma * ((x - mean) / sd) + beta);
}

// In training, each batch is steadied by its own numbers.
export function batchNorm(xs, gamma = 1, beta = 0) {
  return normalize(xs, batchStats(xs), gamma, beta);
}

// In use, a network shouldn't let one thing's answer depend on
// whatever else arrives with it (and a thing arriving alone is
// its own average, with no spread at all). So during training
// it keeps running averages of every batch's average and
// variance, each new batch counting for `momentum` (PyTorch's
// default, 0.1), and uses those in use. The running variance
// uses n - 1 rather than n, the slightly larger "unbiased"
// estimate, as the paper does for use after training.
export function updateRunning(running, batch, momentum = 0.1) {
  const unbiased = batch.n > 1
    ? batch.variance * batch.n / (batch.n - 1) : batch.variance;
  return {
    mean: (1 - momentum) * running.mean + momentum * batch.mean,
    variance: (1 - momentum) * running.variance
      + momentum * unbiased,
    batches: running.batches + 1,
  };
}
// Where the running averages start, before any batch (PyTorch's
// starting values too): average 0, variance 1.
export const freshRunning = () => ({ mean: 0, variance: 1, batches: 0 });

// Her S-curve (her activation): what she makes of a steadied
// total. Batch norm goes just before it, as in the paper.
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));

Fig. 2. batchnorm.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2017

A prize speech asked what it was.

In December 2017, Ali Rahimi and Ben Recht won a test-of-time award at NIPS, the big machine-learning conference, for a paper from ten years before. In their speech they said “machine learning has become alchemy”, and they picked batch norm as their example. In the published text of the talk: “Batch Norm is a technique that speeds up gradient descent on deep nets. You sprinkle it between your layers and gradient descent goes faster.” They didn't mind using it: “I only vaguely understand how an airplane works, and I was fine taking one to this conference.” But: “Don't you want to see evidence that Batch Norm reduces internal covariate shift? Don't you want to know what internal covariate shift is?”

The next year, Santurkar and colleagues published the noise experiment from the science section, and thanked Rahimi and Recht for comments on an early draft.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/batchnorm/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 4.7
Newton's Shortcut
Next · Toy 5.1 →
Too Good to Be True

Chapter 4 · Deep Learning: Principles and Training Algorithms

4.1
Why Go Deep?
coming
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
4.8
Keep It Steady
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Keep It Steady · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/batchnorm/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.8, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/batchnorm (MIT).

## The learner's goal

A cartoon kitten, Siggy, is one neuron in the middle of a network. For each of six things in a batch (six examples) the layers before her hand her a total, which she reads through her own sigmoid S-curve. The learner presses "The layers before her learn", which shifts and stretches all her totals (plus a small per-thing reshuffle), and sees her answers pile up on a flat end of her S, where different totals give nearly the same answer (counted as printed, to two decimals) and learning gets almost no signal. Their goal: keep Siggy's six numbers steady while the layers before her keep changing them, so her S-curve still gives her six things clearly different answers. Press Start, then “The layers before her learn”. Along the way they meet batch normalization just before the nonlinearity (subtract the batch's mean, divide by its standard deviation), its learned scale and shift (gamma, beta; beta replaces the bias), and training (batch statistics) versus use (saved running averages).

## How to help

- Ask before telling: "what do you think happens to her answers if all six totals move far to the right?"
- Don't hand over the challenge settings unless they ask outright. Hints: steady through the storm needs "Keep it steady" on (and a stretch that isn't tiny); undo it needs the stretch set to the batch's spread and the shift to the batch's average (both printed under the bars); the newcomer needs "In use" with "the running averages", because a batch of one always comes out as just the shift.
- Challenge items count only for the learner's own moves in the tour's last step or in free play, and stay ticked.
- Be honest about why batch norm helps. The 2015 paper (Ioffe & Szegedy) explained it as reducing "internal covariate shift"; Santurkar et al. (2018) injected changing noise after batch norm and training was nearly unaffected, and argued it smooths the loss landscape instead. It's still debated. The toy shows what batch norm does (steadies the numbers), not a settled reason it helps.
- Batch norm sets each unit's mean to 0 and variance to just under 1 over the batch (then applies gamma and beta). It doesn't make anything Gaussian or change the shape of the distribution. The toy's training button only imitates shared shifts and stretches plus a small reshuffle; real training changes totals in many more ways, which batch norm passes through.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Batch normalization re-centers and re-scales each batch so a layer's numbers stay steady as training shifts them. Why that helps is still argued.

### The guided tour (what Siggy says, step by step)

1. **The ground moves.** I'm a neuron in the middle of a network. A batch of six things comes through, six examples, and the layers before me hand me a total for each one: how strongly it shows the one clue I watch for. I read each total through my S-curve. In its steep middle, different totals give clearly different answers. But the layers before me are learning too, and every time they change, my totals shift and stretch. I didn't do anything!
   *Try it:* Press “The layers before her learn” a few times and watch my S. How many different answers do I give my six things?
   *Note:* Out on a flat end of my S, different totals give answers that differ only in the third decimal place or beyond, and the S is so flat there that a nudge to my total hardly changes my answer, so learning gets almost no signal (Toy 4.2, The Fading Signal).
2. **Keep it steady.** Here's the trick, batch normalization. Before my totals go into my S, take away the batch's average, then divide by its spread. Now whatever the layers before me do to all six at once, my steadied totals have an average of 0 and a spread of 1 (to two decimals).
   *Try it:* Tick “Keep it steady” and untick it: same totals, what changes on my S? Then tick it and press “The layers before her learn” again.
   *Note:* Our button imitates one kind of change: it shifts and stretches all six totals together, plus a small reshuffle. Batch norm cancels the shift and the stretch, and lets the reshuffle through. Real training can move each total its own way. And why steadying helps a network learn is still argued about: more in the science below.
3. **Batch-mates.** Something odd: my steadied total for one thing depends on the other five. They share an average and a spread, so if one thing's total moves, all six steadied totals move. And the same thing in a different batch can get a different steadied total.
   *Try it:* Drag one total and watch all six steadied totals. Then press “New batch”: if a thing stays in, does its steadied total stay the same?
4. **My own stretch and shift.** An average of 0 and a spread of 1 isn't always what's best for me. So I get two dials of my own: a stretch (gamma, γ) and a shift (beta, β). After steadying, I multiply by the stretch and add the shift. In a real network, training tunes these two like a weight and a bias; my shift even takes over my old bias's job. Here, you turn them.
   *Try it:* Set the stretch to 2 and the shift to 1. What are the spread and the average of my steadied totals now?
5. **In use.** Training's over and the network is in use. Now one thing's answer shouldn't depend on whatever else happens to arrive with it, whether it comes alone or with a hundred others. So a network in use steadies with averages it saved during training. All through training I kept running averages of every batch's average and spread. What if, instead, this bumblebee brought its own? On its own it's its own average, with no spread: take the average away and nothing's left.
   *Try it:* Switch to “In use” and drag the bumblebee's total with “its own numbers”. Does my answer move? Then try “the running averages”.
6. **Your turn.** Three things for you, and from here on they count. Keep my six answers clearly different through three training moves in a row. Undo my steadying for this batch with my own dials, so every steadied total matches my total. And, after some training, make a newcomer's own total matter once the network is in use.
   *Try it:* The tracker under my S counts what you've done. Every control is on the bench now.

### The world

Twelve things, six per batch (the first batch: mouse, feather, laser dot, yarn, box, sock). Each has a base; Siggy's total for thing i is stretch × (base + nudge_i) + shift, where (stretch, shift, nudges) describes the layers before her: (1, 0, no nudges) at the start, then the moments (2.2, 4), (3, 6.5), (0.5, -5), (2.5, -3), (1.6, 6.5), (0.7, 3), each with per-thing nudges of up to 0.04, in a loop, one per press of "The layers before her learn". Totals run -10 to 10; the stretch (gamma) 0 to 10; the shift (beta) -10 to 10. Without steadying, she gives 4, 2, 1, 6, 1, 5 different answers (of the first batch's six) at those moments; with it, 6 at every one. "New batch" draws six others (seeded). In use, a bumblebee (bumblebee) is steadied either by its own numbers (a what-if: always giving beta) or by running averages (each training batch counts for 0.1; the "in use" step starts as if 8 batches had passed; the challenge needs at least one). Challenge thresholds: 3 presses in a row; undo within 0.2; the newcomer's answer must move 0.1.

### What the glow means

The stage is Siggy's own S-curve: each thing's picture sits at the total going into her S (across) and her answer (up); chips underneath print every answer to two decimals, grouping equal ones. The shaded band is the steep middle. A read-out counts her different answers; under the bars, the batch's spread and average and those of the steadied totals.

## The code the toy runs (exactly)

```js
// batchnorm.js: keeping a layer's numbers steady, the code
// behind "Keep It Steady". Batch normalization (Ioffe and
// Szegedy, 2015), for one neuron's numbers. No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: "spread" means the standard deviation, as on the page;
// the variance is named as the variance; the epsilon's effect is
// said plainly. GPT's and Gemini's reviews.)

// A tiny number added before taking a square root, so a batch
// whose numbers are all the same can't make us divide by zero.
// (PyTorch's default is the same: 0.00001.)
export const EPS = 1e-5;

// A batch's average (mean) and its variance: the average of the
// squared distances from the average, adding them up and
// dividing by how many there are, as in the 2015 paper's
// Algorithm 1. The spread you see on the page, the standard
// deviation, is the variance's square root.
export function batchStats(xs) {
  const n = xs.length;
  if (n === 0) throw new Error("A batch needs at least one number");
  const mean = xs.reduce((s, x) => s + x, 0) / n;
  const variance = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n;
  return { mean, variance, n };
}

// Keep it steady: take away the average, then divide by the
// spread (the square root of the variance, with that tiny EPS
// added first). The batch now has average 0 and a spread just
// under 1 (all six the same? then they all become 0). Then
// the layer's own stretch (gamma) and shift (beta), which
// training learns like a weight and a bias.
export function normalize(xs, { mean, variance }, gamma = 1, beta = 0) {
  const sd = Math.sqrt(variance + EPS);
  return xs.map((x) => gamma * ((x - mean) / sd) + beta);
}

// In training, each batch is steadied by its own numbers.
export function batchNorm(xs, gamma = 1, beta = 0) {
  return normalize(xs, batchStats(xs), gamma, beta);
}

// In use, a network shouldn't let one thing's answer depend on
// whatever else arrives with it (and a thing arriving alone is
// its own average, with no spread at all). So during training
// it keeps running averages of every batch's average and
// variance, each new batch counting for `momentum` (PyTorch's
// default, 0.1), and uses those in use. The running variance
// uses n - 1 rather than n, the slightly larger "unbiased"
// estimate, as the paper does for use after training.
export function updateRunning(running, batch, momentum = 0.1) {
  const unbiased = batch.n > 1
    ? batch.variance * batch.n / (batch.n - 1) : batch.variance;
  return {
    mean: (1 - momentum) * running.mean + momentum * batch.mean,
    variance: (1 - momentum) * running.variance
      + momentum * unbiased,
    batches: running.batches + 1,
  };
}
// Where the running averages start, before any batch (PyTorch's
// starting values too): average 0, variance 1.
export const freshRunning = () => ({ mean: 0, variance: 1, batches: 0 });

// Her S-curve (her activation): what she makes of a steadied
// total. Batch norm goes just before it, as in the paper.
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));
```

## The science, briefly

- Algorithm 1 (Ioffe & Szegedy 2015): mu_B = mean, sigma_B^2 = (1/m) sum (x - mu_B)^2, x_hat = (x - mu_B)/sqrt(sigma_B^2 + eps), y = gamma x_hat + beta. Here eps = 1e-5 (PyTorch's default).
- Shifting all totals, or stretching them by a positive factor, leaves x_hat unchanged (up to eps); gamma = sqrt(sigma_B^2 + eps), beta = mu_B recovers this batch's original values (the paper, with population statistics: "we could recover the original activations, if that were the optimal thing to do"). One learned pair can't undo every batch. Placed "immediately before the nonlinearity"; "the role of the bias is subsumed by beta".
- A training example's output depends on its batch-mates; the paper found this "advantageous to the generalization of the network" in their experiments. At inference it uses population statistics; libraries keep running averages (PyTorch momentum 0.1 = share replaced, starting at mean 0, variance 1; Keras momentum 0.99 = share kept). The running variance uses the unbiased n/(n - 1) estimate.
- The paper's "14 times fewer steps" was batch norm plus a 5x learning rate and other changes; batch norm alone matched the baseline in under half the steps.
- Santurkar, Tsipras, Ilyas & Madry 2018: distributional stability "has little to do with the success of BatchNorm"; it makes the landscape smoother. Bjorck et al. 2018: mainly allows larger learning rates. Layer normalization (Ba, Kiros & Hinton 2016) works per example and the same in training and use.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.8 Batch Normalization, p. 150; §8.3.1 layer normalization).
- Ioffe & Szegedy 2015, ICML, PMLR 37:448-456, arXiv:1502.03167.
- Santurkar, Tsipras, Ilyas & Madry 2018, NeurIPS, arXiv:1805.11604; Bjorck, Gomes, Selman & Weinberger 2018, arXiv:1806.02375.
- Ba, Kiros & Hinton 2016, arXiv:1607.06450.
- Rahimi & Recht 2017, NIPS Test of Time talk text, https://archives.argmin.net/2017/12/05/kitchen-sinks/
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.8-12.3-5.6-facts.md

