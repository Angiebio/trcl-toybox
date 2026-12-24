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

Toy 4.8 · Aggarwal §4.8

Keep It Steady

Your goal: keep Siggy's six numbers steady while the layers before her keep changing them, so the next neuron can always tell her six things apart. Start by pressing “The layers before her learn”.

The fix is called batch normalization. You'll re-center and re-scale each batch, give the layer its own stretch and shift, see why it has to work differently once a network is in use, and meet an honest argument about why it helps at all.

Start
Playing together? One of you presses “The layers before her learn”; the other predicts how many things the next neuron can still tell apart.

NOT THIS
piled up on a flat end
THIS
spread along the steep middle
−10
0
10
1
what she passes on →
flat
flat
steep middle

The next neuron tells apart 6 of 6
its answers 0.40 to 0.79
training step 0

Try this
steady ×3
undo it
one at a time
0 of 3
Fig. 1. The next neuron's S-curve. Each picture sits at the number Siggy passes on for that thing (across) and the next neuron's answer (up). In the shaded steep middle, different numbers get different answers; out on the flat ends, they all get nearly the same one.

Step 6 of 6 · Siggy says

Your turn

Three things for you, and from here on they count. Keep the next neuron telling all six apart through three training moves in a row. Undo my steadying with my own dials, so every number I pass on matches my total. And make one newcomer's total matter, once the network is in use.

The tracker under the S counts what you've done. Every control is on the bench now.

Back
Free play
SIGGY'S BATCH · her totals in, what she passes on out
Her total · what the layers before make of it
Passed on · to the next neuron
mouse
1.10
1.10
feather
0.80
0.80
laser dot
1.30
1.30
yarn
0.20
0.20
box
−0.40
−0.40
sock
0.50
0.50

This batch: average 0.58, spread 0.57
Passed on: average 0.58, spread 0.57

TRAINING · the layers before her keep learning

The layers before her learn
New batch

KEEP IT STEADY · batch normalization
Keep it steady: take away the batch's average, divide by its spread
HER OWN DIALS · learned in a real network (gamma, beta)
Stretch (γ)
1.0
Shift (β)
0.0

After steadying, each number is multiplied by the stretch and then the shift is added.

TRAINING OR IN USE · a batch of six, or one thing at a time
Training
In use

Running averages: average 0.00, spread 1.00, from 0 batches (each new batch counts for a tenth).

Start the tour again

Try this

Steady, undone, and one at a time.

Three things to do with the controls next to Siggy. They count from the tour's last step on, or in free play, and stay ticked once done.

1

Steady through the storm

Press “The layers before her learn” 3 times in a row, and after every press the next neuron must tell all six things apart. (Two things with exactly the same total can never be told apart, so they count as one.)

·

2

Undo it

With “keep it steady” on, set her stretch and shift so every number she passes on is within 0.2 of her total. The batch's average and spread are printed under the bars.

·

3

Make one newcomer count

In use, with the bumblebee arriving on its own, drag its total so the next neuron's answer moves by 0.10 or more.

·

0 of 3 done.

More to try
Turn the stretch down to 0. What does every thing get? Can the next neuron tell anything apart?
With steadying on, drag one total far from the others. What happens to the other five numbers she passes on?
Press “The layers before her learn” a few times, then switch straight to “In use” with the running averages. Have they caught up with where her totals are now?
Find a thing that stays in after “New batch”. Did its steady number change, even though its total didn't?
Playing together: one of you sets a stretch and shift; the other guesses the average and spread of what she passes on before looking.

What just happened

You kept a layer on level ground.

Siggy's totals depended on the layers before her, and every time they learned, her numbers moved. Sometimes they all landed on a flat end of the next neuron's S, where it gave them the same answer and couldn't tell her things apart. Batch normalization took each batch's average away and divided by its spread, so whatever the layers before did, she passed on numbers with average 0 and spread 1.

Then her own stretch and shift (γ and β) let her pick any average and spread she liked, even her original totals: steadying never takes anything away that training can't put back. And because the numbers she passes on depend on the batch, a network in use can't steady a thing that arrives alone by itself. It uses averages kept during training instead.

