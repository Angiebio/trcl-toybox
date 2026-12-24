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
All toys › Chapter 12: Attention, forgers and maps

Toy 12.5 · about 12 minutes · Aggarwal §12.5

Forger and Detective

Your goal: get the forger to fake both kinds of Siggy's naps, the short catnaps and the long ones, instead of just one kind.

Tap Start, then Play, and watch two tiny networks learn against each other: a forger that turns random numbers into fake nap lengths, and a detective that scores how real a nap length looks. The forger never sees a real nap; it learns only from the detective's score, and which way that score slopes.

Start
Playing together? One of you guesses where the orange fakes will jump next; the other presses Play. Then race: who can find settings that get more forgers faking both kinds of nap?

In the textbook: generative adversarial networks (GANs) · mode collapse · non-convergence

THE GOAL
Fake naps (orange) on both humps
of real naps (purple), not just one.
Most forgers manage only one.

catnap zone
long-nap zone
1
½
0
score
0
20
40
60
80
100
120 min
92% of fakes
z = −1
1
random numbers in, fake naps out ↑

Fig. 1. Siggy's naps (her diary is made up for this toy). Bars show the share of naps in each 4-minute slice: real naps from her diary, the forger's fakes. The detective's “looks real” score, read against the 0 to 1 scale on the right. Shaded: the zones the judge counts. Below: each arrow carries a random number up to the fake nap it becomes.

Round 0. Fakes from 45 to 49 minutes: 0% in the catnap zone, 0% in the long-nap zone. Score of a 20-minute nap 0.55, of an 80-minute nap 0.37.

0
0.5
1
1.5
2
0
1,000
2,000
3,000 rounds
ouch
0.69: every score ½
fakes

Fig. 2. Ouch (loss): how badly each one missed its own goal, lower is better for that one, averaged over 30 rounds: detective, forger. Zero isn't the goal here: if every score were ½, both would be 0.69 (other patterns can give 0.69 too). The strip: what the fakes covered every 30 rounds, catnaps only, long naps only, both, neither. Now no rounds yet.

No checks yet.

Round
0
Catnap zone
0%
Long-nap zone
0%
Hops
0
Neither hump
Field notes
Caught hopping
Both humps
Better odds
0 of 3
Only runs and settings you chose count. The tour's own run doesn't.

Step 6 of 7 · Siggy says

Change the odds

The 2014 paper warned that the forger “must not be trained too much without updating” the detective. So what if my detective learned faster, or took more turns each round? Or my forger learned slower?

Change one setting, then train 20 forgers again. Did the count go up or down?

A learning rate is how strongly each step follows the slope (Toy 2.3). Changing a setting starts the run on the bench over.

Back
Skip to free play
Next
TRAINING · each round: the detective's turn, then the forger's
Play
+10 rounds
Start over
Speed 
slow
medium
fast

Each detective step scores 16 diary naps and 16 fakes; each forger step makes 16 new fakes. Training stops by itself at 3,000 rounds.

SETTINGS · how strongly each one learns, and how many turns
Forger learns
0.05
Detective learns
0.05
Detective turns
1
2
3
5

Each round: 1 detective step, then 1 forger step. These are the page's settings.

A learning rate multiplies each step: the step is the rate times the steepness of that network's own ouch (Toy 2.3). Changing a setting starts the run over.

RUNS · each run number fixes its own random start
Run no.
New run
run no. 27
TWENTY FORGERS · runs 1 to 20, these settings
Train 20 forgers

Runs 1 to 20 at these settings, each trained for 3,000 rounds. A hump counts as covered when at least a fifth of the fakes land in its zone (real naps: 48% and 48%). That checks for some of each kind, not the whole shape.

Start the tour again

Try this

One hop, one success, and better odds.

Collect Siggy's three field notes with the controls beside the paper. They tick themselves, here and under the paper. Only runs and settings you chose count: press New run, pick a run number, tap a forger's tile or move a setting first.

Caught hopping

In a run of your own (a new run number or new settings), watch the forger's fakes hop from one hump to the other.

·

Both humps

In a run of your own, train to round 3,000 and end with at least a fifth of the fakes in each hump's zone.

·

Better odds

With settings you chose, train twenty forgers and get at least 15 of the 20 to cover both humps.

·

0 of 3 field notes so far.

More to try
Find a run that covers both humps and watch Fig. 2. Where do the two ouches settle? Now find one stuck on one hump. Do the ouches tell them apart?
On run no. 27 at the page's settings the first hop comes at round 600. Play to about round 550, pause, then press +10 rounds again and again. What does the green line do in the gap before the crowd jumps?
Slow the detective right down (0.005). Can the forger still find a hump? Does it hop?
Give the detective 0.5 and five turns. Is more detective always better? Count it with the twenty.
Found settings you like? Try them on new run numbers (21, 22, 23 and on). The twenty you tuned on can flatter your settings; fresh runs are the honest test.

What just happened

You trained a forger that never saw the real thing.

Siggy's detective read her diary and learned to score real-looking nap lengths high and the forger's fakes low. Her forger never read the diary at all. Each round it made a handful of fakes, asked the detective for their scores, and nudged itself so its fakes, taken together, would slide a little uphill on the score. Two learners, each chasing a target the other keeps moving: a generative adversarial network.

The ending the textbooks describe is a forger so good that the detective can only shrug: ½ for everything. What you mostly saw was different. The forger found one hump the detective believed and piled everything there (mode collapse). The detective caught on and lowered its score there, and the whole crowd of fakes jumped to the other hump, again and again (oscillation). Some runs did cover both humps, and most of those still did at the end. Luck decided a lot, and the settings changed the luck: here, a detective that keeps up helped, up to a point. That's this toy. For real GANs, Goodfellow wrote in 2016 that giving the detective more steps “does not usually result in a clear improvement.”

