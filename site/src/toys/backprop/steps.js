// steps.js · the guided tour of Toy 2.2, "Backprop by Hand", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews, reviews/backprop-v1/): blame is defined as sensitivity in step 2, with a
//   worked example in step 3; step 1 says what a pull, a mood, the S and the score are; step 4 is
//   "two questions, two multiplications" (the blame on a pull and the blame passed to a helper are
//   different products); the nudge check names what it can check (pulls, and moods by tapping a
//   neuron); step 7 has the learner work out one new pull by hand, and says a big step can overshoot.
//
// Practical: { id, title, face, say, task, note?, show, set }. Every number Siggy says is worked
// out here from the tour's network (backward() on world.js's TOUR), so the words can't drift from
// the bench. `set` holds { example: "tour" | "challenge", stage, picked }; `stage` is how far the
// blame has walked back (the net widget's stages: 1 her total, 2 her pulls, 3 the helpers'
// totals, 4 the first pulls). `show` reveals "walk" (the replay button), "check" (the nudge check),
// "step" (taking steps) and "blanks" (the challenge).
// Philosophical: the walk backward is slow on purpose, one layer per step, with real numbers,
// because the whole idea is that nothing in it is harder than one multiplication at a time.

import { TOUR, solveOf } from "./world.js";

const b = solveOf(TOUR);
const f = (v, d = 3) => v.toFixed(d);
const o = b.out[0], hA = b.answers[1][0], vA = TOUR.start.v[0];
const slopeO = o * (1 - o), slopeA = hA * (1 - hA);
// the numbers the tour quotes (tests/backprop.test.js checks them against an independent nudge,
// and checks that multiplying the numbers as shown gives the result as shown)
const rate = 2;
export const SAID = {
  o: f(o), L: f(b.loss), miss: f(o - TOUR.y[0]), slopeO: f(slopeO), dOut: f(b.blameTotal[1][0]),
  hA: f(hA), dV1: f(b.blamePull[1][0][0]), dV1x: (b.blamePull[1][0][0] * 0.01).toFixed(5),
  vA: vA.toFixed(1), toA: f(b.blameTotal[1][0] * vA),
  slopeA: f(slopeA), dA: f(b.blameTotal[0][0]), x1: String(TOUR.x[0]), dW11: f(b.blamePull[0][0][0]),
  rate: String(rate), vA2: TOUR.start.v[0].toFixed(2), newVA: (TOUR.start.v[0] - rate * b.blamePull[1][0][0]).toFixed(2),
};

export const SHOW_ALL = ["walk", "check", "step"];

