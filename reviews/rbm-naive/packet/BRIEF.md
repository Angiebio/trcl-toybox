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

Toy 7.2 · about 15 minutes · Aggarwal §7.3–7.4

Dream a Little Dream

Your goal: teach Siggy some handwritten digits, then catch her dreaming three different ones that nobody wrote.

Her dreaming machine is a restricted Boltzmann machine: picture squares on one side, hidden units on the other, learning from real handwriting by dreaming a little and comparing. Press Start, then Dream, Study and Dream again. A dream counts when it's 8 or more squares different from every lesson, and from the other dreams you've caught.

Start
Playing together? One of you picks a digit and how many lessons; the other guesses whether her dream will be new or a copy before pressing Dream.

SHE LEARNS FROM REAL 7s
AND DREAMS NEW ONES
9 off
14 off
12 off

Her dreams, after studying 30. The numbers say how many squares each differs from the closest lesson.

Her lessons · 3 real 7s
→
Her dream · no dream yet
Study
Dream
Dream it again

Her pile: 3 real 7s. Press Study.

Caught 7s:
0 of 3

Step 6 of 7 · Siggy says

A handful, or dozens?

Before I studied, every dream was the same blurry average 7: new, in a way, but always the same one. Now teach me only 3 sevens. I'll look at them just as many times, 3,000 looks, with the same nudge each look. Will I dream new 7s, different ones, or just the three I saw? And what if you give me 100?

Press Study with just 3 lessons, then Dream a few times. Each dream is checked against every lesson. Then choose 100 under Lessons, and study and dream again. The gallery labels each dream with its pile.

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

Lesson 1 of the pile. Before studying, every hidden unit sits near a coin toss, 50/50.

WHAT THE HIDDEN UNITS LEARNED · each one's 256 links (W)
Fig. 2. Each tile is one hidden unit's links to the 256 squares, laid out like the picture: orange where ink makes it more likely to switch on, lilac where ink makes it less likely. Before studying: the links are tiny and random (about ±0.01), so on this scale, where full color is ±0.6, the tiles are nearly blank.
HER DREAMS · the latest eight, judged
No dreams yet.

These are the dreams as judged: each square inked where its chance was over a half. Within 3 squares of a lesson is a copy, 8 or more from all of them is new, in between is nearly a copy. Then the digit reader from Toy 1.9, another machine trained on the same collection of digits, makes its best guess. It must pick one of ten digits even for nonsense and can be confidently wrong, so look for yourself too.

Start the tour again

Try this

Three dreams, all different.

Catch Siggy dreaming three different dreams of one digit that nobody wrote. Each must be new (8 or more squares different from every lesson), 8 or more squares different from the others you've caught, and read as that digit by the digit reader. Only a Study you pressed counts.

0

no 0s caught yet

1

no 1s caught yet

2

no 2s caught yet

3

no 3s caught yet

4

no 4s caught yet

5

no 5s caught yet

6

no 6s caught yet

7

no 7s caught yet

8

no 8s caught yet

9

no 9s caught yet

Best so far: 0 of 3 different new dreams of one digit.

More to try
Teach her 10 lessons. Are her dreams copies, new, or somewhere in between?
Press Dream before Study. What does a machine that has only counted inky squares dream?
Study the same pile twice (Study again). Is the second machine the same as the first? Do its dreams match?
Watch the first ten turns of a dream closely. How fast does the static turn into a digit?
Teach her 1s. Why might a 1 be harder to dream “new” than an 8?
Teach her just 3 nines, and dream a lot. Some dreams aren't copies. Are they different from each other?

What just happened

A machine that learned what handwriting looks like.

Nobody showed Siggy's machine a rule for a 7. It studied real ones by dreaming one quick step away from each and nudging its links, so the real pictures got more likely and its own quick dreams less. Afterwards, rolling dice back and forth between the picture and the hidden units turns static into something 7-shaped, with nothing looked up and nothing copied.