ON THE BENCH	IN THE TEXTBOOKS
the forger	the generator, G
the detective	the discriminator, D
the “looks real” score	D(x), the discriminator's output: its estimate of how likely a length came from the diary, given equal numbers of real naps and current fakes (an estimate that can be wrong)
random numbers in	noise z, the generator's input (here evenly likely from −1 to 1)
each one's ouch	the discriminator's and generator's losses (cross-entropy; the generator's is the “non-saturating” kind)
a round: detective turns, then a forger turn	alternating updates, k discriminator steps per generator step
fakes piled on one hump	mode collapse (partial: one mode of two)
hopping between humps	oscillation, non-convergence
learning rates and turns	hyperparameters

The science below · optional

For the curious: the game, the score, and the odds.

You don't need any of this to play.

The game, exactly

Ian Goodfellow and seven colleagues introduced the idea in 2014 with an analogy: the generator is “a team of counterfeiters, trying to produce fake currency and use it without detection, while the discriminative model is analogous to the police, trying to detect the counterfeit currency.” Written as a game, the detective tries to make E[log D(x)] + E[log(1 − D(G(z)))] as big as it can (real naps scored near 1, fakes near 0) and the forger tries to make it small. Their training recipe alternates k steps for the detective with one for the forger (“We used k = 1, the least expensive option, in our experiments”), which is Siggy's “detective turns”.

