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

Toy 1.3 · about 10 minutes · Aggarwal §1.2.1

Why Bias?

Your goal: sort the toys from the not-toys with a line that's stuck at the bottom-left corner, see how close it can get, then set it free and get them all.

On the way you'll find out what a neuron's bias is for: one number, added to every score, that lets its line slide as well as turn.

Start
Playing together? One of you predicts which things will change sides; the other turns the knob.

TOYS (WIGGLE MORE)
mouse
feather
NOT-TOYS (WIGGLE LESS)
sock
0
still
wiggly
how much it wiggles →
tiny
huge
↑ how big it is
Step
Play
Reset
Speed
Slow
Medium
Fast

Drag a round knob to move the line yourself.
Flip sides

6 mistakes now
pinned · best possible 3
Try this
stuck best
free
new room
0 of 3
Fig. 1. The playroom. Her line is where her score is zero: on the orange side she'd say “toy”, on the lilac side “not a toy”. The orange dot at the corner is the pin: with her mood off, her line has to pass through it.
a toy
not a toy
a mistake (wrong side, or right on the line)

Keyboard: arrow keys move a cursor (hold Shift for small moves); Enter adds a point there, or removes one when the eraser is on; Delete removes the nearest point. When the line shows round knobs, comma and period turn it, and minus and equals slide it (unless it's stuck at the corner).

12 points: 6 a toy, 6 not a toy. 6 on the wrong side.

Step 6 of 7 · Siggy says

When the pin doesn't hurt

So is the pin always bad? Only when the split doesn't run through the corner. A pinned line sorts things by their direction from the corner, like a clock hand. If the toys all lie in one wedge of directions and the not-toys in another, I don't need a mood at all.

With my mood off, drag things (or erase some) so the toys sit below an imaginary diagonal from the corner and the not-toys above it. Then turn the knob or press Play.

Back
Skip to free play
Next
MOOD · her starting lean, one number added to every score (the bias, b)
Off: line stuck at the corner
On: line can slide
HER LINE · the numbers (weights w₁, w₂ and bias b)
pull of wiggle (w₁)
0.30
pull of size (w₂)
−1.00
mood (bias, b): off, stuck at 0
0.00
nudges so far
0

The best any line through the corner can do here: 3 wrong.

POINTS · what's in the room (the data)
Add a toy
Add a not-toy
Eraser

Drag any point to move it.
Put the starting points back

Start the tour again

Try this

Feel the pin, then lose it.

Three things to do on the map above. Each row ticks itself when you've done it, and so does the tracker under the map.

1

The pinned line's best

With her mood off, turn the knob until the stuck line makes only 3 mistakes, the fewest any line through the corner can make in this room. (Training won't settle here, because each nudge fixes one thing and can upset another; if you train, pause when you see 3.)

·

2

Pull the pin

Switch her mood on, then drag the knobs (or press Play) until every thing is on its own side.

·

3

A room where the pin doesn't matter

With her mood off, drag or erase things (keep at least 2 of each kind) until a line through the corner can get every one right, then get her stuck line there. Hint: a stuck line only sees each thing's direction from the corner, so try toys below an imaginary diagonal and not-toys above it.

·

0 of 3 done.

More to try
With her mood on, train her until she settles. Then switch the mood off. Where does the line jump to, and why there? (Hint: only the mood changed, so the line keeps its tilt.)
With her mood off, drag a point straight toward the corner, or straight away from it. Does the stuck line ever change its mind about it? A stuck line only sees which direction each thing lies in, seen from the pin.
Flip the sides of her line. What happens to the mistakes, and why does flipping a pinned line never move it off the pin?

What just happened

You found out what a bias is for.

Without a mood, Siggy's score is pull × wiggle plus pull × size. At the zero-zero corner that's zero, whatever the pulls are, so her line always runs through the corner. In this room the natural split, “wiggles more than halfway”, runs nowhere near the corner. The toy tried every line through the corner that could matter, and the best of them still gets 3 wrong. Figure 3 shows why it can't do better.

The mood changed what was possible. It's added to every score, the same for every thing, so it lets the line slide as well as turn. With both, training found pulls and a mood that put every thing on its own side. That number is the bias. It's also why Toy 1.1 called the bias her mood: a starting lean, before any clue arrives. A bias can't fix everything, though: some rooms can't be split by any straight line at all (Toy 1.2's last challenge).

1+ wrong
1+ wrong
1+ wrong
Fig. 3. The twelve things in the playroom, in order of their direction from the corner: flattest on the left, steepest on the right (circles are toys, squares not-toys). A line through the corner can only cut this row in one place: everything flatter on one side, everything steeper on the other. Each bracket is a toy, a not-toy and a toy in a row, and one cut can't get all three right, whichever side is “toy”. Three brackets: at least three wrong. The best stuck line makes exactly 3.
ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
her score, no mood	w₁x₁ + w₂x₂	a weighted sum with no bias
the pin at the corner	(0, 0)	the origin (here in the corner, because wiggle and size start at 0)
her mood	b	the bias
her score, with mood	w₁x₁ + w₂x₂ + b	the weighted sum (pre-activation)
her line	w₁x₁ + w₂x₂ + b = 0	the decision boundary
the mood as a pull	b = w₀ · 1	a weight on a constant input of 1

The science below · optional

For the curious: a threshold by another name.

You don't need any of this to play.

Why the line must pass through the origin

With no bias the boundary is w₁x₁ + w₂x₂ = 0. Put in x₁ = 0 and x₂ = 0 and the left side is 0 for every choice of w₁ and w₂, so the point (0, 0) is always on the boundary. Changing the weights can only turn the line about the origin. In more dimensions it's the same: without a bias, the boundary is a plane (or hyperplane) through the origin.

A stuck line can still split a room, but only when, seen from the corner, the toys all lie in one wedge of directions and the not-toys in the other. The toy checks this exactly: it tries every line through the corner that could matter and reports the fewest mistakes (3 for the starting room). Here the origin is the bottom-left corner because both features start at 0; with data centered on zero, the origin would sit in the middle of the map.

The bias is a weight on an input that's always 1

Add a third input that's always 1 to every point, and give it a weight w₀. Then w₀ · 1 + w₁x₁ + w₂x₂ is exactly the score with a bias b = w₀. That's how most proofs and many programs handle it: the bias is learned by the same rule as every other weight, which is what Siggy's learning rule does when her mood is on (the mood moves by the nudge size times the right answer).

A threshold by another name

Older papers talk about a threshold instead: a unit fires when its weighted sum is bigger than some θ. Moving θ to the other side gives w · x − θ > 0, so a bias is a threshold with its sign flipped, b = −θ. The first artificial neurons, McCulloch and Pitts's in 1943, fired when “a certain fixed number of synapses” were excited at once and no inhibiting input blocked them: a threshold, with no learning rule. Writing it as a bias, a weight on an input that's always 1, lets one learning rule adjust it along with all the other weights.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. The bias is §1.2.1, “Use of Bias”.
Kilian Weinberger, “The Perceptron,” Cornell CS4780 lecture notes, free online: “without the bias term, the hyperplane that w defines would always have to go through the origin.”
Warren S. McCulloch and Walter Pitts, “A logical calculus of the ideas immanent in nervous activity,” Bulletin of Mathematical Biophysics 5 (1943): 115–133, doi:10.1007/BF02478259.
The fact packet behind this page: research/toy-1.2-1.3-1.8-facts.md.

Peek at the code

The bias is one line of it.

This is the same 47-line perceptron as Toy 1.2, the exact file the toy runs. Look for line.b: it's added to every score, and it learns only when line.bias is on. The mood switch on the bench sets line.b to 0 when you turn it off (that's in the toy's bench code, widgets/plane/models.js), and the if (line.bias) check in learn keeps it there during training.

Show the code
// perceptron.js: Rosenblatt's perceptron, the code behind
// "Siggy's Perceptron" and "Why Bias?". No libraries.
//
// A point is { x: [wiggle, size], c } where c is 1 for a toy
// and 0 for not a toy. Siggy's line is { w: [w1, w2], b, bias },
// and `bias` says whether her mood is allowed to change.

// Her score for a point: each feature times its pull, plus her
// mood (the bias). Above zero means "toy".
export function score(line, x) {
  const raw = line.w[0] * x[0] + line.w[1] * x[1] + line.b;
  // Computers add decimals with tiny errors. Rounding them away
  // keeps a point that sits exactly on the line on the line.
  return Math.round(raw * 1e9) / 1e9;
}

// The right answer as a sign: +1 for a toy, -1 for not.
export const sign = (point) => (point.c === 1 ? 1 : -1);

// Wrong means on the wrong side, or right on the line.
export const isWrong = (line, point) =>
  sign(point) * score(line, point.x) <= 0;

// Rosenblatt's rule. Look at one point. If she got it right,
// change nothing. If she got it wrong, nudge each pull by
// (rate x right answer x feature), so the line moves toward
// putting that point on its own side.
export function learn(line, point, rate = 1) {
  if (!isWrong(line, point)) return false; // right: no change
  const y = sign(point);
  line.w[0] += rate * y * point.x[0];
  line.w[1] += rate * y * point.x[1];
  if (line.bias) line.b += rate * y; // the mood learns too
  return true; // wrong: the line flinched
}

// One pass: show her every point once, in order. Returns how
// many she got wrong along the way (each one a nudge).
export function pass(line, points, rate = 1) {
  let nudges = 0;
  for (const p of points) if (learn(line, p, rate)) nudges++;
  return nudges;
}

// How many points are on the wrong side right now.
export const mistakes = (line, points) =>
  points.filter((p) => isWrong(line, p)).length;

Fig. 2. perceptron.js, imported into this page from the same file the map uses.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/bias/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 1.2
Siggy's Perceptron
Next · Toy 1.4 →
Pick Your Activation

Chapter 1 · An Introduction to Neural Networks

1.1
To Pounce or Not to Pounce
1.2
Siggy's Perceptron
1.3
Why Bias?
you're here
1.4
Pick Your Activation
1.5
Sharing Out the Certainty
1.6
The Ouch Meter
1.7
Layers of Whiskers
coming
1.8
The XOR Heartbreak
1.9
Draw a Digit

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Why Bias? · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/bias/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 1.3, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/bias (MIT).

## The learner's goal

Sort the toys (they wiggle more than halfway) from the not-toys (they wiggle less) with Siggy's line while it's pinned to the zero-zero corner (no bias), discover that no pinned line can do it in this room, then switch the bias (her "mood") on and get every point right. Finally, rearrange the points so a pinned line works, to see when a bias isn't needed.

## How to help

- Ask before telling. "What's her score at the corner, where wiggle and size are both zero?" leads straight to the idea.
- The three challenges: (1) mood off, get the pinned line down to 3 mistakes, the best any line through the corner can do here; (2) mood on, every point right; (3) mood off, move or erase points (keep at least 2 of each kind) until a pinned line can get them all, and get it there.
- Training with the bias off never settles here, and a nudge that fixes one point can upset another, so training doesn't hunt for the fewest mistakes. Suggest the knob for challenge 1 (or pausing when the count shows the best).
- Why no pinned line beats 3: in order of direction from the corner, the points run toy, not-toy, toy three times in a row; one cut through that order can't get any of those runs fully right. The page's Fig. 3 draws it.
- Turning the bias on doesn't fix things by itself: it lets the line slide as well as turn, and training then finds pulls and a bias that work.
- If they can't reach the pinned best, suggest the Flip sides button: the toys should be on the lower-right side of a steep line.
- For challenge 3, a hint: a pinned line only sees each point's direction from the corner. The toys need to be in one wedge of directions and the not-toys in another.
- Use their words. The toy says pull and mood; the textbook words are weight and bias. A bias is a weight on an input that's always 1, and a threshold with its sign flipped.
- The learners are often outside computer science. Keep math optional and friendly.

## What the toy shows

A line pinned to the corner can't always do the job. Set it free, and see what a bias is for.

### The guided tour (what Siggy says, step by step)

1. **A new room, a new rule.** Welcome to the playroom. The rule in here: toys wiggle more than halfway up the wiggle scale, and everything else wiggles less. Size doesn't matter. So the toys sit on the right of the map and the not-toys on the left.
   *Try it:* Find the mouse and the sock. Where would you draw a line to split the room?
2. **Stuck at the corner.** I judge each thing by a score: pull of wiggle × its wiggle, plus pull of size × its size. Above zero I say “toy” (the orange wash); below zero, “not a toy” (the lilac wash). My line is where the score is exactly zero. And my line has a pin through it at the bottom-left corner, where wiggle and size are both zero. It can turn around the pin. It can't let go.
   *Try it:* Drag the round knob along its arc to turn my line (Flip sides swaps which side means “toy”). How few mistakes can you get?
3. **Why the pin?** The pin is what happens when I have no mood, no starting lean added to every score. At the corner, wiggle and size are both zero, and zero times any pull is zero. So my score there is always zero, and my line, where the score is zero, always runs through the corner.
   *Try it:* Sweep the knob across its arc, and try Flip sides: the line turns and flips, but it never leaves the pin. Check my mood in the numbers: stuck at 0.
4. **Can learning save me?** Maybe my learning rule from Toy 1.2 can find a better turn than you can. Each time I get a thing wrong, it nudges my two pulls so that thing's score moves toward the right side. My mood stays stuck at zero.
   *Try it:* Press Play and watch for a while. Does the line ever settle? (Pause if you catch it at 3 mistakes.)
   *Note:* It can't settle: no line through the corner gets every thing right in this room (the toy checks them all), so every round has a mistake to flinch at, and fixing one thing can upset another.
5. **Set the line free.** Now give me back my mood: one number I add to every score, the same for every thing. At the corner my score becomes the mood instead of zero, so the line can slide as well as turn. In the textbooks the mood is called the bias.
   *Try it:* Switch my mood on. Then drag the two knobs, or press Play, until every thing is on its own side.
6. **When the pin doesn't hurt.** So is the pin always bad? Only when the split doesn't run through the corner. A pinned line sorts things by their direction from the corner, like a clock hand. If the toys all lie in one wedge of directions and the not-toys in another, I don't need a mood at all.
   *Try it:* With my mood off, drag things (or erase some) so the toys sit below an imaginary diagonal from the corner and the not-toys above it. Then turn the knob or press Play.
7. **Your turn.** Three things, and the tracker under my map ticks each one. Get my stuck line to its very best. Set it free and get every thing right. Then build a room where a stuck line does fine.
   *Try it:* The details are just below the bench, under “Try this”.

### The world

The playroom: toys wiggle more than halfway (wiggle above 0.5), not-toys wiggle less, whatever their size. Two features from 0 to 1: across, how much it wiggles; up, how big it is.

| Thing | wiggle | size | label |
|---|---|---|---|
| the toy mouse | 0.84 | 0.14 | toy |
| the feather wand | 0.90 | 0.42 | toy |
| (a toy) | 0.66 | 0.30 | toy |
| (a toy) | 0.72 | 0.62 | toy |
| (a toy) | 0.64 | 0.86 | toy |
| (a toy) | 0.86 | 0.78 | toy |
| a sock | 0.16 | 0.20 | not-toy |
| (a not-toy) | 0.34 | 0.10 | not-toy |
| (a not-toy) | 0.28 | 0.48 | not-toy |
| (a not-toy) | 0.38 | 0.70 | not-toy |
| (a not-toy) | 0.14 | 0.82 | not-toy |
| (a not-toy) | 0.44 | 0.30 | not-toy |

Her starting line: 0.3·wiggle − 1·size = 0, pinned (bias 0), toys on the side where the score is above 0; it makes 6 mistakes. The best any pinned line can do here is 3 mistakes; with a bias, a line gets them all (training with the learning rule, nudge size 0.5, settles). With the bias off, training never settles here.

### What the glow means

The orange wash is where her line says "toy" (score above 0), the lilac wash "not a toy". A dashed ring marks a point on the wrong side. The orange dot at the corner is the pin, shown while the bias is off. Round knobs let the learner drag the line: one knob (it turns about the pin) with the bias off, two with it on.

## The code the toy runs (exactly)

```js
// perceptron.js: Rosenblatt's perceptron, the code behind
// "Siggy's Perceptron" and "Why Bias?". No libraries.
//
// A point is { x: [wiggle, size], c } where c is 1 for a toy
// and 0 for not a toy. Siggy's line is { w: [w1, w2], b, bias },
// and `bias` says whether her mood is allowed to change.

// Her score for a point: each feature times its pull, plus her
// mood (the bias). Above zero means "toy".
export function score(line, x) {
  const raw = line.w[0] * x[0] + line.w[1] * x[1] + line.b;
  // Computers add decimals with tiny errors. Rounding them away
  // keeps a point that sits exactly on the line on the line.
  return Math.round(raw * 1e9) / 1e9;
}

// The right answer as a sign: +1 for a toy, -1 for not.
export const sign = (point) => (point.c === 1 ? 1 : -1);

// Wrong means on the wrong side, or right on the line.
export const isWrong = (line, point) =>
  sign(point) * score(line, point.x) <= 0;

// Rosenblatt's rule. Look at one point. If she got it right,
// change nothing. If she got it wrong, nudge each pull by
// (rate x right answer x feature), so the line moves toward
// putting that point on its own side.
export function learn(line, point, rate = 1) {
  if (!isWrong(line, point)) return false; // right: no change
  const y = sign(point);
  line.w[0] += rate * y * point.x[0];
  line.w[1] += rate * y * point.x[1];
  if (line.bias) line.b += rate * y; // the mood learns too
  return true; // wrong: the line flinched
}

// One pass: show her every point once, in order. Returns how
// many she got wrong along the way (each one a nudge).
export function pass(line, points, rate = 1) {
  let nudges = 0;
  for (const p of points) if (learn(line, p, rate)) nudges++;
  return nudges;
}

// How many points are on the wrong side right now.
export const mistakes = (line, points) =>
  points.filter((p) => isWrong(line, p)).length;
```

## The science, briefly

- With no bias the boundary w1·x1 + w2·x2 = 0 always contains the origin; the bias b moves it off.
- A bias is a weight on a constant input of 1; a threshold θ (fire when w·x > θ) is a bias with its sign flipped, b = −θ.
- A pinned line can split points only if, seen from the origin, one class lies within a half-turn the other stays out of; it only sees each point's direction from the origin.
- McCulloch and Pitts (1943) units fired when a fixed number of excitatory inputs were active: a threshold.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.2.1 Use of Bias).
- Weinberger, The Perceptron, Cornell CS4780 lecture notes: https://www.cs.cornell.edu/courses/cs4780/2018fa/lectures/lecturenote03.html
- McCulloch & Pitts 1943, doi:10.1007/BF02478259.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.2-1.3-1.8-facts.md

