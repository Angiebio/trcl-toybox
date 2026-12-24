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
All toys › Chapter 7: Networks that remember and dream

Toy 7.1 · about 12 minutes · Aggarwal §7.2

Siggy Remembers

Your goal: rub out part of a picture Siggy remembers, and see if she can rebuild it.

Siggy's memory is a Hopfield network: 100 squares that vote on each other until the picture settles. Press Start, spoil the toy mouse on the left grid, then press Remember. Later you'll catch her inventing ghost pictures, and fill her memory until it overflows.

Start
Playing together? One of you spoils a picture; the other guesses what Siggy will remember before pressing Remember. Then swap.

IN HER MEMORY
her face
mouse
feather

Ten squares by ten, ink or paper. Spoil one, guess what she'll remember, then find out.

Your cue · draw or rub out
→
Her memory · tap a square
Pen
Eraser
Smudge
Static
Undo
Clear
Remember
Step

Energy −7.5 · flips 0

Your cue is ready. Press Remember.

Find:
rebuilt
·
ghost
·
overfilled
·
0 of 3

To draw with the keyboard: arrow keys move the pen, Shift with an arrow moves four squares, Space or Enter puts the pen down or lifts it, Escape lifts it. The Pen and Eraser buttons choose ink or rubbing out. Smudge flips ten squares at random. After Remember, the result is read out.

Step 6 of 7 · Siggy says

Too many memories

How many pictures fit? Scientists count that in different ways. For huge networks of random patterns, physicists worked out about 14 for every 100 squares, if a few wrong squares are allowed. Here we ask a stricter question: does every picture I've stored stay exactly as it is? And my pictures aren't random: the fish and the heart match in 77 of their 100 squares.

Add pictures to my memory with the boxes on the shelf: try the fish and the heart. Watch the “holds still” marks. Does every picture still stay put when you hand it back exactly?

Back
Skip to free play
Next
HER MEMORY SHELF · the stored pictures

Tick a box to store a picture. A picture “holds still” when every square's votes agree with it, so handing it back exactly changes nothing.

