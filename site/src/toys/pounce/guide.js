// guide.js · toy one's briefing for a learner's AI helper, served as /pounce/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is either read from the toy's own files or checked by its tests
// (the counts come from search.js at build time).

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { CLUES, THINGS, SURPRISE, RANGES } from "./things.js";
import { search } from "./search.js";

export function pounceGuide(code) {
  const toy = TOYS.find((t) => t.slug === "pounce");
  const found = search();
  const row = (t) => `| ${t.name} | ${t.clues.map((v) => v.toFixed(2)).join(" | ")} | ${t.pounce ? "pounce" : "leave alone"} |`;
  return {
    toy,
    code,
    goal: "Teach Siggy, a cartoon black kitten, when to pounce: set how hard each of three clues pulls her (the weights) and her mood (the bias) so she pounces on the toy mouse and the feather wand, and leaves the robot vacuum, a sock in the breeze and the big dog next door alone. Along the way they build one artificial neuron.",
    tutoring: [
      "Ask before telling. \"What do you think she'll do if you raise that pull?\" works better than the answer.",
      "Don't give away a winning setting unless they ask for it outright. There are many: " + `${found.solutions.toLocaleString("en-US")} of the ${found.settings.toLocaleString("en-US")} slider settings solve it, and none of them work with a mood of exactly 0.`,
      "If they're stuck: \"huge\" should pull her away (a negative weight), and a slightly sleepy mood (a negative bias) keeps her off the breezy sock.",
      "After they solve it, a bumblebee appears. No setting of these sliders leaves the bee alone while still getting the five right (we checked every one). That's the lesson, not a bug: her three clues can't tell a bee from a toy.",
      "Use their words. The toy says clue, pull, mood, total and answer; the textbook words are input, weight, bias, weighted sum and activation. Bring in the textbook words when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Three clues, each from 0 (not at all) to 1 (very): ${CLUES.map((c) => c.label.toLowerCase()).join(", ")}. Pulls run ${RANGES.pull.min} to ${RANGES.pull.max} in steps of ${RANGES.pull.step}; mood runs ${RANGES.mood.min} to ${RANGES.mood.max}.

| Thing | ${CLUES.map((c) => c.key).join(" | ")} | Should |
|---|---|---|---|---|
${THINGS.map(row).join("\n")}
${row(SURPRISE)} *(the surprise after a solve)*

She pounces when her total (each clue times its pull, plus her mood) is above zero, whichever activation is chosen.`,
    glow: "Each row of whiskers shows what one clue adds (orange toward pouncing, lilac away); the aura is her mood; the chest flame is the total; the tail fills along its S and the toe beans glow with her answer. In step 1 only, the whiskers show the raw clue.",
    science: [
      "z = w1·x1 + w2·x2 + w3·x3 + b; a = f(z). Activations: step, sigmoid σ(z) = 1/(1 + e^−z), tanh, ReLU.",
      "The sigmoid's slope is σ(z)(1 − σ(z)), at most 0.25 at z = 0 and about 0.0066 at z = ±5. Moving z from 0 to 1 raises σ by 0.231; from 4 to 5, by 0.011.",
      "A sigmoid output is a score here, not a calibrated probability: doubling every weight and the bias keeps every decision but moves 0.91 to 0.99.",
      "Saturation slows learning deep inside networks (vanishing gradients); at a sigmoid output trained with cross-entropy the gradient is a − y, so it doesn't stall there.",
      "The 1943 McCulloch–Pitts neuron had no adjustable weights or learning rule; Rosenblatt's perceptron (1957 report, 1958 IBM 704 demonstration) learned its weights.",
      "Real neurons differ: spikes and timing, computing dendrites, chemistry deciding excitation or inhibition.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.2 perceptron, §1.2.1 bias, §1.3.1 activations, §2.4.1 activation derivatives, §4.3.2 vanishing gradients).",
      "McCulloch & Pitts 1943, doi:10.1007/BF02478259; Piccinini 2004, doi:10.1023/B:SYNT.0000043018.52445.3e.",
      "Rosenblatt 1958, doi:10.1037/h0042519.",
      "Verhulst 1845 (the logistic curve named), doi:10.3406/marb.1845.3438.",
      "Glorot & Bengio 2010, PMLR 9:249–256; Glorot, Bordes & Bengio 2011, PMLR 15:315–323.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-01-facts.md",
    ],
  };
}
