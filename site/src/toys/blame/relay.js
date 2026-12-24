// relay.js · Toy 2.1's world: two little calculations to blame, and four missions.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/blame-v1/): "curiosity" in the drawing as in the words; the total's note says
//   "+ mood"; mission 1 puts a toy in the grass (should = 1) instead of asking to flip a label;
//   mission 3 needs the clue at 0.5 or more and a thing to leave alone, so mission 2's trick (clue
//   at 0) can't win it; hints say what the S's flat ends are instead of pointing at Toy 1.1.
//
// Practical: two graphs for the graph widget (src/widgets/graph/).
//   RELAY  Siggy's decision about the robot vacuum, one clue long: clue × pull, plus mood,
//          through the S, then the ouch (answer − should)². A chain: one road per input.
//   ROADS  a squeak makes her curious (curiosity = 2 × squeak) and a loud one scares her
//          (fear = squeak²); her urge to pounce is curiosity − fear. The squeak takes two roads,
//          and its blame is road 1 + road 2 = 2 − 2 × squeak, which is zero at a squeak of 1.
// LOOK says how each step is drawn (name, a small formula, a spot on the grid, which side its
// words go), wide and on phones. MISSIONS are the challenge; each checks itself from the numbers.
// Philosophical: the relay is Toy 1.1's neuron cut into its smallest moves, so a learner who
// pounced with Siggy already knows every runner. Only the direction is new: blame runs backward.

import { run, blame } from "../../widgets/graph/graph.js";

export const RELAY = [
  { id: "x", op: "input" },
  { id: "w", op: "input" },
  { id: "b", op: "input" },
  { id: "y", op: "input" },
  { id: "m", op: "mul", args: ["w", "x"] },
  { id: "z", op: "add", args: ["m", "b"] },
  { id: "a", op: "sigmoid", args: ["z"] },
  { id: "L", op: "ouch", args: ["a", "y"] },
];
export const ROADS = [
  { id: "s", op: "input" },
  { id: "i", op: "times", k: 2, args: ["s"] },
  { id: "f", op: "square", args: ["s"] },
  { id: "u", op: "sub", args: ["i", "f"] },
];

// Wide: left to right, the relay along the top, its side inputs underneath.
// Phones: top to bottom, the relay down the middle, side inputs on the left, words on the right.
export const LOOK = {
  relay: {
    x: { name: "clue", note: "x, it wiggles", at: [0, 0], side: "up", atN: [1, 0], sideN: "right" },
    w: { name: "pull", note: "w", at: [0, 1], side: "down", atN: [0, 0.5], sideN: "left" },
    m: { name: "clue × pull", note: "w × x", at: [1, 0], side: "up", atN: [1, 1], sideN: "right" },
    b: { name: "mood", note: "b", at: [1, 1], side: "down", atN: [0, 1.5], sideN: "left" },
    z: { name: "total", note: "+ mood", at: [2, 0], side: "up", atN: [1, 2], sideN: "right" },
    a: { name: "answer", note: "S of total", at: [3, 0], side: "up", atN: [1, 3], sideN: "right" },
    y: { name: "should", note: "y", at: [3, 1], side: "down", atN: [0, 3.5], sideN: "left" },
    L: { name: "ouch", note: "(answer − y)²", at: [4, 0], side: "up", atN: [1, 4], sideN: "right" },
  },
  roads: {
    s: { name: "squeak", note: "s", at: [0, 0.5], side: "up", atN: [1, 0], sideN: "right" },
    i: { name: "curiosity", note: "2 × s", at: [1, 0], side: "up", atN: [0, 1], sideN: "down" },
    f: { name: "fear", note: "s²", at: [1, 1], side: "down", atN: [2, 1], sideN: "down" },
    u: { name: "urge", note: "curiosity − fear", at: [2, 0.5], side: "up", atN: [1, 2], sideN: "right" },
  },
};
export const ENDS = { relay: "L", roads: "u" };

// Slider ranges for the inputs (Toy 1.1's, so pulls and moods feel familiar).
export const RANGES = {
  x: { min: 0, max: 1, step: 0.05 },
  w: { min: -6, max: 6, step: 0.5 },
  b: { min: -4, max: 4, step: 0.5 },
  s: { min: 0, max: 2, step: 0.05 },
};

// Where the tour starts: Siggy pounced on the robot vacuum (it wiggles 0.6, from Toy 1.1) with a
// big pull on wiggling and no mood. She should have stayed put (should = 0). Ouch.
export const START = { relay: { x: 0.6, w: 3, b: 0, y: 0 }, roads: { s: 0.6 } };

// The four missions. Each gets credit only for a setting the learner made (toy.js), and a test
// checks that no tour step's preset already meets any of them.
export const MISSIONS = [
  { key: "flip", graph: "relay", title: "A toy in the grass",
    task: "Put a toy in the grass (tap “should” and choose a toy, 1) and make the pull's blame negative, so raising the pull would lower the ouch. Why did the sign flip?",
    hint: "Blame on the pull is twice the miss × the S's slope × the clue. The miss is score − should: when she should pounce (1), it's negative.",
    check: (v, b) => v.y === 1 && b.w < 0 },
  { key: "silent", graph: "relay", title: "A pull with no blame",
    task: "Make the pull's blame exactly zero while the ouch is still above 0.1.",
    hint: "If any arrow on the pull's road passes on “times 0”, the whole product is 0.",
    check: (v, b) => b.w === 0 && v.L > 0.1 },
  { key: "numb", graph: "relay", title: "Wrong, and can't feel it",
    task: "With the clue at 0.5 or more and a thing to leave alone (should 0), get the ouch above 0.8 while the pull's blame stays between −0.01 and +0.01.",
    hint: "Out on the flat ends of the S (a very big total, or a very small one), its slope is almost zero, so it passes back almost nothing.",
    check: (v, b) => v.x >= 0.5 && v.y === 0 && v.L > 0.8 && Math.abs(b.w) < 0.01 },
  { key: "cancel", graph: "roads", title: "Two roads cancel",
    task: "On the two-roads relay, find the squeak whose slope to the urge is exactly zero.",
    hint: "Road 1 passes on 2. Road 2 passes on −1 × 2 × squeak. When do they add to nothing?",
    check: (v, b) => Math.abs(b.s) < 1e-9 },
];

export const GRAPHS = { relay: RELAY, roads: ROADS };

// Every number for one graph's inputs: values, local slopes, blame.
export function work(which, inputs) {
  const g = GRAPHS[which];
  const r = run(g, inputs);
  return { ...r, blame: blame(g, r, ENDS[which]) };
}

// Which missions a setting meets (credit is toy.js's business).
export function meets(state) {
  const rel = work("relay", state.relay), rd = work("roads", state.roads);
  return Object.fromEntries(MISSIONS.map((m) => {
    const w = m.graph === "relay" ? rel : rd;
    return [m.key, m.check(w.value, w.blame)];
  }));
}
