// steps.js · the guided tour of Toy 2.2, "Backprop by Hand", as data.
// v0.1 · 23DEC2026 · Flame Johnson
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
// the numbers the tour quotes (tests/backprop.test.js checks them against an independent nudge)
export const SAID = {
  o: f(o, 2), L: f(b.loss, 2), miss: f(o - TOUR.y[0]), slopeO: f(slopeO), dOut: f(b.blameTotal[1][0]),
  hA: f(hA), dV1: f(b.blamePull[1][0][0]), vA: vA.toFixed(1), toA: f(b.blameTotal[1][0] * vA),
  slopeA: f(slopeA), dA: f(b.blameTotal[0][0]), x1: String(TOUR.x[0]), dW11: f(b.blamePull[0][0][0]),
};

export const SHOW_ALL = ["walk", "check", "step"];

export const STEPS = [
  {
    id: "forward",
    title: "One example, one mistake",
    face: "puzzled",
    say: `Here's a small network: two clues, two helpers, and me. The robot vacuum is in the grass, and my answer came out ${SAID.o}: pounce-ish. I should have said 0, stay put. My ouch is half my miss, squared: ½ × ${SAID.o}² = ${SAID.L}.`,
    task: "Press “Run it forward” and follow the numbers from the clues to my answer. Tap a helper to see its sum.",
    show: [],
    set: { example: "tour", stage: 0, picked: null },
  },
  {
    id: "start",
    title: "Where the blame starts",
    face: "amazed",
    say: `Let's walk my mistake backward. At the very end, the blame on my answer is just my miss: ${SAID.miss}. To get back to my total, it goes through my S, so it's multiplied by my slope there, answer × (1 − answer) = ${SAID.slopeO}. Blame at my total: ${SAID.miss} × ${SAID.slopeO} = ${SAID.dOut}.`,
    task: "Tap me (Siggy) to see that multiplication written out. The green number under me is the blame at my total.",
    show: ["walk"],
    set: { example: "tour", stage: 1, picked: { kind: "node", l: 2, j: 0 } },
  },
  {
    id: "lastPulls",
    title: "Blame for my pulls",
    face: "happy",
    say: `Each of my pulls gets the blame at my total, times whatever came in along it. Helper A said ${SAID.hA}, so the pull from A gets ${SAID.dOut} × ${SAID.hA} = ${SAID.dV1}. My mood is like a pull on a clue that's always 1, so it gets the full ${SAID.dOut}.`,
    task: "Tap the line from helper B to me and work out its blame the same way. Then check the green number.",
    show: ["walk"],
    set: { example: "tour", stage: 2, picked: { kind: "edge", l: 1, j: 0, i: 0 } },
  },
  {
    id: "helpers",
    title: "Passing blame to my helpers",
    face: "amazed",
    say: `Now the clever part. How much is helper A to blame? Its answer reached my total through my pull of ${SAID.vA}, so it gets ${SAID.dOut} × ${SAID.vA} = ${SAID.toA}. Then back through its own S, times its slope ${SAID.slopeA}: ${SAID.dA}. I work that out once, and every pull into helper A reuses it.`,
    task: "Tap helper A, then helper B. Which helper gets more blame? Look at my two pulls for the reason.",
    show: ["walk"],
    set: { example: "tour", stage: 3, picked: { kind: "node", l: 1, j: 0 } },
  },
  {
    id: "firstPulls",
    title: "Blame for the first pulls",
    face: "happy",
    say: `Last stop: the pulls into my helpers. Each gets the blame at its helper's total times the clue that came in. Wiggle (${SAID.x1}) into helper A: ${SAID.dA} × ${SAID.x1} = ${SAID.dW11}. Now every pull and mood in the network has its blame, all from one walk backward.`,
    task: "Pick the line from “huge” to helper B and work out its blame by hand. Then tap it to check.",
    show: ["walk"],
    set: { example: "tour", stage: 4, picked: { kind: "edge", l: 0, j: 0, i: 0 } },
  },
  {
    id: "check",
    title: "Check it with a nudge",
    face: "blep",
    say: "Is all that right? Here's an honest test. Nudge one pull a tiny bit up, then down, and see how far my ouch moves. If the walk backward was right, the nudge and the blame agree.",
    task: "Tap any line or circle, then press “Check with a nudge”. How many digits match?",
    show: ["walk", "check"],
    set: { example: "tour", stage: 4, picked: { kind: "edge", l: 0, j: 1, i: 1 } },
  },
  {
    id: "step",
    title: "One step downhill",
    face: "amazed",
    say: "Now use the blame. Move every pull and mood a little against its blame: positive blame, nudge it down; negative, nudge it up. How far depends on the learning rate. That's one step of learning.",
    task: "Press “Take a step” and watch my ouch go down. Take a few more. Then start over and try a bigger learning rate.",
    note: "With one example it's easy to get the ouch near zero. Learning from many examples at once, without just memorizing them, is the hard part, and later toys take it on.",
    show: ["walk", "check", "step"],
    set: { example: "tour", stage: 4, picked: null, rate: 2 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "A new example: the big dog next door, with different pulls. My blame is hidden this time. Work out four blames by hand, the way we walked backward, then take steps until my ouch is half what it started at.",
    task: "Fill in the four blanks under this card, using the numbers on the network. Then take steps.",
    show: ["step", "blanks"],
    set: { example: "challenge", stage: 0, picked: null, rate: 2 },
  },
];