On the bench, the detective's ouch is its log loss averaged over 16 real naps and 16 fakes: minus the game's quantity, halved, so where every score is ½ it reads 0.69 (that's −log ½) rather than 1.39. The forger's ouch is −log(score) of its fakes, the swap the paper suggests: “Rather than training G to minimize log(1 − D(G(z))) we can train G to maximize log D(G(z)),” because early on a confident detective leaves the original rule with almost no slope. We tried the paper's original rule too: at the page's settings it covered both humps in 112 of 200 runs, against 50 with the swap. Siggy's detective starts out unsure (in run no. 27 its first scores run from about 0.3 to 0.7), which isn't the situation the swap was made for. The swap is common practice, not a law.

What the score means (and what the ouches say)

For a fixed forger, the best possible detective scores each nap length preal ÷ (preal + pfake), where preal and pfake are how common that length is among real naps and among fakes (Proposition 1 of the 2014 paper; it assumes the detective sees as many fakes as real naps, as Siggy's does). So a score is the detective's estimate that a length came from the diary rather than from the forger as it is now, with equal numbers of each; ½ means “could be either”, not “common in the diary”. It's a score, not a promise: it matches that ratio only when the detective is perfect.

That formula comes close to what you saw. Imagine the forger's fakes copied the catnap hump exactly and made no long naps. With equal numbers of real naps and fakes, every catnap length would then have twice as many fakes as real naps, so the perfect detective would score it ½ ÷ (½ + 1) = ⅓; every long-nap length would have only real naps, so it would score 1. Siggy's fakes are bunched more tightly than her real catnaps, and her detective is small and smooth, but in run no. 27 at round 1,500, with every fake a catnap, it scored a 20-minute nap 0.34 and an 80-minute nap 0.98. Its ouch over rounds 1,001 to 1,500 averaged 0.49 and the forger's 1.09; for that perfect detective facing that copying forger they'd be 0.48 and 1.10. If the fakes matched the real naps exactly, every score would be ½ and both ouches 0.69, the dashed line in Fig. 2. (A detective that had learned nothing and said ½ to everything would also land on 0.69, so the line alone proves nothing.)

Why one hump, and why the hops

The 2014 paper already warned that the generator “must not be trained too much without updating D, in order to avoid ‘the Helvetica scenario’ in which G collapses too many values of z to the same value of x.” Goodfellow's 2016 tutorial: “Mode collapse, also known as the Helvetica scenario, is a problem that occurs when the generator learns to map several different input z values to the same output point. In practice, complete mode collapse is rare, but partial mode collapse is common.” Siggy's forger shows the partial kind: one hump of two, never one single value. There's no agreed exact definition of mode collapse; Siggy's judge states its own (at least a fifth of the fakes in a zone), and judging looser (a tenth is enough) or stricter (three tenths needed) relabels only 2 and 8 of the 200 endings at the page's settings. Covering both humps checks for some of each kind, not that the fakes match the diary's whole shape; that's a harder goal.

Collapse isn't the game's best answer. Scored by the 2014 paper's own measure, a forger on one of two separate humps does worse than one that covers both, so the theory prefers both humps; the tutorial suggests GANs make few kinds of sample “due to a defect in the training procedure, rather than due to the divergence they aim to minimize.” The hops have a picture in the literature too: on a ring of eight humps, Luke Metz and colleagues showed a standard GAN whose generator “rotates through the modes of the data distribution,” and the tutorial describes a generator “cycling between different modes as the discriminator learns to reject each one.” Siggy's two humps make that cycle easy to see.

Does it ever settle?

Not by any guarantee. The 2014 paper proved that the forger's fakes would come to match the real data if both networks had enough capacity, the detective reached its best at every step, and the forger's whole distribution of fakes could be changed directly. With real networks, whose weights are what change, the paper's conference version says plainly: “we optimize θg rather than pg itself, so the proofs do not apply.” Goodfellow's tutorial: “Even if each player successfully moves downhill on that player's update, the same update might move the other player uphill,” and “In practice, GANs often seem to oscillate.”

Later work found both kinds of result. Lars Mescheder and colleagues built a one-dimensional example in which plain gradient descent never settles (their real data sit at a single point, unlike Siggy's smooth humps, so the hops here are what we measured, not a theorem). Martin Heusel and colleagues proved that giving each network its own learning rate does settle, near a local balance point, under conditions that include learning rates that shrink over time; Siggy's stay fixed. Charu Aggarwal's own summary of GANs describes the intended ending, the two networks trained “until the discriminator is no longer able to distinguish between real and synthetic samples.” Whether training gets there is the question this toy keeps asking.

The odds, measured (and what they don't say)

Each count above is a survey we ran with the toy's own code: 200 runs at each of seven settings, and the twenty forgers at all 168 settings on the sliders. At the page's settings the twenty give 4 of 20. The best settings gave 20 of 20 (forger 0.02, detective 0.2, 2 turns; and forger 0.05, detective 0.2, 5 turns). But they were picked from 168 settings using those same twenty runs, which flatters them, so we retried each on 200 fresh runs (nos. 21 to 220) that played no part in choosing: 178 and 184 of 200 covered both humps. One change from the page's settings is enough to reach 15 of 20, if it's a big one: a detective learning at 0.5 got 18 of 20, and 177 of 200 fresh runs.

Those counts are about this toy. Goodfellow's advice for real GANs, as of 2016, was more cautious: running more detective steps per forger step “does not usually result in a clear improvement,” and balancing the two networks, “If such balance is desirable and feasible, it has not yet been demonstrated in any compelling fashion.” A large 2018 study by Mario Lucic and colleagues found that most GAN variants “can reach similar scores with enough hyperparameter optimization and random restarts”: settings and luck, as here.

Where GANs came from, and what they aren't

Pitting two networks against each other wasn't new in 2014. The paper's conference version discusses Jürgen Schmidhuber's predictability minimization (1992) as “the most relevant work” and explains how it differs; it also discusses noise-contrastive estimation (Michael Gutmann and Aapo Hyvärinen, 2010), which fits a model by telling data from noise. Schmidhuber later argued that GANs are a special case of his 1990 “artificial curiosity”. GANs became famous for making pictures; Goodfellow said in 2025 that they “did eventually get superseded” by other ideas for generating images.

Two things GANs are not. They aren't “adversarial examples”, the tiny changes that fool a classifier (Aggarwal keeps them apart: §12.4 Adversarial Deep Learning, §12.5 GANs; the 2014 paper's conference version notes that GANs have “been sometimes confused” with them). And a forger that never sees the data isn't proof it can't reproduce any: the generator is “not being updated directly with data examples, but only with gradients flowing through the discriminator,” yet a 2023 study by Nicholas Carlini and colleagues still recovered some training images from GANs.

The data and the networks

Siggy's diary is 240 made-up naps from a fixed seed (we say “made up” rather than “synthetic” here, because in GAN papers “synthetic” means the forger's fakes): half catnaps (a bell curve around 20 minutes, spread 5) and half long naps (around 80, spread 10). The networks see lengths as (minutes − 50) ÷ 30. The forger takes one random number, evenly likely from −1 to 1 (random numbers in are how one network can make many different naps), through 6 helpers that bend it with tanh, to one nap length; it starts small, so its first fakes huddle between 45 and 49 minutes. The detective takes one nap length through 8 tanh helpers to a sigmoid score. Both learn by plain gradient descent for 3,000 rounds: the detective on 16 diary naps and 16 fakes a step, the forger on 16 new fakes a step.

Every 30 rounds the judge sorts the forger's fakes for 400 evenly spread random numbers into the catnap zone (10–30 minutes) and the long-nap zone (60–100): about two spreads each side of each hump, where 48% and 48% of the real naps fall. Each run is fixed by its settings and run number, so run no. 27 is the same on every phone and laptop. We picked it from the first 30 runs because its hops are slow enough to watch; most runs hop far more often. Siggy's settings are learning rates 0.005, 0.01, 0.02, 0.05, 0.1, 0.2 for the forger, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5 for the detective, and 1, 2, 3, 5 detective turns.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §12.5 Generative Adversarial Networks (GANs), §12.5.1 Training a Generative Adversarial Network. (The 1st edition numbers this section 10.4.)
Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville and Yoshua Bengio, “Generative adversarial nets,” Advances in Neural Information Processing Systems 27 (2014): 2672–2680, arXiv:1406.2661.
Ian Goodfellow, “NIPS 2016 tutorial: generative adversarial networks” (2016), arXiv:1701.00160.
Luke Metz, Ben Poole, David Pfau and Jascha Sohl-Dickstein, “Unrolled generative adversarial networks,” ICLR 2017, arXiv:1611.02163.
Lars Mescheder, Andreas Geiger and Sebastian Nowozin, “Which training methods for GANs do actually converge?” ICML 2018, arXiv:1801.04406.
Martin Heusel and colleagues, “GANs trained by a two time-scale update rule converge to a local Nash equilibrium,” NIPS 2017, arXiv:1706.08500.
Zinan Lin, Ashish Khetan, Giulia Fanti and Sewoong Oh, “PacGAN: the power of two samples in generative adversarial networks,” NeurIPS 2018, arXiv:1712.04086.
Mario Lucic and colleagues, “Are GANs created equal? A large-scale study,” NeurIPS 2018, arXiv:1711.10337.
Jürgen Schmidhuber, “Learning factorial codes by predictability minimization,” Neural Computation 4 (1992): 863–879, doi:10.1162/neco.1992.4.6.863; and “Generative adversarial networks are special cases of artificial curiosity (1990) and also closely related to predictability minimization (1991),” Neural Networks 127 (2020): 58–66, doi:10.1016/j.neunet.2020.04.008.
Nicholas Carlini and colleagues, “Extracting training data from diffusion models,” USENIX Security 2023, arXiv:2301.13188.

Peek at the code

A forger, a detective and a judge, in 182 lines.

This is the exact code the toy runs to train both networks and to judge which humps the fakes cover, with no machine-learning library. You don't need it to play.

Show the forger and the detective
// gan.js: a forger and a detective, learning against each other.
// This is the real code "Forger and Detective" runs, with no
// libraries. The forger turns a random number into a nap length;
// the detective gives any nap length a "looks real" score from
// 0 to 1. Nap lengths come in scaled: x = (minutes - 50) / 30.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: says
// which ouch each rule reports, after GPT's review)

import { seeded } from "../fit/rng.js";

const tanh = Math.tanh;
const squash = (s) => 1 / (1 + Math.exp(-s));   // the sigmoid

// A tiny network: one number in, a few helpers that each bend it
// with tanh, one number out. a = pull, b = mood, v = say.
function makeNet(r, helpers, spread, say) {
  const n = { a: [], b: [], v: [], c: 0, h: new Array(helpers) };
  for (let j = 0; j < helpers; j++) {
    n.a.push(spread * (2 * r() - 1));
    n.b.push(spread * (2 * r() - 1));
    n.v.push(say * (2 * r() - 1));
  }
  return n;
}

// The answer for one input. Each helper's bend is kept in n.h
// for the trip back.
function forward(n, x) {
  let y = n.c;
  for (let j = 0; j < n.a.length; j++) {
    n.h[j] = tanh(n.a[j] * x + n.b[j]);
    y += n.v[j] * n.h[j];
  }
  return y;
}

// Pass blame back (backpropagation, Toy 2.2). `blame` is how much
// the ouch moves per unit of the answer. Adds each number's share
// to g, if given, and returns how much the ouch moves per unit of
// the input x: which way that input should slide.
function backward(n, x, blame, g) {
  let dx = 0;
  if (g) g.c += blame;
  for (let j = 0; j < n.a.length; j++) {
    const back = blame * n.v[j] * (1 - n.h[j] * n.h[j]);
    if (g) {
      g.v[j] += blame * n.h[j];
      g.a[j] += back * x;
      g.b[j] += back;
    }
    dx += back * n.a[j];
  }
  return dx;
}

const zeros = (n) => ({ a: n.a.map(() => 0), b: n.b.map(() => 0),
  v: n.v.map(() => 0), c: 0 });
// One step downhill: move every number `rate` times its blame.
function downhill(n, g, rate) {
  for (let j = 0; j < n.a.length; j++) {
    n.a[j] -= rate * g.a[j];
    n.b[j] -= rate * g.b[j];
    n.v[j] -= rate * g.v[j];
  }
  n.c -= rate * g.c;
}

// The forger's fake for one random number z between -1 and 1.
export const fake = (gan, z) => forward(gan.G, z);
// The detective's "looks real" score for a nap length x.
export const score = (gan, x) => squash(forward(gan.D, x));

// A new pair from a run number (the seed) and the settings:
// rateG and rateD (learning rates), k (detective steps per
// round), m (naps per step). The forger starts small, so its
// first fakes huddle near 50 minutes.
export function makeGan(diary, o) {
  const r = seeded(o.run * 7919 + 17);
  return {
    diary, r, rounds: 0, rateG: o.rateG, rateD: o.rateD,
    k: o.k, m: o.m, rule: o.rule || "trick",
    G: makeNet(r, 6, 2, 0.1),
    D: makeNet(r, 8, 2, 0.5),
    ouchD: NaN, ouchG: NaN,
  };
}

// One step for the detective: score m real naps from the diary
// (it wants 1) and m fakes (it wants 0), then go downhill on its
// log loss, the ouch of Toy 1.6, averaged over all 2m.
export function detectiveStep(gan) {
  const { D, G, r, m, diary } = gan;
  const g = zeros(D);
  let ouch = 0;
  for (let i = 0; i < m; i++) {
    const x = diary[Math.floor(r() * diary.length)];
    const s = squash(forward(D, x));
    backward(D, x, -(1 - s) / (2 * m), g);
    const f = forward(G, 2 * r() - 1);
    const t = squash(forward(D, f));
    backward(D, f, t / (2 * m), g);
    ouch -= (Math.log(s) + Math.log(1 - t)) / (2 * m);
  }
  downhill(D, g, gan.rateD);
  gan.ouchD = ouch;
}

// One step for the forger. It never sees a real nap. It makes m
// fakes, asks the detective to score them, and passes the blame
// back through the detective (not changing it) to learn which
// way each fake should slide to score higher, then into itself.
export function forgerStep(gan) {
  const { D, G, r, m } = gan;
  const g = zeros(G);
  let ouch = 0;
  for (let i = 0; i < m; i++) {
    const z = 2 * r() - 1;
    const f = forward(G, z);
    const t = squash(forward(D, f));
    // "trick": push log(score) up (what people use). "paper":
    // push log(1 - score) down (the 2014 paper's equation).
    // Both rules report -log(score) as the ouch, to compare.
    const blame = gan.rule === "trick" ? -(1 - t) / m : -t / m;
    backward(G, z, backward(D, f, blame, null), g);
    ouch -= Math.log(t) / m;
  }
  downhill(G, g, gan.rateG);
  gan.ouchG = ouch;
}

// One round: k detective steps, then one forger step.
export function round(gan) {
  for (let i = 0; i < gan.k; i++) detectiveStep(gan);
  forgerStep(gan);
  gan.rounds++;
  if (!Number.isFinite(gan.G.c + gan.D.c)) {
    throw new Error("gan.js: blew up");
  }
}

Fig. 3. gan.js, imported into this page from the same file the bench uses. The “paper” rule is only used for the comparison in the science section.
Show the judge
// judge.js: how the toy decides what a forger's fakes cover.
// This is the exact rule behind every "both humps" on the page.
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)

import { fake } from "./gan.js";

// 400 random numbers, evenly spread from -1 to 1, so a forger
// is always judged on the same fakes (no luck in the judging).
export const ZS = Array.from({ length: 400 },
  (_, i) => -1 + (i + 0.5) / 200);

// The forger's 400 fakes, as nap lengths.
export const fakesOf = (gan, toNap) => ZS.map((z) => toNap(fake(gan, z)));

// What share of the naps fall in each hump's zone ([lo, hi] in
// minutes, ends included).
export function shares(naps, zones) {
  const inZone = ([lo, hi]) =>
    naps.filter((x) => x >= lo && x <= hi).length / naps.length;
  return { catnap: inZone(zones.catnap), long: inZone(zones.long) };
}

// A hump counts as covered when at least a fifth of the fakes
// land in its zone. (Siggy's real naps: about half in each.)
export const ENOUGH = 0.2;
export function verdict(s, enough = ENOUGH) {
  const c = s.catnap >= enough, l = s.long >= enough;
  return c && l ? "both" : c ? "catnap" : l ? "long" : "neither";
}

// A hop: the fakes cover one hump only, then later the other
// one only, with no "both" in between ("neither" checks, while
// the crowd is on its way, don't break a hop).
export function hopCounter() {
  const h = { hops: 0, last: null, at: [] };
  h.see = (v, round) => {
    if (v === "both") h.last = null;
    if (v !== "catnap" && v !== "long") return;
    if (h.last && h.last !== v) { h.hops++; h.at.push(round); }
    h.last = v;
  };
  return h;
}

Fig. 4. judge.js: the rule behind every “both humps” and every hop on this page.

From Rummage's history drawer · 2014

A thank-you to a bar.

Most scientific papers end by thanking funders. The 2014 paper that introduced GANs thanks them too, and then: “Finally, we would like to thank Les Trois Brasseurs for stimulating our creativity.” A 2018 MIT Technology Review profile names Les 3 Brasseurs, “a favorite Montreal watering hole”, as the bar where the idea began.

Ian Goodfellow has told the story in interviews since, and these are his recollections. Friends at a going-away party were arguing about how to get a computer to make pictures by itself. He suggested pitting two networks against each other. They doubted it: in his 2025 telling, the objection was “It's hard enough to train one neural network; you can't train a second neural network in the inner loop of training the outer neural net,” which he called “a fair objection.” He went home and coded it that night, and he recalls that it worked the first time. The tellings differ on the details, as memories do: whose party it was, and how fast it went (an hour of work and tens of minutes of training in a 2020 interview; digits “in two minutes” in 2025).

His friends' worry is the very thing on this page: keeping two learners in step. Two and a half years later his tutorial still said, “The largest problem facing GANs that researchers should try to resolve is the issue of non-convergence”: training that never settles, like Siggy's hops.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/gan/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 12.4
Fool the Reader
Next · Toy 12.6 →
A Map That Sorts Itself

Chapter 12 · Advanced Topics in Deep Learning

12.1
Where to Look
12.2
Queries, Keys and Values
12.3
Next Word, Please
12.4
Fool the Reader
12.5
Forger and Detective
you're here
12.6
A Map That Sorts Itself

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Forger and Detective · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/gan/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 12.5, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/gan (MIT).

## The learner's goal

Siggy, a cartoon black kitten, keeps a diary of 240 naps (made up for the toy) in two kinds: catnaps around 20 minutes and long naps around 80, so the real naps make two humps. A tiny forger network turns random numbers into fake nap lengths; a tiny detective network scores any nap length from 0 (fake) to 1 (real). They train against each other: a generative adversarial network (GAN). The learner's goal: get the forger to fake both kinds of Siggy's naps, the short catnaps and the long ones, instead of just one kind. At the page's settings most forgers end up faking one kind only (mode collapse) and hop between the two humps (oscillation); the learner finds that luck (the run number) and the settings (how fast each network learns, and how many detective steps per round) change the odds.

## How to help

- Ask before telling: "The forger never sees a real nap. So how does it know where to put its fakes?" works better than the answer (backpropagation through the detective gives it the slope of the score at each of its fakes, and it moves its shared weights so the fakes, taken together, slide uphill; individual fakes can end up scoring worse).
- Don't hand over the challenge's settings. For orientation only: at the page's settings 4 of the 20 forgers cover both humps; 34 of the 168 settings on the sliders reach 15 of 20. Ask which way each setting should push the odds, and let them test it.
- The three field notes count only for runs and settings the learner chose (a tour preset's run never counts): Caught hopping (a run with at least one hop), Both humps (a run that ends at round 3,000 with at least a fifth of the fakes in each hump's zone), Better odds (with settings they chose, at least 15 of 20 forgers cover both humps).
- Common mix-ups: the detective's score is its estimate of how likely a length came from the diary, given equal numbers of real naps and current fakes; it can be wrong, and equals p_real/(p_real + p_fake) only for a perfect detective. GAN training does not promise that both networks keep improving or that it settles (the 2014 convergence proof assumes a perfect detective at every step and updates to the forger's whole distribution, not network weights). Mode collapse here is partial (one hump of two), the common kind; complete collapse (one single value) is rare. A learning rate multiplies the slope; it isn't a step length. Falling or rising ouches are a game's moves, not one score going downhill. GANs are not adversarial examples (Aggarwal §12.4 vs §12.5).
- Use their words first: forger, detective, score, fakes, humps, hops. Bring in generator, discriminator, mode collapse, non-convergence, noise z, hyperparameters and Nash equilibrium when they're ready.
- The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: a counterfeiter who never sees real money, but can ask an inspector, for each fake, whether a slightly different note would look more real; it keeps tweaking its press, and may end up printing only the one kind of note the inspector waves through.

