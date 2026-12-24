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
All toys › Chapter 1: One neuron, then a few

Toy 1.1 · about 10 minutes · Aggarwal §1.2–1.3

To Pounce or Not to Pounce

Your goal: teach Siggy to pounce on the toys, and leave everything else alone.

On the way you'll build one artificial neuron, the small decision-maker that neural networks are made of, and watch the math light her up.

Start
Playing together? One of you predicts what Siggy will do; the other moves the slider.

POUNCE ON
mouse
feather
LEAVE ALONE
vacuum
sock
dog
In the grass:
something
POUNCE!
answer 0.71 · pounce above 0.5
Goal
3 of 5
Whiskers: what each clue adds · Aura: mood · Chest: total · Tail and beans: answer

Step 6 of 8 · Siggy says

Make it smooth

All or nothing is jumpy. What if my answer could be in between? Squish the total through an S-shaped curve, the sigmoid, and the answer slides smoothly from 0 to 1. Above 0.5, I pounce. Look at my tail: that's why I'm Siggy, short for sigmoid, which means shaped like the Greek letter sigma, an S.

Move a clue slowly and watch my tail light up along its S. My toe beans show the answer. It's a score of how strongly the clues add up, not a promise I'm right.

Back
Skip to free play
Next
CLUES · what she notices (inputs, x)
It wiggles
0.80
It squeaks
0.90
It's huge
0.80
PULL · how hard each clue tugs her toward pouncing, or away (weights, w)
It wiggles
2.0
It squeaks
1.0
It's huge
−2.0

pulls her away
pulls her in

MOOD · her starting score, the same for every thing (bias, b)
Mood
0.0

sleepy
zoomies

THE SUM · each clue times its pull, plus mood (z)

It wiggles:
0.80 × 2.0
+
It squeaks:
0.90 × 1.0
+
It's huge:
0.80 × (−2.0)
+
mood 0.0
=
0.90

ANSWER · the activation, a = f(z)
Step
Sigmoid
tanh
ReLU

Whichever you pick, she pounces when her total is above zero. The activation changes how her answer looks, not what she decides.

total z →
answer
−8
8
Fig. 1. Siggy on the sigmoid curve. The orange dot is where she is now: her total across, her answer up. The green dash is the slope, how much a small nudge to her total changes her answer: slope 0.206.

Start the tour again

Try this

Pounce on the right things only.

Use the pull and mood sliders next to Siggy so she pounces on the mouse and the feather, and leaves the vacuum, the sock and the dog alone. Each row checks itself as you move the sliders, and so does the tracker under Siggy.

A toy mouse

wiggle 0.80 · squeak 0.90 · huge 0.05

Put it in the grass

Siggy pounces
total 2.40 · should pounce

✓

A feather wand

wiggle 1.00 · squeak 0.00 · huge 0.10

Put it in the grass

Siggy pounces
total 1.80 · should pounce

✓

The robot vacuum

wiggle 0.60 · squeak 0.70 · huge 0.90

Put it in the grass

Siggy pounces
total 0.10 · should stay put

✗

A sock in the breeze

wiggle 0.20 · squeak 0.00 · huge 0.00

Put it in the grass

Siggy pounces
total 0.40 · should stay put

✗

The big dog next door

wiggle 0.50 · squeak 0.40 · huge 1.00

Put it in the grass

Siggy stays put
total −0.60 · should stay put

✓

3 of 5 right so far.

More to try
Find two different settings that both solve the challenge. There's more than one right answer, which is a big idea in Toy 2.
Set every pull to zero. Now what decides whether she pounces?
Make her pounce on the big dog next door. What did you have to change? Would you trust a kitten with those settings?
In free play, switch to tanh, then ReLU. What happens to her tail when the total goes below zero?
Double every pull and her mood. Do any of her decisions change? What happens to her answer?

What just happened

You built an artificial neuron.

Siggy took three clues, multiplied each by how hard it pulls her, added her mood, and turned the total into an answer. That is the whole unit. The big networks behind image recognition and chatbots are made of a great many of these, wired together, with each one's answer becoming the next one's clue.