Why does this help a network learn? The people who introduced it in 2015 said it stops each layer from chasing a moving target. That explanation has been challenged, and the question is still open. What isn't in doubt is that it often makes deep networks train faster and more reliably.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
her total for a thing	xi	a unit's pre-activation for example i
a batch	B = {x₁ … xm}	a mini-batch
the batch's average, spread	μB, σB	mini-batch mean and standard deviation
keep it steady	x̂ = (x − μB) / √(σB² + ε)	normalization
her stretch and shift	y = γx̂ + β	learned scale and shift
running averages	E[x], Var[x]	moving (population) statistics, used at inference
the layers before her learn		the change the 2015 paper called internal covariate shift

The science below · optional

For the curious: the formula, the argument, the sources.

You don't need any of this to play. Open a section if you want the formula or the history.

The formula

For one unit's values over a mini-batch x₁ … xm, Ioffe and Szegedy's Algorithm 1 is:

μB = (1/m) Σ xi    σB² = (1/m) Σ (xi − μB)²
x̂i = (xi − μB) / √(σB² + ε)    yi = γx̂i + β

ε is a tiny constant (here, as in PyTorch, 0.00001) so a batch with no spread can't divide by zero. Each unit in a layer is steadied on its own, with its own γ and β, learned by gradient descent like any weight. It only fixes the average and the spread: the shape of the numbers' spread (bunched, lopsided, two clumps) stays as it was. It doesn't make anything bell-shaped.

Shifting every total by the same amount, or stretching them all by the same positive amount, leaves x̂ exactly where it was. That's why the numbers she passed on stood still while the layers before her learned. (A stretch by a negative amount would flip them; none of the toy's training moves do that.) And setting γ = √(σB² + ε) and β = μB gives back the original totals: the paper's own words are that “we could recover the original activations, if that were the optimal thing to do.”

With the first batch, the next neuron could tell apart 3, 2, 1, 6, 1, 4 of the six things at the toy's 6 training moments without steadying, and 6 of 6 at every one with it.

Why does it help? An honest argument

Sergey Ioffe and Christian Szegedy introduced batch normalization in 2015. They named the problem they were solving “internal covariate shift”: “the change in the distribution of network activations due to the change in network parameters during training”. That's what you saw when the layers before Siggy learned. Their idea was that a layer learns more easily if the numbers coming into it stop moving around. It worked: one of their image networks matched the old accuracy in less than half the training steps. (The often-quoted “14 times fewer steps” came from batch norm together with a five times larger learning rate and several other changes.) They also noted it lets networks use S-shaped units without getting stuck on the flat ends.

In 2018, Shibani Santurkar, Dimitris Tsipras, Andrew Ilyas and Aleksander Mądry tested that explanation. They added random noise right after each batch norm layer, noise that changed at every step, so the numbers moved around even more than without batch norm. Training went almost exactly as well. They concluded that the steadiness of the numbers “has little to do with the success of BatchNorm”, and argued that it helps by making the loss landscape smoother, so each step downhill is more predictable and bigger steps are safe. Another 2018 study (Bjorck and colleagues) found it mainly lets networks train with larger learning rates.

So: it works, very widely, and the first explanation of why is in doubt. The newer explanations are well supported for the networks they tested, and still being studied. That's a normal, healthy state for a young science. It's also why this toy shows what batch norm does (keeps the numbers steady) and doesn't promise that steadiness is the reason it helps.

Training versus use

During training, each batch is steadied by its own average and spread. That means a thing's steady number depends on its batch-mates, as you saw. The 2015 paper says the training network is “no longer producing deterministic values for a given training example”, and found that this small randomness helped the network do well on new examples, so much that dropout (Toy 5.5) could often be removed or turned down.

