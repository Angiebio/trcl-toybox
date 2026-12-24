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
All toys › Chapter 8: Networks with a memory

Toy 8.1 · about 12 minutes · Aggarwal §8.2, 8.2.2

Remember the Last Squeak

Your goal: help Siggy remember the last noise she heard, a squeak or a woof, even after a long quiet.

She hears one sound at a time and keeps a single number as her memory. Can you find one setting of her two knobs that gets five tapes right? On the way you'll meet a recurrent neural network: one small unit that feeds its memory into the next step, with the same knobs every time. A seven-step tour with Siggy, then the tapes, then she learns the knobs herself.

Start
Playing together? One of you presses for the next sound; the other predicts whether Siggy's memory bar will jump, flip or fade.

SHE HEARS, ONE AT A TIME
THE LAST NOISE: SQUEAK OR WOOF?
heard
in order
memory
h
u↓ w→
1
squeak
2
quiet
3
quiet
4
quiet
5
quiet
6
quiet
7
quiet
8
quiet
0
0.76
0.64
0.57
0.51
0.47
0.44
0.41
0.39
u 1.00
u 1.00
u 1.00
u 1.00
u 1.00
u 1.00
u 1.00
u 1.00
w 1.00
w 1.00
w 1.00
w 1.00
w 1.00
w 1.00
w 1.00

At the end: Hmm. I can't remember. memory 0.39 (it leans squeak, but not past my line)

Hear the next sound
Hear them all
Start again
Tapes
1
2
3
4
5
0 of 5