## What the toy shows

A generative adversarial network: a forger learns to fake Siggy's naps from a detective's scores alone. Sometimes it learns both kinds; often it fakes one kind and hops.

### The guided tour (what Siggy says, step by step)

1. **Two kinds of nap.** This is my nap diary: 240 naps, made up for this toy. They come in two kinds, so the purple bars make two humps: catnaps around 20 minutes and long naps around 80. My forger is a tiny network that turns random numbers into fake nap lengths (orange). My detective is another tiny network that scores any nap length from 0 (fake) to 1 (real): the green line.
   *Try it:* Press Play and watch the orange fakes.
   *Note:* Each arrow under the paper carries one random number up to the fake nap it becomes: random numbers in are how one network can make many different naps. Right now they all land between the two humps, where no real nap is.
2. **The forger never sees a nap.** Here's the strange part. My forger never looks at the diary; only the detective does. What the forger gets is the slope of the detective's green line at each of its fakes: would this fake score higher a little longer, or a little shorter? It nudges its own numbers so its fakes, taken together, slide uphill. And each round the detective goes first, learning to score real naps high and fakes low, so the green line keeps changing under them.
   *Try it:* Press +10 rounds a few times. Which way do the fakes slide?
   *Note:* A round is one step for the detective (16 real naps and 16 fakes), then one step for the forger (16 new fakes). The forger's fakes all share its numbers, so one nudge moves them all; a few can even end up scoring worse.