When you hunted for pull and mood settings that got all five things right, you were doing by hand what training does by machine: adjusting weights and a bias to make fewer mistakes on the examples. Toy 2 lets the machine do the adjusting. And the bumblebee is why good examples matter: settings that fit five things can still be wrong about a sixth.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a clue	x	an input (a feature)
pull	w	a weight
mood	b	the bias
the sum	z = w₁x₁ + w₂x₂ + w₃x₃ + b	the weighted sum (pre-activation)
her answer	a = f(z)	the activation (the neuron's output)
pounce or not	z > 0	the decision rule (a threshold on the total)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The formula

With clues x₁, x₂, x₃, weights w₁, w₂, w₃ and bias b, the neuron computes a weighted sum and passes it through an activation function f:

z = w₁x₁ + w₂x₂ + w₃x₃ + b
a = f(z)

Siggy pounces when z > 0. With the step function, the answer is 1 above zero and 0 otherwise. That's the decision rule of the classic perceptron.

Why an S? The sigmoid

σ(z) = 1 / (1 + e−z)

The sigmoid squeezes any total into the range 0 to 1 without ever quite reaching either end, and it passes 0.5 exactly when z = 0. Unlike the step, it changes smoothly, so a small change in a weight makes a small change in the answer. That smoothness is what lets a network learn by nudging its weights, which is where Season 2 goes.

People often read a sigmoid's output as a probability. That's only fair when a model has been trained so its scores match how often it's right. Siggy's 0.91 is a score of how strongly the clues add up, not a 91% chance. Here's a way to see it: double every pull and her mood. Every decision stays the same, but a total of 2.3 (a score of 0.91) becomes 4.6 (0.99). Same evidence, a more confident-looking number.

The S is older than computers. Pierre-François Verhulst introduced it in 1838 to describe a population growing toward a ceiling, and named it the logistique, the logistic curve, in a memoir printed in 1845.

tanh is the same S stretched to run from −1 to 1 (tanh z = 2σ(2z) − 1). ReLU, max(0, z), is a straight line above zero, so it doesn't flatten out there, one reason deep networks adopted it around 2010 to 2012. It's completely flat below zero, though, which brings troubles of its own.

The flat ends: saturation

The slope of the sigmoid is σ(z)(1 − σ(z)). It's largest, 0.25, at z = 0. By z = 5 it has fallen to about 0.0066, under 3% of the peak. Moving the total from 0 to 1 raises Siggy's answer by 0.231; moving it from 4 to 5 raises it by only 0.011, about twenty times less. Out there the neuron is “saturated”: turning a clue up barely changes the answer. The same thing happens at the bottom end, far below zero.

That matters for learning. Deep inside a network, a saturated unit passes back almost no signal about how to change, so learning there can crawl: part of the vanishing-gradient problem, which Toy 8 takes on. (At a network's very last step, the usual way of scoring mistakes, cross-entropy, cancels this flatness out, which is one reason it's used.)

Real neurons are not like this

An artificial neuron borrows one idea from biology: many inputs, some exciting and some inhibiting, combined into one output. Aggarwal's preface puts it plainly: neural networks “have a much simpler and mundane mathematical basis than a complex biological system.” Three differences worth knowing:

Real neurons speak in spikes. They send brief, all-or-none electrical pulses, typically 1 to 2 milliseconds long. Many neurons send similar-looking spikes, and the timing and frequency of those spikes carry the information. Siggy's smooth answer is closest to a firing rate.
Their branches compute. Dendrites, the input branches, aren't passive wires into one sum. Researchers recorded unusual electrical responses in the dendrites of human cortical neurons, in tissue removed during surgery. A computer model using those responses could solve a problem that defeats a single straight-line classifier, the kind of problem Toy 3 is about.
Exciting or inhibiting is chemistry, not a slider. Whether a signal encourages or discourages firing depends on both sides of the connection: the chemical messenger the sending cell releases and the receptors of the cell receiving it. Most cortical neurons are excitatory; inhibitory interneurons are a minority (about 10 to 15% in rodents). And some neurons excite some targets while inhibiting others.
About those whiskers

Siggy's glowing whiskers are our display, not biology. Real cat whiskers are touch hairs set in follicles packed with nerves. They pick up contact and vibration. In one maze study, sighted cats ran more slowly without their whiskers, but only in the dark. She'd hear the squeak with her ears.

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

The whole neuron, in 51 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. You don't need it to play.

Show the code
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
  relu: (z) => (z > 0 ? 1 : 0), // at exactly 0 it's a corner: we say 0
};

