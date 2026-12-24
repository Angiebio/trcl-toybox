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

Toy 1.5 · Aggarwal §1.3.2

Sharing Out the Certainty

Your goal: find all four of Siggy's moods by turning her toy scores into shares: decisive, dithery, feather fan and torn.

Shares come from softmax, the formula at the end of many networks that choose between several answers. You'll see how scores become shares that add up to 1, what the temperature knob does, and why a share isn't the same as a chance.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

FOUR TOYS
mouse
feather
laser dot
yarn
FOUR MOODS
Decisive
Dithery
Feather fan
Torn
mouse
0.24
feather
0.09
laser dot
0.64
her pick
yarn
0.03
Her attention, shared out

Her pick: the laser dot
temperature 1.0
shares add up to 1.00

Moods
Decisive
Dithery
Feather fan
Torn
0 of 4
Fig. 1. Siggy's toys. Each one glows with its share of her attention, and the bar below shares out one whole between them.

Step 6 of 6 · Siggy says

Your turn: four moods

Now make me feel four ways. Decisive: one toy gets 0.90 or more. Dithery: no toy gets more than 0.30. Feather fan: the feather is my one favorite, with 0.70 or more. Torn: two toys tie for favorite, with between 0.45 and 0.55 each.

Use the scores, the temperature and the +1 and −1 buttons. The tracker under me ticks each mood you find.

Back
Skip to free play
Free play
SIGGY'S TOYS · scores (logits, z) and shares (softmax)
Score · how much it excites her
Share · of her attention
mouse
2.00
0.24
feather
1.00
0.09
laser dot
3.00
0.64
her pick
yarn
0.00
0.03
Temperature
1.0

cold: decisive
hot: dithery

EVERY SCORE AT ONCE

−1 to every score
+1 to every score

Start the tour again

Try this

Find all four of Siggy's moods.

Use her scores, the temperature and the +1 and −1 buttons. Each mood checks itself as you move things, and stays ticked once you've found it. Shares are judged as the page prints them, to two decimals.

Decisive

One toy gets 0.90 or more.

·

Dithery

No toy gets more than 0.30.

·

Feather fan

The feather is her one favorite, with 0.70 or more.

·

Torn

Two toys tie for favorite, with between 0.45 and 0.55 each.

·

0 of 4 moods found so far.

More to try
Make every score the same. What are the shares? Does the temperature matter now?
Set the feather's score to −8. Is its share ever exactly zero? (Look at the shares: softmax never gives anything a share of exactly 0, though the page has to round.)
Find two different ways to make her decisive: one with the scores, one with only the temperature.
At the hottest temperature, can you still tell which toy is her favorite? Does softmax still know?
Playing together: one of you sets the scores, the other guesses the shares before looking.

What just happened

You shared out one whole.

Siggy had a score for each toy, any number at all. Softmax turned those scores into shares: it raised e (about 2.718) to the power of each score, so every share is positive, then divided each by the total, so the shares add up to exactly 1. The biggest score always gets the biggest share, but nobody gets zero.

Only the gaps between scores matter, which is why +1 to every score changed nothing. The temperature divides every score before sharing: low makes the gaps bigger and Siggy decisive, high makes them smaller and Siggy dithery, and her favorite never changes. Doubling every score does exactly what halving the temperature does, which is why a share that looks sure isn't automatically a chance you can bet on.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a toy's score	zi	a raw score, or logit
its share	p = softmax(z / T)	the softmax output (often read as a probability)
her pick	argmax	the predicted class
temperature	T	temperature (T = 1 is plain softmax)
only the gaps matter	softmax(z + c) = softmax(z)	shift invariance

The science below · optional

For the curious: the formula and the sources.

You don't need any of this to play. Open a section if you want the formula or the history.

The formula

For scores z₁ … zK and temperature T:

pi = ezi/T / (ez1/T + … + ezK/T)

Every pi is above 0 and they add up to 1. Adding the same number c to every score multiplies every top and the bottom by ec/T, which cancels: only differences matter. The code subtracts the biggest score first for exactly that reason, so e never has to be raised to a huge number.

With Siggy's starting scores (2, 1, 3, 0 for mouse, feather, laser dot, yarn), the shares at T = 1 are 0.237, 0.087, 0.644, 0.032. Doubled scores, or T = 0.5, give the laser dot 0.865. As T grows the shares head toward 1/K, a quarter each here; as T shrinks toward 0, the favorite's share heads toward 1.

