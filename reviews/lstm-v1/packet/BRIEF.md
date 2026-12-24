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

Toy 8.4 · Aggarwal §8.5–8.6

Gates for Remembering

Your goal: set the three gates on Siggy's memory belt so she remembers the last squeak or woof across forty steps of rustling grass.

On the way you'll meet the LSTM (long short-term memory), a memory cell with a belt and three gates that decide what to keep, what to write and what to show. A six-step tour with Siggy, then five long tapes to get right.

Start
Playing together? One of you sets the keep dials, the other the write dials, and you have to agree on show.

A SQUEAK, THEN FORTY STEPS OF RUSTLING
?
THREE GATES: KEEP, WRITE, SHOW
heard
in order
belt
c
write ↓
keep →
answer
h
show ↓
matters
at the end
thousand
1
thousandth
millionth
billionth
trillionth
1
2
−0.30
3
−0.20
4
0.10
5
−0.30
6
−0.10
7
−0.20
8
0.20
9
−0.30
10
−0.20
11
−0.10
12
−0.30
13
−0.20
14
0.10
15
−0.30
16
−0.10
17
−0.20
18
0.20
19
−0.30
20
−0.20
21
−0.10
22
−0.30
23
−0.20
24
0.10
25
−0.30
26
−0.10
27
−0.20
28
0.20
29
−0.30
30
−0.20
31
−0.10
32
−0.30
33
−0.20
34
0.10
35
−0.30
36
−0.10
37
−0.20
38
0.20
39
−0.30
40
−0.20
0
0.48
−0.03
−0.20
0.00
−0.27
−0.23
−0.31
0.04
−0.25
−0.32
−0.26
−0.40
−0.39
−0.10
−0.32
−0.26
−0.32
0.03
−0.25
−0.32
−0.26
−0.40
−0.39
−0.10
−0.32
−0.26
−0.32
0.03
−0.25
−0.32
−0.26
−0.40
−0.39
−0.10
−0.32
−0.26
−0.32
0.03
−0.25
−0.32
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
0.22
−0.01
−0.10
0.00
−0.13
−0.11
−0.15
0.02
−0.12
−0.15
−0.13
−0.19
−0.18
−0.05
−0.15
−0.13
−0.15
0.02
−0.12
−0.15
−0.13
−0.19
−0.19
−0.05
−0.15
−0.13
−0.15
0.02
−0.12
−0.15
−0.13
−0.19
−0.19
−0.05
−0.15
−0.13
−0.15
0.02
−0.12
−0.15
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
×0.5
1 in 550 billion

Hmm. I can't remember. answer −0.15 · belt −0.32

Tapes
1
2
3
4
5
0 of 5

Fig. 1. Forty sounds, left to right. The belt (the cell state) carries a number from step to step; each chip is a gate, a multiplication by a number from 0 (shut) to 1 (open), with a green fill to match. Write comes down onto the belt, keep sits on the belt between steps, show comes down to her answer. The tape scrolls sideways.

Step 6 of 6 · Siggy says

Your turn: five tapes

Five tapes, forty steps each, and one setting of the five dials for all of them. Here you set the gates by hand for two kinds of sound. In a real LSTM, each gate is a tiny neuron of its own that looks at the sound and the last answer and works out how open to be, and learning sets its pulls.

Set the dials so all five tapes come out right. The tracker under the tape counts them.

Back
Free play
KEEP · the forget gate, f: 1 keeps it all, 0 forgets
on a squeak or woof
0.50
on a rustle
0.50
WRITE · the input gate, i: how much of the new sound goes on
on a squeak or woof
0.50
on a rustle
0.50
SHOW · the output gate, o: how much of the belt she answers with
every step
0.50

Each step: belt = keep × belt + write × tanh(2 × sound). Her answer = show × tanh(belt). A squeak is +1, a woof −1, a rustle a little either way.

One step, up close

Look at step
1 of 40