// One neuron: multiply each clue by how hard it pulls her,
// add them up, add her mood (the bias), then put the total
// through the activation.
export function neuron(clues, pull, mood, activation = "sigmoid") {
  const act = activations[activation];
  if (!act) throw new Error(`No activation called "${activation}"`);
  if (clues.length !== pull.length) {
    throw new Error("Every clue needs a pull");
  }

  // what each clue adds: the clue times its pull
  const parts = clues.map((x, i) => pull[i] * x);
  const raw = parts.reduce((sum, p) => sum + p, mood);
  // Computers add decimals with tiny errors (0.8 - 0.9 + 0.1 isn't
  // exactly 0). Rounding them away keeps an exact tie a tie.
  const total = Math.round(raw * 1e9) / 1e9; // z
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

There were no pull sliders. Each active exciting connection counted the same (though a cell could get several from one source), the wiring never changed, and there was no rule for learning. The tidy weighted sum you've been playing with is a later idea. A neuron that learned its own weights, Frank Rosenblatt's perceptron, came next: he described it in a 1957 report, and in 1958 it was shown running as a program on an IBM 704 computer. That one's in Toy 2.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/pounce/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 1 · An Introduction to Neural Networks

1.1
To Pounce or Not to Pounce
you're here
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
coming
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

=== THE GUIDED TOUR, ALL STEPS ===
Step 1: Something's in the grass
Siggy: Here's my goal: pounce on toys, and leave everything else alone. But something just moved in the grass and I can't see it. All I have are clues: does it wiggle, does it squeak, is it huge?
Try it: Drag a clue. For now, each row of my whiskers lights up with one clue, brighter when that clue is strong.

Step 2: How hard does each clue pull?
Siggy: Wiggling pulls me toward pouncing, a lot. Squeaking, a bit. But huge? A huge thing is not a snack. A huge thing is the vacuum. So “huge” should pull me the other way: a negative pull.
Try it: Slide the pull for “It's huge” from +1 down through zero to −2. Its row of whiskers now shows what that clue adds, the clue times its pull: watch it go dark at zero, then lilac, holding me back.

Step 3: Add it all up
Siggy: Now I add up what every clue gives me. That one number, my total, is everything I know right now. My chest flame shows it: orange when the total leans toward pouncing, lilac when it leans away.
Try it: Watch the sum change as you move things. Can you make the total drop below zero?

Step 4: My mood
Siggy: Before any clues arrive, I already lean one way or the other. That's my mood: one starting score I add to every single thing in the grass, the same amount each time. Change it once and every total moves together. In the textbooks it's called the bias.
Try it: Set all three clues to zero. What's left in the total? Just my mood. Then slide it from sleepy to zoomies and watch the glow around me.

Step 5: Pounce or not?
Siggy: Time to decide. If my total is above zero, I pounce. If it isn't, I stay put. All or nothing, like a light switch. The first artificial neurons, drawn on paper in 1943, were all-or-nothing too.
Try it: Find the spot where one tiny nudge flips me from “stay” to “POUNCE”. Watch my tail and my toe beans.

Step 6: Make it smooth
Siggy: All or nothing is jumpy. What if my answer could be in between? Squish the total through an S-shaped curve, the sigmoid, and the answer slides smoothly from 0 to 1. Above 0.5, I pounce. Look at my tail: that's why I'm Siggy, short for sigmoid, which means shaped like the Greek letter sigma, an S.
Try it: Move a clue slowly and watch my tail light up along its S. My toe beans show the answer. It's a score of how strongly the clues add up, not a promise I'm right.

Step 7: Too far to care
Siggy: Here's something strange. The slope is how much my answer changes when you nudge my total. Near zero it's steep: moving my total from 0 to 1 lifts my answer by 0.23. Out at 4 to 5, the same nudge lifts it by only 0.01. My tail is already full. Out on either flat end of the S, big changes hardly matter.
Try it: Turn “It wiggles” all the way up, then give it even more pull, and watch the slope shrink toward zero. Then try the other end: push the total below −4.
Note: Deep inside big networks, flat spots like this can make learning crawl. That's where Toy 8, The Fading Signal, begins.

Step 8: Your turn
Siggy: Now you know all my knobs. Set my pulls and my mood so I pounce on the mouse and the feather, and leave the vacuum, the sock and the dog alone. The tracker under me ticks each one I'd get right.
Try it: Use the sliders. Tap a thing in the challenge below to put it in the grass and watch what I'd do.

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
   "high": "noisy"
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
   "name": "a sock in the breeze",
   "clues": [
    0.2,
    0,
    0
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
//   whisker row i  <- clue i times pull i (orange pushes toward pouncing, lilac holds back)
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
  relu: (z) => (z > 0 ? 1 : 0), // at exactly 0 it's a corner: we say 0
};

// One neuron: multiply each clue by how hard it pulls her,
// add them up, add her mood (the bias), then put the total
// through the activation.
export function neuron(clues, pull, mood, activation = "sigmoid") {
  const act = activations[activation];
  if (!act) throw new Error(`No activation called "${activation}"`);
  if (clues.length !== pull.length) {
    throw new Error("Every clue needs a pull");
  }

  // what each clue adds: the clue times its pull
  const parts = clues.map((x, i) => pull[i] * x);
  const raw = parts.reduce((sum, p) => sum + p, mood);
  // Computers add decimals with tiny errors (0.8 - 0.9 + 0.1 isn't
  // exactly 0). Rounding them away keeps an exact tie a tie.
  const total = Math.round(raw * 1e9) / 1e9; // z
  const answer = act(total); // a

  return {
    parts,
    total,
    answer,
    slope: slopes[activation](total),
    pounce: total > 0, // she pounces when the total is above zero
  };
}

