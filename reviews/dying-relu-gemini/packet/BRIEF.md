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

Toy 4.4 · about 10 minutes · Aggarwal §4.4.1–4.4.2

Dying ReLUs

Your goal: knock Siggy's purr helper off its ramp with one giant step, see why more practice can't bring it back, then get it back on the ramp two different ways.

Siggy's purr helper answers 0 for any total below zero, and down there nothing gets back to teach it. If every example lands below zero, the helper stops learning. You'll see how that happens, why more practice doesn't fix it, and what does.

Start
Playing together? One of you picks the giant learning rate; the other predicts how many laps it will knock off the ramp.

In the textbook: ReLU · the “dying ReLU” · leaky ReLU

KEEP IT ON THE RAMP

Laps on the ramp teach it. Laps on the flat side don't.

IF ALL FALL OFF

Wake it two ways.

On the bench
The helper's ramp

−1
0
1
2
0
1
2
the helper's total →
its answer

practice laps on the ramp 0 of 5
·
ouch 0.0752
·
steps 0
Every lap is on the flat side: no blame reaches the helper.

Fig. 1. The helper's shape. Across: its total for a lap (pull × warmth + mood). Up: its answer. Each dot is one lap at its total: filled orange where blame gets through, hollow where the slope is exactly 0 and nothing gets back to the helper. With plain ReLU that's the flat side, shaded green. With a leak the left side slopes a little, so its dots stay filled even below zero.

Step 6 of 7 · Siggy says

Leave the door ajar

There's another way back. A leaky ReLU lets a little through below zero: a slope of 0.1 here (the 2013 paper that named it used 0.01). Then every lap on the flat side still sends back a trickle of blame, and my helper can learn its way back to the ramp.

Switch to Leaky 0.1 and train. Then press “Start over”, switch to Leaky 0.01 and train again. Which one gets a lap back on the ramp sooner?

Watch the numbers start to move before any dot crosses zero; the bench counts the steps until the first practice lap is back on the ramp. A leak isn't a guaranteed fix, either: when it was introduced it did about as well as plain ReLU, not better (Toy 1.4 has that story).

Back
Skip to free play
Next
LEARN · every number steps against its blame
Learning rate
0.5

Take one step
Train 100 steps
Start over

0
0.4
0.8
1.2
1.6
0
1
2
warmth of the lap →
purr
her guess
Fig. 2. Siggy's purr. Across: how warm the lap is. Up: how loudly she purrs. Purple dots are the five practice laps; orange dots are laps you've added. The orange line is her guess. The orange band is where a new lap would land on the helper's ramp. Drag along the graph to move the marker: it's a lap you could add.
THE HELPER'S SHAPE · below zero
ReLU
Leaky 0.1
Leaky 0.01

ReLU answers 0 below zero. Leaky lets a little through: its total times 0.1, or times 0.01.

THE NUMBERS · and their blame right now, averaged over the laps
number	now	blame
helper's pull (w)	0.724	0 exactly
helper's mood (b)	−0.840	0 exactly
Siggy's pull from it (v)	0.724	0 exactly
Siggy's own mood (c)	0.360	0 exactly

Start the tour again

Try this

Knock it out, then wake it twice.

The tour's last step gives you a fresh helper with different numbers. Find a learning rate big enough to push every practice lap off the ramp in a single step. Then wake it up two ways: with the plain ramp, by adding a lap whose total lands on the ramp and training; and with a leak, by switching the shape and training. The tracker under the ramp ticks each part.

Take me to the challenge

0 of 3 parts done so far.

More to try
What's the smallest learning rate that knocks the fresh helper out in one step? Is there a rate that knocks it out with no orange band left on the graph?
Knock it out, then add a lap that's warm but just outside the orange band. What does the helper do?
Train a live helper at a learning rate of 2, then 3. Does it ever knock itself out over many steps, not just one?
With Leaky 0.1, push the learning rate up and take a giant step. Is the helper “dead”? What does its blame say?
Playing together? One of you adds a lap; the other has to say, before training, whether it will wake the helper.

