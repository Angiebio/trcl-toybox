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

Toy 7.2 · Aggarwal §7.3–7.4

Dream a Little Dream

Your goal: teach Siggy some handwritten digits, then catch her dreaming new ones.

Her dreaming machine is a restricted Boltzmann machine: picture squares on one side, hidden units on the other, learning from real handwriting by dreaming a little and comparing. Press Start, then Study and Dream. Later you'll find out why a handful of lessons usually isn't enough.

Start
Playing together? One of you picks a digit and how many lessons; the other guesses whether her dream will be new or a copy before pressing Dream.

SHE LEARNS FROM REAL 7s
AND DREAMS NEW ONES
9 off
15 off
12 off

Her dreams, after studying 30. The numbers say how many squares each differs from the closest lesson.

Her lessons · 3 real 7s
→
Her dream · no dream yet
Study
Dream
Dream it again

Her pile: 3 real 7s. Press Study.

New dreams:
0
1
2
3
4
5
6
7
8
9
0 of 3

Step 6 of 7 · Siggy says

A handful, or dozens?

Now teach me only 3 sevens. I'll study them just as long, 3,000 looks in all. Will I dream new 7s, or just the three I saw? And what if you give me 100?

Press Study with just 3 lessons, then Dream a few times. Each dream is checked against every lesson. Then choose 100 under Lessons, and study and dream again.

Back
Skip to free play
Next
LESSONS · which digit, and how many (the training data)
0
1
2
3
4
5
6
7
8
9
3 lessons
10 lessons
30 lessons
100 lessons

Real digits by 30 people, shrunk to 16 by 16 squares. Changing either choice starts a fresh machine; however many lessons, a Study is 3,000 looks.

HIDDEN UNITS · 16 of them, for one lesson (h)

Lesson 1 of the pile: 10 of 16 hidden units are more likely on than off. Before studying, every unit sits near a coin toss.

WHAT THE HIDDEN UNITS LEARNED · each one's 256 links (W)
Fig. 2. Each tile is one hidden unit's links to the 256 squares, laid out like the picture: orange where ink makes it more likely to switch on, lilac where ink makes it less likely. Before studying: the links are tiny and random, so the tiles are nearly blank.
HER DREAMS · the latest eight, judged
No dreams yet.

Each dream is rounded to ink or paper and checked against every lesson: within 3 squares of one is a copy, 8 or more from all of them is new, in between is nearly a copy. Then the digit reader from Toy 1.9, which never saw her dreams, says what it reads.

Start the tour again

Try this

Three digits, dreamed anew.

Catch Siggy dreaming new handwriting for any three digits. A dream counts when it's 8 or more squares different from every lesson, and the digit reader reads it as the digit she studied. Only a Study you pressed counts.

0

A new 0

·

1

A new 1

·

2

A new 2

·

3

A new 3

·

4

A new 4

·

5

A new 5

·

6

A new 6

·

7

A new 7

·

8

A new 8

·

9

A new 9

·

0 of 3 digits caught so far.

More to try
Teach her 10 lessons. Are her dreams copies, new, or somewhere in between?
Press Dream before Study. What does a machine that has only counted inky squares dream?
Study the same pile twice (Study again). Is the second machine the same as the first? Do its dreams match?
Watch the first ten turns of a dream closely. How fast does the static turn into a digit?
Teach her 1s. Why might a 1 be harder to dream “new” than an 8?
Teach her just 3 nines, and dream. Copies again? (Not quite: 9s surprised us.)

What just happened

A machine that learned what handwriting looks like.

Nobody showed Siggy's machine a rule for a 7. It studied real ones by dreaming one quick step away from each and nudging its links, so the real pictures got more likely and its own quick dreams less. Afterwards, rolling dice back and forth between the picture and the hidden units turns static into something 7-shaped, with nothing looked up and nothing copied, when there were enough lessons.