Before studying, all it could dream was one blurry average 7, the same every time. After studying 3 sevens, 60 of 60 dreams were copies of a lesson. After 30, none were copies, 57 were new, and in a single study's 20 dreams, 10 were different from each other by 8 squares or more. Dreaming many different 7s, rather than one average or three copies, takes variety in the lessons.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
a picture square, ink or paper	vᵢ = 1 or 0	a visible unit
a hidden unit, on or off	hⱼ = 1 or 0	a hidden unit (a feature detector)
a link	wᵢⱼ	a weight (only between the layers: “restricted”)
a square's starting tendency to be inky	bᵢ	a visible bias
a hidden unit's chance of switching on	pⱼ = σ(cⱼ + Σᵢ vᵢ wᵢⱼ)	the conditional probability P(hⱼ = 1 | v); σ is the S-curve from Toy 1.1
dream and compare	Δwᵢⱼ ∝ vᵢ pⱼ − v′ᵢ p′ⱼ	contrastive divergence (CD-1): the lesson against one quick step
dreaming	v → h → v → …	alternating Gibbs sampling
copies, one average, many different new dreams		memorizing, and signs of generalizing (not proof)

The science below · optional

For the curious: energy, dice and a shortcut.

You don't need any of this to play. The toy above is the whole lesson; open a section if you want the details behind it.

The machine, in symbols

The 256 picture squares vᵢ and 16 hidden units hⱼ are each 0 or 1. With links wᵢⱼ, square biases bᵢ and hidden biases cⱼ, every way of setting all the units has an energy

E(v, h) = − Σ bᵢ vᵢ − Σ cⱼ hⱼ − Σ vᵢ wᵢⱼ hⱼ

and the machine gives low-energy settings more probability, in proportion to e−E. That's the Boltzmann distribution from physics, which is where the machine's name comes from. Because no unit links to another in its own layer, each layer's units decide independently given the other layer: a hidden unit switches on with chance σ(cⱼ + Σᵢ vᵢ wᵢⱼ), and a square is inked with chance σ(bᵢ + Σⱼ hⱼ wᵢⱼ), where σ is the sigmoid from Toy 1.1. That's what makes taking turns, layer by layer, possible. This machine learns 4,368 numbers.

Dream and compare: contrastive divergence

The exact rule for making the lessons more likely needs an average over everything the machine could dream, each weighted by how likely it is. That gets expensive fast as machines grow; long runs of dice-rolling can estimate it. Geoffrey Hinton's 2002 shortcut, contrastive divergence, starts at a lesson and takes one step: look at a real picture v and find each hidden unit's chance pⱼ of switching on; roll dice for the hidden units; redraw the picture's ink chances v′; find the new chances p′; and change each link by a little times vᵢpⱼ − v′ᵢp′ⱼ (each square's bias by vᵢ − v′ᵢ, each hidden bias by pⱼ − p′ⱼ). That follows Hinton's practical guide: dice for the hidden units when a lesson drives them, chances everywhere else. Each look nudges by the same 0.01 times its difference, the nudges of ten lessons added and made together.

It's a shortcut, and its inventor says so. Hinton wrote that it works well “even though it is only crudely approximating” the slope of the lessons' likelihood, and that it “is not even following” the slope of the quantity it's named after. Miguel Carreira-Perpiñán and Hinton found its answers are biased, though the bias is “typically very small”; Ilya Sutskever and Tijmen Tieleman showed the one-step update “is not the gradient of any function.” And how well the quick dreams match the lessons is a poor way to watch it learn; Hinton's advice on that number: “Use it but don't trust it.”

Copies or new: what we measured

We studied each pile three times (study numbers 1 to 3) and dreamed 20 dreams from each machine, 200 turns each, for the 7s. “Different” counts the new dreams of study 1 that are 8 or more squares from each other:

Before studying (30 lessons): 20 of 20 new, all read as 7, but 1 different: the same blurry average every time.
3 lessons: 60 copies, 0 nearly copies, 0 new.
10 lessons: 25 copies, 32 nearly copies, 3 new.
30 lessons: 0 copies, 3 nearly copies, 57 new (57 read as 7); 10 different.
100 lessons: 0 copies, 3 nearly copies, 57 new (57 read as 7); 8 different.