Step 1 (a squeak; the gates for a squeak or woof). Kept: keep × belt = 0.50 × 0.00 = 0.00. The new sound, ready to write: tanh(2 × 1.00) = 0.96; written: write × that = 0.50 × 0.96 = 0.48. Belt: 0.00 + 0.48 = 0.48. Answer: show × tanh(belt) = 0.50 × 0.45 ≈ 0.22. This step's belt still matters at the end: 1 in 550 billion.

Start the tour again

Try this

Five long tapes, three gates.

Set the five dials so all five tapes come out right. Each row checks itself as you move the dials, and so does the tracker under the tape. Any setting you make yourself counts, during the tour or after it.

Take me to the challenge

1

A squeak, then 39 rustles

39 rustles

Put it on the bench

Siggy says can't remember
answer −0.15 · should say squeak

·

2

A woof, then 39 rustles

39 rustles

Put it on the bench

Siggy says can't remember
answer 0.19 · should say woof

·

3

A squeak, then a woof at step 20

18 rustles
20 rustles

Put it on the bench

Siggy says can't remember
answer 0.13 · should say woof

·

4

A woof, then a squeak at step 12

10 rustles
28 rustles

Put it on the bench

Siggy says can't remember
answer −0.19 · should say squeak

·

5

A squeak, and another at step 16

14 rustles
24 rustles

Put it on the bench

Siggy says can't remember
answer −0.19 · should say squeak

·

0 of 5 tapes right with these gates.

More to try
We tried every setting of the five dials, all 4,084,101 of them. 188 get all five tapes right, and every one has keep on a rustle at exactly 1 and write on a rustle at exactly 0. Why do forty steps make those two so strict? (Keep at 0.95 would leave 0.95³⁹, about 0.14, of the belt.)
With every tape right, look at the bottom row on tape 3 (a squeak, then a woof at step 20). Why does step 1 matter exactly 0 at the end? Is that a bug, or the forget gate doing its job?
Set show to 0.5. Can she ever be sure, however full the belt? (Her answer is show × tanh(belt), and tanh never reaches 1.)
Playing together? One of you hides one dial's value; the other has to work it out from the tape alone.

What just happened

You ran an LSTM's gates by hand.

Siggy's memory was a belt carrying one number, with three gates, each a multiplication by a number between 0 and 1. Keep at 1 on a rustle let the memory ride through forty steps unchanged; write at 0 on a rustle kept the noise off the belt; write and show wide open put the squeak on and read it out. And keep turned low on a squeak or woof let a new noise replace the old one instead of piling on top of it.

The bottom row showed the part that makes this matter for learning. On the way back, the belt multiplies by keep and nothing else, so with keep at 1, step 1 still mattered exactly 1 after forty steps. Toy 8.3's memory, held by a pull of 1.5, passed back 1 in 3.76 quadrillion over the same forty steps. The belt is a road back that doesn't shrink, as long as keep stays at 1.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
the belt	ct	the cell state
keep	ft	the forget gate (1 means keep)
write	it	the input gate
show	ot	the output gate
the new sound, ready to write	gt = tanh(…)	the candidate (cell input)
her answer	ht = ot · tanh(ct)	the hidden state (the cell's output)
the belt, step to step	ct = ft · ct−1 + it · gt	the cell update
keep at 1, nothing written	∂ct/∂ct−1 = 1	the constant error carousel (CEC)

The science below · optional

For the curious: the math and the sources.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the formulas or the history behind it.

The cell, in symbols

The usual (“vanilla”) LSTM, as Greff and colleagues lay it out, without the extra connections some versions add:

ft, it, ot = σ(W xt + R ht−1 + b), one set of pulls each
gt = tanh(Wg xt + Rg ht−1 + bg)
ct = ft · ct−1 + it · gt
ht = ot · tanh(ct)

σ is the S curve from 0 to 1, which is why every gate is a number between 0 and 1. In a real network each of these is a list of numbers, and the multiplications are number by number. Aggarwal's slides use the same letters, i, f, o and c, and call the candidate the “cell increment”. (Other sources use other letters: in Goodfellow, Bengio and Courville's book, g is the input gate.)

