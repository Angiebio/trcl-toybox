You are reviewing an interactive teaching toy before it goes public. Audience: grad students outside computer science (pharmacy, medicine, nursing, business, law, policy), teens and undergrads in a nonprofit lab's seminars, and families (the test: a grandpa and his teen have fun together, and a nursing undergrad says 'that wasn't as scary as CS made it seem'). It is a free companion to Aggarwal's Neural Networks and Deep Learning (2nd ed.), not a copy of it.

You get: the page's visible text, every step of its guided tour (only one shows at a time), the
exact JavaScript that computes the neuron, the data for its little world, how the kitten's glow is
driven by the numbers, and four screenshots (first screen, the sigmoid step, the challenge, a phone).

Review it as a careful ML educator from outside the team. Look for:
1. Technical errors in any claim: math, code, history, neuroscience, cat facts.
2. Framing that could build a misconception a learner must unlearn later (for example about what a
   weight, a bias or an activation is; decision versus probability; what the sigmoid output means;
   the glow mapping; the biology analogy; "training by hand").
3. Teaching: order, gaps, overload, anything a non-CS adult would trip on.
4. The goal: say in one sentence what the learner is meant to do or achieve, and whether a newcomer
   would see that goal early enough.

Write numbered findings, most important first. For each: severity (P1 must fix, P2 should fix,
P3 nice to have), the exact quoted text, why it's a problem, and a suggested rewrite. Skip praise.
Keep it under 1,200 words. Reply with the review only.

=== PAGE TEXT (as rendered, all collapsible sections opened) ===
Toy No. 1 · Season 1 · One neuron · about 10 minutes

To Pounce or Not to Pounce

A neuron is a decision. Help Siggy decide whether to pounce on the thing in the grass, and watch the math light her up: whiskers, chest, tail and toe beans.

YOU'LL MEET
inputs · weights · bias
the weighted sum
step and sigmoid
saturation, the flat ends

In the grass:
something
POUNCE!
answer 0.91

Step 6 of 8

Make it smooth

All or nothing is a bit jumpy. What if I could be a little bit sure? Squish the total through an S-shaped curve, the sigmoid, and the answer slides smoothly from 0 to 1. Look at my tail. That's where my name comes from.

Move a clue slowly and watch my tail light up along its S. My toe beans show the answer.

Back
Skip to free play
Next
CLUES · what she notices (inputs, x)
It wiggles
0.80
It squeaks
0.90
It's huge
0.05
TRUST · how much each clue counts (weights, w)
It wiggles
2.0
It squeaks
1.0
It's huge
−4.0

holds her back
pushes her on

THE SUM · clues times trust, plus mood (z)

It wiggles:
2.0 × 0.80
+
It squeaks:
1.0 × 0.90
+
It's huge:
−4.0 × 0.05
+
mood 0.0
=
2.30

MOOD · added no matter what (bias, b)
Mood
0.0

sleepy
zoomies

DECIDE · the activation, a = f(z)
Step
Sigmoid
tanh
ReLU
total z →
answer
−8
8
Fig. 1. Siggy's answer on the sigmoid curve. The orange dot is her total right now; the green dash is the slope there: slope 0.083.

Start the tour again

Try this

Pounce on the right things only.

Set Siggy's trust and mood on the bench so she pounces on the mouse and the feather, and leaves the vacuum, the sock and the dog alone. Each row checks itself as you move the sliders.

A toy mouse

wiggle 0.80 · squeak 0.90 · huge 0.05

Put it in the grass

Siggy pounces
total 2.30 · should pounce

✓

A feather wand

wiggle 1.00 · squeak 0.00 · huge 0.10

Put it in the grass

Siggy pounces
total 1.60 · should pounce

✓

The robot vacuum

wiggle 0.60 · squeak 0.70 · huge 0.90

Put it in the grass

Siggy stays put
total −1.70 · should stay put

✓

A sock

wiggle 0.00 · squeak 0.00 · huge 0.10

Put it in the grass

Siggy stays put
total −0.40 · should stay put

✓

The big dog next door

wiggle 0.50 · squeak 0.40 · huge 1.00

Put it in the grass

Siggy stays put
total −2.60 · should stay put

✓

All five right. Siggy is delighted, and you've just done a neuron's training by hand.

More to try
Find two different settings that both solve the challenge. There's more than one right answer, which is a big idea in Toy 2.
Set every trust to zero. Now what decides whether she pounces?
Make her pounce on the big dog next door. What did you have to change? Would you trust a kitten with those settings?
In free play, switch to tanh, then ReLU. What happens to her tail when the total goes below zero?

What just happened

You built an artificial neuron.

Siggy took three clues, multiplied each by how much she trusts it, added her mood, and turned the total into an answer. That is the whole unit. The big networks behind image recognition and chatbots are made of a great many of these, wired together, with each one's answer becoming the next one's clue.

