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

Toy 1.7 · about 12 minutes · Aggarwal §1.4

Layers of Whiskers

Your goal: build Siggy two helpers, a toy spotter and a danger spotter, then teach her to pounce on the toys using only what her helpers tell her.

On the way you'll stack neurons into layers and watch clues flow forward through a small feed-forward network, the basic shape behind deep networks. A short tour first, then the challenge.

Start
Playing together? One of you predicts which helper will light up; the other puts the thing in the grass.

YOUR TARGETS, FOR THE CHALLENGE

HELPER A LIGHTS FOR
mouse
feather
HELPER B LIGHTS FOR
vacuum
dog
SIGGY POUNCES ON
mouse
feather
4.0
4.0
3.0
−3.0
0.80
wiggle
0.90
squeak
0.05
huge
1.60
helper A
mood −2.0
−1.80
helper B
mood −2.0
Siggy
In the grass
a toy mouse
POUNCE!
score >0.99
A: toys
B: danger
Siggy
1 of 3
Each number is a score from 0 to 1; a circle lights up above 0.50 · Each line multiplies what passes along it: orange by a positive pull, lilac by a negative one · Tap anything to see its sum

Siggy pounces.

Step 6 of 7 · Siggy says

Take away the S

What if my helpers skipped the S and passed on their totals as they are? Then a helper can send me a negative number, and a negative number along a lilac line adds to my total instead of holding me back. Stranger still, the two layers now do nothing one plain neuron couldn't. The box below works out that neuron, and its total matches mine, whatever's in the grass.

Switch the helpers' bend to “none”. Compare my total with the one-neuron total in the box, for a few things. Then switch the S back on.

Without the S, stacking helpers adds nothing one neuron couldn't do. The S is what makes a layer worth having. Toy 1.8, The XOR Heartbreak, is a puzzle where that matters.

Back
Skip to free play
Next

Run it forward
Tap any line to change its pull, or any circle to change its mood or a clue.

THE HELPERS' BEND · what each helper does to its total (activation)
The S (sigmoid)
None (a straight line)
ONE NEURON INSTEAD? · the same job without helpers

One neuron with pulls 0.0, 12.0, −12.0 and mood −1.0 gets a total of 9.20 (score >0.99) for what's in the grass. Siggy's total, through her helpers: 9.20 (score >0.99). They match whatever's in the grass: without the S, two layers do only what one neuron could. (That neuron's pulls can be bigger than the sliders go.)

Start the tour again

Try this

Build the spotters, then let her decide.

Three parts, checked for every thing in the grass: helper A lights for the toys only, helper B lights for danger only, and Siggy pounces on the toys only. The last step of the tour hands you a blank network to start from.

Take me to the challenge

THING
TOY SPOTTER
DANGER SPOTTER
SIGGY DECIDES
A toy mouse
wiggle 0.80 · squeak 0.90 · huge 0.05
Put it in the grass
lights
should light
✓
dark
should stay dark
✓
pounces
should pounce
✓
A feather wand
wiggle 1.00 · squeak 0.00 · huge 0.10
Put it in the grass
dark
should light
✗
dark
should stay dark
✓
stays put
should pounce
✗
The robot vacuum
wiggle 0.60 · squeak 0.70 · huge 0.90
Put it in the grass
lights
should stay dark
✗
lights
should light
✓
stays put
should stay put
✓
A sock in the breeze
wiggle 0.20 · squeak 0.00 · huge 0.00
Put it in the grass
dark
should stay dark
✓
dark
should stay dark
✓
stays put
should stay put
✓
The big dog next door
wiggle 0.50 · squeak 0.40 · huge 1.00
Put it in the grass
dark
should stay dark
✓
lights
should light
✓
stays put
should stay put
✓

1 of 3 parts done so far.