3. **Only long naps.** Round 300, and every one of my fakes is a long nap. Not a single catnap. That's called mode collapse: the forger found one kind of nap the detective believed, and piled all its fakes there. And look at the green line: my detective has noticed. It now scores a catnap higher than a long nap, because any long nap might be one of my fakes.
   *Try it:* Find the green line over the catnap zone. Why don't the fakes go there?
   *Note:* The forger only feels the slope of the green line right under its fakes, and out at the long naps the line is nearly flat. The pull toward the catnaps is there, but gentle.
4. **Round and round.** What if I keep going? The detective keeps its score low on long naps and slowly raises it in the gap between the humps, until suddenly the whole crowd of fakes slides across to the catnaps. Then the detective catches up there. Does it ever settle?
   *Try it:* Press Play and watch to round 3,000. Count the hops in the strip under Fig. 2.
   *Note:* Training that goes round and round instead of settling down is called non-convergence. Ian Goodfellow, who led the 2014 paper that introduced GANs, wrote that in practice they “often seem to oscillate”.
5. **Twenty forgers.** Run no. 27 is one story. Every run starts from its own random numbers, so every forger has its own luck. Let's train 20 of them with these same settings, runs 1 to 20, each for 3,000 rounds.
   *Try it:* Press Train 20 forgers. How many cover both humps?
   *Note:* The judge's rule: a hump counts as covered when at least a fifth of the forger's fakes land in its zone (the shaded bands). Of my real naps, about 48% are in each. It checks for some of each kind, not that the fakes match my diary's whole shape.