export const STEPS = [
  {
    id: "forward",
    title: "One example, one mistake",
    face: "puzzled",
    say: `Here's a small network: two clues, two helpers, and me. Each line multiplies what comes along it by its pull. Each neuron adds up what arrives, plus its mood (a head start), and squeezes the total through an S-shaped curve into a score from 0 to 1. The robot vacuum is in the grass. My score came out ${SAID.o}, leaning toward pouncing, but the target is 0: stay put. My miss is score − target = ${SAID.miss}. My ouch is half the miss, squared: ½ × ${SAID.o}² = ${SAID.L}.`,
    task: "Press “Run it forward” and follow the numbers from the clues to my score. Tap a helper to see its sum.",
    show: [],
    set: { example: "tour", stage: 0, picked: null },
  },
  {
    id: "start",
    title: "Where the blame starts",
    face: "amazed",
    say: `Let's walk my mistake backward. Here, a number's blame means how far my ouch would move per tiny nudge of it, right now. Not whose fault it is. Because my ouch is half my miss squared, the blame on my score is just my miss: ${SAID.miss}. To get back to my total, it goes through my S, so it's multiplied by the S's slope there, score × (1 − score) = ${SAID.slopeO}. Blame at my total: ${SAID.miss} × ${SAID.slopeO} = ${SAID.dOut}.`,
    task: "Tap me (Siggy) to see that multiplication written out. The green number under me is the blame at my total.",
    show: ["walk"],
    set: { example: "tour", stage: 1, picked: { kind: "node", l: 2, j: 0 } },
  },
  {
    id: "lastPulls",
    title: "Blame for my pulls",
    face: "happy",
    say: `Each of my pulls gets the blame at my total, times whatever came in along it. Helper A sent ${SAID.hA}, so the pull from A gets ${SAID.dOut} × ${SAID.hA} = ${SAID.dV1}. That means raising that pull by 0.01 would raise my ouch by about ${SAID.dV1x}. My mood is like a pull on a clue that's always 1, so it gets the full ${SAID.dOut}.`,
    task: "Tap the line from helper B to me and work out its blame the same way. Then check the green number.",
    show: ["walk"],
    set: { example: "tour", stage: 2, picked: { kind: "edge", l: 1, j: 0, i: 0 } },
  },
  {
    id: "helpers",
    title: "Passing blame to my helpers",
    face: "amazed",
    say: `Now the clever part: two questions, two multiplications. Change my pull from A? Multiply ${SAID.dOut} by A's score: ${SAID.dV1}, as before. Change A's score? Multiply ${SAID.dOut} by my pull, ${SAID.vA}: ${SAID.toA}. Then back through A's own S, times its slope ${SAID.slopeA}: ${SAID.dA}, the blame at A's total. I work that out once, and every pull into A reuses it.`,
    task: "Tap helper A, then helper B. Which helper's total gets more blame? Look at my two pulls for the reason.",
    show: ["walk"],
    set: { example: "tour", stage: 3, picked: { kind: "node", l: 1, j: 0 } },
  },
  {
    id: "firstPulls",
    title: "Blame for the first pulls",
    face: "happy",
    say: `Last stop: the pulls into my helpers. Each gets the blame at its helper's total times the clue that came in. Wiggle (${SAID.x1}) into helper A: ${SAID.dA} × ${SAID.x1} = ${SAID.dW11}. Now every pull and mood in the network has its blame, all from one walk backward. That walk is backpropagation.`,
    task: "Pick the line from “huge” to helper B and work out its blame by hand. Then tap it to check.",
    show: ["walk"],
    set: { example: "tour", stage: 4, picked: { kind: "edge", l: 0, j: 0, i: 0 } },
  },
  {
    id: "check",
    title: "Check it with a nudge",
    face: "blep",
    say: "Is all that right? Here's an honest test. Nudge a pull a hair up, then a hair down, and divide how far my ouch moved by the distance between. If the walk backward was right, the two agree. Tapping a helper, or me, checks its mood instead, and a mood's blame is the same as the blame at its total.",
    task: "Tap a line (a pull) or a neuron (its mood), then press “Check with a nudge”. How many digits match?",
    show: ["walk", "check"],
    set: { example: "tour", stage: 4, picked: { kind: "edge", l: 0, j: 1, i: 1 } },
  },
  {
    id: "step",
    title: "One step downhill",
    face: "amazed",
    say: `Now use the blames: that's learning. Move every pull and mood a little against its blame. At a learning rate of ${SAID.rate}, my pull from A becomes ${SAID.vA2} − ${SAID.rate} × ${SAID.dV1} = ${SAID.newVA}. The blame only says which way is downhill nearby; the learning rate says how far to go.`,
    task: "Work out my new pull from B before you press “Take a step”, then press it and check. Watch my ouch go down; take a few more. Then start over and try a bigger learning rate.",
    note: "These two examples get better even with big steps, but on other problems a step that's too big can overshoot. And with one example it's easy to get the ouch near zero; learning from many examples without just memorizing them is the hard part, later in the book.",
    show: ["walk", "check", "step"],
    set: { example: "tour", stage: 4, picked: null, rate: 2 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "A new example: the big dog next door, with different pulls. The blame is hidden this time. Work out four blames by hand, the way we walked backward, then take steps until my ouch is half what it started at, or less. Do the blanks first: a step changes the numbers they're about.",
    task: "Fill in the four blanks under this card, using the numbers on the network. Then take steps.",
    show: ["step", "blanks"],
    set: { example: "challenge", stage: 0, picked: null, rate: 2 },
  },
];