With a handful there usually aren't enough. After studying 3 sevens, 57 of 60 dreams were copies of a lesson and none were new; after 30, none of 60 were copies and 57 were new, every one of them read as a 7 by the digit reader. Learning what a 7 looks like, rather than remembering three 7s, takes variety.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a picture square, ink or paper	vᵢ = 1 or 0	a visible unit
a hidden unit, on or off	hⱼ = 1 or 0	a hidden unit (a feature detector)
a link	wᵢⱼ	a weight (only between the layers: “restricted”)
a hidden unit's chance of switching on	σ(cⱼ + Σᵢ vᵢ wᵢⱼ)	the conditional probability P(hⱼ = 1 | v)
dream and compare	Δw ∝ ⟨vh⟩real − ⟨vh⟩dream	contrastive divergence (CD-1)
dreaming	v → h → v → …	alternating Gibbs sampling
a copy, and a new dream		memorizing, and generalizing

The science below · optional

For the curious: energy, dice and a shortcut.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The machine, in symbols

The 256 picture squares vᵢ and 16 hidden units hⱼ are each 0 or 1. With links wᵢⱼ, square biases bᵢ and hidden biases cⱼ, every way of setting all the units has an energy

E(v, h) = − Σ bᵢ vᵢ − Σ cⱼ hⱼ − Σ vᵢ wᵢⱼ hⱼ

and the machine gives low-energy settings more probability, in proportion to e−E. That's the Boltzmann distribution from physics, which is where the machine's name comes from. Because no unit links to another in its own layer, each layer's units decide independently given the other layer: a hidden unit switches on with chance σ(cⱼ + Σᵢ vᵢ wᵢⱼ), and a square is inked with chance σ(bᵢ + Σⱼ hⱼ wᵢⱼ), where σ is the sigmoid from Toy 1.1. That's what makes taking turns, layer by layer, possible. This machine learns 4,368 numbers.

Dream and compare: contrastive divergence

The exact rule for making the lessons more likely needs the machine's average over everything it could dream, which means running its dice to the end, a very long time. Geoffrey Hinton's 2002 shortcut, contrastive divergence, runs them one step: look at a real picture (v), let the hidden units roll (h), redraw the picture (v′), look again (h′), and change each link by a little times vᵢhⱼ − v′ᵢh′ⱼ. Siggy's version follows Hinton's practical guide: the hidden units roll real dice when driven by a lesson, and the quick dream uses ink chances rather than dice.

It's a shortcut, and its inventor says so. Hinton wrote that it works well “even though it is only crudely approximating” the slope of the lessons' likelihood, and that it “is not even following” the slope of the quantity it's named after. Miguel Carreira-Perpiñán and Hinton found its answers are biased, though the bias is “typically very small”; Ilya Sutskever and Tijmen Tieleman showed the one-step update “is not the gradient of any function.” And how well the quick dreams match the lessons is a poor way to watch it learn; Hinton's advice on that number: “Use it but don't trust it.”

Copies or new: what we measured

We studied each pile three times (study numbers 1 to 3) and dreamed 20 dreams from each machine, 200 turns each, for the 7s:

3 lessons: 57 copies, 3 nearly copies, 0 new.
10 lessons: 38 copies, 19 nearly copies, 3 new (3 read as 7).
30 lessons: 0 copies, 3 nearly copies, 57 new (57 read as 7).
100 lessons: 0 copies, 3 nearly copies, 57 new (57 read as 7).

Every pile was studied for the same 3,000 looks, so the small piles weren't studied less; each of their lessons was seen far more often. Our reading of why: three pictures are few enough for 16 hidden units to simply remember; thirty are not, so the units have to learn pieces that many 7s share, and pieces can be put together in ways no lesson was.

It isn't the same for every digit. Doing the same for all ten (60 dreams each): with 3 lessons, most dreams were copies for 8 of the ten digits, but not for 8 or 9; with just 3 nines, 40 of 60 dreams were new. With 30 lessons, no digit had more than 2 copies in 60, and the digit reader read every new dream as the digit studied.