Fig. 1. The tape runs left to right, one sound per step. Under each sound, her memory after hearing it: up and orange toward “squeak”, down and lilac toward “woof”; the dashed marks are her ±0.5 line (at it or beyond, she says which; inside it, she won't; our game rule, not a probability). Each chip is one knob, a multiplier: u, the ear pull, on every arrow down from a sound; w, the memory pull, on every arrow from one step to the next. The chips of a kind always match.

Step 6 of 7 · Siggy says

Your turn: five tapes

A memory has to hold through the quiet, and let go when a new noise comes. Here are five tapes. One setting has to get all five right: no fiddling between tapes, because a real network uses the same knobs on everything it hears.

Find one memory pull and one ear pull that get all five tapes right. The tracker under the tape counts them.

Back
Skip to free play
Next
KNOBS · the same at every step
Memory pull (w)
1.00
Ear pull (u)
1.00

Each step: total = w × old memory + u × the sound (+1 squeak, −1 woof, 0 quiet). Her new memory is tanh(total), squashed to between −1 and 1.

One step, up close

Look at step
1 of 8

Step 1 (a squeak): total = memory pull × old memory + ear pull × sound = 1.00 × 0.00 + 1.00 × 1 = 1.00. Memory = tanh(1.00) = 0.76. (Before this step: her starting memory 0.) The sketch shows where that total sits on the S.

total −4
+4
0
1
−1

Start the tour again

Try this

Five tapes, one memory.

Find one memory pull and one ear pull that get all five tapes right, by hand. Each row checks itself as you move the knobs, and so does the tracker under the tape. (Settings found by learning don't count: this one's for your hands.)

Go to the knobs

1

A squeak, then a long quiet

Put it in the player

Siggy says can't remember
memory 0.39 · should say squeak

·

2

A woof, then a squeak

Put it in the player

Siggy says can't remember
memory 0.34 · should say squeak

·

3

A squeak, then a woof

Put it in the player

Siggy says can't remember
memory −0.38 · should say woof

·

4

Three squeaks, then a woof

Put it in the player

Siggy says can't remember
memory −0.04 · should say woof

·

5

A woof, then an even longer quiet

Put it in the player

Siggy says can't remember
memory −0.36 · should say woof

·

0 of 5 tapes right with these knobs.

More to try
What's the smallest memory pull that can get all five? (Hint: try it with the ear pull all the way up.)
Set the ear pull to 1. Can any memory pull get more than 2 tapes right? Why not?
Put tape 4 in the player (three squeaks, then a woof) and hear it one sound at a time with a big memory pull. Does each squeak make her lean harder?
In the last tour step, learning starts from a memory pull of 0.5 and an ear pull of 0.5, and gets all five right in 15 lessons. Watch the first few lessons: why do the knobs barely move at first?
Playing together? One of you sets the knobs and picks a tape; the other has to say what Siggy will answer before anyone presses Hear them all.

What just happened

You set the knobs of a recurrent neural network.

Siggy's memory was one number, carried from each step to the next. At every step she did the same thing: took her old memory times the memory pull, added the new sound times the ear pull, and squashed the total. With a memory pull of 1 or less, each quiet step shrank the memory until she wasn't sure of anything. Past about 1.1, it held. But a memory that holds too hard can't let go, so the ear pull had to be strong enough for a new noise to win.

It's recurrent because each step feeds its memory into the next. The tape drew the unit once per step, but there was only ever one unit, with one memory pull and one ear pull: using the same weights at every step is called weight sharing, and it's why the unit can read a tape of any length. And when it learned, each step's copy of the unit added its own share of the blame to the same knob. That's backpropagation through time.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a sound (+1, −1 or 0)	xt	the input at time t
her memory	ht	the hidden state
memory pull	w	the hidden-to-hidden (recurrent) weight, Whh
ear pull	u	the input-to-hidden weight, Wxh
each step's sum, squashed	ht = tanh(w·ht−1 + u·xt)	the recurrence
the same knobs every step		parameter (weight) sharing
the tape drawn step by step		the network unrolled (unfolded) in time
each copy's share of blame, added up	∂L/∂w = Σt ∂L/∂w(t), w(t) = step t's copy	backpropagation through time (BPTT)
reading her answer straight off her memory	(no yt = Whyht here)	a real network adds an output layer

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The recurrence

With sounds x1, x2, … and a starting memory h0 = 0, each step computes

ht = tanh(w·ht−1 + u·xt)

so ht depends on every sound so far, through ht−1. A real network usually adds a bias, and reads its answer out through another weight, Why (yt = Whyht); here Siggy reads her memory directly, and says which past ±0.5. Aggarwal's teaching slides write the same thing with lists of numbers and matrices, ht = tanh(Wxhxt + Whhht−1), and note that “the weight matrices Wxh, Whh, and Why are shared across layers”: by layers he means the steps of the unrolled tape, not a stack of layers.

tanh squashes any total to between −1 and 1. On a quiet step the sum is just w·ht−1, and for any number other than 0, tanh is closer to 0 than the number itself (a little closer for small numbers, much closer for big ones). So with w ≤ 1 her memory shrinks every quiet step; with w = 0.8 it shrinks by at least a fifth. Past w = 1 two settled memories appear, one leaning squeak and one leaning woof, and past about 1.1 they're beyond ±0.5. With w = 1.5 they sit at +0.86 and −0.86.

Why the same weights every step?

Sequences come in different lengths. A network with a separate weight for every position couldn't read a tape longer than the ones it was built for. Goodfellow, Bengio and Courville's Deep Learning puts it this way: recurrent networks rely on “sharing parameters across different parts of a model. Parameter sharing makes it possible to extend and apply the model to examples of different forms (different lengths, here) and generalize across them.”

The same book calls the hidden state “a kind of lossy summary of the task-relevant aspects of the past sequence of inputs”: a fixed-size number (or list of numbers) standing in for a past of any length. Siggy's memory can't replay the tape. It only knows which way it leans, and how hard.

Unrolling, and learning through time

In 1986 Rumelhart, Hinton and Williams pointed out that a recurrent network run for a while behaves exactly like a layered network with one layer per step, “as long as we constrain the weights at each level of the feedforward network to be the same”. To learn, they wrote, “keep track of the changes dictated for each weight at each level and then change each of the weights according to the sum of these individually prescribed changes.” That's the green bars in the last tour step: one share per copy, added up.

The method is called backpropagation through time; Paul Werbos's 1990 paper “Backpropagation through time: what it does and how to do it” is the classic tutorial, and lists others who had used it. Aggarwal's slides give the recipe in three lines: pretend the weights aren't shared, work out the blame on each copy, then “add up the gradients over the various copies of each weight.”

Each lesson here hears all five tapes, scores each one's ouch as (last memory − target)² / 2 with a target of +1 for a squeak and −1 for a woof, adds up the five tapes' blames on each knob, and moves each knob 0.1 times its total blame, downhill. From a memory pull of 0.5 it starts slowly: a small memory pull passes only a little of the learning signal back through the quiet steps. Toy 8.3 is about exactly that.

How this toy simplifies

One unit and one number of memory; larger recurrent networks usually carry many memory numbers, with a weight from each to each. Both knobs here run from 0 up; real weights can be negative too (a negative memory pull would flip her memory's sign every step). No mood (bias): many networks learn one, but we keep it at zero so that swapping squeaks and woofs exactly reverses her memory. Siggy reads her answer straight off her memory instead of through an output weight. And the “sure past ±0.5” rule is ours, a stand-in for how a real network's answer would be judged.

Holding a memory with a big memory pull works because the unit then has two settled states, one leaning squeak and one leaning woof, and quiet steps pull it toward whichever it's nearer. Bengio, Simard and Frasconi (1994) call storing information like this “information latching”, and showed that a memory this robust is hard to learn by gradient descent across long gaps. That's Toy 8.3, The Forgetting Problem.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0: §8.2 “The Architecture of Recurrent Neural Networks” and §8.2.2 “Backpropagation Through Time”. His first-edition teaching slides: charuaggarwal.net.
Jeffrey L. Elman, “Finding structure in time,” Cognitive Science 14 (1990): 179–211, doi:10.1207/s15516709cog1402_1.
Michael I. Jordan, Serial Order: A Parallel Distributed Processing Approach, ICS Report 8604 (Institute for Cognitive Science, UC San Diego, 1986).
David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, “Learning internal representations by error propagation,” in Parallel Distributed Processing, vol. 1 (MIT Press, 1986), ch. 8, pp. 354–355.
Paul J. Werbos, “Backpropagation through time: what it does and how to do it,” Proceedings of the IEEE 78, no. 10 (1990): 1550–1560, doi:10.1109/5.58337.
Ian Goodfellow, Yoshua Bengio and Aaron Courville, Deep Learning (MIT Press, 2016), ch. 10, deeplearningbook.org.
Yoshua Bengio, Patrice Simard and Paolo Frasconi, “Learning long-term dependencies with gradient descent is difficult,” IEEE Transactions on Neural Networks 5, no. 2 (1994): 157–166, doi:10.1109/72.279181.

Peek at the code

The whole unit, in 71 lines.

This is the exact code the toy runs, with no machine-learning library. run reads the tape forward, blame works backward through it for learning, and back is for Toy 8.3. You don't need it to play.

Show the code
// rnn.js: one recurrent unit, reading a sequence one step at a
// time. The real code Toys 8.1 and 8.3 run. No libraries.
//
// The unit has one memory, h, a number between -1 and 1. At
// every step it uses the SAME three numbers:
//   w  memory pull: how hard the old memory pulls on the new one
//   u  ear pull:    how hard this step's sound pulls on it
//   b  mood (bias): a fixed nudge added at every step

const tanh = Math.tanh;

// tanh's slope: how much its answer moves per tiny nudge of its
// total. It's 1 at a total of 0 and flattens out on both sides.
export const slope = (z) => 1 - tanh(z) ** 2;

// Forward through time. Each step:
//   total  = w × (the memory so far) + u × (this sound) + b
//   memory = tanh(total)
// The new memory is all it carries to the next step.
export function run({ w, u, b = 0, h0 = 0 }, sounds) {
  const steps = [];
  let h = h0;
  for (const x of sounds) {
    const z = w * h + u * x + b;
    steps.push({ x, before: h, z, h: tanh(z) });
    h = tanh(z);
  }
  return steps;
}

// Backward through time: how far the LAST memory would move per
// tiny nudge at each step (a sensitivity, not a fault).
//   byMemory[t]  per nudge to the memory made at step t
//   bySound[t]   per nudge to the sound heard at step t
// Walking back from the end, each step multiplies by its own
// slope × w: the same w every time, so the factors compound.
export function back({ w, u }, steps) {
  const n = steps.length;
  const byMemory = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last memory moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    byMemory[t] = g;
    const s = slope(steps[t].z);
    bySound[t] = g * s * u;
    g = g * s * w; // hand it to the step before
  }
  return { byMemory, bySound };
}

// Learning the three numbers (backpropagation through time).
// The ouch for one sequence: (last memory - target)² / 2.
// Each step is a copy of the same unit, so each copy gets its
// own share of blame for w, u and b, and the shares ADD UP.
export function blame({ w, u, b = 0, h0 = 0 }, sounds, target) {
  const steps = run({ w, u, b, h0 }, sounds);
  const n = steps.length;
  const perCopy = new Array(n); // each copy's blame on w
  let gw = 0, gu = 0, gb = 0;
  let g = steps[n - 1].h - target; // d(ouch)/d(last memory)
  for (let t = n - 1; t >= 0; t--) {
    const dz = g * slope(steps[t].z); // d(ouch)/d(total)
    perCopy[t] = dz * steps[t].before;
    gw += perCopy[t];
    gu += dz * steps[t].x;
    gb += dz;
    g = dz * w;
  }
  const ouch = (steps[n - 1].h - target) ** 2 / 2;
  return { ouch, w: gw, u: gu, b: gb, perCopy, steps };
}

Fig. 2. rnn.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1986 to 1990

The bit that could be guessed.

In 1990 Jeffrey Elman, a cognitive scientist at UC San Diego, gave a small network a memory of its own last state. At each step it copied its hidden units into what he called “context units”, and read them back in with the next input. “These context units thus provide the network with memory.” He built on a 1986 design by Michael Jordan, whose network fed back its own outputs instead.

One of his tests was a stream of 3,000 bits, fed in one at a time, in which every third bit was the XOR of the two before it (1 if they differed, 0 if they matched). The network's job was to guess the next bit, with just two hidden units. There was no way to guess the first two bits of each triple: they were random. Elman found it applied the XOR rule at every step, which is guaranteed right every third bit and sometimes right by luck in between. Averaged over many runs, its error dipped at exactly the steps where a guess was possible. “The error drops at those points in the sequence where a correct prediction is possible; at other points, the error is high.”

Elman trained his network with ordinary backpropagation at each step; the copy into the context units was fixed. Learning through the whole unrolled tape, the way Siggy did in the last tour step, is backpropagation through time.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/rnn/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 7.2
Dream a Little Dream
Next · Toy 8.3 →
The Forgetting Problem

Chapter 8 · Recurrent Neural Networks

8.1
Remember the Last Squeak
you're here
8.2
Guess the Next Letter
coming
8.3
The Forgetting Problem
8.4
Gates for Remembering

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Remember the Last Squeak · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/rnn/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 8.1, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/rnn (MIT).

## The learner's goal

Help Siggy (a cartoon black kitten) remember the last noise she heard, a squeak or a woof, even after a long quiet. She hears one sound at a time and keeps one number as her memory (the hidden state h, from −1 to 1); she says squeak at +0.5 or more and woof at −0.5 or less (our cutoff, marked on the tape), and won't say in between; her memory is a lean, not a probability. Each step: total = w × (old memory) + u × (this sound), memory = tanh(total), with a squeak +1, a woof −1, quiet 0, and the same memory pull w and ear pull u at every step (a recurrent neural network with one unit, unrolled in time). The challenge: one setting of w and u that gets all five tapes right.

## How to help

- Ask before telling. "What happens to her memory on a quiet step if the memory pull is 0.8?" works better than the answer.
- Don't hand over a winning setting unless they ask outright. 1,307 of the 4,941 slider settings get all five tapes right. Hints, in order: (1) on a quiet step the memory is multiplied by about w and squashed, so with w under 1 it shrinks every step; (2) past about 1.1 it settles at a value that stays above 0.5; (3) a big memory pull holds so hard that one woof can't knock it over, so the ear pull has to be bigger still; (4) at an ear pull of 1, no memory pull gets more than two tapes right.
- It's recurrent because each step feeds its memory into the next. The same two knobs are used at every step: that's weight sharing, and it's why it can read a tape of any length. The tape draws the one unit once per step (unrolled in time); each chip is one knob, a multiplier (u on the arrows down from the sounds, w on the arrows between steps), and the chips of a kind all change together.
- Her memory is one number, a summary, not a recording: she can't replay the tape. Real recurrent networks carry a list of numbers (a vector), but it's still a fixed-size, lossy summary of the past (Goodfellow et al. 2016: "a kind of lossy summary").
- Learning (the last tour step): each tape's ouch is (last memory − target)² / 2, with targets +1 (squeak) and −1 (woof). Each lesson works out how each tape's ouch would change if w or u moved (backpropagation through time), adds the five tapes' blames, and steps downhill: knob − 0.1 × total blame. Within a tape, each copy of the unit gets a share of the blame on w (shares can have either sign), and they add up to that tape's blame on w. From w = 0.5, u = 0.5 it starts slowly (a small memory pull passes back a small signal) and finds all five within about fifteen lessons. Settings found by learning don't count for the challenge; it's meant to be done by hand.
- The mood (bias) is 0 throughout, so that swapping squeaks and woofs exactly reverses her memory. Many real networks learn a bias.
- Toy words first: memory (hidden state h), memory pull (recurrent weight w), ear pull (input weight u), unrolled (unfolded in time), shares of blame (each time step's gradient contribution), a lesson (one step of gradient descent). The learners are often outside computer science; keep math optional.

## What the toy shows

A recurrent network reads one thing at a time and carries a memory forward.

### The guided tour (what Siggy says, step by step)

1. **One sound at a time.** I'm listening at the mouse hole. A squeak means the mouse is there; a woof from the dog next door sends it running. The sounds come one at a time, and after each one I keep a single number as my memory, from −1 to 1: near 1 means "the last noise was a squeak", near −1 "a woof". It isn't a chance, just which way I lean and how hard. At my line, ±0.5 (dashed on the tape), or beyond it, I'll say which; inside it, I won't.
   *Try it:* Press the orange button to hear the next sound, again and again, to the end of the tape. At the end, do I still remember the squeak?
2. **Give the old memory a pull.** I forgot it at once! After the squeak my memory was 0.76, and one quiet step later it was 0.00. Each step, I add two pulls: my memory pull (w) times my old memory, and my ear pull (u) times the new sound (+1 for a squeak, −1 for a woof, 0 for quiet). Then I squash the total with an S-shaped curve called tanh, so my memory stays between −1 and 1 instead of growing without end. My memory pull is 0, so the old memory counts for nothing.
   *Try it:* Drag the memory pull up to 0.8. How long does the squeak last now?
3. **One unit, used at every step.** Look at the little chips on the tape. Each one is a multiplier. Every arrow from one step to the next carries my memory pull (w), which multiplies my old memory; every arrow down from a sound carries my ear pull (u), which multiplies the sound (so on a quiet step, the ear pull adds nothing). It looks like eight machines, but it's one, used eight times and drawn once per step: unrolled in time. Same two knobs, every step.
   *Try it:* Drag the memory pull and watch every w chip change at once. Then the ear pull, and its u chips.
4. **Past 1, it can hold.** With a memory pull of 0.8 (and an ear pull of 1), each quiet step keeps only part of my memory: 0.76, 0.54, 0.41... and by the end, 0.12. I'm not sure of anything. A pull of 1 or less shrinks my memory on every quiet step. Above 1, a memory can last forever. But will it stay past my line?
   *Try it:* Drag the memory pull past 1. Try 1.05, then 1.10: which keeps me sure of the squeak at the end of the tape?
   *Note:* Tap any step on the tape (or use the step slider) to see its sum worked out.
5. **Stuck on the squeak.** A big memory pull holds: with 1.5 my memory settles at 0.86 through all that quiet. But here's a new tape, a squeak and then a woof, and I've set my memory pull to 2.5 and my ear pull to 1.5. Before the woof my memory is 0.99; the woof only knocks it down to 0.75, and it climbs back to 0.99. I'm sure it was a squeak. Wrong!
   *Try it:* Raise the ear pull until the woof wins and I end up sure it was a woof.
6. **Your turn: five tapes.** A memory has to hold through the quiet, and let go when a new noise comes. Here are five tapes. One setting has to get all five right: no fiddling between tapes, because a real network uses the same knobs on everything it hears.
   *Try it:* Find one memory pull and one ear pull that get all five tapes right. The tracker under the tape counts them.
7. **Let it learn.** You found the knobs by hand. A network finds them by learning. Each tape gets an ouch for missing its target (+1 for a squeak, −1 for a woof). A lesson works out how the five tapes' ouches would change if each knob moved a little, adds those blames up, and nudges both knobs downhill. Because the same memory pull is used at every step, each step's copy of the unit gets its own share of the blame, and the shares add up; some can point the other way. The green bars under the tape are this tape's shares.
   *Try it:* Press One lesson a few times, then Ten lessons. Watch the shares, the knobs and the tracker.

### The world

**Sounds:** a squeak (+1, the mouse at the mouse hole), a woof (−1, the dog next door), quiet (0). Her memory starts at 0.
**Knobs:** memory pull w (0 to 3, steps of 0.05), ear pull u (0 to 4, steps of 0.05).
**What she says at the end:** "squeak" if her last memory is at least 0.5, "woof" if it's at most −0.5, otherwise "can't remember".
**The five tapes (the challenge):**
1. A squeak, then a long quiet: squeak, quiet, quiet, quiet, quiet, quiet, quiet, quiet → squeak
2. A woof, then a squeak: woof, quiet, quiet, squeak, quiet, quiet, quiet, quiet → squeak
3. A squeak, then a woof: squeak, quiet, quiet, quiet, woof, quiet, quiet, quiet → woof
4. Three squeaks, then a woof: squeak, squeak, squeak, woof, quiet → woof
5. A woof, then an even longer quiet: woof, quiet, quiet, quiet, quiet, quiet, quiet, quiet, quiet, quiet → woof
Controls: Hear the next sound, Hear them all, Start the tape again; the five tape buttons; the two knobs; a "look at step" slider (or tap a step on the tape) showing that step's sum; and, in the last tour step and free play, One lesson, Ten lessons and Start learning again. Not every control shows on every tour step.

### What the glow means

The tape runs left to right, one column per sound (a mouse picture is a squeak, a dog picture a woof, a small circle quiet). Under each sound, a box shows her memory after that sound: an orange bar up for squeak-ish, a lilac bar down for woof-ish, the number under it. Arrows down from each sound carry a chip with the ear pull (u); arrows from each box to the next carry a chip with the memory pull (w). Every chip of a kind shows the same number and they pulse together when a knob moves. Columns she hasn't heard yet are faded with a question mark. While learning, green bars under the tape show each copy's share of the blame on w. Under the tape: Siggy's face and what she says, and the five tapes with a tick or a cross for the current knobs.

## The code the toy runs (exactly)

```js
// rnn.js: one recurrent unit, reading a sequence one step at a
// time. The real code Toys 8.1 and 8.3 run. No libraries.
//
// The unit has one memory, h, a number between -1 and 1. At
// every step it uses the SAME three numbers:
//   w  memory pull: how hard the old memory pulls on the new one
//   u  ear pull:    how hard this step's sound pulls on it
//   b  mood (bias): a fixed nudge added at every step

const tanh = Math.tanh;

// tanh's slope: how much its answer moves per tiny nudge of its
// total. It's 1 at a total of 0 and flattens out on both sides.
export const slope = (z) => 1 - tanh(z) ** 2;

// Forward through time. Each step:
//   total  = w × (the memory so far) + u × (this sound) + b
//   memory = tanh(total)
// The new memory is all it carries to the next step.
export function run({ w, u, b = 0, h0 = 0 }, sounds) {
  const steps = [];
  let h = h0;
  for (const x of sounds) {
    const z = w * h + u * x + b;
    steps.push({ x, before: h, z, h: tanh(z) });
    h = tanh(z);
  }
  return steps;
}

// Backward through time: how far the LAST memory would move per
// tiny nudge at each step (a sensitivity, not a fault).
//   byMemory[t]  per nudge to the memory made at step t
//   bySound[t]   per nudge to the sound heard at step t
// Walking back from the end, each step multiplies by its own
// slope × w: the same w every time, so the factors compound.
export function back({ w, u }, steps) {
  const n = steps.length;
  const byMemory = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last memory moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    byMemory[t] = g;
    const s = slope(steps[t].z);
    bySound[t] = g * s * u;
    g = g * s * w; // hand it to the step before
  }
  return { byMemory, bySound };
}

// Learning the three numbers (backpropagation through time).
// The ouch for one sequence: (last memory - target)² / 2.
// Each step is a copy of the same unit, so each copy gets its
// own share of blame for w, u and b, and the shares ADD UP.
export function blame({ w, u, b = 0, h0 = 0 }, sounds, target) {
  const steps = run({ w, u, b, h0 }, sounds);
  const n = steps.length;
  const perCopy = new Array(n); // each copy's blame on w
  let gw = 0, gu = 0, gb = 0;
  let g = steps[n - 1].h - target; // d(ouch)/d(last memory)
  for (let t = n - 1; t >= 0; t--) {
    const dz = g * slope(steps[t].z); // d(ouch)/d(total)
    perCopy[t] = dz * steps[t].before;
    gw += perCopy[t];
    gu += dz * steps[t].x;
    gb += dz;
    g = dz * w;
  }
  const ouch = (steps[n - 1].h - target) ** 2 / 2;
  return { ouch, w: gw, u: gu, b: gb, perCopy, steps };
}
```

## The science, briefly

- The unit: h_t = tanh(w·h_{t−1} + u·x_t), h_0 = 0 (Aggarwal's slides write h_t = tanh(W_xh x_t + W_hh h_{t−1}), with the weight matrices "shared across layers").
- Unrolling: Rumelhart, Hinton & Williams (1986) showed a recurrent net run for a while behaves like a feedforward net with "the weights at each level ... the same", and that the changes for each copy are added: "the sum of these individually prescribed changes". Backpropagation through time is backprop on that unrolled graph (Goodfellow et al. 2016, §10.2); Werbos (1990) is the classic tutorial.
- Parameter sharing "makes it possible to extend and apply the model to examples of different forms (different lengths, here)" (Goodfellow et al. 2016, ch. 10).
- History: Jordan (1986) fed a network's outputs back in; Elman (1990) fed back its hidden units through "context units" (the simple recurrent network). Elman trained his with ordinary backprop at each step, with the copy-back connections "fixed at 1.0"; he didn't use backpropagation through time.
- Holding a memory with w > 1 works because the unit has two settled states (near +0.86 and −0.86 at w = 1.5). Bengio, Simard & Frasconi (1994) call storing a bit this way "information latching" and show it fights with learning by gradient descent over long spans: Toy 8.3.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §8.2 "The Architecture of Recurrent Neural Networks" (p. 267), §8.2.2 "Backpropagation Through Time" (p. 273); first-edition slides: http://www.charuaggarwal.net/Chap7slides.pdf
- Elman, "Finding structure in time", Cognitive Science 14 (1990) 179–211, doi:10.1207/s15516709cog1402_1
- Jordan, Serial Order: A Parallel Distributed Processing Approach, ICS Report 8604, UC San Diego, 1986
- Rumelhart, Hinton & Williams, "Learning internal representations by error propagation", in Parallel Distributed Processing, vol. 1, MIT Press 1986, ch. 8, pp. 354–355
- Werbos, "Backpropagation through time: what it does and how to do it", Proceedings of the IEEE 78(10) (1990) 1550–1560, doi:10.1109/5.58337
- Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, ch. 10, https://www.deeplearningbook.org/contents/rnn.html
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-8-facts.md

