// world.js · Toy 8.3's world: one squeak, then quiet, and how much that first step still matters at the end.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: each mission has a short chip name, and lacks() says what a setting
//   still lacks for it, so the stage can say "Washed out: 10 steps (needs 20+)" instead of a numbered chip)
// v0.1 · 24DEC2026 · Flame Johnson (facts from research/toy-8-facts.md)
//
// Practical: the unit is rnn.js in the tape widget, as in Toy 8.1: h_t = tanh(w·h_{t-1} + u·x_t), with the ear
// pull u fixed at 1 and no mood. The tape is one sound at step 1 (its loudness is a slider, from a woof at -1
// to a squeak at +1) and quiet after it. "How much step 1 still matters" is the sensitivity of her last memory
// to her memory at step 1, d h_T / d h_1 ("the signal reaching step 1", Toy 4.2's word): the product, over steps 2 to T, of w × tanh's slope there. Here are
// the slider ranges, the tour's starting tape, the four missions and the checks the page and tests share.
//
// Philosophical: Toy 4.2's stack of layers, turned on its side and stretched through time. The one difference
// that matters: every step here uses the SAME memory pull, so the product is a power, and powers run away.

import { run, back, slope } from "../../widgets/tape/rnn.js";

export const RANGES = {
  length: { min: 2, max: 60, step: 1 },
  w: { min: 0, max: 3, step: 0.05 },
  first: { min: -1, max: 1, step: 0.05 },
};
export const U = 1; // the ear pull, fixed

// The tour starts with ten steps, a memory pull of 0.9 and a full squeak.
export const START = { length: 10, w: 0.9, first: 1 };

/** The tape at a setting: every step forward, the sensitivities back, and the two numbers the page leads with. */
export function work(s) {
  const sounds = Array.from({ length: s.length }, (_, i) => (i === 0 ? s.first : 0));
  const steps = run({ w: s.w, u: U, b: 0 }, sounds);
  const bk = back({ w: s.w, u: U }, steps);
  const factors = steps.map((st) => s.w * slope(st.z)); // what each step multiplies by on the way back
  return { steps, sounds, factors, matters: bk.byMemory, first: bk.byMemory[0], last: steps[steps.length - 1].h };
}

const steady = (v) => Math.abs(v) >= 0.5 && Math.abs(v) <= 2;
export const SURE = 0.5;
// Each mission checks itself from the numbers; tests/forgetting.test.js proves each can be met with the sliders
// and that no tour preset meets one.
export const MISSIONS = [
  { key: "washed", title: "Washed out", chip: "washed out",
    task: "With a memory pull below 1 and 20 or more steps, make the signal reaching step 1 less than a millionth.",
    hint: "Each step back multiplies by the memory pull times tanh's slope, and tanh's slope is never more than 1. With a pull of 0.5, twenty steps (nineteen halvings) leave between one and two millionths: close. What if the pull were a little smaller, or the tape a few steps longer?",
    check: (s, r) => s.w < 1 && s.length >= 20 && Math.abs(r.first) < 1e-6 },
  { key: "steady", title: "Steady for 30", chip: "steady 30",
    task: "With 30 or more steps, keep the signal reaching step 1 between 1/2 and 2.",
    hint: "One way: make every step multiply by exactly 1. tanh's slope is exactly 1 only where its total is 0. Which first sound keeps every total at 0, and which memory pull makes w × 1 = 1? (Other settings can come close too.)",
    check: (s, r) => s.length >= 30 && steady(r.first) },
  { key: "boom", title: "Blow it up", chip: "blow up",
    task: "Make the signal reaching step 1 bigger than 1,000.",
    hint: "You'll need a memory pull above 1, and totals that stay at tanh's steep middle (0) for long enough. The knife edge from the tour is one way; then add steps.",
    check: (s, r) => Math.abs(r.first) > 1000 },
  { key: "latch", title: "Remembered, but out of reach", chip: "out of reach",
    task: "With 30 or more steps, keep her sure of the first sound at the end (her memory past ±0.5, on the same side as the first sound), while the signal reaching step 1 is less than a thousandth.",
    hint: "A memory pull well above 1 holds a memory. Where does her memory settle, and what's tanh's slope there?",
    check: (s, r) => s.length >= 30 && Math.abs(r.last) >= SURE && Math.sign(r.last) === Math.sign(s.first) && Math.abs(r.first) < 1e-3 },
];

/**
 * What a setting still lacks for a mission, condition by condition (24 Dec, for the plain verdict line): a list of
 * { k: "pull" | "steps" | "signal" | "memory", need } for each condition it doesn't meet, in the task's order.
 * Empty exactly when the mission's check passes (tests/forgetting.test.js holds the two together).
 */
export function lacks(key, s, r = work(s)) {
  const out = [];
  const add = (ok, k, need) => { if (!ok) out.push({ k, need }); };
  if (key === "washed") { add(s.w < 1, "pull", "under 1"); add(s.length >= 20, "steps", "20+"); add(Math.abs(r.first) < 1e-6, "signal", "under a millionth"); }
  if (key === "steady") { add(s.length >= 30, "steps", "30+"); add(steady(r.first), "signal", "\u00bd to 2"); }
  if (key === "boom") add(Math.abs(r.first) > 1000, "signal", "over 1,000");
  if (key === "latch") {
    add(s.length >= 30, "steps", "30+");
    add(Math.abs(r.last) >= SURE && Math.sign(r.last) === Math.sign(s.first), "memory", "past \u00b10.5, the first sound's side");
    add(Math.abs(r.first) < 1e-3, "signal", "under a thousandth");
  }
  return out;
}

/** Which missions a setting meets (credit for the learner's own settings is toy.js's business). */
export function meets(s) {
  const r = work(s);
  return Object.fromEntries(MISSIONS.map((m) => [m.key, Boolean(m.check(s, r))]));
}