6. **Change the odds.** The 2014 paper warned that the forger “must not be trained too much without updating” the detective. So what if my detective learned faster, or took more turns each round? Or my forger learned slower?
   *Try it:* Change one setting, then train 20 forgers again. Did the count go up or down?
   *Note:* A learning rate is how strongly each step follows the slope (Toy 2.3). Changing a setting starts the run on the bench over.
7. **Your turn.** Three field notes: catch a forger hopping, train one that covers both humps, and find settings where at least 15 of 20 forgers do.
   *Try it:* Use the controls yourself. The notes under the paper tick themselves.

### The world

Siggy's diary: 240 made-up naps from a fixed seed, half catnaps (bell curve around 20 minutes, spread 5) and half long naps (around 80, spread 10). The networks see lengths scaled as (minutes − 50) / 30.

- The forger: one random number z (evenly likely from −1 to 1) in, 6 tanh helpers, one nap length out. It starts small, so its first fakes huddle near 45 to 49 minutes, between the humps.
- The detective: one nap length in, 8 tanh helpers, a sigmoid out: the "looks real" score from 0 to 1.
- A round: k detective steps (each on 16 real naps from the diary and 16 fakes, plain gradient descent on its log loss, averaged), then one forger step (16 fakes, plain gradient descent on −log(score): the "non-saturating" rule the 2014 paper suggests). The forger's step passes blame back through the detective without changing it; the forger never reads the diary.
- Settings: forger's learning rate 0.005, 0.01, 0.02, 0.05, 0.1, 0.2; detective's learning rate 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5; detective steps per round 1, 2, 3, 5. The page's settings: forger 0.05, detective 0.05, 1 step. A run is 3,000 rounds and is fixed by its settings and run number (seeded), so run no. 27 is the same everywhere.
- The judge: every 30 rounds, the forger's fakes for 400 evenly spread z are sorted into the catnap zone (10–30 minutes) and the long-nap zone (60–100). A hump is covered when at least a fifth of the fakes land in its zone (real naps: 48% and 48%). Verdicts: both humps, catnaps only, long naps only, neither hump (fakes between the zones or off either end). Covering both checks for some of each kind, not the whole shape. A hop: one hump only, then later the other hump only, with no "both" in between.
- Train 20 forgers: runs 1 to 20 at the current settings, each to round 3,000, judged at the end.

The page's run, no. 27 (chosen from the first 30 because its hops are slow enough to watch): fakes start between 44.7 and 49.0 minutes; by round 30 all are long naps; at round 300 the detective scores a 20-minute nap 0.90 and an 80-minute nap 0.34; hops at rounds 600, 1,560, 2,430; it ends on catnaps only (100% catnap zone, 0% long-nap zone). At round 1,500 (stuck on catnaps) the detective scores catnaps 0.34 and long naps 0.98; a perfect detective facing fakes that copied the catnap hump exactly would say 1/3 and 1. Its ouches over rounds 1,001–1,500 average 0.49 (detective) and 1.09 (forger), against 0.48 and 1.10 for that perfect detective facing that copying forger.