Siggy's face
holds still ✓
Use as cue
the toy mouse
holds still ✓
Use as cue
the feather
holds still ✓
Use as cue
the fish
not stored
Use as cue
the heart
not stored
Use as cue
the paw print
not stored
Use as cue
THE VOTES · for one square (the local field)
Votes
Links
Fig. 1. The square in row 5, column 5 (outlined). Each other square's vote is its link times its state (+1 ink, −1 paper), divided by 100. They add up to +0.07: ink. Orange is for ink (or “we usually match”), lilac for paper (or “we usually differ”); stronger color, bigger number. When she's still, the map follows the square with the dashed green outline on her memory. A square follows the sign of its total however small: a hard decision, not a chance. (Toy 7.2's machine rolls dice instead.)
THE ENERGY · one number for the whole picture (E)
0
−50
squares visited →
Fig. 2. Her energy as she remembers: E = −(the sum, over each pair of squares counted once, of their link × one state × the other) ÷ 100. Low means squares agree with their links. Energy now −7.5.

Start the tour again

Try this

Rebuild, haunt, overfill.

Three things to find. Each one checks itself, here and in the tracker under the grids, once you've changed the cue or the shelf yourself.

1

Rebuild from a bad smudge

Put a stored picture on the grid (Use as cue), spoil it until at least 30 of its 100 squares are wrong, then press Remember. She has to land on that same picture exactly.

·

2

Catch a ghost

Get her to settle on a picture that isn't any stored picture or its negative. Static is a good place to start.

·

3

Overfill her memory

Store pictures on the shelf until one she stored won't hold still, even when handed back exactly.

·

0 of 3 found so far.

More to try
Use her face as the cue, rub out the top half, and press Remember. Now start again and rub out the bottom half instead. Do both come back?
Press Remember on the same cue twice. The order she visits squares in changes each time. Does she always land in the same place?
Store a picture, then draw its negative (ink where it has paper) by hand. Where does she go?
In free play, with her first three pictures stored, switch Update order to All at once. Press Clear, ink just one square (top row, third from the left), and press Remember. What happens? Now try it one at a time.
Store only the fish and the heart. Do they still hold still? Spoil the fish a little: which one does she find?

What just happened

A memory that finds things by their content.

Siggy's memory doesn't look pictures up by name. It stores them all at once in the links between squares, and finds one by starting from whatever you give it and letting each square agree with its neighbors' votes. With links that are the same both ways and one square at a time, every flip lowers the energy, so sooner or later a whole pass changes nothing: she has settled at the bottom of a valley. Start near one of her pictures and she almost always lands on it. (Careful with that valley: here it's remembering that rolls downhill, with the links frozen. In most networks in this box, it's training that rolls downhill, by changing the links.)

The same links that make the right valleys also make wrong ones: the negatives, the ghosts. And every picture you add changes the same links, so pictures that look alike start to blur together. With these six pictures, every one of the 20 possible shelves of three holds still, but only 9 of the 15 shelves of four, 1 of the 6 of five, and not the shelf of all six.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a square, ink or paper	sᵢ = +1 or −1	a unit (a neuron) and its state
a link between two squares	wᵢⱼ = wⱼᵢ	a symmetric weight
storing pictures	wᵢⱼ = Σ pictures ξᵢ ξⱼ (i ≠ j; ÷ 100 on screen)	Hebbian learning (the outer-product rule)
the votes for a square	hᵢ = Σⱼ wᵢⱼ sⱼ	the local field
one square at a time	sᵢ ← sign(hᵢ), unchanged if hᵢ = 0	asynchronous updating
the energy	E = −(1/2N) Σ wᵢⱼ sᵢ sⱼ	the energy function
where she settles		a stable state (an attractor, a local minimum of E)
a ghost		a spurious state (here, often a mixture of stored patterns)
how many fit		the storage capacity

The science below · optional

For the curious: valleys, ghosts and how many fit.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The network, in symbols

Each of the N = 100 squares has a state sᵢ, +1 for ink and −1 for paper. To store pictures ξ¹, ξ², … (each a list of 100 ±1s), every pair of squares gets the link

wᵢⱼ = Σ over pictures of ξᵢ ξⱼ,   and wᵢᵢ = 0

A picture where the pair matches adds 1; one where they differ takes 1 away. The links are symmetric, wᵢⱼ = wⱼᵢ. Textbooks usually divide every link by N; that changes no decision, and the bench shows links and votes divided by 100, but the code keeps whole numbers so that a tie adds up to exactly zero. To remember, a square adds up its votes, hᵢ = Σⱼ wᵢⱼ sⱼ, and takes the sign: ink if hᵢ is above zero, paper if below, unchanged at exactly zero. The energy is

E = −(1/2N) × Σ over pairs i ≠ j of wᵢⱼ sᵢ sⱼ

When a square flips to agree with its votes, E falls by 2|hᵢ|/N. Hopfield's 1982 paper used squares that were 0 or 1 with thresholds; it notes that a choice of thresholds is the same as using ±1 states with a threshold of zero, as here.

Why it must settle, and when it doesn't

Hopfield showed that with symmetric links, updating one square at a time, the energy can never rise: “State changes will continue until a least (local) E is reached.” Since there are only so many pictures, a falling energy has to stop. That's why the curve in Fig. 2 only steps down.

The guarantee rests on links that are the same both ways, no square pushing itself (ours have no self-links at all), and one square at a time. A visit that changes nothing leaves the energy where it is. Update every square at once and a symmetric network ends either still or flickering between two pictures forever, a result known by the late 1980s and summed up by Jehoshua Bruck in 1990. Here, from 2,000 starts from static with every square updated at once, 1,976 settled and 24 flickered forever. Try it under Update order.

Where it settles depends on the cue and on the order squares are visited in, so it doesn't always land on the nearest stored picture. Here, with the three default pictures and 30 squares flipped at random, she came back to the right picture exactly in over 99% of 600 tries; with 40 flipped, in 77%.

How many pictures fit?

Hopfield's own estimate, from computer runs with random memories in networks of 30 and 100 units: “About 0.15 N states can be simultaneously remembered before error in recall is severe.” At 15 memories in 100 units, about half came back with fewer than 5 errors and the rest went somewhere quite different.

In 1985 Daniel Amit, Hanoch Gutfreund and Haim Sompolinsky worked it out with the tools of physics for very large networks of random patterns: recall works up to about 0.138 patterns per unit, with up to about 1.5% of units wrong at that limit, and fails abruptly beyond it. Recall with no errors at all is a smaller number again, about N/(2 ln N) for almost all patterns to come back exactly, though that formula too is for networks far bigger than this one.

Those count capacity in different ways, all for huge networks. The shelf asks the strictest question: does every stored picture stay exactly as it is? In this 100-square memory, with random pictures, we measured: with 5 stored, 100% of them hold still exactly; with 14, 81%; with 25, 14% (200 memories each). At this size there's no sharp cliff, just a slide.

Siggy's pictures aren't random. They share shapes and positions (the fish and the heart match in 77 of their 100 squares), and pictures that look alike fill a memory much sooner. Hopfield noted that “memories too close to each other are confused and tend to merge,” and Amit and colleagues found that patterns with more of one color than the other can be stored only in “a very small number” unless the rule is changed. Here, every shelf of three holds still, but not every shelf of four: the fish and the heart overlap the most.

Ghosts: negatives and blends

The rule can't tell a picture from its negative: flip every square and every vote flips too. So whenever a picture holds still, its negative holds still as well. Hopfield noticed it in 1982 and called that symmetry “inessential”.

A ghost is any resting place that isn't a stored picture or its negative, and many are blends. With the first three pictures stored, giving each square the majority color of the three makes a picture that holds still too, in a shallower valley. Blends don't always hold still, but Amit, Gutfreund and Sompolinsky showed in 1985 that some such “mixture” states do. From 1,000 starts from static with the three default pictures stored, she settled on a stored picture 382 times, a negative 409 times, and a ghost 209 times.

A memory, not a brain

Hopfield's model was “based on aspects of neurobiology but readily adapted to integrated circuits.” It borrows the idea that memories can live in the strengths of many connections at once, and an idea Donald Hebb put in 1949: when one cell keeps taking part in firing another, “A's efficiency, as one of the cells firing B, is increased.” (The slogan “cells that fire together wire together” is a later paraphrase, from 1992.) Real neurons have links that aren't symmetric, spike in time, and learn in many ways. Two silent cells don't usually strengthen their connection, yet this rule counts “both paper” as a match, a choice made for the math (and the reason a picture's negative is stored too); and whether a real connection excites or inhibits is chemistry, not a number that slides freely from plus to minus. The network is a model of how a memory could work, not a picture of how ours does.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Hopfield networks are §7.2, inside Chapter 7 on restricted Boltzmann machines. (The 1st edition numbers this 6.2.)
J. J. Hopfield, “Neural networks and physical systems with emergent collective computational abilities,” PNAS 79, no. 8 (1982): 2554–2558, doi:10.1073/pnas.79.8.2554.
D. J. Amit, H. Gutfreund and H. Sompolinsky, “Storing infinite numbers of patterns in a spin-glass model of neural networks,” Physical Review Letters 55 (1985): 1530–1533, doi:10.1103/PhysRevLett.55.1530; and “Spin-glass models of neural networks,” Physical Review A 32 (1985): 1007–1018, doi:10.1103/PhysRevA.32.1007.
D. J. Amit, H. Gutfreund and H. Sompolinsky, “Information storage in neural networks with low levels of activity,” Physical Review A 35 (1987): 2293–2303, doi:10.1103/PhysRevA.35.2293.
R. J. McEliece, E. C. Posner, E. R. Rodemich and S. S. Venkatesh, “The capacity of the Hopfield associative memory,” IEEE Transactions on Information Theory 33, no. 4 (1987): 461–482, doi:10.1109/TIT.1987.1057328.
J. Bruck, “On the convergence properties of the Hopfield model,” Proceedings of the IEEE 78, no. 10 (1990): 1579–1585, doi:10.1109/5.58341.
D. O. Hebb, The Organization of Behavior (Wiley, 1949), p. 62.
The Nobel Prize in Physics 2024, nobelprize.org.
The fact packet behind this page: research/toy-7.1-7.2-5.8-facts.md.

Peek at the code

The whole memory, in 70 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. The bench steps through the same visits as settle, one at a time, so you can watch them. You don't need it to play.

Show the code
// hopfield.js: Siggy's memory, a Hopfield network.
// This is the real code the toy runs, shown as it is.
// No libraries. A picture is a list of 100 numbers, one per
// square of a 10-by-10 grid: +1 for ink, -1 for paper.

// Store pictures (Hebb's rule). Every pair of squares gets a
// link: +1 for each picture where the two match (both ink or
// both paper), -1 for each where they differ. No square
// links to itself. Textbooks divide each link by the number
// of squares; that changes no decision, and whole numbers add
// up exactly, so a tie is really a tie. (The bench shows
// links and votes divided by 100.)
export function store(pictures, n = 100) {
  const w = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const p of pictures) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i !== j) w[i][j] += p[i] * p[j];
      }
    }
  }
  return w;
}