Before building this, we tried teaching the machine a handful of tidy cat faces drawn from three swappable parts. With so few exact pictures it learned the faces, not the parts: nearly all its dreams were faces we had taught it. That's the same lesson the choice of pile size teaches, found the hard way.

Is it really dreaming?

No: it's dice, rolled layer by layer. “Dreaming” is our word for running the machine with no picture to look at. The word has a history, though. In 1983 Francis Crick and Graeme Mitchison proposed that dream sleep might weaken unwanted memories by “reverse learning”, and John Hopfield, David Feinstein and Richard Palmer showed that an “unlearning” step helped a Hopfield network (Toy 7.1) avoid its ghosts. In 1986 Hinton and Terrence Sejnowski pointed out that the two halves of Boltzmann machine learning resemble learning and that unlearning. A 2016 textbook by Ian Goodfellow, Yoshua Bengio and Aaron Courville sums up where that stands: “This idea is more speculative though.”

Small and slow, compared to real use

This machine has 16 hidden units and learns from at most 100 pictures. In 2002 Hinton trained one with 500 hidden units on 8,000 handwritten digits of 16 by 16; in 2007 Ruslan Salakhutdinov, Andriy Mnih and Hinton used restricted Boltzmann machines on the Netflix film ratings, “over 100 million user/movie ratings”. Around 2006, stacks of them were used to start off deep networks one layer at a time, a milestone on the way to deep learning. Since then, as the Nobel committee put it in 2024, “it became possible to replace RBM-based pre-training by other methods,” and by 2016 Goodfellow and colleagues wrote that deep belief networks “have mostly fallen out of favor and are rarely used.” They're here because they show, small enough to watch, how a network can learn what its data looks like and make more of it.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. The Boltzmann machine is §7.3, restricted Boltzmann machines §7.4, and contrastive divergence §7.4.2. (The 1st edition numbers these 6.3 and 6.4.)
P. Smolensky, “Information processing in dynamical systems: Foundations of harmony theory,” in D. E. Rumelhart, J. L. McClelland and the PDP Research Group, Parallel Distributed Processing, vol. 1 (MIT Press, 1986), ch. 6, pp. 194–281.
D. H. Ackley, G. E. Hinton and T. J. Sejnowski, “A learning algorithm for Boltzmann machines,” Cognitive Science 9 (1985): 147–169, doi:10.1207/s15516709cog0901_7.
G. E. Hinton, “Training products of experts by minimizing contrastive divergence,” Neural Computation 14, no. 8 (2002): 1771–1800, doi:10.1162/089976602760128018.
G. Hinton, A Practical Guide to Training Restricted Boltzmann Machines, UTML TR 2010-003 (University of Toronto, 2010), cs.toronto.edu.
M. Á. Carreira-Perpiñán and G. E. Hinton, “On contrastive divergence learning,” AISTATS 2005, PMLR R5:33–40; I. Sutskever and T. Tieleman, “On the convergence properties of contrastive divergence,” AISTATS 2010, PMLR 9:789–795.
R. Salakhutdinov, A. Mnih and G. Hinton, “Restricted Boltzmann machines for collaborative filtering,” ICML 2007, doi:10.1145/1273496.1273596.
I. Goodfellow, Y. Bengio and A. Courville, Deep Learning (MIT Press, 2016), deeplearningbook.org, ch. 20.
E. Alpaydin and C. Kaynak, “Optical Recognition of Handwritten Digits” [dataset], UCI (1998), doi:10.24432/C50P49, CC BY 4.0. The lessons.
The fact packet behind this page: research/toy-7.1-7.2-5.8-facts.md.

Peek at the code

The whole dreaming machine, in 84 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. The bench shuffles the lessons and hands them to learn ten at a time. You don't need it to play.