With two options, softmax is the sigmoid from Toy 1.1 in disguise: the share of the first is σ(z₁ − z₂). Bridle called it “a multi-input generalisation of the logistic”.

Soft max, or soft arg max?

Softmax doesn't give you the biggest score. It tells you which one is biggest, softly, as shares. The textbook Deep Learning (Goodfellow, Bengio and Courville) notes the name is a little misleading: “The function is more closely related to the arg max function than the max function.” Bridle, who named it, described it as a smooth version of “the ‘winner-take-all’ operation of picking the maximum value”.

Shares aren't automatically chances

A forecaster is calibrated if, of all the days she says 30% chance of rain, it rains on about 30% of them (A. P. Dawid's definition, 1982). Softmax shares have the shape of probabilities, positive and adding up to 1, but nothing makes them calibrated on their own. In 2017, Chuan Guo and colleagues found that modern deep networks are often overconfident: their top share runs higher, on average, than how often they're right.

Their fix used the knob you've been playing with. After training, pick one temperature that makes the shares match how often the network is right on held-back examples. They called it temperature scaling, and because temperature never changes which answer is on top, it “does not affect the model's accuracy”.

Why “temperature”?

The same exponentiate-and-share rule appears in physics. In 1902 Josiah Willard Gibbs wrote down how a system in equilibrium spreads over its possible states, dividing each state's energy by a number he called the modulus and said had “properties analogous to temperature”. Raise the temperature and high-energy states get a bigger share; lower it and the lowest-energy state takes nearly everything. (The constant k in today's kT was introduced by Max Planck, not Boltzmann.)