When you hunted for trust and mood settings that got all five things right, you were doing by hand what training does by machine: adjusting weights and a bias until the answers come out right. Toy 2 lets the machine do the adjusting.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a clue	x	an input (a feature)
trust	w	a weight
mood	b	the bias
the sum	z = w·x + b	the weighted sum (pre-activation)
her answer	a = f(z)	the activation (the neuron's output)
pounce or not	z > 0	the decision, or predicted class

The science below · for anyone who wants to click deeper

How it works, properly.
The formula

With clues x₁, x₂, x₃, weights w₁, w₂, w₃ and bias b, the neuron computes a weighted sum and passes it through an activation function f:

z = w₁x₁ + w₂x₂ + w₃x₃ + b
a = f(z)

Siggy pounces when z > 0. With the step function, the answer is 1 above zero and 0 otherwise. That's the decision rule of the classic perceptron.

Why an S? The sigmoid

σ(z) = 1 / (1 + e−z)

The sigmoid squeezes any total into the range 0 to 1 without ever quite reaching either end, and it passes 0.5 exactly when z = 0. Unlike the step, it changes smoothly, so a small change in a weight makes a small change in the answer. That smoothness is what lets a network learn by nudging its weights, which is where Season 2 goes.

The S is older than computers. Pierre-François Verhulst introduced it in 1838 to describe a population growing toward a ceiling, and named it the logistique, the logistic curve, in a memoir printed in 1845.

tanh is the same S stretched to run from −1 to 1 (tanh z = 2σ(2z) − 1). ReLU, max(0, z), is a straight line above zero, so it doesn't flatten out there, one reason deep networks adopted it around 2010 to 2012. It's completely flat below zero, though, which brings troubles of its own.

The flat ends: saturation

The slope of the sigmoid is σ(z)(1 − σ(z)). It's largest, 0.25, at z = 0. By z = 5 it has fallen to about 0.0066, under 3% of the peak. Moving the total from 0 to 1 raises Siggy's answer by 0.231; moving it from 4 to 5 raises it by only 0.011, about twenty times less. Out there the neuron is “saturated”: turning a clue up barely changes the answer.

That matters because learning follows the slope. A saturated neuron gets almost no signal about how to change, so it learns very slowly. In deep networks this is part of the vanishing-gradient problem, which Toy 8 takes on.

Real neurons are not like this

An artificial neuron borrows one idea from biology: many inputs, some exciting and some inhibiting, combined into one output. Aggarwal's preface puts it plainly: neural networks “have a much simpler and mundane mathematical basis than a complex biological system.” Three differences worth knowing:

Real neurons speak in spikes. They send brief, all-or-none electrical pulses, typically 1 to 2 milliseconds long. Every spike looks alike, so the message is in how many spikes there are and when they come. Siggy's smooth answer is closest to a firing rate.
Their branches compute. Dendrites, the input branches, aren't passive wires into one sum. In human cortical tissue studied after surgery, single neurons' dendrites could sort inputs in a way no single straight line can: the kind of problem Toy 3 is about.
Exciting or inhibiting depends mostly on who's sending. Whether a connection excites or inhibits depends mostly on the type of cell it comes from. Most cortical neurons are excitatory; inhibitory interneurons are a minority (about 10 to 15% in rodents). Even that rule has exceptions: some neurons excite some targets and inhibit others.
About those whiskers

Siggy's glowing whiskers are our display, not biology. Real cat whiskers are touch hairs set in follicles packed with nerves. They pick up contact and vibration, and in one study they mattered for finding the way through a maze only in the dark. She'd hear the squeak with her ears.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. The perceptron is §1.2, bias §1.2.1, choosing an activation §1.3.1, the slopes of activations §2.4.1, and vanishing gradients §4.3.2. (The 1st edition numbers these differently.)
Warren S. McCulloch and Walter Pitts, “A logical calculus of the ideas immanent in nervous activity,” Bulletin of Mathematical Biophysics 5 (1943): 115–133, doi:10.1007/BF02478259.
Gualtiero Piccinini, “The first computational theory of mind and brain,” Synthese 141 (2004): 175–215, doi:10.1023/B:SYNT.0000043018.52445.3e. A careful look at what the 1943 paper did and didn't claim.
Frank Rosenblatt, “The perceptron: a probabilistic model for information storage and organization in the brain,” Psychological Review 65, no. 6 (1958): 386–408, doi:10.1037/h0042519.
Pierre-François Verhulst, “Recherches mathématiques sur la loi d'accroissement de la population,” Nouveaux Mémoires de l'Académie Royale des Sciences et Belles-Lettres de Bruxelles 18 (1845), doi:10.3406/marb.1845.3438. Where the logistic curve gets its name.
Xavier Glorot and Yoshua Bengio, “Understanding the difficulty of training deep feedforward neural networks,” AISTATS 2010, PMLR 9:249–256. Saturated sigmoid units in deep networks.
Xavier Glorot, Antoine Bordes and Yoshua Bengio, “Deep sparse rectifier neural networks,” AISTATS 2011, PMLR 15:315–323. Why ReLU helped.
Wulfram Gerstner, Werner M. Kistler, Richard Naud and Liam Paninski, Neuronal Dynamics (Cambridge, 2014), free online, §1.1. Spikes and timing.
Albert Gidon and colleagues, “Dendritic action potentials and computation in human layer 2/3 cortical neurons,” Science 367 (2020): 83–87, doi:10.1126/science.aax6239.
Robin Tremblay, Soohyun Lee and Bernardo Rudy, “GABAergic interneurons in the neocortex,” Neuron 91 (2016): 260–292, doi:10.1016/j.neuron.2016.06.033; and Gabrielle J. Gutierrez, Natasha Baas-Thomas and Eve Marder, “What Dale never said,” Journal of Neurophysiology 136 (2026): 702–708, doi:10.1152/jn.00196.2026.
Jacques Crémieux, Claude Veraart and Marie-Chantal Wanet-Defalque, “Effects of deprivation of vision and vibrissae on goal-directed locomotion in cats,” Experimental Brain Research 65 (1986): 229–234, doi:10.1007/BF00243847.

Peek at the code

The whole neuron, in 47 lines.

This is the exact code the toy runs, with no machine-learning library. It's plain JavaScript, and you can read it top to bottom.

// neuron.js: the whole neuron behind "To Pounce or Not to Pounce".
// This is the real code the toy runs, shown as it is. No libraries.

// An activation turns Siggy's total into an answer.
export const activations = {
  // all or nothing
  step: (z) => (z > 0 ? 1 : 0),
  // a smooth S from 0 to 1, like her tail
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // an S from -1 to 1
  tanh: (z) => Math.tanh(z),
  // nothing below zero, a straight line above
  relu: (z) => Math.max(0, z),
};

// The slope: how much a tiny nudge to the total still changes
// the answer. Out on the flat ends of an S, it's nearly zero.
const s = activations.sigmoid;
export const slopes = {
  step: () => 0,
  sigmoid: (z) => s(z) * (1 - s(z)),
  tanh: (z) => 1 - Math.tanh(z) ** 2,
  relu: (z) => (z > 0 ? 1 : 0),
};

// One neuron: multiply each clue by how much she trusts it,
// add them up, add her mood (the bias), then put the total
// through the activation.
export function neuron(clues, trust, mood, activation = "sigmoid") {
  const act = activations[activation];
  if (!act) throw new Error(`No activation called "${activation}"`);
  if (clues.length !== trust.length) {
    throw new Error("Every clue needs a trust");
  }

  const parts = clues.map((x, i) => trust[i] * x); // what each clue adds
  const total = parts.reduce((sum, p) => sum + p, mood); // z
  const answer = act(total); // a

  return {
    parts,
    total,
    answer,
    slope: slopes[activation](total),
    pounce: total > 0, // she pounces when the total is above zero
  };
}

Fig. 2. neuron.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1943

The first artificial neurons were drawn on paper.

In 1943 Warren McCulloch, a neurophysiologist and psychiatrist, and Walter Pitts, a 20-year-old self-taught logician, described neurons as little logic units. Each one was all-or-nothing, like Siggy with the step function: it fired when enough of its exciting inputs were active at once, and a single inhibiting input could veto it outright.

There were no trust dials. Every exciting input counted the same, the wiring never changed, and there was no rule for learning. The tidy weighted sum you've been playing with is a later idea. A neuron that learned its own weights, Frank Rosenblatt's perceptron, arrived in 1958, first as a program on an IBM 704 computer. That one's in Toy 2.

=== THE GUIDED TOUR, ALL STEPS ===
Step 1: Something's in the grass
Siggy: Something just moved in the grass. Should I pounce? I can't see what it is. All I have are clues: does it wiggle, does it squeak, is it huge?
Try it: Drag a clue. Each row of my whiskers lights up for one clue, brighter when that clue is strong.

Step 2: How much do I trust each clue?
Siggy: Wiggling is very exciting. Squeaking is fun. But huge? A huge thing is not a snack. A huge thing is the vacuum. So I trust each clue a different amount, and I trust “huge” backwards.
Try it: Slide the trust for “It's huge” below zero. That row of whiskers turns lilac: now that clue pulls me away from pouncing.

Step 3: Add it all up
Siggy: Now I multiply each clue by how much I trust it, and add everything up. That one number is everything I know right now. My chest flame shows it: orange when the total leans yes, lilac when it leans no.
Try it: Watch the sum change as you move things. Can you make the total drop below zero?

Step 4: My mood
Siggy: Some days I'm sleepy. Some days I have the zoomies. My mood is a number I add no matter what the clues say. In the textbooks it's called the bias.
Try it: Slide my mood from sleepy to zoomies and watch the glow around me. Same clues, different kitten.

Step 5: Pounce or not?
Siggy: Time to decide. If my total is above zero, I pounce. If it isn't, I stay put. All or nothing, like a light switch. The first artificial neurons, drawn on paper in 1943, were all-or-nothing too.
Try it: Find the spot where one tiny nudge flips me from “stay” to “POUNCE”. Watch my tail and my toe beans.

Step 6: Make it smooth
Siggy: All or nothing is a bit jumpy. What if I could be a little bit sure? Squish the total through an S-shaped curve, the sigmoid, and the answer slides smoothly from 0 to 1. Look at my tail. That's where my name comes from.
Try it: Move a clue slowly and watch my tail light up along its S. My toe beans show the answer.

Step 7: Too sure to care
Siggy: Here's something strange. Turn “It wiggles” all the way up, then trust it even more. My tail is already full, and the answer barely moves. Out on the flat end of the S, big changes hardly matter.
Try it: Push the total past 4 and watch the slope shrink toward zero.
Note: That flat end matters later: a neuron that's too sure learns very slowly. It's where Toy 8, The Fading Signal, begins.

Step 8: Your turn
Siggy: Five things might be in the grass. Help me set my trust and my mood so I pounce on the mouse and the feather, and leave the vacuum, the sock and the dog alone.
Try it: Open the challenge below. Each thing gets a tick when I'd do the right thing.

=== THE WORLD (clue values per thing; `pounce` = what she should do) ===
{
 "clues": [
  {
   "key": "wiggle",
   "label": "It wiggles",
   "low": "still",
   "high": "wiggly"
  },
  {
   "key": "squeak",
   "label": "It squeaks",
   "low": "silent",
   "high": "squeaky"
  },
  {
   "key": "huge",
   "label": "It's huge",
   "low": "tiny",
   "high": "huge"
  }
 ],
 "things": [
  {
   "key": "mouse",
   "name": "a toy mouse",
   "clues": [
    0.8,
    0.9,
    0.05
   ],
   "pounce": true
  },
  {
   "key": "feather",
   "name": "a feather wand",
   "clues": [
    1,
    0,
    0.1
   ],
   "pounce": true
  },
  {
   "key": "vacuum",
   "name": "the robot vacuum",
   "clues": [
    0.6,
    0.7,
    0.9
   ],
   "pounce": false
  },
  {
   "key": "sock",
   "name": "a sock",
   "clues": [
    0,
    0,
    0.1
   ],
   "pounce": false
  },
  {
   "key": "dog",
   "name": "the big dog next door",
   "clues": [
    0.5,
    0.4,
    1
   ],
   "pounce": false
  }
 ]
}


=== HOW THE GLOW IS DRIVEN ===
//   whisker row i  <- clue i times trust i (orange pushes toward pouncing, lilac holds back)
//   aura           <- mood (the bias)
//   chest flame    <- the total
//   tail, along S  <- the answer, filling from base to tip
//   toe beans      <- the answer
// That mapping

=== neuron.js (the code the toy runs, also shown on the page) ===
// neuron.js: the whole neuron behind "To Pounce or Not to Pounce".
// This is the real code the toy runs, shown as it is. No libraries.

// An activation turns Siggy's total into an answer.
export const activations = {
  // all or nothing
  step: (z) => (z > 0 ? 1 : 0),
  // a smooth S from 0 to 1, like her tail
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // an S from -1 to 1
  tanh: (z) => Math.tanh(z),
  // nothing below zero, a straight line above
  relu: (z) => Math.max(0, z),
};

// The slope: how much a tiny nudge to the total still changes
// the answer. Out on the flat ends of an S, it's nearly zero.
const s = activations.sigmoid;
export const slopes = {
  step: () => 0,
  sigmoid: (z) => s(z) * (1 - s(z)),
  tanh: (z) => 1 - Math.tanh(z) ** 2,
  relu: (z) => (z > 0 ? 1 : 0),
};

// One neuron: multiply each clue by how much she trusts it,
// add them up, add her mood (the bias), then put the total
// through the activation.
export function neuron(clues, trust, mood, activation = "sigmoid") {
  const act = activations[activation];
  if (!act) throw new Error(`No activation called "${activation}"`);
  if (clues.length !== trust.length) {
    throw new Error("Every clue needs a trust");
  }

  const parts = clues.map((x, i) => trust[i] * x); // what each clue adds
  const total = parts.reduce((sum, p) => sum + p, mood); // z
  const answer = act(total); // a

  return {
    parts,
    total,
    answer,
    slope: slopes[activation](total),
    pounce: total > 0, // she pounces when the total is above zero
  };
}