// The vote for square i: every other square's state times
// the link between them, added up. Positive says "be ink".
export function vote(w, s, i) {
  let total = 0;
  for (let j = 0; j < s.length; j++) total += w[i][j] * s[j];
  return total;
}

// One square listens to its vote and turns to agree with it.
// A vote of exactly 0 leaves it as it is. Returns true if
// the square changed.
export function update(w, s, i) {
  const v = vote(w, s, i);
  const next = v > 0 ? 1 : v < 0 ? -1 : s[i];
  const changed = next !== s[i];
  s[i] = next;
  return changed;
}

// The energy: low when squares agree with their links. It's
// divided by the number of squares, the textbooks' scale.
// Each change update() makes lowers it, by 2 × |vote| / 100.
export function energy(w, s) {
  let e = 0;
  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j < s.length; j++) e -= w[i][j] * s[i] * s[j];
  }
  return e / (2 * s.length);
}

// Remember: visit the squares one at a time, sweep after
// sweep, until a whole sweep changes nothing. `order(sweep)`
// gives each sweep's order. The same cue in the same order
// always settles the same way; the bench shuffles a new order
// each time you press Remember.
export function settle(w, s, order, maxSweeps = 50) {
  const flips = [];
  for (let sweep = 0; sweep < maxSweeps; sweep++) {
    let changed = 0;
    for (const i of order(sweep)) {
      if (update(w, s, i)) { changed++; flips.push(i); }
    }
    if (changed === 0) return { settled: true, sweeps: sweep + 1, flips };
  }
  return { settled: false, sweeps: maxSweeps, flips };
}

