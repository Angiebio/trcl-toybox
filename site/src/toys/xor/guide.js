// guide.js · Toy 1.8's briefing for a learner's AI helper, served as /xor/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA; v0.2: "one line" counts where the line stops)
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Practical: built from the toy's own files; the best-line count comes from lines.js and the stuck
// counts from world.js at build time. The registry entry has no play time yet (the toy is
// "planned" there until it ships), so this supplies one.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { AXES, POINTS, NET, FLAT_STEPS, PATIENCE, stuckStats } from "./world.js";
import { bestLine } from "../../widgets/plane/lines.js";

export function xorGuide(code) {
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "xor") };
  const best = bestLine(POINTS).mistakes;
  const stats = stuckStats();
  const n = POINTS.length;
  const row = (p) => `| ${p.name || (p.c === 1 ? "(fun)" : "(not fun)")} | ${p.x[0].toFixed(2)} | ${p.x[1].toFixed(2)} | ${p.c === 1 ? "fun" : "not fun"} |`;
  return {
    toy,
    code,
    goal: "Sort the fun things (exactly one trick: wiggles OR makes noise) from the not-fun ones (neither, or both) on a two-feature map. First with one straight line, which can't do it (this is XOR); then with a hidden layer of two units with a tanh bend, which can; then with the same hidden layer and no bend, which can't, because a sum of straight-line totals is still a straight line. It takes several helpers AND a bend: one bent helper is still one straight cut.",
    tutoring: [
      "Ask before telling. \"Where would the line have to go to put both fun corners on one side?\" lets them discover the diagonal problem.",
      `The three challenges: (1) with "One line", get the line to ${n - best} of ${n} right, the best any line can do here, and leave it there (it counts when the knob is let go or the training paused, not in passing); (2) with "Hidden layer, with a bend", train until solved: all ${n} right AND log loss under 0.15 (the tick waits for both; the status line says "getting surer" in between); (3) with "Hidden layer, no bend", train ${FLAT_STEPS} steps and watch the border stay straight.`,
      `If the bent network takes too long (with two hidden units, ${stats.stuck[2]} of ${stats.starts} starts hadn't solved it after ${PATIENCE} steps in our test; at least one of those, start no. 177, finishes later), suggest New start or a third hidden unit. Don't call it a local minimum: a deadline can't tell slow from stuck.`,
      "Her score runs from 0 to 1; above 0.5 she says fun. The wash is paler near 0.5. The dashed green lines are where each hidden unit's own answer crosses zero; they are not decision borders. The purple line is the border.",
      "If they ask why the bend matters: with no bend, v1·(w1·x + b1) + v2·(w2·x + b2) + c is just another w·x + b. One line in disguise.",
      "History, if it comes up: Minsky and Papert's Perceptrons (1969) analyzed single-layer limits (parity, connectedness); they knew hidden units could recode XOR but judged many-layer machines likely \"sterile\". How much the book caused the 1970s slump is debated (Olazaran 1996). Don't say they \"proved neural networks can't do XOR\".",
      "Use their words. The toy says helpers, bend, ouch and steps downhill; the textbook words are hidden units, nonlinear activation, log loss and gradient descent.",
      "The learners are often outside computer science. Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Two features from 0 to 1: across, ${AXES.x.label}; up, ${AXES.y.label}. Three points around each corner:

| Thing | wiggle | noise | label |
|---|---|---|---|
${POINTS.map(row).join("\n")}

The best any straight line can do: ${n - best} of ${n} right. The network: 2 inputs, ${NET.hidden} hidden units by default (2 to 4 in free play), tanh ("with a bend") or identity ("no bend"), a sigmoid output, log loss, full-batch gradient descent with step size ${NET.rate}, weights started uniformly in −1…1 from a numbered seed (the tour uses ${NET.seed}). Solved means every point right and log loss under 0.15. Stuck counts over seeds 1–${stats.starts}, up to ${PATIENCE} steps: 2 hidden units ${stats.stuck[2]}, 3 units ${stats.stuck[3]}, 4 units ${stats.stuck[4]}.`,
    glow: "The orange wash is where her border says \"fun\", the lilac wash \"not fun\"; the wash is paler where the network is unsure. Purple ink is the border. Dashed green lines (h1, h2, …) are each hidden unit's own line, where its total crosses zero. A dashed ring marks a point on the wrong side. With \"One line\" there are knobs to drag.",
    science: [
      "XOR is not linearly separable: b ≤ 0, w1 + b > 0, w2 + b > 0 and w1 + w2 + b ≤ 0 contradict each other.",
      "A hidden layer with no nonlinearity collapses: Σ vi(wi·x + bi) + c = (Σ vi wi)·x + (Σ vi bi + c). Rumelhart, Hinton & Williams (1986): \"hidden units with linear activation functions provide no advantage\". With no bend the toy's network settles at log loss ≈ 0.693 = ln 2 (a shrug).",
      "With seed 7 and two tanh units, one unit's zero line runs across the (still, quiet) corner and the other's across the (wiggly, noisy) corner; their leveled-off answers combine into a fun stripe between them (its edge is the purple border, not the green lines).",
      "tanh doesn't curve a unit's own line; it levels the unit's answer off near −1 and 1, which lets two answers combine into a curved border. One tanh unit alone still gives a straight border.",
      "Small networks can train slowly or stall; RHW reported two local-minimum cases in hundreds of XOR runs, both with two hidden units (setups differ from this toy's).",
      "Real neurons' dendrites compute; Beniaguev et al. (2021) needed a 5–8 layer network to mimic a detailed single-neuron model; Gidon et al. (2020) found dendritic responses in human cortical neurons, and a model using them could solve a linearly non-separable problem.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.4 multilayer networks, §1.5 the importance of nonlinearity, §1.5.1).",
      "Rumelhart, Hinton & Williams 1986, PDP vol. 1, pp. 318–362, doi:10.7551/mitpress/5236.001.0001.",
      "Minsky & Papert, Perceptrons, MIT Press 1969/1988/2017 (Bottou foreword).",
      "Olazaran 1996, doi:10.1177/030631296026003005.",
      "Gidon et al. 2020, doi:10.1126/science.aax6239.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.2-1.3-1.8-facts.md",
    ],
    _checks: { xor: best > 0 },
  };
}
