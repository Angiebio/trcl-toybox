// guide.js · toy 1.5's briefing for a learner's AI helper, served as /softmax/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or computed from softmax.js, and
// checked by tests/softmax.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MOODS, RANGES, START, THINGS } from "./world.js";
import { softmax } from "../../widgets/bars/softmax.js";

export function softmaxGuide(code) {
  const entry = TOYS.find((t) => t.slug === "softmax");
  if (!entry) throw new Error("WIRING FAILURE: no softmax entry in registry.js");
  const toy = { minutes: 8, ...entry }; // the registry's minutes win once it has them
  const s0 = START.scores.slice(0, THINGS.length);
  const sh = softmax(s0, 1);
  return {
    toy,
    code,
    goal: `Turn a cartoon kitten's scores for four toys (${THINGS.map((t) => t.label).join(", ")}) into shares of her attention with softmax, and find four "moods" by moving the scores, a temperature slider and +1/−1-to-every-score buttons: ${MOODS.map((m) => `${m.name} (${m.want})`).join("; ")}. Along the way they learn that shares add up to 1, only the gaps between scores matter, temperature sharpens or flattens without changing the favorite, and shares aren't automatically calibrated chances.`,
    tutoring: [
      "Ask before telling: \"what do you think happens to the other shares if you raise this one?\"",
      "Don't hand over settings for a mood unless they ask outright. There are many ways to each: decisive can come from a big gap or a low temperature; dithery from close scores or a high temperature; torn needs two equal top scores well above the other two.",
      "Moods are judged on the shares as printed (two decimals). A mood counts only when the learner's own move makes it, in the challenge step or free play, and stays ticked.",
      "Keep the language careful: say \"share\", not \"chance\" or \"probability\". Shares have the shape of probabilities (positive, adding to 1), but they're only calibrated chances if a model was trained and checked to make them so (Guo et al. 2017 found modern networks often overconfident).",
      "After all four moods, a cardboard box appears as a fifth option. It takes share from every toy, but the ratio between any two toys stays the same (the independence of irrelevant alternatives).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `Scores run from ${RANGES.score.min} to ${RANGES.score.max} in steps of ${RANGES.score.step}; temperature from ${RANGES.temp.min} to ${RANGES.temp.max} in steps of ${RANGES.temp.step}. Every tour step starts at scores ${THINGS.map((t, i) => `${t.label} ${s0[i]}`).join(", ")} and temperature ${START.temperature}, which give shares ${THINGS.map((t, i) => `${t.label} ${sh[i].toFixed(3)}`).join(", ")}. The +1/−1 buttons shift every score at once (and refuse to push one off the end of its bar).`,
    glow: "Each toy on the stage glows warm in proportion to its share, with the share printed under it; a split bar shares one whole between the toys; \"her pick\" marks the favorite (or \"tied\"). The mood tracker under the stage ticks moods found.",
    science: [
      "softmax(z)_i = e^(z_i/T) / Σ_j e^(z_j/T). Shares are positive and sum to 1; softmax(z + c) = softmax(z); softmax(2z, T) = softmax(z, T/2).",
      "T → ∞ gives equal shares 1/K; T → 0 gives the top score all of it. Temperature never changes which option is on top.",
      "With two options, softmax is the sigmoid of the difference: share₁ = σ(z₁ − z₂).",
      "Named \"soft max\" by John Bridle (NIPS 2, 1989 conference, 1990 proceedings): a differentiable generalisation of winner-take-all. Goodfellow et al. note it's closer to a soft arg max.",
      "The exponentiate-and-normalize rule is older: Gibbs (1902) wrote it for statistical mechanics with a modulus 'analogous to temperature'; Luce (1959) derived the same choice rule from independence of irrelevant alternatives.",
      "Temperature in neural nets: Ackley, Hinton & Sejnowski 1985 (Boltzmann machines); Hinton, Vinyals & Dean 2015 (distillation). Temperature scaling for calibration: Guo et al. 2017.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.3.2 softmax activation function, §3.3.3 multinomial logistic regression).",
      "Bridle 1990, NIPS 2: 211–217, https://proceedings.neurips.cc/paper/1989/hash/0336dcbab05b9d5ad24f4333c7658a0e-Abstract.html",
      "Gibbs 1902, Elementary Principles in Statistical Mechanics, https://www.gutenberg.org/ebooks/50992",
      "Ackley, Hinton & Sejnowski 1985, doi:10.1207/s15516709cog0901_7; Hinton, Vinyals & Dean 2015, arXiv:1503.02531.",
      "Guo, Pleiss, Sun & Weinberger 2017, PMLR 70:1321–1330; Dawid 1982, doi:10.1080/01621459.1982.10477856.",
      "Train 2009, Discrete Choice Methods with Simulation, ch. 3 (Luce and the logit).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.4-1.5-1.6-facts.md",
    ],
  };
}
