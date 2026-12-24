// guide.js · Toy 5.6's briefing for a learner's AI helper, served as /ensembles/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder; v0.2: the reviews' corrections, reviews/ensembles-v1/)
// Practical: everything here is read from the toy's own files or from runs.json (the 60 worlds,
// written by scripts/ensemble-runs.mjs), and checked by tests/ensembles.test.js. GOAL is the page's
// goal line too.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { N_PRACTICE, N_NEW, FLIP, BENDY, SIZES, MAX_LITTER, RADIUS, CENTER, TOUR_WORLD, manyWorlds } from "./world.js";

export const GOAL = "find out when a whole litter of kittens, voting, sorts new things better than one kitten does. Press Start, then tick \u201cShow new things\u201d to see how one kitten does on things it has never seen.";

export function ensemblesGuide(code) {
  const entry = TOYS.find((t) => t.slug === "ensembles");
  if (!entry) throw new Error("WIRING FAILURE: no ensembles entry in registry.js");
  const toy = { minutes: 12, ...entry }; // the registry's minutes win once it has them
  const B = manyWorlds("bendy"), S = manyWorlds("straight");
  const f1 = (v) => v.toFixed(1);
  return {
    toy,
    code,
    goal: `A cartoon kitten, Siggy, has ${N_PRACTICE} notes about which things are toys (two features on a map; toys are the "just right" things inside a circle), about one in eight labeled wrong. One kitten (a small neural network) learns from all of them and overfits. A litter of ${MAX_LITTER} kittens each learn from a bootstrap sample (a handful drawn with replacement) and vote: bagging. Their goal: ${GOAL} The honest answer: usually, not always, and not for kittens that can only draw straight lines.`,
    tutoring: [
      "Ask before telling: \"why might twenty-five rough guesses beat one careful one? When wouldn't they?\"",
      `Don't hand over the challenge answers unless they ask outright. Hints: a split decision is right on the litter's border (the palest part of the wash), tapped with the probe; a new thing the litter gets right and the lone kitten gets wrong is often near a stretch where the lone kitten's border wobbles away from the litter's (a tap near a new thing reads that thing); a world where the litter loses takes a press or two of \"New world\" with all 25 bendy kittens voting (the tour plays in world ${TOUR_WORLD}; world ${TOUR_WORLD + 1} is a loss).`,
      "The challenge counts only the learner's own moves in the tour's last step or free play, with the bendy litter of 25 fully taught.",
      "Both the lone kitten and the litter usually learn the mislabeled notes (each turns up in most handfuls); the litter's gain is in between the notes. Straight kittens do worse than always saying 'not a toy', and their vote fails because their mistakes are shared, not merely because each is near chance (independent near-chance voters would still improve a lot).",
      "Keep it honest: bagging mainly reduces variance (wobble from which notes a learner happened to see and where it started), not bias (a blind spot every learner shares). Breiman: \"The vital element is the instability of the prediction method.\" It can slightly hurt stable learners.",
      "The vote share is a score, not a promise: 17 of 25 kittens saying toy is not a 68% chance.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `The map is the unit square; the real border is a circle of radius ${RADIUS} around (${CENTER.join(", ")}), toys inside. Each world (seeded) has ${N_PRACTICE} practice notes at random spots, labeled by the circle, about ${Math.round(FLIP * 100)}% flipped on purpose, and ${N_NEW} new things labeled by the circle itself. A bendy kitten is a two-layer network with ${BENDY.hidden} tanh units, trained by plain gradient descent for ${BENDY.steps} steps at rate ${BENDY.rate}, on clues re-centered to -1..1; a straight kitten is logistic regression. The lone kitten learns from all ${N_PRACTICE} notes; litter kitten k learns from its own bootstrap handful. Litter sizes on the slider: ${SIZES.join(", ")} (odd, so votes never tie). Over ${B.worlds} worlds (litter seed = world seed), mistakes on the ${N_NEW} new things, on average: bendy lone ${f1(B.lone)}; bendy litters by size ${SIZES.map((s) => `${s}: ${f1(B.bySize[s])}`).join(", ")}; the bendy litter of ${MAX_LITTER} beat the lone kitten in ${B.wins} worlds, tied ${B.ties}, lost ${B.losses} (worlds ${B.losing.join(", ")}). Straight lone ${f1(S.lone)}, straight litter of ${MAX_LITTER} ${f1(S.bySize[MAX_LITTER])}: no help on average (won ${S.wins}, tied ${S.ties}, lost ${S.losses}); a straight kitten gets nearly half the new things wrong, barely better than chance, so voting can't reliably help. The tour plays in world ${TOUR_WORLD}.`,
    glow: "The map's wash is the verdict in view (the lone kitten's, or the litter's vote): orange says toy, lilac not a toy, deeper where the litter agrees and paler where it's split. Faint lines are each voting kitten's own border; the dashed line is the lone kitten's. Small dots are the new things, ringed where the verdict in view is wrong. In the handful step, faded notes were left out of that kitten's handful and \"x2\" marks a note drawn twice.",
    science: [
      "Bagging (Breiman, 1994 technical report; 1996 journal article): \"We call this procedure 'bootstrap aggregating' and use the acronym bagging.\" Replicates are drawn \"at random, but with replacement\"; each leaves out about 37% of the cases (1 - 1/e = 0.632 appear). Classification aggregates by plurality vote.",
      "Breiman: \"The vital element is the instability of the prediction method\"; bagging \"can slightly degrade the performance of stable procedures\"; \"Bagging stable classifiers is not a good idea.\" He used 50 replicates for classification and found most of the gain by 10: \"More than 25 bootstrap replicates is love's labor lost.\"",
      "Krogh & Vedelsby 1995 (averaged numerical answers, squared error): ensemble error = average member error minus average disagreement (ambiguity); \"We want the networks to disagree!\" Hansen & Salamon 1990: voting helps when members are right more than half the time with independent errors.",
      "Efron 1979 introduced the bootstrap. Galton 1907 (Vox Populi) reported the median of 787 guesses at an ox's weight, 1207 lb vs 1198 lb; the mean (1197 lb) came later, in his reply to R. H. Hooker. Wallis 2014, from Galton's papers: median 1208, true weight 1197.",
      "Aggarwal files bagging and subsampling (§5.5.1), parametric model selection and averaging (§5.5.2), randomized connection dropping (§5.5.3) and dropout (§5.5.4, Toy 5.5) under ensemble methods.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.5 Ensemble Methods, p. 182: §5.5.1 Bagging and Subsampling, §5.5.2 Parametric Model Selection and Averaging, §5.5.3 Randomized Connection Dropping; §5.2 the bias-variance trade-off).",
      "Breiman 1996, Bagging predictors, Machine Learning 24:123-140, doi:10.1007/BF00058655 (free: https://www.stat.berkeley.edu/~breiman/bagging.pdf).",
      "Efron 1979, doi:10.1214/aos/1176344552; Hansen & Salamon 1990, doi:10.1109/34.58871; Krogh & Vedelsby 1995, NIPS 7.",
      "Galton 1907, Vox Populi, Nature 75:450-451, doi:10.1038/075450a0; Wallis 2014 (a recheck of Galton's data).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.8-12.3-5.6-facts.md",
    ],
  };
}