Fig. 3. hopfield.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1982

A whole memory from a piece of it.

In 1982 John Hopfield, a physicist at Caltech and Bell Labs, opened his paper with a library problem. A memory that works by content, he wrote, should retrieve a whole reference, “H. A. Kramers & G. H. Wannier Phys. Rev. 60, 252 (1941)”, from a scrap like “& Wannier, (1941)”, and an ideal one could manage even with a typo: “Vannier, (1941)”.

He didn't claim the question was new; he called his paper “a new modeling of this old and fundamental question,” and Kaoru Nakano, Teuvo Kohonen, James Anderson, Shun-ichi Amari and William Little had built related models in the early 1970s. What he brought was physics: an energy that never rises as the units update one at a time, so a memory is a valley and remembering is rolling downhill. His computer runs used networks of 30 and 100 units; 100 is the size of Siggy's memory. In 2024 he and Geoffrey Hinton shared the Nobel Prize in Physics “for foundational discoveries and inventions that enable machine learning with artificial neural networks.” Hinton's part included the Boltzmann machine, whose restricted cousin is the next toy.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/hopfield/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 6.2
Connect the Bumps
Next · Toy 7.2 →
Dream a Little Dream

Chapter 7 · Restricted Boltzmann Machines

7.1
Siggy Remembers
you're here
7.2
Dream a Little Dream

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Siggy Remembers · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/hopfield/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 7.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/hopfield (MIT).