What just happened

A helper went quiet, and woke up.

A ReLU helper passes its total on when it's above zero and answers 0 below. Learning works backward through its slope, which is 1 on the ramp and 0 on the flat side, so only the laps whose totals land on the ramp can teach it. Some laps on the flat side is normal: for the cold laps the helper adds nothing, and Siggy's guess is then just her own mood, which training brings to about 0.

One giant step pushed every practice lap onto the flat side. Then the blame on the helper's pull, its mood and Siggy's pull from it was exactly 0, every step, so more training changed nothing but Siggy's own mood. That's a dead ReLU. It came back when something moved its totals onto the ramp (a warmer lap), or when the flat side stopped being flat (a leak). Smaller steps make it less likely to happen in the first place, though they can't wake a helper that's already dead.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the helper's shape	max(0, z)	ReLU, the rectified linear unit
the ramp / the flat side	z > 0 / z ≤ 0	the active / inactive region
blame through the helper	δ · f′(z)	the gradient through the activation
every lap on the flat side	z ≤ 0 for all examples	a dead (dying) ReLU
a leak	f(z) = αz for z < 0	leaky ReLU (slope α)
the giant step	a large η	too high a learning rate
the orange band	wx + b > 0	(where a new input would make the unit active)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

Why the blame is exactly zero

For each lap, the helper's total is z = w·warmth + b and its answer is a = max(0, z); Siggy's purr is v·a + c. With the ouch averaged over the laps, the blames are averages of each lap's share:

∂L/∂w = avg( miss · v · f′(z) · warmth )
∂L/∂b = avg( miss · v · f′(z) )
∂L/∂v = avg( miss · a )    ∂L/∂c = avg( miss )