Stuck? Hints, one at a time
A pull says how much a clue counts. Bigger means it matters more; negative means it argues against lighting up.
A mood is a head start added to the total, whatever the clues say. A negative mood means a helper needs strong clues before it lights up.
Start with helper B: it only needs “huge”, plus a sleepy mood so small things stay dark.
Helper A: both toys wiggle a lot, and nothing huge is a toy. The breezy sock wiggles a little, so A's mood has to be sleepy enough to ignore it.
Then Siggy: pull toward A, away from B. Her helpers are never completely dark (an S never reaches 0), so a slightly sleepy mood keeps the sock from tempting her.
More to try
Solve it with helper A looking only at “wiggle” and “huge”. Is “squeak” needed at all?
Once it's solved, set Siggy's pull on helper B to zero. Does she still get everything right? What does helper B add?
Swap the jobs: make A the danger spotter and B the toy spotter. Which of Siggy's pulls had to change?
Once it's solved, switch the helpers' bend to “none”. Does Siggy start pouncing on the sock? (Look at helper B: with no S, its score for the sock goes negative, and a negative times Siggy's negative pull adds.) Can you set the pulls again so she gets all five right with no S? Toy 1.1 did these five with one neuron, so it can be done.
Make helper B light up for the sock and nothing else. What kind of feature is that?
Playing together? One of you names a feature (“noisy”, “still”, “tiny”), the other builds a helper that spots it.

What just happened

You built a network with a hidden layer.

Each helper was a neuron, just like Siggy in Toy 1.1: clues times pulls, plus a mood, through the S. But Siggy stopped looking at the clues herself. She listened to her helpers instead, so their answers became her clues. That's what a layer does: it turns the clues it's given into new ones, features, that make the next decision easier.

You also saw why the S matters. With no bend, helpers only multiply and add, and multiplying and adding twice is still just multiplying and adding: the whole network folded into one neuron with pulls of 0, 12, −12 for the tour's helpers. These five things are easy enough for one neuron (Toy 1.1 showed that), so here the helpers mostly make the decision easier to read. In Toy 1.8 you'll meet a puzzle that one neuron working on the original clues can't solve, and helpers with an S can.

Here you designed the helpers' features yourself. In real networks nobody sets the pulls by hand: training adjusts them, and the helpers end up with features of their own. That's Chapter 2.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a clue	xᵢ	an input feature
a helper	unit j	a hidden unit (a neuron in a hidden layer)
a helper's pull on a clue	wⱼᵢ	a weight in the first layer
a helper's mood	bⱼ	its bias
a helper's score	hⱼ = σ(Σᵢ wⱼᵢxᵢ + bⱼ)	a hidden activation, a feature (set by hand here; learned in training)
Siggy's pulls on her helpers	vⱼ	the output layer's weights
the S (the bend)	σ	the activation function (here a nonlinear one, the sigmoid)
clues flowing left to right	x → h → ŷ	the forward pass of a feed-forward network

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The formulas

With clues x₁, x₂, x₃, each helper j works out its own total and bends it:

hⱼ = σ(wⱼ₁x₁ + wⱼ₂x₂ + wⱼ₃x₃ + bⱼ)

Then Siggy does the same with her helpers' answers as her inputs:

ŷ = σ(v₁h₁ + v₂h₂ + c)

Stack more layers and each one reads the layer before it. Written with matrices, a layer is h = σ(Wx + b): a grid of pulls times a column of inputs, plus the moods, bent. A network with layers like this, where everything flows one way from inputs to output, is called a feed-forward network.

Why the bend matters: layers fold flat without it

Take the S away and a helper's answer is just its total: hⱼ = wⱼ·x + bⱼ. Then Siggy's total is

v₁(w₁·x + b₁) + v₂(w₂·x + b₂) + c
= (v₁w₁ + v₂w₂)·x + (v₁b₁ + v₂b₂ + c)

That's one neuron, with pulls v₁w₁ + v₂w₂ and mood v₁b₁ + v₂b₂ + c. However many straight-line layers you stack, they fold into one. The toy works out that neuron live in step 6. For the tour's helpers its pulls are 0, 12, −12 and its mood is −1.

The 1986 chapter that made backpropagation famous said it directly: “since a linear system achieves no advantage from hidden units, a linear activation function will not suffice either.” Goodfellow, Bengio and Courville's textbook makes the same argument: “Clearly, we must use a nonlinear function to describe the features.”

How many helpers does a network need?

There's a famous result from 1989, proved separately by George Cybenko and by Kurt Hornik, Maxwell Stinchcombe and Halbert White: with enough hidden units with an S-shaped bend, a weighted sum of their answers can get as close as you like to any continuous pattern, over a bounded range of inputs. (That sum has no S of its own; Siggy's final S just keeps her score between 0 and 1.)