Why nothing fades along the belt

From ct = ft · ct−1 + it · gt, a nudge to the belt at one step reaches the next multiplied by ft, and nothing else: there's no tanh slope on the belt's own road. So

∂cT/∂c1 = f2 · f3 · … · fT

which is exactly 1 when every keep is 1. Aggarwal's slides: “Partial derivative of ct with respect to ct−1 is f ⇒ multiply gradient flow with f!” Compare Toy 8.3, where each step multiplied by the pull times a tanh slope, and a memory held steady sat where that slope was small.

This doesn't make fading impossible. With keep at 0.95 the belt's road still shrinks, to 0.135 after 39 steps, and other roads through a real network (through the answer and back into the gates) can still fade. Aggarwal's own wording is careful: “less likely to cause vanishing gradients”. Gers and colleagues noted that error flowing outside the cells “tends to decay exponentially anyway”.

Who added what

Sepp Hochreiter and Jürgen Schmidhuber described long short-term memory in a 1995 technical report in Munich, and published it in Neural Computation in 1997. Their memory cell was built around a unit that passed its value to itself with weight 1.0, which they called the constant error carousel, guarded by two gates: “A multiplicative input gate unit is introduced to protect the memory contents stored in j from perturbation by irrelevant inputs, and a multiplicative output gate unit is introduced to protect other units from perturbation by currently irrelevant memory contents stored in j.” There was no forget gate. Its belt kept everything, and in their experiments it was reset before each new sequence.

Felix Gers, Jürgen Schmidhuber and Fred Cummins found that without those resets, on a long continuous stream, “the state may grow indefinitely and eventually cause the network to break down.” Their fix (ICANN 1999; Neural Computation 2000): “we replace standard LSTM's constant CEC weight 1.0 by the multiplicative forget gate activation.” They started it near 1, so the cell “will not explicitly forget anything until it has learned to forget.”

Later comparisons agreed it mattered. Greff and colleagues (2017) tried eight variants of the LSTM on three tasks and found “the forget gate and the output activation function to be its most critical components”. Jozefowicz, Zaremba and Sutskever (2015) found that starting the forget gate's bias at 1 “closes the gap between the LSTM and the GRU”, a simpler gated cell from Cho and colleagues (2014). The picture of the cell state as a conveyor belt is Christopher Olah's, from a 2015 blog post: “The cell state is kind of like a conveyor belt.”

How this toy simplifies

One cell, one number on the belt. In a real LSTM each gate is a little neuron of its own: it looks at the current input and the cell's last answer, ht−1, and works out how open to be, and learning sets its pulls. Here you set each gate's openness directly, once for a squeak or woof and once for a rustle (and show once). That's exactly what a gate neuron with one input, “is this a squeak or a woof?”, could produce, but nothing here looks at the last answer. The new sound to write is tanh(2 × sound), with no pulls to learn. And “sure past ±0.5” is our rule.

The bottom row measures how much a nudge to the belt at each step is still on the belt at the end, ∂cT/∂ct. That's the belt's own road. A learning signal for her answer would also pass through show and tanh at the end, the same for every step.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0: §8.5 “Long Short-Term Memory (LSTM)” and §8.6 “Gated Recurrent Units (GRUs)”. His first-edition teaching slides: charuaggarwal.net.
Sepp Hochreiter and Jürgen Schmidhuber, “Long short-term memory,” Neural Computation 9, no. 8 (1997): 1735–1780, doi:10.1162/neco.1997.9.8.1735.
Felix A. Gers, Jürgen Schmidhuber and Fred Cummins, “Learning to forget: continual prediction with LSTM,” Neural Computation 12, no. 10 (2000): 2451–2471, doi:10.1162/089976600300015015.
Klaus Greff, Rupesh K. Srivastava, Jan Koutník, Bas R. Steunebrink and Jürgen Schmidhuber, “LSTM: a search space odyssey,” IEEE Transactions on Neural Networks and Learning Systems 28, no. 10 (2017): 2222–2232, doi:10.1109/TNNLS.2016.2582924.
Rafal Jozefowicz, Wojciech Zaremba and Ilya Sutskever, “An empirical exploration of recurrent network architectures,” ICML 2015, PMLR 37:2342–2350.
Kyunghyun Cho and colleagues, “Learning phrase representations using RNN encoder–decoder for statistical machine translation” (2014), arXiv:1406.1078.
Christopher Olah, “Understanding LSTM Networks” (2015), colah.github.io.