On ReLU's flat side f′(z) = 0 and a = 0. When every lap is there, every term in the first three averages is 0: not small, zero. Only Siggy's own mood, c, still learns; at the usual rate of 0.5 each step closes half the gap to the average purr, 0.36, and then it stops. (Near a rate of 2 that update swings back and forth, and above 2 it runs away.) Ian Goodfellow, Yoshua Bengio and Aaron Courville put the general point this way: rectified linear units “cannot learn via gradient-based methods on examples for which their activation is zero.” (Exactly at zero the slope isn't defined; this toy calls it 0 there, as most code does.)

“Dead” means zero for every training example. Zero for some is normal and useful: Xavier Glorot, Antoine Bordes and Yoshua Bengio reported that right after a uniform random start, “around 50% of hidden units continuous output values are real zeros.”

Can a dead ReLU come back?

It depends on whether anything can move its totals. Here, plain gradient descent on the same five laps leaves it dead for good: its own numbers get no blame, and its input, the warmth, never changes. Course notes often say a dead unit dies “irreversibly” or “permanently”, and that's the case they mean.

But a unit's totals depend on its inputs too. One preprint puts the condition plainly: “Once dead, gradients are zero making recovery possible only if inputs change distribution” (Arnekvist and colleagues, 2020). A new kind of example can do that, as the warm lap did. In a deeper network a unit's inputs are other units' answers, which keep changing while those units learn through other paths; our tests include a two-layer example where a dead unit comes back that way. We didn't find a published measurement of how often that happens in practice, and in one study of reinforcement-learning agents, units that went quiet mostly stayed quiet.

In a simple chain of layers, a layer that's silent for every example blocks the blame for everything below it, and the network's answer is stuck as a constant. Lu Lu and colleagues proved that a deep enough, narrow ReLU network started at random is likely to be born that way. Designs that give the signal another way around don't work the same way.

Causes, and the usual fixes

The usual cause named in course notes is a learning rate that's too high, or one large update knocking a unit's numbers into a place where it never turns on; unlucky starts and great depth can do it too. Gentler steps are the first fix.

Leaky ReLU keeps a small slope below zero, so a unit on the flat side still gets a trickle of blame. Andrew Maas, Awni Hannun and Andrew Ng named it in 2013 with a slope of 0.01; libraries differ on the default; and in their speech recognizer it performed about the same as plain ReLU, though it trained slightly faster. In 2015 Kaiming He and colleagues let the network learn the slope itself (PReLU). Some people start ReLU units with a small positive mood so they begin on the ramp; the evidence that this helps is mixed.

Our leak of 0.1 is bigger than most, so you can see it. With 0.01 the trickle is ten times smaller, and getting a lap back onto the ramp took 492 steps here instead of 51.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Activation choice for deep networks is §4.4.1; “Dying Neurons and ‘Brain Damage’” is §4.4.2, with leaky ReLU at §4.4.2.1. (The 1st edition numbers these differently.)
Andrew L. Maas, Awni Y. Hannun and Andrew Y. Ng, “Rectifier nonlinearities improve neural network acoustic models” (2013), PDF.
Xavier Glorot, Antoine Bordes and Yoshua Bengio, “Deep sparse rectifier neural networks,” AISTATS 2011, PMLR 15:315–323.
Lu Lu, Yeonjong Shin, Yanhui Su and George Em Karniadakis, “Dying ReLU and initialization: theory and numerical examples,” Communications in Computational Physics 28 (2020): 1671–1706, doi:10.4208/cicp.OA-2020-0165.
Isac Arnekvist, J. Frederico Carvalho, Danica Kragic and Johannes A. Stork, “The effect of target normalization and momentum on dying ReLU” (2020), arXiv:2005.06195, a preprint.
Ghada Sokar, Rishabh Agarwal, Pablo Samuel Castro and Utku Evci, “The dormant neuron phenomenon in deep reinforcement learning,” ICML 2023, arXiv:2302.12902.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §6.3.1, rectified linear units.
Stanford CS231n course notes, “Commonly used activation functions”.

Peek at the code

The helper, its blame and its steps, in 58 lines.

This is the exact code the toy runs, with no machine-learning library: shape and slope are ReLU and its leaky cousins, blame walks each lap's miss back through the helper's slope, and step moves every number a little against its blame. You don't need it to play.

Show the code
// purr.js: one helper with a ramp, learning how loudly Siggy
// purrs on a lap. This is the real code the toy runs, shown
// as it is. No libraries.

// The helper's shape. ReLU: below zero it answers 0. Leaky:
// below zero a little leaks through (leak = 0.1 or 0.01).
export const shape = (leak) => (z) => (z > 0 ? z : leak * z);
// The slope: how much the answer moves per nudge of the
// total. 0 on ReLU's flat side, so no blame gets through.
export const slope = (leak) => (z) => (z > 0 ? 1 : leak);

// The network: warmth → helper → Siggy's purr.
//   total = pull × warmth + mood         (the helper, w and b)
//   purr  = Siggy's pull × answer + her mood    (v and c)
export function run(p, laps, leak) {
  const f = shape(leak);
  return laps.map(({ warmth }) => {
    const total = p.w * warmth + p.b;
    const answer = f(total);
    return { total, answer, purr: p.v * answer + p.c };
  });
}

// The ouch: half each lap's squared miss, averaged over the
// laps. Blame: how far the ouch moves per nudge of each
// number (backprop, as in Toy 2.2).
export function blame(p, laps, leak) {
  const m = slope(leak), n = laps.length;
  const g = { w: 0, b: 0, v: 0, c: 0 };
  let ouch = 0;
  run(p, laps, leak).forEach((r, k) => {
    const miss = r.purr - laps[k].purr;
    ouch += (0.5 * miss * miss) / n;
    g.c += miss / n;
    g.v += (miss * r.answer) / n;
    // back through the helper: times its slope there.
    // On the flat side that's 0, and this lap sends nothing.
    const atTotal = (miss * p.v * m(r.total)) / n;
    g.w += atTotal * laps[k].warmth;
    g.b += atTotal;
  });
  return { ouch, g };
}

// One step: every number moves a little against its blame,
// which is downhill from here. A giant step can overshoot.
export function step(p, laps, leak, rate) {
  const { g } = blame(p, laps, leak);
  return {
    w: p.w - rate * g.w, b: p.b - rate * g.b,
    v: p.v - rate * g.v, c: p.c - rate * g.c,
  };
}

// Laps whose totals land on the ramp (above zero). If none
// do, a ReLU helper gets no blame at all: it's "dead".
export const onRamp = (p, laps) =>
  laps.filter(({ warmth }) => p.w * warmth + p.b > 0).length;

Fig. 3. purr.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 2011

The worry that mostly didn't come true.

When Xavier Glorot, Antoine Bordes and Yoshua Bengio tested rectifiers in deep networks in 2011, they had exactly this toy's worry: “One may hypothesize that the hard saturation at 0 may hurt optimization by blocking gradient back-propagation.” So they also tried a smooth version with no flat side, called softplus, expecting it might train more easily.

It didn't. Their results, they wrote, “tend to contradict that hypothesis, suggesting that hard zeros can actually help supervised training.” And they added the condition that this whole toy is about: the hard zeros don't hurt “so long as the gradient can propagate along some paths, i.e., that some of the hidden units in each layer are non-zero.” Some laps on the flat side, fine. All of them, and you've met a dying ReLU.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/dying-relu/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 4.3
Cliffs and Valleys
Next · Toy 4.5 →
Skip the Queue

Chapter 4 · Deep Learning: Principles and Training Algorithms

4.1
Why Go Deep?
4.2
The Fading Signal
4.3
Cliffs and Valleys
4.4
Dying ReLUs
you're here
4.5
Skip the Queue
4.6
The Optimizer Race
4.7
Newton's Shortcut
4.8
Keep It Steady

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Dying ReLUs · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/dying-relu/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 4.4, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/dying-relu (MIT).

## The learner's goal

Knock Siggy's purr helper off its ramp with one giant step, see why more practice can't bring it back, then get it back on the ramp two different ways. The network: a lap's warmth → one ReLU helper (total = w·warmth + b; answer = max(0, total)) → Siggy's purr = v·answer + c, trained by gradient descent on five practice laps. The topic is the dying ReLU: when every example's total is below zero, the unit outputs 0 with slope 0, gets no gradient, and stops learning from those examples; it can come back if its inputs change, and a leaky ReLU keeps a small gradient flowing.

## How to help

- Ask before telling. "Where are the dots on the ramp after that step?" works better than "it died".
- Blame (the gradient) is an average of each lap's share. For the helper's pull and mood, each share is multiplied by the helper's slope at that lap's total: 1 on the ramp, 0 on the flat side. For Siggy's pull from the helper, each share is multiplied by the helper's answer, which is 0 on the flat side. So when every lap is on the flat side, those three blames are exactly 0, and training only changes Siggy's own mood: at the usual rate of 0.5 each step closes half the gap to the average purr (0.36). At rates near 2 that mood update oscillates, and above 2 it runs away.
- Some laps on the flat side is normal: the trained helper puts the two cold laps there and adds nothing for them; Siggy's guess for them is then just her own mood, which training brings to about 0. Dead means every lap on the flat side.
- Don't say a dead ReLU can never come back. Here, with the same five laps and plain gradient descent, it can't: nothing moves its totals. A new lap whose total lands on the ramp (the orange band on the purr graph) sends blame again; in deeper networks a unit's inputs are other units' answers, which keep changing. A leaky ReLU sends a trickle of blame even from the flat side.
- Leaky ReLU isn't a guaranteed improvement: the 2013 paper that named it (slope 0.01) found it performed about the same as ReLU in a speech recognizer, while training slightly faster. The toy's leak of 0.1 is large so it shows; 0.01 is ten times slower to recover here.
- The challenge has three parts. (1) Knock the fresh helper out with one step (plain ReLU): from this start one step at a learning rate of 6.0 or more (at the slider's tenths) pushes every lap off the ramp. After a single step above 2 the toy puts the rate back to 0.5, because rescuing at a giant rate makes the numbers run away. (2) While it's dead, with plain ReLU, add a lap whose total lands on the ramp and train until a practice lap is back on the ramp. (3) While it's dead (or after every lap has fallen below zero), switch to a leak and train until a practice lap is back on the ramp. Up to a giant rate of 9.1, any lap in the orange band works within a few steps. From 9.2 the band is a sliver or gone (and Siggy's pull from the helper is about zero or below, so a lap's blame can point the wrong way); then only the leak works for sure (up to about 400 steps), or they can press Start over and use a smaller giant step.
- Toy words first: helper (hidden unit), pull (weight), mood (bias), ramp / flat side (active / inactive region of the ReLU), blame (gradient), learning rate, ouch (loss: half the squared miss, averaged over the laps).
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

A neuron stuck at zero for every example stops learning while nothing changes its inputs. A new example or a leak can wake it.

### The guided tour (what Siggy says, step by step)

1. **A helper with a ramp.** In this toy, five friends let me sit on their laps, and we made up a rule for my purr: none on a cold lap, and on a warm one, the warmer the louder. My helper learns it from those five practice laps. First it multiplies the lap's warmth by its pull and adds its mood: that's its total. Then the ReLU rule keeps a total above zero and turns anything below zero into 0. Each dot on the ramp is one lap's total.
   *Try it:* Press “Train 100 steps” a few times and watch my purr guess bend to fit the five laps.
2. **No blame from the flat side.** Look where the dots ended up: 3 on the ramp, and the two cold laps on the flat side, where my helper adds nothing. (My guess for them is then just my own mood, which training has brought to about 0. Right!) The ouch says how far off my guesses are; a number's blame says how the ouch would change if that number were nudged. A dot on the flat side sends no blame back to my helper's pull and mood, because the slope there is 0. Some dots there is normal.
   *Try it:* Take one step and read the blame on my helper's pull and mood. They come only from the laps on the ramp.
3. **One giant step.** Back to the start. Now one step with a learning rate of 6, twelve times my usual 0.5. A step heads downhill from where I am, but a giant one can overshoot. Predict: how many dots will still be on the ramp after it?
   *Try it:* Make your guess, then take one step and count the orange dots. (I'll set the learning rate back to 0.5 afterwards.)
4. **Waiting doesn't help.** Every lap is on the flat side now. My helper answers 0 to all of them, so the blame on its pull and its mood is exactly 0 (slope 0), and so is the blame on my pull from it (its answer is 0). My guess is a flat line. Only my own mood still learns: at my usual rate each step closes half the gap to my average purr, 0.36, and then it stops. This is a dead ReLU.
   *Try it:* Learning rate 0.5: press Train a few times. Does my helper's pull or mood move at all?
   *Note:* Its inputs here are the laps' warmths, and those never change, so nothing will move its totals back onto the ramp. Not while the practice laps stay the same.
5. **Where would it wake?** My helper isn't broken. It's quiet because of where these laps put its totals. The orange band on the purr graph shows where a new lap's total would land on the ramp: any lap warmer than 1.16. A lap like that would send blame back again.
   *Try it:* Drag along the purr graph to move the new lap into the orange band, press “Add this lap”, then train. Does my helper wake up?
   *Note:* In a bigger network, a helper's inputs are other helpers' answers, and those keep changing as they learn, so a quiet helper can wake up that way too.
6. **Leave the door ajar.** There's another way back. A leaky ReLU lets a little through below zero: a slope of 0.1 here (the 2013 paper that named it used 0.01). Then every lap on the flat side still sends back a trickle of blame, and my helper can learn its way back to the ramp.
   *Try it:* Switch to Leaky 0.1 and train. Then press “Start over”, switch to Leaky 0.01 and train again. Which one gets a lap back on the ramp sooner?
   *Note:* Watch the numbers start to move before any dot crosses zero; the bench counts the steps until the first practice lap is back on the ramp. A leak isn't a guaranteed fix, either: when it was introduced it did about as well as plain ReLU, not better (Toy 1.4 has that story).
7. **Your turn: knock it out, wake it up.** A fresh helper with different numbers. First knock it out yourself: every practice dot off the ramp in one step. Then get a practice dot back on the ramp two ways: once by adding a lap, keeping the plain ramp, and once with a leak. Start over in between if you like.
   *Try it:* Find a learning rate big enough to push every practice dot off the ramp in one step (I'll set it back to 0.5 after). Then bring one back: a lap in the orange band, or a leak.

### The world

Synthetic data. Five practice laps (warmth → Siggy's real purr, purr = max(0, 2 × (warmth − 0.4))):

| Warmth | Purr |
|---|---|
| 0.1 | 0.0 |
| 0.3 | 0.0 |
| 0.5 | 0.2 |
| 0.7 | 0.6 |
| 0.9 | 1.0 |

Network: total = w·warmth + b; answer = shape(total) with shape ReLU (0 below zero) or leaky (0.1 or 0.01 × total below zero); purr guess = v·answer + c. Ouch = average over the laps of ½(guess − purr)². A step moves each number by −rate × its blame; learning rate 0.1–10, usually 0.5. One press of Train is 100 steps.

The tour's helper starts at pull w 1, mood b 0, Siggy's pull v 1, Siggy's mood c 0. One step at a learning rate of 6 from there leaves every lap on the flat side (pull w 0.724, mood b -0.84, Siggy's pull v 0.724, Siggy's mood c -0.84); a new lap warmer than 1.16 would land on the ramp. The challenge's helper starts at pull w 1.5, mood b -0.2, Siggy's pull v 0.8, Siggy's mood c 0.1. New laps: up to 3, warmth 0–1.6, each with Siggy's real purr.

### What the glow means

The ramp plot (Fig. 1) draws the helper's shape against its total, with one dot per lap at that lap's total: filled where blame gets through, hollow where the slope is exactly 0 (ReLU's flat side, shaded green); with a leak the left side slopes a little, so dots below zero stay filled; added laps are green; a dashed ring is the lap you're about to add. After a helper has died, the readout counts the steps until a practice lap is back on the ramp. The purr graph (Fig. 2) shows Siggy's guess against warmth with the practice laps (purple) and added laps (orange); the orange band is where a new lap's total would be above zero. The numbers table gives each number with its blame, printed "0 exactly" when it is exactly zero.

## The code the toy runs (exactly)

```js
// purr.js: one helper with a ramp, learning how loudly Siggy
// purrs on a lap. This is the real code the toy runs, shown
// as it is. No libraries.

// The helper's shape. ReLU: below zero it answers 0. Leaky:
// below zero a little leaks through (leak = 0.1 or 0.01).
export const shape = (leak) => (z) => (z > 0 ? z : leak * z);
// The slope: how much the answer moves per nudge of the
// total. 0 on ReLU's flat side, so no blame gets through.
export const slope = (leak) => (z) => (z > 0 ? 1 : leak);

// The network: warmth → helper → Siggy's purr.
//   total = pull × warmth + mood         (the helper, w and b)
//   purr  = Siggy's pull × answer + her mood    (v and c)
export function run(p, laps, leak) {
  const f = shape(leak);
  return laps.map(({ warmth }) => {
    const total = p.w * warmth + p.b;
    const answer = f(total);
    return { total, answer, purr: p.v * answer + p.c };
  });
}

// The ouch: half each lap's squared miss, averaged over the
// laps. Blame: how far the ouch moves per nudge of each
// number (backprop, as in Toy 2.2).
export function blame(p, laps, leak) {
  const m = slope(leak), n = laps.length;
  const g = { w: 0, b: 0, v: 0, c: 0 };
  let ouch = 0;
  run(p, laps, leak).forEach((r, k) => {
    const miss = r.purr - laps[k].purr;
    ouch += (0.5 * miss * miss) / n;
    g.c += miss / n;
    g.v += (miss * r.answer) / n;
    // back through the helper: times its slope there.
    // On the flat side that's 0, and this lap sends nothing.
    const atTotal = (miss * p.v * m(r.total)) / n;
    g.w += atTotal * laps[k].warmth;
    g.b += atTotal;
  });
  return { ouch, g };
}

// One step: every number moves a little against its blame,
// which is downhill from here. A giant step can overshoot.
export function step(p, laps, leak, rate) {
  const { g } = blame(p, laps, leak);
  return {
    w: p.w - rate * g.w, b: p.b - rate * g.b,
    v: p.v - rate * g.v, c: p.c - rate * g.c,
  };
}

// Laps whose totals land on the ramp (above zero). If none
// do, a ReLU helper gets no blame at all: it's "dead".
export const onRamp = (p, laps) =>
  laps.filter(({ warmth }) => p.w * warmth + p.b > 0).length;
```

## The science, briefly

- For each lap: z = w·x + b, a = max(0, z), ŷ = v·a + c. With L = avg ½(ŷ − y)²: ∂L/∂w = avg(miss·v·f′(z)·x), ∂L/∂b = avg(miss·v·f′(z)), ∂L/∂v = avg(miss·a), ∂L/∂c = avg(miss). On the flat side f′ = 0 and a = 0, so with every lap there the first three are exactly 0 (the toy takes f′(0) = 0).
- Goodfellow, Bengio & Courville (2016, §6.3.1): rectified linear units "cannot learn via gradient-based methods on examples for which their activation is zero." Dead = zero on every training example (CS231n; Karpathy); zero on some is normal (Glorot, Bordes & Bengio 2011: about 50% zeros after uniform initialization).
- Recovery: with fixed inputs and plain gradient descent, a dead unit stays dead. Arnekvist, Carvalho, Kragic & Stork (2020 preprint): "Once dead, gradients are zero making recovery possible only if inputs change distribution." In a plain chain of layers, a layer silent for every example blocks all blame below it (Lu et al. 2020 prove deep narrow ReLU nets are likely to be born dead and then train to a constant); architectures with other paths differ. Sokar et al. (ICML 2023) found dormant units in deep RL mostly stay dormant. No peer-reviewed measurement of single units reviving via upstream changes was found; the toy's tests include a constructed two-layer example.
- Causes named in teaching sources: too high a learning rate or one large update (CS231n; Karpathy), unlucky initialization, depth. CS231n's "as much as 40%" dead is an illustration, not a cited measurement.
- Leaky ReLU: Maas, Hannun & Ng (2013), slope 0.01, "Both the leaky and standard ReL networks perform similarly". PReLU (He et al. 2015) learns the slope. Library defaults differ (PyTorch 0.01, Keras 0.3).

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.4.1; §4.4.2 Dying Neurons and "Brain Damage", p. 130; §4.4.2.1 Leaky ReLU).
- Maas, Hannun & Ng 2013, https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf
- Glorot, Bordes & Bengio 2011, PMLR 15:315–323.
- Lu, Shin, Su & Karniadakis 2020, doi:10.4208/cicp.OA-2020-0165.
- Arnekvist, Carvalho, Kragic & Stork 2020, arXiv:2005.06195 (preprint).
- Sokar, Agarwal, Castro & Evci 2023, ICML, arXiv:2302.12902.
- Goodfellow, Bengio & Courville 2016, Deep Learning §6.3.1.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.7-4.4-5.5-facts.md