## The learner's goal

Rub out part of a picture Siggy (a cartoon black kitten) remembers, and see if she can rebuild it. Her memory is a Hopfield network of 100 squares (a 10 by 10 grid, ink or paper) storing three pictures: her face, a toy mouse and a feather. The challenge then asks for three finds: rebuild a stored picture from a cue with at least 30 of its 100 squares wrong, catch her settling on a ghost (a resting place that is not any stored picture or its negative), and overfill her memory until a stored picture won't hold still.

## How to help

- Ask before telling. "Which squares do you think will flip first?" works better than an explanation.
- The three finds check themselves but only for cues and shelves the learner changed. If a tick doesn't come, check: was the cue made from a stored picture with Use as cue, then spoiled by at least 30 squares?
- For the ghost, starting from Static and pressing Remember a few times works: in 1,000 starts from static with the default three stored, 209 ended on a ghost.
- For overfilling, adding the fish and the heart is a good hint (they share the most ink). Every shelf of three pictures holds still; 9 of the 15 shelves of four do.
- Use their words: square, link, vote, energy, ghost; the textbook words are unit, weight, local field, energy function, spurious state. Bring the textbook words in when they're ready.
- Learners are often outside computer science. Keep the math optional; the votes map (Fig. 1) shows every number one square uses.

## What the toy shows

A Hopfield network stores Siggy's pictures and rebuilds one from a spoiled scrap, a square at a time. Store too many and it mixes them up.

### The guided tour (what Siggy says, step by step)

1. **Three pictures, one memory.** I keep three pictures in my memory: my face, my toy mouse and a feather. Not as files, though. My memory is 100 squares, and each one knows which other squares it usually agrees with. Spoil a picture, and let's see if I can get it back.
   *Try it:* The mouse is on the grid on the left. Rub out a big piece of it with the eraser (it turns ink into paper), or press Smudge a few times. Then press Remember.
2. **One square at a time.** Here's how I remember. I pick one square and every other square votes: ink or paper? Each vote counts as much as the link between the two squares. Paper squares vote too: a rubbed-out square isn't missing, it's paper. If the votes add up to ink, the square turns ink; if they add up to paper, it turns paper. Then I pick another square. One at a time, never all at once.
   *Try it:* Press Step a few times. The orange square is the one being asked, and while you step, the map shows every other square's vote for it: orange votes for ink, lilac for paper.
3. **Always downhill.** Every time a square flips to agree with its votes, a number called the energy goes down. It's low when squares agree with their links. Since a flip can only lower it, I can't go round in circles: I roll downhill like a ball in a bumpy valley and stop at the bottom. With only a few pictures stored, each one sits at the bottom of a valley.
   *Try it:* Press Remember and watch the energy curve. Does it ever go up?
