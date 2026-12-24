// world.js · Toy 4.2's world: a stack of Siggy's neurons, its settings, and four missions.
// v0.1 · 23DEC2026 · Flame Johnson (facts from research/toy-2.5-4.2-4.5-facts.md)
//
// Practical: the stack itself is chain.js in the graph widget (forward up, the signal back down). Here
// are the slider ranges, the tour's starting stack, the missions and the checks the page and tests share.
// Every layer has the same pull and mood: the simplest stack that shows the multiplication, and also the
// hardest case (a recurrent network repeats one set of pulls the same way; a feedforward network has its
// own pull at every layer). The page says so in the science section.
// Philosophical: the toy's one law is "each layer hands the signal down times pull × slope". Everything
// else, fading, exploding, the knife edge, the switched-off layer, falls out of that one multiplication.

import { stack } from "../../widgets/graph/chain.js";

export const RANGES = {
  depth: { min: 1, max: 30, step: 1 },
  pull: { min: 0, max: 8, step: 0.5 },
  mood: { min: -6, max: 6, step: 0.5 },
  clue: { min: 0, max: 1, step: 0.05 },
};
export const BENDS_SHOWN = { S: "S curve", relu: "ReLU" };

// The tour starts small: three S layers, a pull of 1, no mood, a middling clue.
export const START = { depth: 3, bend: "S", pull: 1, mood: 0, clue: 0.5 };

/** The stack at a setting, and the signal that reaches the clue. */
export function work(s) {
  const st = stack({ depth: s.depth, bend: s.bend, pull: s.pull, mood: s.mood, clue: s.clue });
  return { ...st, bottom: st.signal[0] };
}

const steady = (v) => Math.abs(v) >= 0.5 && Math.abs(v) <= 2;
// Each mission checks itself from the numbers; tests/fading.test.js proves each can be met with the
// sliders and that no tour preset meets one.
export const MISSIONS = [
  { key: "steadyS", title: "Steady, with an S",
    task: "With the S curve and 20 or more layers, keep the signal at the clue between 1/2 and 2.",
    hint: "One way: make every layer pass down exactly 1. The S's slope is at most 0.25 (where its total is 0), so what pull would make pull × slope = 1? Then pick the mood that brings each total back to 0. (Other settings can win too, by growing and shrinking in turn.)",
    check: (s, w) => s.bend === "S" && s.depth >= 20 && steady(w.bottom) },
  { key: "steadyR", title: "Steady, with ReLU",
    task: "With ReLU and 20 or more layers, keep the signal at the clue between 1/2 and 2.",
    hint: "When ReLU is on, its slope is exactly 1, so each layer passes down just its pull. Which pull leaves the signal the same size?",
    check: (s, w) => s.bend === "relu" && s.depth >= 20 && steady(w.bottom) },
  { key: "off", title: "Switch one off",
    task: "With ReLU, switch a layer off (its total below 0) and see the signal at the clue become exactly 0.",
    hint: "A negative mood pulls every total down. Once a layer's total is below 0, its slope is 0.",
    check: (s, w) => s.bend === "relu" && w.layers.some((l) => l.total < 0) && w.bottom === 0 },
  { key: "boom", title: "Explode it, with an S",
    task: "With the S curve, make the signal at the clue bigger than 1,000.",
    hint: "You'll need a pull above 4 (the S's slope is never more than 0.25), and totals that stay near the S's steep middle for long enough. The knife edge from the tour is one way; then add layers.",
    check: (s, w) => s.bend === "S" && w.bottom > 1000 },
];

/** Which missions a setting meets (credit for the learner's own settings is toy.js's business). */
export function meets(s) {
  const w = work(s);
  return Object.fromEntries(MISSIONS.map((m) => [m.key, Boolean(m.check(s, w))]));
}