The word came into neural networks through physics-inspired models. In 1985, David Ackley, Geoffrey Hinton and Terrence Sejnowski's Boltzmann machine used “a parameter that acts like temperature”, and their first figure draws a sigmoid at temperatures 0.25, 1 and 4. In 2015, Hinton, Oriol Vinyals and Jeff Dean put a temperature on softmax to teach a small network from a big one's softened shares: “Using a higher value for T produces a softer probability distribution over classes.” Chatbots use the same knob when choosing their next word (Toy 12.3).

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Softmax activation function is §1.3.2; multinomial logistic regression (the softmax classifier) §3.3.3.
John S. Bridle, “Training stochastic model recognition algorithms as networks can lead to maximum mutual information estimation of parameters,” Advances in Neural Information Processing Systems 2 (1990): 211–217, NeurIPS proceedings. Where “soft max” is named.
J. Willard Gibbs, Elementary Principles in Statistical Mechanics (Scribner's, 1902), free at Project Gutenberg.
David H. Ackley, Geoffrey E. Hinton and Terrence J. Sejnowski, “A learning algorithm for Boltzmann machines,” Cognitive Science 9 (1985): 147–169, doi:10.1207/s15516709cog0901_7.
Geoffrey Hinton, Oriol Vinyals and Jeff Dean, “Distilling the knowledge in a neural network” (2015), arXiv:1503.02531.
Chuan Guo, Geoff Pleiss, Yu Sun and Kilian Q. Weinberger, “On calibration of modern neural networks,” ICML 2017, PMLR 70:1321–1330.
A. P. Dawid, “The well-calibrated Bayesian,” Journal of the American Statistical Association 77 (1982): 605–610, doi:10.1080/01621459.1982.10477856.
Kenneth E. Train, Discrete Choice Methods with Simulation, 2nd ed. (Cambridge, 2009), ch. 3, free from the author. Luce's choice rule and the logit.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §6.2.2.3, free online.

Peek at the code

Softmax, in 32 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
// softmax.js: turning scores into shares that add up to 1.
// This is the real code the toy runs, shown as it is. No libraries.

// Scores can be any numbers, even negative. Softmax turns them
// into shares: every share is above 0, and together they make 1.
export function softmax(scores, temperature = 1) {
  if (!(temperature > 0)) {
    throw new Error("The temperature has to be above zero");
  }
  // Divide by the temperature first. A low temperature stretches
  // the gaps between scores; a high one squashes them together.
  const scaled = scores.map((s) => s / temperature);

  // Only the gaps between scores matter, so we can take the top
  // score away from all of them. The shares come out the same,
  // and e to a big number can't overflow.
  const top = Math.max(...scaled);
  const powers = scaled.map((s) => Math.exp(s - top));

  // Share out: each power divided by the total of all of them.
  const total = powers.reduce((sum, p) => sum + p, 0);
  return powers.map((p) => p / total);
}

// Which one is the favorite? Every index tied for the top score
// (usually just one).
export function favorites(values) {
  const top = Math.max(...values);
  const out = [];
  values.forEach((v, i) => { if (v === top) out.push(i); });
  return out;
}

Fig. 2. softmax.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1989

A radar lab gave softmax its name.

In a paper for a 1989 conference, John Bridle of Britain's Royal Signals and Radar Establishment, in Great Malvern, wanted a network whose outputs were all positive and added up to 1, like probabilities. He used a formula much older than neural networks, exponentiate each score and divide by the total, and noticed that it keeps the scores in order and works like a smooth version of “winner-take-all”. “For this reason,” he wrote, “we like to refer to it as soft max.”

He was cheerful about what he was building, too: “The resulting ‘network’ may be rather odd, and not very ‘neural’, but this is engineering, not biology.” Thirty-odd years later, his soft max sits at the end of many networks that pick between several answers, including the ones that pick a chatbot's next word.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/softmax/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 1 · An Introduction to Neural Networks

1.1
To Pounce or Not to Pounce
1.2
Siggy's Perceptron
coming
1.3
Why Bias?
coming
1.4
Pick Your Activation
coming
1.5
Sharing Out the Certainty
you're here
1.6
The Ouch Meter
coming
1.7
Layers of Whiskers
coming
1.8
The XOR Heartbreak
coming
1.9
Draw a Digit
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Sharing Out the Certainty · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/softmax/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.5, about 8 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/softmax (MIT).

## The learner's goal

Turn a cartoon kitten's scores for four toys (mouse, feather, laser dot, yarn) into shares of her attention with softmax, and find four "moods" by moving the scores, a temperature slider and +1/−1-to-every-score buttons: Decisive (one toy gets 0.90 or more); Dithery (no toy gets more than 0.30); Feather fan (the feather is her one favorite, with 0.70 or more); Torn (two toys tie for favorite, with between 0.45 and 0.55 each). Along the way they learn that shares add up to 1, only the gaps between scores matter, temperature sharpens or flattens without changing the favorite, and shares aren't automatically calibrated chances.

## How to help

- Ask before telling: "what do you think happens to the other shares if you raise this one?"
- Don't hand over settings for a mood unless they ask outright. There are many ways to each: decisive can come from a big gap or a low temperature; dithery from close scores or a high temperature; torn needs two equal top scores well above the other two.
- Moods are judged on the shares as printed (two decimals). A mood counts only when the learner's own move makes it, in the challenge step or free play, and stays ticked.
- Keep the language careful: say "share", not "chance" or "probability". Shares have the shape of probabilities (positive, adding to 1), but they're only calibrated chances if a model was trained and checked to make them so (Guo et al. 2017 found modern networks often overconfident).
- After all four moods, a cardboard box appears as a fifth option. It takes share from every toy, but the ratio between any two toys stays the same (the independence of irrelevant alternatives).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

Three toys, one kitten: turn scores into shares with softmax, and turn the temperature up and down.

### The guided tour (what Siggy says, step by step)

1. **Four toys, one kitten.** Mouse, feather, laser dot, yarn: I want to chase them all! How much each one excites me is its score. A score can be any number, even below zero, and the biggest score is my favorite.
   *Try it:* Drag a score bar. Can you make the yarn my favorite?
2. **Sharing out.** But I only have one kitten's worth of attention, so it gets shared out. Softmax turns my scores into shares: every toy gets some, a bigger score gets a bigger share, and the shares always add up to exactly 1.
   *Try it:* Raise the yarn's score and watch every other toy's share shrink to make room.
3. **Only the gaps matter.** Here's something odd. Add the same amount to every score and my shares don't change at all. Softmax only cares how far apart the scores are, not how big they are.
   *Try it:* Press “+1 to every score” a few times, then “−1”. Do any shares move?
4. **Hot and cold.** Softmax can take a temperature: it divides every score by it before sharing. Turn it down and I get decisive, my favorite takes nearly everything. Turn it up and I dither, every toy gets a fairer share. The word comes from physics, where the same formula says how likely a system is to be in each of its states, and heat spreads the chances out.
   *Try it:* Slide the temperature down to 0.3, then up to 4. Does my favorite ever change?
5. **Are these chances?** Shares add up to 1, so people often read them as chances: “a 64% chance she chases the laser.” They only mean that if a model was trained and checked to make them so. Here's why I'm wary: doubling every score keeps my favorite and my order the same, but my favorite's share jumps.
   *Try it:* Halve the temperature, from 1.0 to 0.5. That does exactly what doubling every score would.
6. **Your turn: four moods.** Now make me feel four ways. Decisive: one toy gets 0.90 or more. Dithery: no toy gets more than 0.30. Feather fan: the feather is my one favorite, with 0.70 or more. Torn: two toys tie for favorite, with between 0.45 and 0.55 each.
   *Try it:* Use the scores, the temperature and the +1 and −1 buttons. The tracker under me ticks each mood you find.

### The world

Scores run from -8 to 8 in steps of 0.25; temperature from 0.2 to 5 in steps of 0.1. Every tour step starts at scores mouse 2, feather 1, laser dot 3, yarn 0 and temperature 1, which give shares mouse 0.237, feather 0.087, laser dot 0.644, yarn 0.032. The +1/−1 buttons shift every score at once (and refuse to push one off the end of its bar).

### What the glow means

Each toy on the stage glows warm in proportion to its share, with the share printed under it; a split bar shares one whole between the toys; "her pick" marks the favorite (or "tied"). The mood tracker under the stage ticks moods found.

## The code the toy runs (exactly)

```js
// softmax.js: turning scores into shares that add up to 1.
// This is the real code the toy runs, shown as it is. No libraries.

// Scores can be any numbers, even negative. Softmax turns them
// into shares: every share is above 0, and together they make 1.
export function softmax(scores, temperature = 1) {
  if (!(temperature > 0)) {
    throw new Error("The temperature has to be above zero");
  }
  // Divide by the temperature first. A low temperature stretches
  // the gaps between scores; a high one squashes them together.
  const scaled = scores.map((s) => s / temperature);

  // Only the gaps between scores matter, so we can take the top
  // score away from all of them. The shares come out the same,
  // and e to a big number can't overflow.
  const top = Math.max(...scaled);
  const powers = scaled.map((s) => Math.exp(s - top));

  // Share out: each power divided by the total of all of them.
  const total = powers.reduce((sum, p) => sum + p, 0);
  return powers.map((p) => p / total);
}

// Which one is the favorite? Every index tied for the top score
// (usually just one).
export function favorites(values) {
  const top = Math.max(...values);
  const out = [];
  values.forEach((v, i) => { if (v === top) out.push(i); });
  return out;
}
```

## The science, briefly

- softmax(z)_i = e^(z_i/T) / Σ_j e^(z_j/T). Shares are positive and sum to 1; softmax(z + c) = softmax(z); softmax(2z, T) = softmax(z, T/2).
- T → ∞ gives equal shares 1/K; T → 0 gives the top score all of it. Temperature never changes which option is on top.
- With two options, softmax is the sigmoid of the difference: share₁ = σ(z₁ − z₂).
- Named "soft max" by John Bridle (NIPS 2, 1989 conference, 1990 proceedings): a differentiable generalisation of winner-take-all. Goodfellow et al. note it's closer to a soft arg max.
- The exponentiate-and-normalize rule is older: Gibbs (1902) wrote it for statistical mechanics with a modulus 'analogous to temperature'; Luce (1959) derived the same choice rule from independence of irrelevant alternatives.
- Temperature in neural nets: Ackley, Hinton & Sejnowski 1985 (Boltzmann machines); Hinton, Vinyals & Dean 2015 (distillation). Temperature scaling for calibration: Guo et al. 2017.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.3.2 softmax activation function, §3.3.3 multinomial logistic regression).
- Bridle 1990, NIPS 2: 211–217, https://proceedings.neurips.cc/paper/1989/hash/0336dcbab05b9d5ad24f4333c7658a0e-Abstract.html
- Gibbs 1902, Elementary Principles in Statistical Mechanics, https://www.gutenberg.org/ebooks/50992
- Ackley, Hinton & Sejnowski 1985, doi:10.1207/s15516709cog0901_7; Hinton, Vinyals & Dean 2015, arXiv:1503.02531.
- Guo, Pleiss, Sun & Weinberger 2017, PMLR 70:1321–1330; Dawid 1982, doi:10.1080/01621459.1982.10477856.
- Train 2009, Discrete Choice Methods with Simulation, ch. 3 (Luce and the logit).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.4-1.5-1.6-facts.md