4. **Where the votes come from.** Who taught the squares how to vote? The pictures did, when I stored them. For every pair of squares, each picture where they match, both ink or both paper, adds 1 to their link, and each picture where they differ takes 1 away. A positive link votes “be like me”; a negative one votes “be my opposite”; the farther from zero, the louder. No square links to itself.
   *Try it:* Switch the map to Links, then tap squares on the grid on the right (the one you tap gets a dashed green outline). Orange means “we usually match”, lilac “we usually differ”.
   *Note:* This way of storing is named after Donald Hebb, who suggested in 1949 that when one brain cell keeps helping another to fire, the link between them grows stronger.
5. **Ghost memories.** Something odd. Start me from pure static and I don't always find one of my pictures. Sometimes I land on a picture turned inside out, ink for paper: store a picture and you store its negative too. And sometimes I settle on a ghost, a picture I never stored, often a blend of the ones I did. The way I learned dug those valleys too.
   *Try it:* Press Static, then Remember. Do it a few times. Do you get a picture, a negative, or a ghost?
6. **Too many memories.** How many pictures fit? Scientists count that in different ways. For huge networks of random patterns, physicists worked out about 14 for every 100 squares, if a few wrong squares are allowed. Here we ask a stricter question: does every picture I've stored stay exactly as it is? And my pictures aren't random: the fish and the heart match in 77 of their 100 squares.
   *Try it:* Add pictures to my memory with the boxes on the shelf: try the fish and the heart. Watch the “holds still” marks. Does every picture still stay put when you hand it back exactly?
7. **Your turn.** Three things to find. Rebuild one of my pictures from a cue with at least 30 squares wrong. Catch me settling on a ghost. And overfill my memory until a picture I stored can't even hold still.
   *Try it:* The tracker under the grids ticks each one. Stuck? Press Use as cue on my face, rub out its left half, and press Remember; or put the fish and the heart on my shelf.

### The world

A 10 by 10 grid, 100 squares, each +1 (ink) or −1 (paper). Six pictures can be stored (a box on the shelf for each); three are stored at the start: siggy, mouse, feather.

- Siggy's face (siggy): a black cat's face with pointed ears, two square eyes and a nose
- the toy mouse (mouse): a toy mouse seen from the side, with a round ear, an eye and a curly tail
- the feather (feather): a feather lying on a slant, from bottom left to top right
- the fish (fish): a fish facing right, with a forked tail and an eye
- the heart (heart): a heart
- the paw print (paw): a cat's paw print: four toe beans over a big pad

Controls: a cue grid (draw with Pen, rub out with Eraser, Smudge flips 10 random squares, Static is a coin toss per square, Undo, Clear), Remember (settle, animated), Step (one square), the shelf (store or unstore pictures, Use as cue), the votes map (Votes or Links for one square; tap a square on her memory grid), the energy curve, and in free play Update order (one at a time or all at once).

### What the glow means

The right-hand grid is her memory as it settles. The orange square is the one being asked; while she steps or remembers, the votes map follows it. When she's still, the map describes the square with the dashed green outline (tap a square to move it). Votes and links are shown divided by 100. Siggy's face on the tour card turns puzzled at a ghost and bleps at a new find.

## The code the toy runs (exactly)