In use, the paper wants “the output to depend only on the input, deterministically”, so it switches to the population's statistics instead of the batch's. Libraries keep running averages during training. PyTorch counts each new batch as a tenth (its “momentum”, 0.1) and starts at average 0 and spread 1, as this toy does; Keras's momentum of 0.99 means the same kind of thing the other way round, the share of the old value kept. Forgetting to switch a network into use mode (PyTorch's model.eval()) is a classic bug: it keeps steadying by whatever batch it's handed. When batches are tiny, or every item in a batch is alike, batch norm works less well; that's one reason for its cousin layer normalization, which steadies across one example's units instead and works the same in training and use.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Batch normalization is §4.8 (p. 150); layer normalization §8.3.1 (p. 281).
Sergey Ioffe and Christian Szegedy, “Batch normalization: accelerating deep network training by reducing internal covariate shift,” ICML 2015, PMLR 37:448–456; arXiv:1502.03167.
Shibani Santurkar, Dimitris Tsipras, Andrew Ilyas and Aleksander Mądry, “How does batch normalization help optimization?” NeurIPS 2018, arXiv:1805.11604.
Johan Bjorck, Carla Gomes, Bart Selman and Kilian Q. Weinberger, “Understanding batch normalization,” NeurIPS 2018, arXiv:1806.02375.
Jimmy Lei Ba, Jamie Ryan Kiros and Geoffrey E. Hinton, “Layer normalization” (2016), arXiv:1607.06450.
Ali Rahimi and Ben Recht, “Reflections on random kitchen sinks” (the text of their NIPS 2017 Test of Time talk), arg min blog.
PyTorch, torch.nn.BatchNorm1d; Keras, BatchNormalization.

Peek at the code

Batch norm, in 58 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// batchnorm.js: keeping a layer's numbers steady, the code
// behind "Keep It Steady". Batch normalization (Ioffe and
// Szegedy, 2015), for one neuron's numbers. No libraries.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)

// A tiny number added before taking a square root, so a batch
// whose numbers are all the same can't make us divide by zero.
// (PyTorch's default is the same: 0.00001.)
export const EPS = 1e-5;

// A batch's average and spread. The spread here is the variance
// (the average squared distance from the average), divided by
// how many there are, as in the 2015 paper's Algorithm 1.
export function batchStats(xs) {
  const n = xs.length;
  if (n === 0) throw new Error("A batch needs at least one number");
  const mean = xs.reduce((s, x) => s + x, 0) / n;
  const variance = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n;
  return { mean, variance, n };
}

// Keep it steady: take away the average, divide by the spread's
// square root (the standard deviation), so the batch now has
// average 0 and spread 1. Then the layer's own stretch (gamma)
// and shift (beta), which training learns like any weight.
export function normalize(xs, { mean, variance }, gamma = 1, beta = 0) {
  const sd = Math.sqrt(variance + EPS);
  return xs.map((x) => gamma * ((x - mean) / sd) + beta);
}

// In training, each batch is steadied by its own numbers.
export function batchNorm(xs, gamma = 1, beta = 0) {
  return normalize(xs, batchStats(xs), gamma, beta);
}

// But when the network is in use, things often come one at a
// time, and a batch of one has no spread to speak of. So during
// training it keeps running averages of every batch's average
// and spread, each new batch counting for `momentum` (PyTorch's
// default, 0.1). The running spread uses n - 1 rather than n,
// the slightly larger "unbiased" estimate, as the paper does
// for use after training.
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
// starting values too): average 0, spread 1.
export const freshRunning = () => ({ mean: 0, variance: 1, batches: 0 });

// The next neuron reads what it gets through an S-curve.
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

That's the newest toy
Back to all toys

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

A cartoon kitten, Siggy, is one neuron in the middle of a network. She gives each of six things in a batch a number (her total); the next neuron reads her numbers through a sigmoid. The learner presses "The layers before her learn", which shifts and stretches all her totals (as training changes earlier layers), and sees the next neuron lose the ability to tell her things apart when the numbers pile up on a flat end of its S. Their goal: keep Siggy's six numbers steady while the layers before her keep changing them, so the next neuron can always tell her six things apart. Start by pressing “The layers before her learn”. Along the way they meet batch normalization (subtract the batch's mean, divide by its standard deviation), its learned scale and shift (gamma, beta), and the difference between training (batch statistics) and use (running averages).

## How to help