Show the code
// rbm.js: Siggy's dreaming machine, a restricted Boltzmann
// machine. This is the real code the toy runs, shown as it is.
// No libraries. A picture is 256 numbers (16 by 16), 1 for
// ink and 0 for paper. `rand` is a seeded dice roll, 0 to 1,
// so the same seed always gives the same machine and dreams.

const sigmoid = (z) => 1 / (1 + Math.exp(-z));
const coin = (p, rand) => (rand() < p ? 1 : 0);

// A new machine: tiny random links between every picture
// square and every hidden unit, and none inside a layer
// (that's the "restricted"). Each square's own bias starts
// at how often it's ink in the lessons.
export function create(lessons, nHidden, rand) {
  const n = lessons[0].length;
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) *
    Math.cos(2 * Math.PI * rand());
  const W = Array.from({ length: n }, () =>
    Array.from({ length: nHidden }, () => 0.01 * gauss()));
  const b = Array.from({ length: n }, (_, i) => {
    const on = lessons.reduce((s, v) => s + v[i], 0) / lessons.length;
    const p = Math.min(0.99, Math.max(0.01, on));
    return Math.log(p / (1 - p));
  });
  const c = new Array(nHidden).fill(0);
  return { W, b, c };
}

// Each hidden unit's chance of switching on, given a picture.
export function hiddenGiven(m, v) {
  return m.c.map((cj, j) => {
    let z = cj;
    for (let i = 0; i < v.length; i++) z += v[i] * m.W[i][j];
    return sigmoid(z);
  });
}

// Each square's chance of being ink, given the hidden units.
export function pictureGiven(m, h) {
  return m.b.map((bi, i) => {
    let z = bi;
    for (let j = 0; j < h.length; j++) z += h[j] * m.W[i][j];
    return sigmoid(z);
  });
}

// One lesson of contrastive divergence (CD-1) on a few real
// pictures: look at each, dream one quick step away from it,
// and compare. Links that light up together on the real
// picture get a little stronger; links that light up
// together in the quick dream get a little weaker.
export function learn(m, batch, rate, rand) {
  const n = m.b.length, k = m.c.length, N = batch.length;
  const step = rate / N;
  for (const v0 of batch) {
    const h0 = hiddenGiven(m, v0);                 // look
    const hs = h0.map((p) => coin(p, rand));
    const v1 = pictureGiven(m, hs);                // dream
    const h1 = hiddenGiven(m, v1);                 // look again
    for (let i = 0; i < n; i++) {                  // compare
      for (let j = 0; j < k; j++) {
        m.W[i][j] += step * (v0[i] * h0[j] - v1[i] * h1[j]);
      }
      m.b[i] += step * (v0[i] - v1[i]);
    }
    for (let j = 0; j < k; j++) m.c[j] += step * (h0[j] - h1[j]);
  }
}

// Dream: start from static and let the two layers take
// turns, again and again. The hidden units roll their dice
// from the picture; the picture rolls its dice from them.
// Returns each turn's picture as ink chances (0 to 1).
export function dream(m, turns, rand) {
  let v = m.b.map(() => coin(0.5, rand));
  const frames = [];
  for (let t = 0; t < turns; t++) {
    const h = hiddenGiven(m, v).map((p) => coin(p, rand));
    const p = pictureGiven(m, h);
    v = p.map((pi) => coin(pi, rand));
    frames.push(p);
  }
  return frames;
}

Fig. 3. rbm.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1986

It was first called a harmonium.

In 1986 Paul Smolensky described a machine with two layers, links only between them, that worked by taking turns: “all the atom processors update in parallel, and then all the feature processors update in parallel.” He named it after an earlier pattern-recognition system: “I call this machine harmonium because, like the Selfridge and Neisser (1960) pattern recognition system pandemonium, it is a parallel distributed processing system in which many atoms of knowledge are simultaneously ‘shouting’ out their little contributions.” His machine searched for “maximal harmony”, which, Hinton and Sejnowski noted, is the same as their energy with the sign reversed.