Every pile got the same 3,000 looks with the same nudge per look, so the small piles weren't studied less, or harder; each of their lessons was simply seen more often. Across all ten digits, with piles of 30, an unstudied machine dreamed at most 1 different new dream in 20; after 3 lessons, at most 1; after 30, between 4 and 13, and no digit had more than 1 copy in 60. (With 3 lessons, the 1s and 9s each gave about 20 new dreams in 60, but always one picture, the average of their three lessons.) Learning strokes that many 7s share is one possible explanation; what we measured is copies, one average, or variety.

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

The whole dreaming machine, in 94 lines.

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
// at the log-odds of how often it's ink in the lessons, so
// before any studying a usually-inky square is likely ink.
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
// and compare. For each link, how much its square and its
// hidden unit go together on the real picture, minus how much
// they go together in the quick dream, nudges the link's
// number up or down. The nudges from every picture in the
// batch are added up and made together, `rate` per picture.
export function learn(m, batch, rate, rand) {
  const n = m.b.length, k = m.c.length;
  const dW = Array.from({ length: n }, () => new Array(k).fill(0));
  const db = new Array(n).fill(0), dc = new Array(k).fill(0);
  for (const v0 of batch) {
    const h0 = hiddenGiven(m, v0);                 // look
    const hs = h0.map((p) => coin(p, rand));
    const v1 = pictureGiven(m, hs);                // dream
    const h1 = hiddenGiven(m, v1);                 // look again
    for (let i = 0; i < n; i++) {                  // compare
      for (let j = 0; j < k; j++) {
        dW[i][j] += v0[i] * h0[j] - v1[i] * h1[j];
      }
      db[i] += v0[i] - v1[i];
    }
    for (let j = 0; j < k; j++) dc[j] += h0[j] - h1[j];
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < k; j++) m.W[i][j] += rate * dW[i][j];
    m.b[i] += rate * db[i];
  }
  for (let j = 0; j < k; j++) m.c[j] += rate * dc[j];
}

// Dream: start from static and let the two layers take
// turns, again and again. The hidden units roll their dice
// from the picture; the picture rolls its dice from them,
// and those rolls carry the dream on. Returns each turn's
// ink chances (0 to 1), the picture the bench shows.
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

← Previous · Toy 7.1
Siggy Remembers
Next · Toy 8.1 →
Remember the Last Squeak

Chapter 7 · Restricted Boltzmann Machines

7.1
Siggy Remembers
7.2
Dream a Little Dream
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Dream a Little Dream · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/rbm/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 7.2, about 15 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/rbm (MIT).

## The learner's goal

Teach Siggy (a cartoon black kitten) some handwritten digits, then catch her dreaming new ones. Her dreaming machine is a small restricted Boltzmann machine: 256 picture squares (16 by 16, ink or paper) and 16 hidden units. The learner picks a digit and a pile of real handwritten examples (3, 10, 30, 100 lessons), presses Study (contrastive divergence, CD-1), then Dream. The challenge: catch 3 different dreams of one digit that nobody wrote: each new (8 or more squares different from every lesson), each 8 or more squares different from the others caught, and each read as that digit by Toy 1.9's digit reader.

## How to help

- Ask before telling. "Do you think she'll dream something new from just 3 lessons?" works better than the answer.
- The big finding is theirs to make. Before studying, every dream is one blurry average (for 30 sevens: 20 of 20 dreams "new", but 1 different picture). With 3 lessons her dreams are copies (60 of 60 for the 7s). With 30, none were copies and one study's 20 dreams held 10 different new 7s.
- If a slot doesn't fill: was the pile studied after it was chosen? Is the dream new, read as the digit, and 8+ squares from the dreams already caught? A pile of 30 or 100 works for every digit (between 4 and 13 different new dreams in 20); 3 lessons never gives more than 1.
- Randomness is seeded: a dream number replays the same dream on the same machine (Dream it again). Study again uses a new study number, so a new machine.
- Use their words: picture squares, hidden units, links, dream and compare, dreaming; the textbook words are visible units, hidden units, weights, contrastive divergence, Gibbs sampling.
- "Dreaming" is the toy's metaphor for running the machine with no picture to look at; links to real sleep are speculative.