- Ask before telling: "what do you think happens to the next neuron's answers if all six totals move far to the right?"
- Don't hand over the challenge settings unless they ask outright. Hints: steady through the storm needs "Keep it steady" on (and a stretch that isn't tiny); undo it needs the stretch set to the batch's spread and the shift to the batch's average (both printed under the bars); the newcomer needs "In use" with "the running averages", because a batch of one always comes out as just the shift.
- Challenge items count only for the learner's own moves in the tour's last step or in free play, and stay ticked.
- Be honest about why batch norm helps. The 2015 paper (Ioffe & Szegedy) explained it as reducing "internal covariate shift"; Santurkar et al. (2018) injected changing noise after batch norm and training was nearly unaffected, and argued it smooths the loss landscape instead. It's still debated. The toy shows what batch norm does (steadies the numbers), not a settled reason it helps.
- Batch norm sets each unit's mean to 0 and variance to 1 over the batch (then applies gamma and beta). It doesn't make anything Gaussian or change the shape of the distribution.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Batch normalization keeps each layer's numbers in a comfortable range as training shifts them.

### The guided tour (what Siggy says, step by step)

1. **The ground moves.** I'm a neuron in the middle of a network. Six things come through in a batch, and I give each one a number, my total. The next neuron reads my totals through its S-curve: in the steep middle, different totals get different answers. But the layers before me are learning too, and every time they change, my totals shift and stretch. I didn't do anything!
   *Try it:* Press “The layers before her learn” a few times and watch the S. How many of my six things can the next neuron tell apart?
2. **Keep it steady.** Here's the trick, batch normalization. Before I pass my totals on, take away the batch's average, then divide by its spread. Now whatever the layers before me do, the six numbers I pass on have an average of 0 and a spread of 1.
   *Try it:* Tick “Keep it steady”, then press “The layers before her learn” again. Do the numbers I pass on move?
   *Note:* The 2015 paper that introduced this said it helps because each layer stops chasing a moving target. In 2018 another team shook the numbers up again on purpose, right after the steadying, and training went almost as well. Why it helps is still argued about: more in the science below.
3. **Batch-mates.** Something odd: the number I pass on for one thing depends on the other five. They share an average and a spread, so if one thing's total moves, all six steady numbers move. And the same thing in a different batch can get a different steady number.
   *Try it:* Drag one total and watch all six numbers I pass on. Then press “New batch”: if a thing stays in, does its steady number stay the same?
4. **My own stretch and shift.** An average of 0 and a spread of 1 isn't always what the next neuron needs. So I get two dials of my own: a stretch (gamma, γ) and a shift (beta, β). After steadying, I multiply by the stretch and add the shift. In a real network, training tunes these two like any other weight. Here, you do.
   *Try it:* Set the stretch to 2 and the shift to 1. What are the average and spread of the numbers I pass on now?
5. **One at a time.** Training's over and the network is in use. Now things often come one at a time, like this bumblebee. A batch of one is its own average and has no spread: take the average away and nothing's left, so every thing would get the same number, just my shift. That's why, all through training, I kept running averages of every batch's average and spread.
   *Try it:* Switch to “In use” and drag the bumblebee's total with “this one alone”. Does the next neuron's answer move? Then try “the running averages”.
6. **Your turn.** Three things for you, and from here on they count. Keep the next neuron telling all six apart through three training moves in a row. Undo my steadying with my own dials, so every number I pass on matches my total. And make one newcomer's total matter, once the network is in use.
   *Try it:* The tracker under the S counts what you've done. Every control is on the bench now.

### The world

Twelve things, six per batch (the first batch: mouse, feather, laser dot, yarn, box, sock). Each has a base; Siggy's total is stretch × base + shift, where (stretch, shift) describes the layers before her: (1, 0) at the start, then the moments (2.2, 4), (3, 5.5), (0.5, -5), (2.5, -3), (1.6, 6.5), (0.7, 3), in a loop, one per press of "The layers before her learn". Totals run -10 to 10; the stretch (gamma) 0 to 8; the shift (beta) -10 to 10. Without steadying, the next neuron can tell apart 3, 2, 1, 6, 1, 4 of the first batch's six things at those moments; with it, 6 of 6 at every one. "New batch" draws six others (seeded). In use, a bumblebee (bumblebee) arrives alone, steadied either by itself (always giving beta) or by running averages (each training batch counts for 0.1; the "one at a time" step starts as if 8 batches had passed). Challenge thresholds: 3 presses in a row; undo within 0.2; the newcomer's answer must move 0.1.

### What the glow means

