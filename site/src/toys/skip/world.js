// world.js · Toy 4.5's world: the same stack twice (plain, and with a skip around every layer), one block
// drawn up close, and four missions.
// v0.1 · 23DEC2026 · Flame Johnson (facts from research/toy-2.5-4.2-4.5-facts.md)
//
// Practical: both stacks come from chain.js (the graph widget) with the same depth, bend, pull, mood and clue,
// so the only difference between the two lines on the chart is the skip. BLOCK builds one block as a
// graph.js relay (input × pull, + mood, through the bend, + input) for the circle drawing and its two roads.
// MISSIONS check themselves; tests/skip.test.js proves each can be met and that no tour preset meets one.
//
// Philosophical: the skip adds one road whose slope is exactly 1. It doesn't fix the layer, and it doesn't
// promise anything about the total; it just means the signal never has to go through every layer to arrive.
// He, Zhang, Ren and Sun said it carefully in 2016: the gradient is "unlikely" to be cancelled "for a
// mini-batch". One example can still cancel it, and the toy lets you find one.

import { stack, roadsByLength } from "../../widgets/graph/chain.js";
import { run, roads } from "../../widgets/graph/graph.js";

export const RANGES = {
  depth: { min: 1, max: 30, step: 1 },
  pull: { min: -4, max: 4, step: 0.5 },
  mood: { min: -4, max: 4, step: 0.5 },
  clue: { min: 0, max: 1, step: 0.05 },
};
// The tour starts where Toy 4.2 left off: ten S layers, a pull of 1, no mood, a middling clue.
export const START = { depth: 10, bend: "S", pull: 1, mood: 0, clue: 0.5 };

/** Both stacks at a setting: plain and with skips, and how the skip stack's signal splits by road length. */
export function work(s) {
  const o = { depth: s.depth, bend: s.bend, pull: s.pull, mood: s.mood, clue: s.clue };
  const plain = stack({ ...o, skip: false }), skip = stack({ ...o, skip: true });
  return { plain, skip, plainBottom: plain.signal[0], skipBottom: skip.signal[0], share: roadsByLength(skip.layers) };
}

// One block, up close: input s, then × pull, + mood, the bend, and + input (the skip). The pull and mood
// are fixed numbers on their steps (times, plus), so the drawing has one input and two roads.
export function block(s, input) {
  const g = [
    { id: "s", op: "input" },
    { id: "m", op: "times", k: s.pull, args: ["s"] },
    { id: "z", op: "plus", k: s.mood, args: ["m"] },
    { id: "a", op: s.bend === "S" ? "sigmoid" : "relu", args: ["z"] },
    { id: "o", op: "add", args: ["a", "s"] },
  ];
  const r = run(g, { s: input });
  return { graph: g, run: r, roads: roads(g, r, "s", "o") };
}
// wide: the skip runs straight along the top, the layer dips below it; phones: the skip runs straight
// down the left, the layer down the right
export const BLOCK_LOOK = {
  s: { name: "block's input", note: "from below", at: [0, 0], side: "up", atN: [0.5, 0], sideN: "left" },
  m: { name: "× pull", note: "pull × input", at: [1, 1], side: "down", atN: [1.6, 1], sideN: "right" },
  z: { name: "+ mood", note: "the total", at: [2, 1], side: "down", atN: [1.6, 2], sideN: "right" },
  a: { name: "bend", note: "S or ReLU", at: [3, 1], side: "down", atN: [1.6, 3], sideN: "right" },
  o: { name: "block's output", note: "answer + input", at: [4, 0], side: "up", atN: [0.5, 4], sideN: "left" },
};

const steady = (v) => Math.abs(v) >= 0.5 && Math.abs(v) <= 2;
export const MISSIONS = [
  { key: "thirty", title: "Through thirty",
    task: "With the S curve and 30 layers, get the signal through the skip stack at between 1/2 and 2, while the plain stack's is below a millionth.",
    hint: "The tour's stack is most of the way there. What happens to each line as you add layers?",
    check: (s, w) => s.bend === "S" && s.depth === 30 && steady(w.skipBottom) && Math.abs(w.plainBottom) < 1e-6 },
  { key: "alone", title: "Only the skip road",
    task: "With 3 or more layers, make every layer pass back exactly nothing, and check that the signal still arrives through the skips at exactly 1.",
    hint: "Each layer's road passes back pull × slope. What pull makes that 0 for every layer?",
    check: (s, w) => s.depth >= 3 && w.skipBottom === 1 && w.skip.layers.every((l) => l.road === 0) },
  { key: "cancel", title: "The +1 is no promise",
    task: "With 5 or more layers, make the size of the signal through the skip stack less than 1/1000 anyway (either sign). Can you make it exactly 0?",
    hint: "Each block passes back 1 + the layer's own road, and the road is pull × the bend's slope. The bend's slope is never negative, but the pull can be. If a layer's road is −1, what's left? (The S's slope is 0.25 at its middle; ReLU's is 1 when on.)",
    check: (s, w) => s.depth >= 5 && Math.abs(w.skipBottom) < 1e-3 },
  { key: "boom", title: "Too much of a good thing",
    task: "Make the signal through the skip stack bigger than 1,000.",
    hint: "If each layer's own road is positive, each block passes back more than 1. ReLU's slope is 1 when it's on, so its road is just its pull.",
    check: (s, w) => w.skipBottom > 1000 },
];

/** Which missions a setting meets (credit for the learner's own settings is toy.js's business). */
export function meets(s) {
  const w = work(s);
  return Object.fromEntries(MISSIONS.map((m) => [m.key, Boolean(m.check(s, w))]));
}