It's often misquoted as “neural networks can learn anything.” It says no such thing. It's about what a network can represent, not what training will find, and Hornik and colleagues were plain about the gap: “Our results do not address the issue of how many units are needed.” The number could be huge, and finding the right pulls is a separate problem. That's what the rest of the book is about.

Hidden units that name their own features

Here you named the features (“toy”, “danger”) and set the pulls to match. In a trained network, nobody tells the hidden units what to look for. Rumelhart, Hinton and Williams's 1986 paper put it this way: “internal ‘hidden’ units which are not part of the input or output come to represent important features of the task domain.”

Even then, not every unit comes with a tidy name. In that paper's family-tree example, the authors described what three of the six units they showed were doing. Working out what hidden units in big networks have learned is still an active research field.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Multilayer networks are §1.4, the network as a computational graph §1.4.1, and the importance of nonlinearity §1.5.
David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, “Learning representations by back-propagating errors,” Nature 323 (1986): 533–536, doi:10.1038/323533a0.
David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, “Learning internal representations by error propagation,” in Parallel Distributed Processing, vol. 1, ed. Rumelhart and McClelland (MIT Press, 1986), 318–362.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), §6.1, free online.
George Cybenko, “Approximation by superpositions of a sigmoidal function,” Mathematics of Control, Signals, and Systems 2 (1989): 303–314, doi:10.1007/BF02551274.
Kurt Hornik, Maxwell Stinchcombe and Halbert White, “Multilayer feedforward networks are universal approximators,” Neural Networks 2 (1989): 359–366, doi:10.1016/0893-6080(89)90020-8.

Peek at the code

The whole forward pass, in 47 lines.

This is the exact code the toy runs, with no machine-learning library. It works for any number of layers: each layer's answers become the next layer's clues. You don't need it to play.

Show the code
// forward.js: a small network of neurons in layers, run forward.
// This is the real code the toys run, shown as it is. No libraries.

// The bend each neuron puts on its total (its activation).
export const bends = {
  // the S from Toy 1.1, from 0 to 1
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // no bend at all: the answer is the total
  none: (z) => z,
};

// A network is a list of layers. Each layer has:
//   pull[j][i]  how hard input i tugs neuron j (a weight)
//   mood[j]     neuron j's starting score (a bias)
//   bend        the activation its neurons use
// Every neuron does what Siggy did in Toy 1.1: each input times
// its pull, plus a mood, then a bend. Its answer becomes an
// input to the next layer.
export function forward(layers, inputs) {
  const totals = []; // z, layer by layer
  const answers = [inputs]; // a, layer by layer: the clues first

  for (const { pull, mood, bend } of layers) {
    const f = bends[bend];
    if (!f) throw new Error(`No bend called "${bend}"`);
    const prev = answers[answers.length - 1];
    const z = pull.map((row, j) => {
      if (row.length !== prev.length) {
        throw new Error("Every input needs a pull");
      }
      const sum = row.reduce((s, w, i) => s + w * prev[i], mood[j]);
      return tidy(sum);
    });
    totals.push(z);
    answers.push(z.map(f));
  }

  return { totals, answers, out: answers[answers.length - 1] };
}