In a footnote he noted that, in one sense, it was a Boltzmann machine, the kind Hinton, Sejnowski and their colleagues were building, “in which the connections are restricted to go only between two layers.” Yoav Freund and David Haussler studied it as a harmonium in 1992; by 2002 Hinton was calling it a restricted Boltzmann machine, crediting both, and giving it the quick dream-and-compare rule Siggy uses.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/rbm/agents.md

Copy the link
Read the guide
·
Source on GitHub

That's the newest toy
Back to all toys

Chapter 7 · Restricted Boltzmann Machines

7.1
Siggy Remembers
coming
7.2
Dream a Little Dream
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Dream a Little Dream · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/rbm/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 7.2, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/rbm (MIT).

## The learner's goal

Teach Siggy (a cartoon black kitten) some handwritten digits, then catch her dreaming new ones. Her dreaming machine is a small restricted Boltzmann machine: 256 picture squares (16 by 16, ink or paper) and 16 hidden units. The learner picks a digit and a pile of real handwritten examples (3, 10, 30, 100 lessons), presses Study (contrastive divergence, CD-1), then Dream. The challenge: catch new dreams for 3 different digits, where a dream counts when it is 8 or more squares different from every lesson and Toy 1.9's digit reader reads it as the digit she studied.

## How to help

- Ask before telling. "Do you think she'll dream something new from just 3 lessons?" works better than the answer.
- The big finding is theirs to make: with 3 lessons her dreams are copies (for the 7s, 57 of 60 dreams were copies and none new); with 30, none were copies and 57 of 60 were new, all read as 7.
- If a tick doesn't come: was the pile studied after it was chosen (Study, not just Dream)? Is the dream "new" (8+ squares from every lesson), and does the reader read it as the studied digit? 30 lessons of any digit works well.
- Randomness is seeded: a dream number replays the same dream on the same machine (Dream it again). Study again uses a new study number, so a new machine.
- Use their words: picture squares, hidden units, links, dream and compare, dreaming; the textbook words are visible units, hidden units, weights, contrastive divergence, Gibbs sampling.
- "Dreaming" is the toy's metaphor for running the machine with no picture to look at; links to real sleep are speculative.

## What the toy shows

A restricted Boltzmann machine learns patterns, then dreams up new ones.

### The guided tour (what Siggy says, step by step)

1. **Teach me some sevens.** On the left are 30 real handwritten 7s, written by people for a public collection of digits. I want to learn what a 7 looks like so well that I can dream up new ones, 7s nobody wrote. My machine is small and new: so far it has only counted how often each square is inky in the pile.
   *Try it:* Press Study and wait a moment while I learn. Then press Dream.
2. **Two layers.** My machine has two layers: the 256 squares of a picture, and 16 hidden units. Every square is linked to every hidden unit, but nothing is linked inside a layer. That's the “restricted” in its name. Show it a picture and each hidden unit rolls dice to decide whether to switch on; its links decide how loaded the dice are.
   *Try it:* Tap a 7 in the pile on the left. The hidden units light up for it: the brighter, the better its chance of switching on.
3. **Dream and compare.** Here's how I study. I look at a real 7, and my hidden units switch on. Then I dream one quick step: from those hidden units I redraw the picture. Then I compare. Links that light up together on the real 7 get a little stronger; links that light up together in my quick dream get a little weaker. Over and over, ten 7s at a time.
   *Try it:* Press Show me one. Left: a real 7. Middle: my quick dream from it. Right: where they differ, which is where my links change the most.
   *Note:* This shortcut is called contrastive divergence (Geoffrey Hinton, 2002). It isn't the exact rule: Hinton wrote that it works well “even though it is only crudely approximating” the slope it's after.