## What the toy shows

A restricted Boltzmann machine studies real handwriting, then dreams digits nobody wrote. With too few lessons, it copies.

### The guided tour (what Siggy says, step by step)

1. **Teach me some sevens.** In Her lessons are 30 real handwritten 7s, written by people for a public collection of digits. I want to learn what a 7 looks like so well that I can dream up new ones, 7s nobody wrote, and not just one: lots of different ones. My machine is small and new: so far it has only counted how often each square is inky in the pile.
   *Try it:* Press Dream first: what does a machine dream before it has studied? Then press Study, wait a moment, and press Dream a few times.
2. **Two layers.** My machine has two layers: the 256 squares of a picture, and 16 hidden units. Every square is linked to every hidden unit, but nothing is linked inside a layer. That's the “restricted” in its name. Show it a picture and each hidden unit rolls dice to decide whether to switch on; its links decide how loaded the dice are.
   *Try it:* Tap a 7 in Her lessons. The hidden units light up for it: the brighter, the better its chance of switching on.
3. **Dream and compare.** Here's how I study. I look at a real 7 and see which hidden units are likely to switch on. Then I dream one quick step: from those units I redraw the picture as ink chances, and look again. Then I compare. For each link, how much its square and its hidden unit go together on the real 7, minus how much they go together in my quick dream, nudges the link's number up or down. Where my quick dream already matches, the two cancel. Ten 7s at a time.
   *Try it:* Press Show me one. Left: a real 7. Middle: my quick dream from it. Right: where my quick dream missed ink (orange) or added ink (lilac). A link changes most where that happens and its hidden unit was likely to be on.
   *Note:* This shortcut is called contrastive divergence (Geoffrey Hinton, 2002). It isn't the exact rule: Hinton wrote that it works well “even though it is only crudely approximating” the slope it's after.
4. **What my hidden units learned.** Each tile is one hidden unit's 256 links, laid out like the picture: orange where ink makes it more likely to switch on, lilac where ink makes it less likely. Nobody told them what to look for. Every square also has its own starting tendency to be inky. When I dream, each square starts from that, and every hidden unit that's on pushes it up or down through its links.
   *Try it:* Look at the tiles. Can you find one that looks like part of a 7: a slanted stroke, or the bar along the top?
5. **Dreaming.** To dream, I start from static and let the two layers take turns: the hidden units roll their dice from the picture, then the picture rolls its dice from the hidden units, 200 times. Every roll is random, but my links load the dice, so 7-ish strokes build on each other out of the static. The picture shows each square's chance of ink, darker for likelier; to judge a dream, chances over a half count as ink.
   *Try it:* Press Dream a few times and watch each dream come out of the static. Each has a number: press Dream it again to replay the very same dice rolls, and the same dream.
6. **A handful, or dozens?** Before I studied, every dream was the same blurry average 7: new, in a way, but always the same one. Now teach me only 3 sevens. I'll look at them just as many times, 3,000 looks, with the same nudge each look. Will I dream new 7s, different ones, or just the three I saw? And what if you give me 100?
   *Try it:* Press Study with just 3 lessons, then Dream a few times. Each dream is checked against every lesson. Then choose 100 under Lessons, and study and dream again. The gallery labels each dream with its pile.
7. **Your turn.** Catch me dreaming three different digits that nobody wrote: three dreams of one digit, each new (8 or more squares different from every lesson), each 8 or more squares different from the others, and each read as that digit by the digit reader from Toy 1.9. The reader is another machine making its best guess, so look for yourself too.
   *Try it:* Choose a digit and how many lessons under Lessons, press Study, then Dream. The three slots under the pictures fill as you catch them.

### The world

Lessons: real 16 by 16 black-and-white handwritten digits by the 30 training writers of the UCI Optical Recognition of Handwritten Digits set, the first 100 of each digit. A Study is 3000 looks in all (rounds through the shuffled pile, 10 lessons at a time, learning rate 0.01), whatever the pile size. A dream is 200 turns of alternating sampling from static; the last picture is rounded at 0.5 and judged: within 3 squares of a lesson is a copy, 8 or more from every lesson is new, in between is nearly a copy.