Peek at the code

The whole cell, in 52 lines.

This is the exact code the toy runs, with no machine-learning library. runCell reads the tape forward; backCell walks back along the belt. You don't need it to play.

Show the code
// lstm.js: one LSTM cell, reading a sequence one step at a
// time. The real code Toy 8.4 runs. No libraries.
//
// The cell keeps its memory on a belt, c (the cell state), and
// shows an answer, h. Three gates, each a number from 0 to 1:
//   keep  (forget gate, f): how much of the belt stays on
//   write (input gate, i):  how much of the new sound goes on
//   show  (output gate, o): how much of the belt she shows
// 1 means wide open, 0 means shut. A keep of 1 keeps it all.

const tanh = Math.tanh;
const slope = (z) => 1 - tanh(z) ** 2; // tanh's slope, at most 1

// gatesFor(sound) says how open each gate is for this sound.
// (In a real LSTM each gate is a little neuron that works that
// out from the sound and the last answer; the toy sets it.)
// u is how strongly a sound becomes something to write.
export function runCell(gatesFor, sounds, { u = 2 } = {}) {
  const steps = [];
  let c = 0; // the belt starts empty
  for (const x of sounds) {
    const { f, i, o } = gatesFor(x);
    const g = tanh(u * x);      // the new sound, ready to write
    const kept = f * c;         // what stays on the belt
    c = kept + i * g;           // keep some, add some
    const h = o * tanh(c);      // show some of the belt
    steps.push({ x, f, i, o, g, kept, c, h });
  }
  return steps;
}

// Backward along the belt. belt[t]: how much of a tiny nudge to
// the belt at step t is still on the belt at the end. Each step
// back multiplies by that step's keep, f, and nothing else: no
// slope, no squashing, so with keep at 1 nothing shrinks.
// bySound[t]: how far the LAST answer would move per tiny nudge
// to the sound at step t (its value, not its kind).
export function backCell(steps, { u = 2 } = {}) {
  const n = steps.length;
  const last = steps[n - 1];
  const out = last.o * slope(last.c); // last answer, per belt nudge
  const belt = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last belt moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    const s = steps[t];
    belt[t] = g;
    bySound[t] = out * g * s.i * u * (1 - s.g ** 2);
    g = g * s.f; // the belt hands it back, times keep
  }
  return { belt, bySound, out };
}

Fig. 2. lstm.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1995 to 2000

The gate that learned to forget.

In 1995 Sepp Hochreiter and Jürgen Schmidhuber wrote up long short-term memory as a technical report in Munich; the journal paper followed in 1997. At its heart was a unit that passed its value to itself with weight 1.0, so the learning signal could travel back through it without shrinking, guarded by an input gate and an output gate.

It had no way to let go. In their experiments, the memory was reset before each new sequence. Felix Gers, Schmidhuber and Fred Cummins asked what happens on one long stream with nobody to press reset. Their answer: the cells' states can grow without limit, until they saturate. In 1999 and 2000 they replaced the fixed 1.0 with a gate the network learns, the forget gate.

They started it near 1, so the cell “will not explicitly forget anything until it has learned to forget.” A large comparison of LSTM variants, published in 2017, found the forget gate one of its two most critical parts.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/lstm/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 8 · Recurrent Neural Networks

8.1
Remember the Last Squeak
coming
8.2
Guess the Next Letter
coming
8.3
The Forgetting Problem
coming
8.4
Gates for Remembering
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Gates for Remembering · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/lstm/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 8.4, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/lstm (MIT).

## The learner's goal