4. **What my hidden units learned.** Each tile is one hidden unit's 256 links, laid out like the picture: orange where ink makes it more likely to switch on, lilac where ink makes it less likely. Nobody told them what to look for. When I dream, whichever units are on add their links together, and that decides how inky each square is likely to be.
   *Try it:* Look at the tiles. Can you find one that looks like part of a 7: a slanted stroke, or the bar along the top?
5. **Dreaming.** To dream, I start from static and let the two layers take turns: the hidden units roll their dice from the picture, then the picture rolls its dice from the hidden units, 200 times. Every roll is random, but it's random on a leash: each dream has a number, and with the same studying, the same number always dreams the same dream.
   *Try it:* Press Dream a few times and watch each dream come out of the static. Then press Dream it again: same number, same dream.
6. **A handful, or dozens?** Now teach me only 3 sevens. I'll study them just as long, 3,000 looks in all. Will I dream new 7s, or just the three I saw? And what if you give me 100?
   *Try it:* Press Study with just 3 lessons, then Dream a few times. Each dream is checked against every lesson. Then choose 100 under Lessons, and study and dream again.
7. **Your turn.** Catch me dreaming new handwriting for three different digits. A dream counts when it's new, 8 or more squares different from every lesson, and the digit reader from Toy 1.9, which never saw my dreams, reads it as the digit I learned.
   *Try it:* Choose a digit and a pile size under Lessons, press Study, then Dream. The tracker under the grids ticks each digit you catch.

### The world

Lessons: real 16 by 16 black-and-white handwritten digits by the 30 training writers of the UCI Optical Recognition of Handwritten Digits set, the first 100 of each digit. A Study is 3000 looks in all (rounds through the shuffled pile, 10 lessons at a time, learning rate 0.1), whatever the pile size. A dream is 200 turns of alternating sampling from static; the last picture is rounded at 0.5 and judged: within 3 squares of a lesson is a copy, 8 or more from every lesson is new, in between is nearly a copy.

Controls: Study (Study again), Dream, Dream it again; Lessons (digit 0 to 9, pile of 3 / 10 / 30 / 100); tap a lesson in the pile to see its hidden units and to use it in Dream and compare (Show me one); the tiles of each hidden unit's links; the gallery of the last eight dreams.

### What the glow means

The dream canvas shows each square's chance of ink (darker is likelier). Hidden-unit lights glow with each unit's chance of switching on for the picked lesson. In the tiles, orange links make a unit likelier to switch on where there's ink, lilac less likely.

## The code the toy runs (exactly)