```js
// hopfield.js: Siggy's memory, a Hopfield network.
// This is the real code the toy runs, shown as it is.
// No libraries. A picture is a list of 100 numbers, one per
// square of a 10-by-10 grid: +1 for ink, -1 for paper.

// Store pictures (Hebb's rule). Every pair of squares gets a
// link: +1 for each picture where the two match (both ink or
// both paper), -1 for each where they differ. No square
// links to itself. Textbooks divide each link by the number
// of squares; that changes no decision, and whole numbers add
// up exactly, so a tie is really a tie. (The bench shows
// links and votes divided by 100.)
export function store(pictures, n = 100) {
  const w = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const p of pictures) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i !== j) w[i][j] += p[i] * p[j];
      }
    }
  }
  return w;
}

// The vote for square i: every other square's state times
// the link between them, added up. Positive says "be ink".
export function vote(w, s, i) {
  let total = 0;
  for (let j = 0; j < s.length; j++) total += w[i][j] * s[j];
  return total;
}

// One square listens to its vote and turns to agree with it.
// A vote of exactly 0 leaves it as it is. Returns true if
// the square changed.
export function update(w, s, i) {
  const v = vote(w, s, i);
  const next = v > 0 ? 1 : v < 0 ? -1 : s[i];
  const changed = next !== s[i];
  s[i] = next;
  return changed;
}

// The energy: low when squares agree with their links. It's
// divided by the number of squares, the textbooks' scale.
// Each change update() makes lowers it, by 2 × |vote| / 100.
export function energy(w, s) {
  let e = 0;
  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j < s.length; j++) e -= w[i][j] * s[i] * s[j];
  }
  return e / (2 * s.length);
}

// Remember: visit the squares one at a time, sweep after
// sweep, until a whole sweep changes nothing. `order(sweep)`
// gives each sweep's order. The same cue in the same order
// always settles the same way; the bench shuffles a new order
// each time you press Remember.
export function settle(w, s, order, maxSweeps = 50) {
  const flips = [];
  for (let sweep = 0; sweep < maxSweeps; sweep++) {
    let changed = 0;
    for (const i of order(sweep)) {
      if (update(w, s, i)) { changed++; flips.push(i); }
    }
    if (changed === 0) return { settled: true, sweeps: sweep + 1, flips };
  }
  return { settled: false, sweeps: maxSweeps, flips };
}
```

## The science, briefly

- Storage (Hebb's rule): w_ij = Σ over stored pictures of ξ_i ξ_j (whole numbers in the code, so ties are exact; textbooks and the bench's display divide by N = 100), w_ii = 0, so links are symmetric. Vote (local field): h_i = Σ_j w_ij s_j. Update: s_i = sign(h_i), unchanged when h_i = 0. Energy: E = −(1/2N) Σ_{i≠j} w_ij s_i s_j; a flip lowers E by 2|h_i|/N.
- The guarantee that E never rises needs symmetric links, no negative self-links (these have none) and one square at a time (Hopfield 1982). Updating all at once can end in a two-picture flicker: with the default three stored, a blank grid with one ink square (top row, third from the left) flickers.
- With the default three and 30 random squares flipped, recall was exact in over 99% of 600 seeded tries.
- Capacity: Hopfield estimated about 0.15 N from simulations with random memories (N = 30 and 100); Amit, Gutfreund & Sompolinsky (1985) found 0.138 N for very large networks of random patterns, with up to about 1.5% of units wrong, and an abrupt loss beyond. In this 100-square net, 81% of 14 random pictures hold still exactly (200 nets). Correlated pictures like these overlap and fill up sooner.
- Spurious states: whenever a stored picture holds still, its negative does too; some blends (majority votes of three stored pictures or their negatives) are stable, though not all. From 1000 static starts: 382 stored pictures, 409 negatives, 209 ghosts.
- History: Hopfield (1982) called his paper "a new modeling of this old and fundamental question"; related models came earlier (Nakano, Kohonen, Anderson, Amari, Little, early 1970s). Hopfield and Hinton shared the 2024 Nobel Prize in Physics.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§7.2 Hopfield networks).
- Hopfield 1982, PNAS 79(8):2554–2558, doi:10.1073/pnas.79.8.2554.
- Amit, Gutfreund & Sompolinsky 1985, PRL 55:1530, doi:10.1103/PhysRevLett.55.1530; PRA 32:1007, doi:10.1103/PhysRevA.32.1007; 1987, PRA 35:2293, doi:10.1103/PhysRevA.35.2293.
- McEliece, Posner, Rodemich & Venkatesh 1987, IEEE Trans. Inf. Theory 33(4):461–482, doi:10.1109/TIT.1987.1057328.
- Bruck 1990, Proc. IEEE 78(10):1579–1585, doi:10.1109/5.58341.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-7.1-7.2-5.8-facts.md