The stage is the next neuron's S-curve: each thing's picture sits at the number Siggy passes on (across) and the next neuron's answer (up). The shaded band is the steep middle. A read-out says how many different answers the next neuron gives (printed to two decimals); under the bars, the batch's average and spread and those of what she passes on.

## The code the toy runs (exactly)

```js
// batchnorm.js: keeping a layer's numbers steady, the code
// behind "Keep It Steady". Batch normalization (Ioffe and
// Szegedy, 2015), for one neuron's numbers. No libraries.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)

// A tiny number added before taking a square root, so a batch
// whose numbers are all the same can't make us divide by zero.
// (PyTorch's default is the same: 0.00001.)
export const EPS = 1e-5;

// A batch's average and spread. The spread here is the variance
// (the average squared distance from the average), divided by
// how many there are, as in the 2015 paper's Algorithm 1.
export function batchStats(xs) {
  const n = xs.length;
  if (n === 0) throw new Error("A batch needs at least one number");
  const mean = xs.reduce((s, x) => s + x, 0) / n;
  const variance = xs.reduce((s, x) => s + (x - mean) ** 2, 0) / n;
  return { mean, variance, n };
}

// Keep it steady: take away the average, divide by the spread's
// square root (the standard deviation), so the batch now has
// average 0 and spread 1. Then the layer's own stretch (gamma)
// and shift (beta), which training learns like any weight.
export function normalize(xs, { mean, variance }, gamma = 1, beta = 0) {
  const sd = Math.sqrt(variance + EPS);
  return xs.map((x) => gamma * ((x - mean) / sd) + beta);
}

// In training, each batch is steadied by its own numbers.
export function batchNorm(xs, gamma = 1, beta = 0) {
  return normalize(xs, batchStats(xs), gamma, beta);
}

// But when the network is in use, things often come one at a
// time, and a batch of one has no spread to speak of. So during
// training it keeps running averages of every batch's average
// and spread, each new batch counting for `momentum` (PyTorch's
// default, 0.1). The running spread uses n - 1 rather than n,
// the slightly larger "unbiased" estimate, as the paper does
// for use after training.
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
// starting values too): average 0, spread 1.
export const freshRunning = () => ({ mean: 0, variance: 1, batches: 0 });

// The next neuron reads what it gets through an S-curve.
export const sigmoid = (z) => 1 / (1 + Math.exp(-z));
```

## The science, briefly

- Algorithm 1 (Ioffe & Szegedy 2015): mu_B = mean, sigma_B^2 = (1/m) sum (x - mu_B)^2, x_hat = (x - mu_B)/sqrt(sigma_B^2 + eps), y = gamma x_hat + beta. Here eps = 1e-5 (PyTorch's default).
- Shifting all totals, or stretching them by a positive factor, leaves x_hat unchanged; gamma = sqrt(sigma_B^2 + eps), beta = mu_B recovers the original values (the paper: "we could recover the original activations, if that were the optimal thing to do").
- A training example's output depends on its batch-mates; the paper found this helped generalization. At inference it uses population statistics; libraries keep running averages (PyTorch momentum 0.1 = share replaced, starting at mean 0, variance 1; Keras momentum 0.99 = share kept). The running variance uses the unbiased n/(n - 1) estimate.
- The paper's "14 times fewer steps" was batch norm plus a 5x learning rate and other changes; batch norm alone matched the baseline in under half the steps.
- Santurkar, Tsipras, Ilyas & Madry 2018: distributional stability "has little to do with the success of BatchNorm"; it makes the landscape smoother. Bjorck et al. 2018: mainly allows larger learning rates. Layer normalization (Ba, Kiros & Hinton 2016) works per example and the same in training and use.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.8 Batch Normalization, p. 150; §8.3.1 layer normalization).
- Ioffe & Szegedy 2015, ICML, PMLR 37:448-456, arXiv:1502.03167.
- Santurkar, Tsipras, Ilyas & Madry 2018, NeurIPS, arXiv:1805.11604; Bjorck, Gomes, Selman & Weinberger 2018, arXiv:1806.02375.
- Ba, Kiros & Hinton 2016, arXiv:1607.06450.
- Rahimi & Recht 2017, NIPS Test of Time talk text, https://archives.argmin.net/2017/12/05/kitchen-sinks/
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.8-12.3-5.6-facts.md

