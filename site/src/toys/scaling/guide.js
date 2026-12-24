// guide.js · Toy 2.6's briefing for a learner's AI helper, served as /scaling/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or computed by search.js at build time.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HILLS, HILL_ORDER, NAMES, STEP_SIZES, RULES, touchiness } from "./world.js";
import { search } from "./search.js";
import { CUSHION_MISS, GROUNDING } from "../litter.js";
import { unwrite } from "../../widgets/landscape/measure.js";

export function scalingGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say ten minutes
  const toy = { minutes: 10, ...TOYS.find((t) => t.slug === "scaling") };
  const f = search().hills;
  const line = unwrite(HILLS.birth.best, HILLS.birth.ruler);
  const k = (v) => (f[v].stretch < 10 ? f[v].stretch.toFixed(1) : Math.round(f[v].stretch).toLocaleString("en-US"));
  return {
    toy,
    code,
    goal: `Help Siggy, a cartoon black kitten, get from the paw print to her cushion at the bottom of a hill in ${RULES.steps} steps or fewer. The hill is the "ouch" (mean squared error) of a straight line fitted to her litter's weekly weights, and its shape depends on how age is measured. Measured from birth in weeks it's a long thin tilted valley where ${RULES.steps} steps is impossible; two switches, center (count age from 8 weeks) and scale (count it in spreads, standard deviations), together make it a perfectly round bowl. The lesson is feature preprocessing (standardization).`,
    tutoring: [
      "Ask before telling: \"What do you think the hill will look like if age is measured from 8 weeks?\" works better than the answer.",
      `Don't hand over the answer unless asked outright: both switches on, with a step size of ${f.both.solves.join(", ")}. At ${f.both.fewestAt} she lands on the cushion in ${f.both.fewest} step.`,
      "A good surprise to protect: scaling alone is not enough here (the valley stays tilted), because measuring age from birth, far from the data, couples the two knobs. Let them find it.",
      "The tracker only counts walks from the paw print with a step size the learner picked.",
      "Use their words first: ruler, spread, touchy knob, stretch, speed limit. Bring in feature scaling, standardization, z-score, mean-centering, condition number and learning rate when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

A guess is a line: grams = base + gain × (measured age). The four hills differ only in how age is measured; every hill has the same best line (${line[0].toFixed(1)} g at birth, ${line[1].toFixed(1)} g a week) and the same cushion (lines with a typical miss of ${CUSHION_MISS} g or less). The paw print, a flat 450 g line, is at (450, 0) on every hill. Step sizes on the slider: ${STEP_SIZES.join(", ")}.

| Hill (how age is measured) | Stretch (κ) | Speed limit (2/λmax) | Gain touchiness | Fewest steps from the paw print |
|---|---|---|---|---|
${HILL_ORDER.map((v) => `| ${NAMES[v].name} | ${k(v)} | ${f[v].flyOff.toFixed(4)} | up to ${touchiness(v).toFixed(2)} g per unit | ${f[v].fewest} (at ${f[v].fewestAt}) |`).join("\n")}

Only "${NAMES.both.name}" (standardized age) can reach the cushion in ${RULES.steps} steps or fewer: step sizes ${f.both.solves.join(", ")}.`,
    glow: "The map: contour lines are levels of the ouch; the dashed orange ring is the cushion (the same set of lines on every hill, so it's a thin needle on the stretched hill and a circle on the round one); the paw print is the start; Siggy's face is where she is; the green arrow is her next step; a faint dashed trail is the previous walk on the same hill. The growth chart shows the line for her current spot and never changes when the ruler does.",
    science: [
      "Feature preprocessing (Aggarwal §2.7.2): mean-centering and scaling each input to unit variance (standardization, z-scores); whitening also removes correlations.",
      "For a linear least-squares fit, the loss's curvature (Hessian) is proportional to the inputs' second-moment matrix, here (2/n)[[n, Σx], [Σx, Σx²]] with an intercept. Uncentered positive ages couple base and gain (a tilted valley); a large age scale makes one direction much steeper. With one input plus an intercept, centering and scaling make the Hessian exactly 2I: a round bowl.",
      "LeCun et al. (1998, §4.3, §5.3): normalize inputs to mean zero and similar variances; a nonzero input mean creates a very large eigenvalue; convergence time grows with the condition number λmax/λmin.",
      "Gradient descent with one fixed step size converges only below 2/λmax, and then the slow direction shrinks by about (κ − 1)/(κ + 1) per step at best (Goh 2017). κ = 768 from birth vs 1 standardized.",
      "Scaling changes the walk, not the best line: plain least squares is scale equivariant (James et al., ISLR §6.2.1); regularized fits such as ridge are not.",
      "Standardizing a single input makes the bowl round here. With several correlated inputs, scaling reduces the stretch but doesn't remove it (LeCun et al.: it 'will not make the error surface spherical, but it will possibly reduce its eccentricity').",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.7.2 Feature Preprocessing, §4.3.1 the effect of gradient ratios, §4.5.1 preprocessing and initialization).",
      "LeCun, Bottou, Orr & Müller, Efficient BackProp, 1998, doi:10.1007/3-540-49430-8_2, §4.3 and §5.3.",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §4.3.1 (condition number), https://www.deeplearningbook.org/contents/numerical.html",
      "Goh, Why Momentum Really Works, Distill 2017, doi:10.23915/distill.00006.",
      "James, Witten, Hastie & Tibshirani, An Introduction to Statistical Learning, §6.2.1 (scale equivariance of least squares).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.3-2.4-2.6-facts.md",
    ],
  };
}