// Computers add decimals with tiny errors (0.8 - 0.9 + 0.1 isn't
// exactly 0). Rounding them away keeps an exact tie a tie.
const tidy = (v) => Math.round(v * 1e12) / 1e12;

// A neuron "lights up" when its total is above zero: for the S,
// that's an answer above one half.
export const lit = (z) => z > 0;

Fig. 2. forward.js, imported into this page from the same file the bench uses. Toy 2.2 runs it too.

From Rummage's history drawer · 1986

The network whose helpers found their own features.

In 1986, David Rumelhart, Geoffrey Hinton and Ronald Williams trained a small network on facts about two made-up families, one English and one Italian, twelve people each: who is whose father, aunt, nephew and so on. (One of their examples has two right answers, “because Colin has two aunts.”)

Training adjusted the network's weights, and nobody told the hidden units what to look for. Afterwards, one was mostly about English versus Italian, one tracked which generation a person belonged to, and one tracked which branch of the family they came from. The network had been trained on 100 of the 104 possible facts, and it got the four it had never seen right, because its hidden features had captured how a family is put together.

You built your helpers' features by hand. Theirs built themselves, with a method you'll meet in Chapter 2: backpropagation.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/layers/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 1.6
The Ouch Meter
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
1.7
Layers of Whiskers
you're here
1.8
The XOR Heartbreak
1.9
Draw a Digit

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Layers of Whiskers · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/layers/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.7, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/layers (MIT).

## The learner's goal

Give Siggy, a cartoon black kitten, two helper neurons in a hidden layer: make helper A a toy spotter (it lights up for the toy mouse and the feather wand, and nothing else) and helper B a danger spotter (it lights up for the robot vacuum and the big dog next door, and nothing else). Then set Siggy's own pulls on her two helpers so she pounces on the two toys and leaves everything else alone. Along the way they build a 3-2-1 feed-forward network by hand.

## How to help

- Ask before telling. "Which clue do the mouse and the feather both have?" works better than the answer.
- Don't hand over a full setting unless they ask outright. There are many. A hint ladder: helper A works with a positive pull on "wiggle", a negative pull on "huge" and a sleepy (negative) mood, so the breezy sock stays dark (squeak is optional); helper B works with just a positive pull on "huge" and a negative mood; Siggy works with a positive pull on A, a negative pull on B and usually a slightly negative mood, because her helpers are never fully dark (an S never reaches 0).
- A helper "lights up" when its total is above zero, which for the S means a score above 0.5. Siggy pounces by the same rule. But helpers aren't on/off switches: Siggy receives their graded scores, so even a dark helper's 0.2 still pushes on her total.
- Every circle and line is tappable: a line sets a pull (weight), a helper or Siggy sets a mood (bias), a clue sets that clue. Tapping a helper writes its sum out, the same way Toy 1.1 did.
- The challenge step starts blank (every pull and mood at zero), and no tour step solves it. Credit only counts settings the learner made.
- Step 6 removes the helpers' bend (activation "none"): the network then equals one neuron, and the toy shows its pulls live. For the tour's helpers that's pulls 0, 12, -12 and mood -1. This is a preview of Toy 1.8: without a nonlinearity, layers add nothing a single neuron couldn't do.
- These five things can be sorted by one neuron (that was Toy 1.1), so here the hidden layer makes the decision easier to read rather than possible. Don't claim the hidden layer is necessary for this task.
- Use their words. The toy says clue, pull, mood, helper and answer; the textbook words are input, weight, bias, hidden unit and activation.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.

## What the toy shows

Stack neurons into layers and watch clues flow forward through a small network.

### The guided tour (what Siggy says, step by step)

1. **Two helpers.** In Toy 1.1 I was one neuron, deciding alone. Now I have two helpers. They read the clues first, and I only listen to them: clues on the left, helpers in the middle, me on the right. Each circle's number is a score from 0 to 1, and it lights up when the score is above 0.50. The middle column is called a hidden layer, because nobody tells it what to say.
   *Try it:* Tap a picture under the diagram to put that thing in the grass, and watch the clues flow forward, one layer at a time.