```js
// rbm.js: Siggy's dreaming machine, a restricted Boltzmann
// machine. This is the real code the toy runs, shown as it is.
// No libraries. A picture is 256 numbers (16 by 16), 1 for
// ink and 0 for paper. `rand` is a seeded dice roll, 0 to 1,
// so the same seed always gives the same machine and dreams.

const sigmoid = (z) => 1 / (1 + Math.exp(-z));
const coin = (p, rand) => (rand() < p ? 1 : 0);

// A new machine: tiny random links between every picture
// square and every hidden unit, and none inside a layer
// (that's the "restricted"). Each square's own bias starts
// at how often it's ink in the lessons.
export function create(lessons, nHidden, rand) {
  const n = lessons[0].length;
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) *
    Math.cos(2 * Math.PI * rand());
  const W = Array.from({ length: n }, () =>
    Array.from({ length: nHidden }, () => 0.01 * gauss()));
  const b = Array.from({ length: n }, (_, i) => {
    const on = lessons.reduce((s, v) => s + v[i], 0) / lessons.length;
    const p = Math.min(0.99, Math.max(0.01, on));
    return Math.log(p / (1 - p));
  });
  const c = new Array(nHidden).fill(0);
  return { W, b, c };
}

// Each hidden unit's chance of switching on, given a picture.
export function hiddenGiven(m, v) {
  return m.c.map((cj, j) => {
    let z = cj;
    for (let i = 0; i < v.length; i++) z += v[i] * m.W[i][j];
    return sigmoid(z);
  });
}

// Each square's chance of being ink, given the hidden units.
export function pictureGiven(m, h) {
  return m.b.map((bi, i) => {
    let z = bi;
    for (let j = 0; j < h.length; j++) z += h[j] * m.W[i][j];
    return sigmoid(z);
  });
}

// One lesson of contrastive divergence (CD-1) on a few real
// pictures: look at each, dream one quick step away from it,
// and compare. Links that light up together on the real
// picture get a little stronger; links that light up
// together in the quick dream get a little weaker.
export function learn(m, batch, rate, rand) {
  const n = m.b.length, k = m.c.length, N = batch.length;
  const step = rate / N;
  for (const v0 of batch) {
    const h0 = hiddenGiven(m, v0);                 // look
    const hs = h0.map((p) => coin(p, rand));
    const v1 = pictureGiven(m, hs);                // dream
    const h1 = hiddenGiven(m, v1);                 // look again
    for (let i = 0; i < n; i++) {                  // compare
      for (let j = 0; j < k; j++) {
        m.W[i][j] += step * (v0[i] * h0[j] - v1[i] * h1[j]);
      }
      m.b[i] += step * (v0[i] - v1[i]);
    }
    for (let j = 0; j < k; j++) m.c[j] += step * (h0[j] - h1[j]);
  }
}

// Dream: start from static and let the two layers take
// turns, again and again. The hidden units roll their dice
// from the picture; the picture rolls its dice from them.
// Returns each turn's picture as ink chances (0 to 1).
export function dream(m, turns, rand) {
  let v = m.b.map(() => coin(0.5, rand));
  const frames = [];
  for (let t = 0; t < turns; t++) {
    const h = hiddenGiven(m, v).map((p) => coin(p, rand));
    const p = pictureGiven(m, h);
    v = p.map((pi) => coin(pi, rand));
    frames.push(p);
  }
  return frames;
}
```

## The science, briefly

- The machine: v (256 squares, 0/1) and h (16 units, 0/1), links W, biases b and c, energy E(v,h) = −Σ b_i v_i − Σ c_j h_j − Σ v_i W_ij h_j, probability ∝ e^−E (the Boltzmann distribution). P(h_j = 1 | v) = σ(c_j + Σ_i v_i W_ij); P(v_i = 1 | h) = σ(b_i + Σ_j h_j W_ij). 4,368 numbers.
- CD-1: Δw_ij ∝ v_i h_j (real) − v′_i h′_j (one quick dream step). The hidden units are sampled when driven by a lesson; the quick dream uses ink probabilities (Hinton's practical guide).
- Caveats in the sources' words: CD works well "even though it is only crudely approximating" the likelihood gradient (Hinton 2010); biased but "typically very small" (Carreira-Perpiñán & Hinton 2005); CD-1 "is not the gradient of any function" (Sutskever & Tieleman 2010); reconstruction error: "Use it but don't trust it" (Hinton 2010).
- History: Smolensky (1986) named the two-layer machine "harmonium"; Freund & Haussler (1992) studied it; Hinton (2002) called it a restricted Boltzmann machine and gave CD. RBMs helped start deep learning around 2006; that pretraining has since been replaced by other methods.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§7.3 Boltzmann machine, §7.4 RBMs, §7.4.2 contrastive divergence).
- Smolensky 1986, PDP vol. 1 ch. 6, pp. 194–281.
- Hinton 2002, Neural Computation 14(8):1771–1800, doi:10.1162/089976602760128018; Hinton 2010, UTML TR 2010-003.
- Carreira-Perpiñán & Hinton 2005, PMLR R5:33–40; Sutskever & Tieleman 2010, PMLR 9:789–795.
- UCI Optical Recognition of Handwritten Digits, doi:10.24432/C50P49 (CC BY 4.0).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-7.1-7.2-5.8-facts.md

