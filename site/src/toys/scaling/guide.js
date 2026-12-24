// guide.js · Toy 2.6's briefing for a learner's AI helper, served as /scaling/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or computed by search.js at build time.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HILLS, HILL_ORDER, NAMES, STEP_SIZES, RULES, touchiness, typicalTouch } from "./world.js";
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
      `Don't hand over the answer unless asked outright: both switches on, with a learning rate of ${f.both.solves.join(", ")}. At ${f.both.fewestAt} she lands on the cushion in ${f.both.fewest} step.`,
      "A good surprise to protect: scaling alone is not enough here (the valley stays tilted), because measuring age from birth, far from the data, couples the two knobs. Let them find it.",
      "The tracker counts walks from the paw print (no preset can reach 3 steps). Switching rulers mid-walk carries Siggy's current line across, and her path as a ghost; that walk then starts from where she is, so it isn't a record.",
      "The learning rate is a multiplier on the slope, not a distance: each step's length is learning rate × steepness. A fixed rate settles from every start only below 2/λmax (shown under the map as 'settles if the rate is below'); on the first hill that's 0.01397, so the slider's 0.014 is already too big. Leaving the map below the limit is temporary; she comes back.",
      "On the round bowl, a rate above 0.5 still carries her past the bottom each step (the error is multiplied by 1 − 2η); she settles as long as the rate stays below 1.",
      "Use their words first: ruler, spread, touchy knob, stretch, the rate she settles below. Bring in feature scaling, standardization, z-score, mean-centering, condition number and learning rate when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

A guess is a line: grams = base + gain × (measured age). The four hills differ only in how age is measured; every hill has the same best line (${line[0].toFixed(1)} g at birth, ${line[1].toFixed(1)} g a week) and the same cushion (lines with a typical miss of ${CUSHION_MISS} g or less). The paw print, a flat 450 g line, is at (450, 0) on every hill. Step sizes on the slider: ${STEP_SIZES.join(", ")}.

| Hill (how age is measured) | Stretch (κ) | Settles below (2/λmax) | Guess moves per 1 of gain: typical (RMS), max | Fewest steps from the paw print |
|---|---|---|---|---|
${HILL_ORDER.map((v) => `| ${NAMES[v].name} | ${k(v)} | ${f[v].flyOff.toFixed(5)} | ${typicalTouch(v).toFixed(2)} g, ${touchiness(v).toFixed(2)} g | ${f[v].fewest} (at ${f[v].fewestAt}) |`).join("\n")}

Only "${NAMES.both.name}" (standardized age) can reach the cushion in ${RULES.steps} steps or fewer: learning rates ${f.both.solves.join(", ")}.`,
    glow: "The map: contour lines are levels of the ouch; the dashed orange ring is the cushion (the same set of lines on every hill, so it's a thin needle on the stretched hill and a circle on the round one); the paw print is the start; Siggy's face is where she is; the green arrow is her next step; a faint dashed trail is the previous walk on the same hill. The growth chart shows the line for her current spot and never changes when the ruler does.",
    science: [
      "Feature preprocessing (Aggarwal §2.7.2): mean-centering and scaling each input to unit variance (standardization, z-scores); whitening also removes correlations.",
      "For a linear least-squares fit, the loss's curvature (Hessian) is proportional to the inputs' second-moment matrix, here (2/n)[[n, Σx], [Σx, Σx²]] with an intercept. Uncentered positive ages couple base and gain (a tilted valley); a large age scale makes one direction much steeper. With one input plus an intercept, centering and scaling make the Hessian exactly 2I: a round bowl.",
      "LeCun et al. (1998, §4.3, §5.3): normalize inputs to mean zero and similar variances. For a given input pattern, all-positive inputs force same-sign weight updates (a single-example effect; this toy's full-batch steps can move base and gain in opposite directions); across the data, a nonzero input mean creates a very large eigenvalue; convergence time grows with the condition number λmax/λmin.",
      "Gradient descent with one fixed learning rate converges from every start only for 0 < η < 2/λmax; at the best balanced rate 2/(λmin + λmax), each step multiplies the slowest error component by (κ − 1)/(κ + 1) (Goh 2017): 0.9974 from birth vs 0 standardized.",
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