2. **A helper is a neuron too.** Each helper adds up its clues the way I did in Toy 1.1. Helper A starts from its mood, −2 (a head start, here a sleepy one). The mouse's squeak adds 0.90 × 4 = 3.60, for a total of 1.60. Then the S, a curve that squeezes any total into a score between 0 and 1, turns 1.60 into 0.83. That's above 0.50, so A lights up. It's my squeak spotter.
   *Try it:* Tap helper A to see its sum written out. Then tap the knob on the line from “squeak” to A and drag that pull down to zero. What happens to A, and to me?
3. **Turning a clue into a warning.** Helper B watches one clue, how huge a thing is, and turns it into a warning: its score is high for huge things and low for small ones. To me, a helper's score works like a new clue. That's called a feature. Helper B's is a simple one. In step 5 you'll build one that mixes several clues.
   *Try it:* Put the dog in the grass, then the mouse. Which helper lights up for each?
4. **I listen to how strongly they answer.** My own pulls aren't on the clues any more. They're on my helpers. My pull of +3 on helper A pushes me toward pouncing, −3 on helper B holds me back, and my mood of −1 holds me back a little too. I listen to how strongly each helper answers, not just whether it's lit: even a dark helper's small score still counts.
   *Try it:* Tap the knobs on my two lines and try other pulls. Can you make me pounce on big things instead? Then put my pulls back.
5. **My helpers missed something.** Uh-oh. The feather wand is one of my favorite toys, but it doesn't squeak. My squeak spotter barely answers (0.12), so I stay put. I can only be as good as what my helpers notice.
   *Try it:* Change helper A's pulls so it lights up for the feather as well as the mouse, and for nothing else. What do both toys have that the others don't? A helper that mixes several clues like that is a real feature.
6. **Take away the S.** What if my helpers skipped the S and passed on their totals as they are? Then a helper can send me a negative number, and a negative number along a lilac line adds to my total instead of holding me back. Stranger still, the two layers now do nothing one plain neuron couldn't. The box below works out that neuron, and its total matches mine, whatever's in the grass.
   *Try it:* Switch the helpers' bend to “none”. Compare my total with the one-neuron total in the box, for a few things. Then switch the S back on.
   *Note:* Without the S, stacking helpers adds nothing one neuron couldn't do. The S is what makes a layer worth having. Toy 1.8, The XOR Heartbreak, is a puzzle where that matters.
7. **Your turn.** Here's a blank network. Every pull and mood is zero, so every helper scores 0.50 for everything: right on the fence. Make helper A light up for the mouse and the feather only, helper B for the vacuum and the dog only, then set my pulls so I pounce on the toys and nothing else.
   *Try it:* Tap a knob to set a pull, or a circle to set its mood. Build the helpers first; their moods keep weak clues dark. The tracker under me ticks each part.

### The world

Three clues, each from 0 (not at all) to 1 (very): it wiggles, it squeaks, it's huge (the same clues and things as Toy 1.1). Pulls run -6 to 6 in steps of 0.5; moods run -4 to 4.

| Thing | wiggle | squeak | huge | Helper A should | Helper B should | Siggy should |
|---|---|---|---|---|---|---|
| a toy mouse | 0.80 | 0.90 | 0.05 | light | dark | pounce |
| a feather wand | 1.00 | 0.00 | 0.10 | light | dark | pounce |
| the robot vacuum | 0.60 | 0.70 | 0.90 | dark | light | stay put |
| a sock in the breeze | 0.20 | 0.00 | 0.00 | dark | dark | stay put |
| the big dog next door | 0.50 | 0.40 | 1.00 | dark | light | stay put |

The network: 3 clues → 2 helpers (sigmoid, or "none" in step 6) → Siggy (sigmoid). A neuron lights up when its total is above zero.

### What the glow means