Over 200 runs at the page's settings (survey.json): 50 ended covering both humps, 88 catnaps only, 53 long naps only, 9 neither hump; 191 hopped at least once (median 15 hops); of the 53 that ever covered both, 50 still did at the end. One change at a time (200 runs each): a quicker detective (learning rate 0.2): 130 of 200; three detective turns per round: 115 of 200; a slower forger (learning rate 0.01): 80 of 200; a slower detective (learning rate 0.01): 17 of 200; a detective at 0.5 with five turns: 62 of 200; the 2014 paper's original forger rule: 112 of 200. Twenty forgers (runs 1–20) at all 168 settings: 34 reach 15 of 20, the best is 20 of 20, 20 get none. Chosen on those same twenty runs, the winners are flattered; retried on runs 21–220, the two best settings covered both humps in 178 and 184 of 200, and the one-change setting (detective 0.5) in 177. Judging looser (a tenth is enough) or stricter (three tenths needed) relabels 2 and 8 of the 200 page-setting endings.

Field notes: Caught hopping (In a run of your own (a new run number or new settings), watch the forger's fakes hop from one hump to the other.); Both humps (In a run of your own, train to round 3,000 and end with at least a fifth of the fakes in each hump's zone.); Better odds (With settings you chose, train twenty forgers and get at least 15 of the 20 to cover both humps.).

### What the glow means

Fig. 1: purple-outlined bars are Siggy's real naps, orange bars the forger's 400 fakes (as shares per 4-minute bin; a bar past the top shows its share), the green line the detective's score at every length (0 at the floor, 1 at the top, dashed at ½), shaded bands the two zones the judge counts; below, 21 arrows carry evenly spread random numbers z up to the fakes they become (after the 2014 paper's Figure 1). Fig. 2: the detective's ouch (purple) and the forger's (orange), each averaged over 30 rounds, with a dashed line at 0.69 (every score ½); under it a strip records what the fakes covered every 30 rounds (dark lilac catnaps only, gold long naps only, green both, pale neither hump). The twenty forgers appear as tiles, each a small picture of its final fakes with its verdict.

## The code the toy runs (exactly)

```js
// gan.js: a forger and a detective, learning against each other.
// This is the real code "Forger and Detective" runs, with no
// libraries. The forger turns a random number into a nap length;
// the detective gives any nap length a "looks real" score from
// 0 to 1. Nap lengths come in scaled: x = (minutes - 50) / 30.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: says
// which ouch each rule reports, after GPT's review)

import { seeded } from "../fit/rng.js";

const tanh = Math.tanh;
const squash = (s) => 1 / (1 + Math.exp(-s));   // the sigmoid

// A tiny network: one number in, a few helpers that each bend it
// with tanh, one number out. a = pull, b = mood, v = say.
function makeNet(r, helpers, spread, say) {
  const n = { a: [], b: [], v: [], c: 0, h: new Array(helpers) };
  for (let j = 0; j < helpers; j++) {
    n.a.push(spread * (2 * r() - 1));
    n.b.push(spread * (2 * r() - 1));
    n.v.push(say * (2 * r() - 1));
  }
  return n;
}

// The answer for one input. Each helper's bend is kept in n.h
// for the trip back.
function forward(n, x) {
  let y = n.c;
  for (let j = 0; j < n.a.length; j++) {
    n.h[j] = tanh(n.a[j] * x + n.b[j]);
    y += n.v[j] * n.h[j];
  }
  return y;
}

// Pass blame back (backpropagation, Toy 2.2). `blame` is how much
// the ouch moves per unit of the answer. Adds each number's share
// to g, if given, and returns how much the ouch moves per unit of
// the input x: which way that input should slide.
function backward(n, x, blame, g) {
  let dx = 0;
  if (g) g.c += blame;
  for (let j = 0; j < n.a.length; j++) {
    const back = blame * n.v[j] * (1 - n.h[j] * n.h[j]);
    if (g) {
      g.v[j] += blame * n.h[j];
      g.a[j] += back * x;
      g.b[j] += back;
    }
    dx += back * n.a[j];
  }
  return dx;
}

const zeros = (n) => ({ a: n.a.map(() => 0), b: n.b.map(() => 0),
  v: n.v.map(() => 0), c: 0 });
// One step downhill: move every number `rate` times its blame.
function downhill(n, g, rate) {
  for (let j = 0; j < n.a.length; j++) {
    n.a[j] -= rate * g.a[j];
    n.b[j] -= rate * g.b[j];
    n.v[j] -= rate * g.v[j];
  }
  n.c -= rate * g.c;
}

// The forger's fake for one random number z between -1 and 1.
export const fake = (gan, z) => forward(gan.G, z);
// The detective's "looks real" score for a nap length x.
export const score = (gan, x) => squash(forward(gan.D, x));

// A new pair from a run number (the seed) and the settings:
// rateG and rateD (learning rates), k (detective steps per
// round), m (naps per step). The forger starts small, so its
// first fakes huddle near 50 minutes.
export function makeGan(diary, o) {
  const r = seeded(o.run * 7919 + 17);
  return {
    diary, r, rounds: 0, rateG: o.rateG, rateD: o.rateD,
    k: o.k, m: o.m, rule: o.rule || "trick",
    G: makeNet(r, 6, 2, 0.1),
    D: makeNet(r, 8, 2, 0.5),
    ouchD: NaN, ouchG: NaN,
  };
}

// One step for the detective: score m real naps from the diary
// (it wants 1) and m fakes (it wants 0), then go downhill on its
// log loss, the ouch of Toy 1.6, averaged over all 2m.
export function detectiveStep(gan) {
  const { D, G, r, m, diary } = gan;
  const g = zeros(D);
  let ouch = 0;
  for (let i = 0; i < m; i++) {
    const x = diary[Math.floor(r() * diary.length)];
    const s = squash(forward(D, x));
    backward(D, x, -(1 - s) / (2 * m), g);
    const f = forward(G, 2 * r() - 1);
    const t = squash(forward(D, f));
    backward(D, f, t / (2 * m), g);
    ouch -= (Math.log(s) + Math.log(1 - t)) / (2 * m);
  }
  downhill(D, g, gan.rateD);
  gan.ouchD = ouch;
}

// One step for the forger. It never sees a real nap. It makes m
// fakes, asks the detective to score them, and passes the blame
// back through the detective (not changing it) to learn which
// way each fake should slide to score higher, then into itself.
export function forgerStep(gan) {
  const { D, G, r, m } = gan;
  const g = zeros(G);
  let ouch = 0;
  for (let i = 0; i < m; i++) {
    const z = 2 * r() - 1;
    const f = forward(G, z);
    const t = squash(forward(D, f));
    // "trick": push log(score) up (what people use). "paper":
    // push log(1 - score) down (the 2014 paper's equation).
    // Both rules report -log(score) as the ouch, to compare.
    const blame = gan.rule === "trick" ? -(1 - t) / m : -t / m;
    backward(G, z, backward(D, f, blame, null), g);
    ouch -= Math.log(t) / m;
  }
  downhill(G, g, gan.rateG);
  gan.ouchG = ouch;
}

// One round: k detective steps, then one forger step.
export function round(gan) {
  for (let i = 0; i < gan.k; i++) detectiveStep(gan);
  forgerStep(gan);
  gan.rounds++;
  if (!Number.isFinite(gan.G.c + gan.D.c)) {
    throw new Error("gan.js: blew up");
  }
}
```