Controls: Study (Study again), Dream, Dream it again; Lessons (digit 0 to 9, pile of 3 / 10 / 30 / 100); tap a lesson in the pile to see its hidden units and to use it in Dream and compare (Show me one); the tiles of each hidden unit's links; the gallery of the last eight dreams.

### What the glow means

The dream canvas shows each square's chance of ink (darker is likelier); dreams are judged with chances over a half counted as ink, and the gallery shows them that way, labeled with their pile size. Hidden-unit lights glow with each unit's chance of switching on for the picked lesson. Tiles use one fixed color scale (full color at a link of ±0.6), so the unstudied machine's tiny links look nearly blank. The three slots under the pictures hold the caught dreams of the current digit.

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
// at the log-odds of how often it's ink in the lessons, so
// before any studying a usually-inky square is likely ink.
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
// and compare. For each link, how much its square and its
// hidden unit go together on the real picture, minus how much
// they go together in the quick dream, nudges the link's
// number up or down. The nudges from every picture in the
// batch are added up and made together, `rate` per picture.
export function learn(m, batch, rate, rand) {
  const n = m.b.length, k = m.c.length;
  const dW = Array.from({ length: n }, () => new Array(k).fill(0));
  const db = new Array(n).fill(0), dc = new Array(k).fill(0);
  for (const v0 of batch) {
    const h0 = hiddenGiven(m, v0);                 // look
    const hs = h0.map((p) => coin(p, rand));
    const v1 = pictureGiven(m, hs);                // dream
    const h1 = hiddenGiven(m, v1);                 // look again
    for (let i = 0; i < n; i++) {                  // compare
      for (let j = 0; j < k; j++) {
        dW[i][j] += v0[i] * h0[j] - v1[i] * h1[j];
      }
      db[i] += v0[i] - v1[i];
    }
    for (let j = 0; j < k; j++) dc[j] += h0[j] - h1[j];
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < k; j++) m.W[i][j] += rate * dW[i][j];
    m.b[i] += rate * db[i];
  }
  for (let j = 0; j < k; j++) m.c[j] += rate * dc[j];
}

// Dream: start from static and let the two layers take
// turns, again and again. The hidden units roll their dice
// from the picture; the picture rolls its dice from them,
// and those rolls carry the dream on. Returns each turn's
// ink chances (0 to 1), the picture the bench shows.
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
- CD-1: Δw_ij = rate × Σ over the batch of (v_i p_j on the lesson − v′_i p′_j one quick step later), where p are hidden on-chances and v′ the redrawn ink chances; biases likewise. The hidden units are sampled (dice) to drive the redraw; everything else uses chances (Hinton's practical guide). The same rate (0.01) per picture looked at, whatever the pile size.
- Caveats in the sources' words: CD works well "even though it is only crudely approximating" the likelihood gradient (Hinton 2010); biased but "typically very small" (Carreira-Perpiñán & Hinton 2005); CD-1 "is not the gradient of any function" (Sutskever & Tieleman 2010); reconstruction error: "Use it but don't trust it" (Hinton 2010).
- History: Smolensky (1986) named the two-layer machine "harmonium"; Freund & Haussler (1992) studied it; Hinton (2002) called it a restricted Boltzmann machine and gave CD. RBMs helped start deep learning around 2006; that pretraining has since been replaced by other methods.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§7.3 Boltzmann machine, §7.4 RBMs, §7.4.2 contrastive divergence).
- Smolensky 1986, PDP vol. 1 ch. 6, pp. 194–281.
- Hinton 2002, Neural Computation 14(8):1771–1800, doi:10.1162/089976602760128018; Hinton 2010, UTML TR 2010-003.
- Carreira-Perpiñán & Hinton 2005, PMLR R5:33–40; Sutskever & Tieleman 2010, PMLR 9:789–795.
- UCI Optical Recognition of Handwritten Digits, doi:10.24432/C50P49 (CC BY 4.0).
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-7.1-7.2-5.8-facts.md