Every circle's number is a score from 0 to 1 (with the S); a circle lights up above 0.50, which is the same as its total being above zero. Each line multiplies what passes along it: orange lines by a positive pull, lilac by a negative one, thicker for a bigger pull, a dashed hairline for zero. So a lilac line usually holds a neuron back, but with the S switched off a helper can send a negative number, and negative times negative adds. Each neuron's mood is printed under it. Siggy's face is the output neuron, with her score under it. "Run it forward" lights the layers one at a time, and the moving dashes take the colour of what each line adds.

## The code the toy runs (exactly)

```js
// forward.js: a small network of neurons in layers, run forward.
// This is the real code the toys run, shown as it is. No libraries.

// The bend each neuron puts on its total (its activation).
export const bends = {
  // the S from Toy 1.1, from 0 to 1
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  // no bend at all: the answer is the total
  none: (z) => z,
};

// A network is a list of layers. Each layer has:
//   pull[j][i]  how hard input i tugs neuron j (a weight)
//   mood[j]     neuron j's starting score (a bias)
//   bend        the activation its neurons use
// Every neuron does what Siggy did in Toy 1.1: each input times
// its pull, plus a mood, then a bend. Its answer becomes an
// input to the next layer.
export function forward(layers, inputs) {
  const totals = []; // z, layer by layer
  const answers = [inputs]; // a, layer by layer: the clues first

  for (const { pull, mood, bend } of layers) {
    const f = bends[bend];
    if (!f) throw new Error(`No bend called "${bend}"`);
    const prev = answers[answers.length - 1];
    const z = pull.map((row, j) => {
      if (row.length !== prev.length) {
        throw new Error("Every input needs a pull");
      }
      const sum = row.reduce((s, w, i) => s + w * prev[i], mood[j]);
      return tidy(sum);
    });
    totals.push(z);
    answers.push(z.map(f));
  }

  return { totals, answers, out: answers[answers.length - 1] };
}

// Computers add decimals with tiny errors (0.8 - 0.9 + 0.1 isn't
// exactly 0). Rounding them away keeps an exact tie a tie.
const tidy = (v) => Math.round(v * 1e12) / 1e12;

// A neuron "lights up" when its total is above zero: for the S,
// that's an answer above one half.
export const lit = (z) => z > 0;
```

## The science, briefly

- Helper j: h_j = σ(w_j1·x1 + w_j2·x2 + w_j3·x3 + b_j). Siggy: ŷ = σ(v1·h1 + v2·h2 + c). In matrix form, a layer is h = σ(Wx + b).
- Without a nonlinearity, layers collapse: v·(Wx + b) + c = (vW)·x + (v·b + c), one neuron. Goodfellow et al. §6.1: "Clearly, we must use a nonlinear function to describe the features."
- Universal approximation (Cybenko 1989; Hornik, Stinchcombe & White 1989): with enough hidden units, one hidden layer with a squashing activation can approximate any continuous function on a bounded region. It says nothing about how many units, or whether training finds the weights (Hornik et al.: "Our results do not address the issue of how many units are needed").
- Rumelhart, Hinton & Williams (1986): trained hidden units "come to represent important features of the task domain". In their family-tree example, one unit was "primarily concerned with the distinction between English and Italian", one encoded generation and one encoded branch; three of the six units shown were interpreted.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.4 multilayer networks, §1.4.1 the network as a computational graph, §1.5 the importance of nonlinearity).
- Rumelhart, Hinton & Williams 1986, Nature 323:533–536, doi:10.1038/323533a0; and "Learning internal representations by error propagation", PDP vol. 1 ch. 8 (MIT Press 1986), pp. 318–362.
- Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §6.1, https://www.deeplearningbook.org/contents/mlp.html
- Cybenko 1989, doi:10.1007/BF02551274; Hornik, Stinchcombe & White 1989, doi:10.1016/0893-6080(89)90020-8.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.7-2.1-2.2-facts.md