## The science, briefly

- Goodfellow et al. (2014): 'The generative model can be thought of as analogous to a team of counterfeiters, trying to produce fake currency and use it without detection, while the discriminative model is analogous to the police, trying to detect the counterfeit currency.' Value function: min_G max_D E[log D(x)] + E[log(1 − D(G(z)))]. Algorithm 1 alternates k discriminator steps and one generator step: 'We used k = 1, the least expensive option, in our experiments.' The non-saturating trick: 'Rather than training G to minimize log(1 − D(G(z))) we can train G to maximize log D(G(z)).' The generator is 'not being updated directly with data examples, but only with gradients flowing through the discriminator.' Warning: 'G must not be trained too much without updating D, in order to avoid "the Helvetica scenario" in which G collapses too many values of z to the same value of x'.
- Proposition 1 (2014): for a fixed generator the optimal discriminator is D*(x) = p_data(x) / (p_data(x) + p_g(x)); at p_g = p_data it is ½ everywhere and the criterion is −log 4. The convergence result assumes enough capacity, an optimal D at every step, and updates to p_g itself; the NeurIPS version: 'we optimize θ_g rather than p_g itself, so the proofs do not apply.'
- Goodfellow, NIPS 2016 tutorial: 'Mode collapse, also known as the Helvetica scenario ... In practice, complete mode collapse is rare, but partial mode collapse is common.' 'In practice, GANs often seem to oscillate ... they progress from generating one kind of sample to generating another kind of sample without eventually reaching an equilibrium.' On k > 1: 'In practice, this does not usually result in a clear improvement.' On balance: 'If such balance is desirable and feasible, it has not yet been demonstrated in any compelling fashion.' The toy's own counts hold for the toy.
- Metz et al. (2017, unrolled GANs): on a 2-D mixture of 8 Gaussians, standard training's generator 'rotates through the modes of the data distribution'. Mescheder et al. (2018): the Dirac-GAN, a 1-D example where unregularized gradient descent does not converge (data at one point, unlike the toy's smooth humps). Heusel et al. (2017, TTUR): separate learning rates converge to a local Nash equilibrium under assumptions including shrinking step sizes. Lin et al. (PacGAN, 2018): 'no formal and agreed-upon definition of mode collapse exists'; the toy states its own rule.
- Aggarwal 2nd ed. §12.5 (p. 467), with §12.5.1 'Training a Generative Adversarial Network' (p. 468); §12.4 'Adversarial Deep Learning' is about adversarial examples, a different idea. In the 1st edition the GAN section is §10.4. His chapter overview: 'The two networks are simultaneously trained as adversaries, until the discriminator is no longer able to distinguish between real and synthetic samples' (the intended end; whether training gets there is what the toy probes).
- History: Goodfellow's own accounts (2017, 2020, 2025 interviews) say the idea came during an argument with friends at a bar in Montreal and that he coded it that night; he recalls it worked the first time. The paper thanks 'Les Trois Brasseurs for stimulating our creativity.' Related earlier ideas: predictability minimization (Schmidhuber 1992) and noise-contrastive estimation (Gutmann & Hyvärinen 2010); Schmidhuber (2020) argues GANs are a special case of his 1990 artificial curiosity.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.5 Generative Adversarial Networks (GANs); §12.5.1 Training a Generative Adversarial Network).
- Goodfellow, Pouget-Abadie, Mirza, Xu, Warde-Farley, Ozair, Courville & Bengio, Generative Adversarial Nets, NIPS 27 (2014) 2672–2680, arXiv:1406.2661.
- Goodfellow, NIPS 2016 Tutorial: Generative Adversarial Networks, arXiv:1701.00160.
- Metz, Poole, Pfau & Sohl-Dickstein, Unrolled Generative Adversarial Networks, ICLR 2017, arXiv:1611.02163.
- Mescheder, Geiger & Nowozin, Which Training Methods for GANs do actually Converge?, ICML 2018, arXiv:1801.04406.
- Heusel et al., GANs Trained by a Two Time-Scale Update Rule Converge to a Local Nash Equilibrium, NIPS 2017, arXiv:1706.08500.
- Lin, Khetan, Fanti & Oh, PacGAN, NeurIPS 2018, arXiv:1712.04086.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.5-facts.md