Set the three gates on Siggy's memory belt so she remembers the last squeak or woof across forty steps of rustling grass. Siggy (a cartoon black kitten) has one LSTM cell: a belt (the cell state c) and three gates, each from 0 (shut) to 1 (open). Each step: kept = keep × belt; belt = kept + write × tanh(2 × sound); answer = show × tanh(belt). Keep is the forget gate f (1 keeps everything), write the input gate i, show the output gate o. A squeak is +1, a woof −1, a rustle a small value between −0.3 and 0.3. She's sure past ±0.5. The learner sets keep and write separately for a squeak-or-woof and for a rustle, and show once: five dials. The challenge: one setting that gets all five 40-step tapes right.

## How to help

- Ask before telling. "What happens to the belt on a rustle if keep is 0.95, thirty-nine times?" works better than the answer.
- Don't hand over a winning setting unless they ask outright. 188 of the 4,084,101 dial settings solve all five tapes. Hints, in order: (1) on a rustle, keep has to be all the way at 1: even 0.95 keeps only 0.95³⁹ ≈ 0.135 of the belt; (2) on a rustle, write has to be shut (0), or the rustles pile up and drag the memory off; (3) write on a squeak or woof wide open, and show near 1, so the answer gets past 0.5; (4) on a squeak or woof, keep has to be low, so a new noise replaces the old one instead of adding to it (two tapes have a squeak and then a woof, or a woof and then a squeak).
- Keep (the forget gate) means keep: 1 keeps everything, 0 forgets everything. Its textbook name is the opposite way round, which trips people up.
- Why the belt matters: on the way back, the belt multiplies by keep and nothing else (no tanh slope), so with keep at 1 a nudge to the belt at step 1 is still all there at step 40 (the bottom row shows exactly 1). Compare Toy 8.3, where a memory held by a pull of 1.5 passes back about 0.39 per step. Along the belt's own road the slope is exactly the forget gate's value (Aggarwal's slides: "Partial derivative of c_t with respect to c_{t−1} is f").
- LSTM doesn't make vanishing gradients impossible: with keep below 1 the belt's road still shrinks as keep^steps, and other roads through the network can still fade. Aggarwal's wording: "less likely to cause vanishing gradients".
- Simplifications to say if asked: in a real LSTM each gate is a sigmoid neuron that looks at the current input and the last answer h (f = σ(W_f x + R_f h + b_f)); here each gate's openness is set by hand for two kinds of sound (exactly what a gate neuron with one input, "is this a squeak or a woof?", could produce), and nothing looks at the last answer. Real LSTMs carry many numbers per step, and learning sets their gates' pulls.
- History, carefully: Hochreiter & Schmidhuber described LSTM in a 1995 technical report and published it in 1997; that cell had input and output gates and a self-connection fixed at 1.0 (the constant error carousel), but no forget gate. Gers, Schmidhuber & Cummins added the forget gate (ICANN 1999; Neural Computation 2000). The "conveyor belt" picture is Christopher Olah's (2015 blog post).
- Toy words first: belt (cell state c), keep (forget gate f), write (input gate i), show (output gate o), answer (hidden state h), the new sound ready to write (the candidate, tanh of the input). The learners are often outside computer science; keep math optional.

## What the toy shows

An LSTM's forget, input and output gates, as dials you can turn.

### The guided tour (what Siggy says, step by step)

1. **A belt for memories.** This memory is different. Instead of one number, squashed at every step, I have a belt (the cell state) that carries a number along, and three gates, each a dial from 0 (shut) to 1 (wide open). Keep: how much of the belt stays on at each step. Write: how much of the new sound goes on. Show: how much of the belt I answer with. Every gate is half open now. The squeak goes on as 0.48, but half the belt falls off every step while rustles get written on, and by step 40 the belt holds −0.32: all rustle, no squeak.
   *Try it:* Drag keep, on a rustle, all the way to 1. Does the squeak stay on the belt now?
2. **Shut out the rustles.** Now nothing falls off, but every rustle still gets half-written onto the belt, and they pile up: by step 40 the belt is −4.56, and my answer is −0.4998. I almost said woof!
   *Try it:* Drag write, on a rustle, all the way down to 0.
3. **Write it, show it.** The squeak rides the belt untouched now: 0.48 at step 1, 0.48 at step 40. But only half of it went on, and I'm only showing half of the belt, so my answer is 0.22. Not sure enough.
   *Try it:* Open write, on a squeak or woof, and show, all the way to 1.
4. **Nothing fades on the belt.** My answer is 0.75, a squeak, 39 steps later. Now look at the bottom row: how much a nudge to the belt at each step still matters to the belt at the end. On the way back, the belt multiplies by keep and nothing else, no slope. Keep is 1, so step 1 matters 1. In The Forgetting Problem, a memory held by a pull of 1.5 kept only 1 in 3.76 quadrillion over the same 40 steps.
   *Try it:* Drag keep, on a rustle, down to 0.95. How much does step 1 matter now? And the squeak?
   *Note:* Tap any step on the tape (or use the step slider) to see its gates worked out.
5. **A new noise.** With keep at 0.95, step 1 matters only 0.135 after 40 steps, and my answer fades to 0.13. So keep stays at 1 on a rustle. But on this tape a woof comes after the squeak, and with keep at 1 on a squeak or woof too, the woof just adds on: the belt goes from 0.96 to 0.00. The first LSTM, in 1997, had no keep gate at all: its belt always kept everything, and it was emptied before each new tape. In 1999 and 2000, Felix Gers, Jürgen Schmidhuber and Fred Cummins gave it a gate it could learn: the forget gate.
   *Try it:* Turn keep, on a squeak or woof, down, so a new noise replaces the old one.
6. **Your turn: five tapes.** Five tapes, forty steps each, and one setting of the five dials for all of them. Here you set the gates by hand for two kinds of sound. In a real LSTM, each gate is a tiny neuron of its own that looks at the sound and the last answer and works out how open to be, and learning sets its pulls.
   *Try it:* Set the dials so all five tapes come out right. The tracker under the tape counts them.

### The world

**Sounds:** a squeak (+1), a woof (−1), a rustle (a value from −0.3 to 0.3; on each tape the rustles lean against the memory she should keep). Each tape is 40 steps.
**Dials:** keep, on a squeak or woof; keep, on a rustle; write, on a squeak or woof; write, on a rustle; show; each from 0 to 1 in steps of 0.05.
**What she says at the end:** "squeak" if her last answer is at least 0.5, "woof" if at most −0.5, otherwise "can't remember".
**The five tapes (the challenge):**
1. A squeak, then 39 rustles → squeak
2. A woof, then 39 rustles → woof
3. A squeak, then a woof at step 20 → woof
4. A woof, then a squeak at step 12 → squeak
5. A squeak, and another at step 16 → squeak
Controls: the five dials, the five tape buttons, and a "look at step" slider (or tap a step on the tape) that works one step's gates out. Not every control shows on every tour step.

### What the glow means

The tape runs left to right, one column per sound (a mouse for a squeak, a dog for a woof, a tuft of grass for a rustle, with its value). Under the sounds, the belt: a lilac conveyor band with the belt's number at each step as an orange bar up or a lilac bar down. A write chip comes down from each sound onto the belt, and a keep chip sits on the belt between steps; under the belt, her answer at each step, with a show chip on the arrow down. Each chip shows its gate's openness as a number (×1, ×0, ×0.5) and a thin green fill. From tour step 4: a green line of dots showing how much each step's belt still matters to the belt at the end, on a scale where each gridline is 1,000 times smaller (a cross on the floor is exactly 0).

## The code the toy runs (exactly)

```js
// lstm.js: one LSTM cell, reading a sequence one step at a
// time. The real code Toy 8.4 runs. No libraries.
//
// The cell keeps its memory on a belt, c (the cell state), and
// shows an answer, h. Three gates, each a number from 0 to 1:
//   keep  (forget gate, f): how much of the belt stays on
//   write (input gate, i):  how much of the new sound goes on
//   show  (output gate, o): how much of the belt she shows
// 1 means wide open, 0 means shut. A keep of 1 keeps it all.

const tanh = Math.tanh;
const slope = (z) => 1 - tanh(z) ** 2; // tanh's slope, at most 1

// gatesFor(sound) says how open each gate is for this sound.
// (In a real LSTM each gate is a little neuron that works that
// out from the sound and the last answer; the toy sets it.)
// u is how strongly a sound becomes something to write.
export function runCell(gatesFor, sounds, { u = 2 } = {}) {
  const steps = [];
  let c = 0; // the belt starts empty
  for (const x of sounds) {
    const { f, i, o } = gatesFor(x);
    const g = tanh(u * x);      // the new sound, ready to write
    const kept = f * c;         // what stays on the belt
    c = kept + i * g;           // keep some, add some
    const h = o * tanh(c);      // show some of the belt
    steps.push({ x, f, i, o, g, kept, c, h });
  }
  return steps;
}

// Backward along the belt. belt[t]: how much of a tiny nudge to
// the belt at step t is still on the belt at the end. Each step
// back multiplies by that step's keep, f, and nothing else: no
// slope, no squashing, so with keep at 1 nothing shrinks.
// bySound[t]: how far the LAST answer would move per tiny nudge
// to the sound at step t (its value, not its kind).
export function backCell(steps, { u = 2 } = {}) {
  const n = steps.length;
  const last = steps[n - 1];
  const out = last.o * slope(last.c); // last answer, per belt nudge
  const belt = new Array(n);
  const bySound = new Array(n);
  let g = 1; // the last belt moves exactly as much as itself
  for (let t = n - 1; t >= 0; t--) {
    const s = steps[t];
    belt[t] = g;
    bySound[t] = out * g * s.i * u * (1 - s.g ** 2);
    g = g * s.f; // the belt hands it back, times keep
  }
  return { belt, bySound, out };
}
```

## The science, briefly

- The cell (vanilla LSTM without peepholes, Greff et al. 2017): c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t, h_t = o_t ⊙ tanh(c_t), with f, i, o sigmoid gates and g = tanh(...) the candidate.
- ∂c_t/∂c_{t−1} = f_t along the belt, so ∂c_T/∂c_1 = ∏ f_t: exactly 1 when every keep is 1 (the 1997 constant error carousel: identity activation and self-weight 1.0).
- Gers, Schmidhuber & Cummins (2000): "we replace standard LSTM's constant CEC weight 1.0 by the multiplicative forget gate activation"; they started it near 1, so the cell "will not explicitly forget anything until it has learned to forget."
- Greff et al. (2017): "the forget gate and the output activation function [are] its most critical components". Jozefowicz et al. (2015): "adding a bias of 1 to the LSTM's forget gate closes the gap between the LSTM and the GRU."
- Olah (2015): "The cell state is kind of like a conveyor belt."

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §8.5 "Long Short-Term Memory (LSTM)" (p. 285), §8.6 "Gated Recurrent Units (GRUs)" (p. 287); first-edition slides: http://www.charuaggarwal.net/Chap7slides.pdf
- Hochreiter & Schmidhuber, "Long short-term memory", Neural Computation 9(8) (1997) 1735–1780, doi:10.1162/neco.1997.9.8.1735
- Gers, Schmidhuber & Cummins, "Learning to forget: continual prediction with LSTM", Neural Computation 12(10) (2000) 2451–2471, doi:10.1162/089976600300015015
- Greff, Srivastava, Koutník, Steunebrink & Schmidhuber, "LSTM: a search space odyssey", IEEE TNNLS 28(10) (2017) 2222–2232, doi:10.1109/TNNLS.2016.2582924
- Jozefowicz, Zaremba & Sutskever, "An empirical exploration of recurrent network architectures", ICML 2015, PMLR 37:2342–2350
- Olah, "Understanding LSTM Networks" (2015), https://colah.github.io/posts/2015-08-Understanding-LSTMs/
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-8-facts.md

