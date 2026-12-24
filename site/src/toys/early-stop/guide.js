// guide.js · Toy 5.7's briefing for a learner's AI helper, served as /early-stop/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder) (v0.2: the reviews' fixes, as on the page)
// Practical: everything here is read from the toy's own files, computed by search.js at build time,
// or read from survey.json, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { NOTEBOOK, QUIZ, ENVELOPE, HELPERS, RATE, EVERY, MAX_STEPS, PATIENCES, PAGE_WORLD, RULES, NOTES, NOISE, GROUNDING } from "./world.js";
import { search } from "./search.js";

export const GOAL = "keep the curve that does best on a quiz Siggy never practices on, and decide how long to wait for a better one before you stop training.";

export function earlyStopGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "early-stop") };
  const f = search(), S = f.survey;
  const r = (n) => n.toFixed(2);
  const n0 = (n) => n.toLocaleString("en-US");
  const sp = (p) => f.stops.find((s) => s.patience === p);
  return {
    toy,
    code,
    goal: `Siggy, a cartoon black kitten, has a notebook of ${NOTEBOOK} checks of how lively she was (synthetic): ${NOTEBOOK - QUIZ} practice checks and ${QUIZ} quiz checks her network never trains on, plus a sealed envelope of ${ENVELOPE}. The learner's goal: ${GOAL} In the page's world they watch the practice miss keep falling while the quiz miss falls and then, for a long stretch, rises (overfitting during training); stop with a patience rule that keeps the best curve so far (early stopping); see too little patience quit too soon; and open the envelope only after stopping, because the quiz that chose the moment tends to flatter the curve it chose.`,
    tutoring: [
      "Ask before telling: \"If practice keeps getting better, why might the quiz get worse?\" works better than the answer.",
      `Don't hand over the stops. On the page's world no. ${PAGE_WORLD}: the quiz's best is at step ${n0(f.best.at)}; patience 1 stops at step ${n0(sp(1).stop)} keeping step ${n0(sp(1).at)} (nearly a flat line), patience 30 stops at ${n0(sp(30).stop)} keeping step ${n0(sp(30).at)}.`,
      `The four field notes count only for the learner's own moves after a tour preset: Overtrained (past ${n0(RULES.overSteps)} steps with the quiz at least ${RULES.overBy} above its best), Too impatient (an auto-stop with patience ${RULES.impatient} or less, then Keep training until the quiz beats the kept curve), Patient (an auto-stop with patience ${RULES.patient} or more), Honest score (open the envelope after a stop).`,
      "Common mix-ups: a miss is lower-is-better (the typical gap, in liveliness points); patience counts checks with no NEW BEST, not checks where the quiz went up (1.0, 1.2, 1.1 is two checks without a new best); keeping (restoring) the best curve is a separate choice from stopping (Keras doesn't by default); the kept curve's quiz miss tends to be optimistic because the quiz chose it, while the untouched envelope is independent (with luck of its own); a U-shaped quiz curve is common, not guaranteed (several dips, or even a second descent in big models with noisy labels); early stopping acts much like an L2 leash in simple linear models, but the two generally shrink weights differently; if you retrain at the end, use the practice and quiz checks together and keep the envelope separate.",
      "Use their words first: practice, quiz, sealed envelope, patience, keep the best. Bring in training/validation/test set, early stopping, overfitting, regularization, epoch and checkpoint when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: studying for an exam with past papers; at some point more drilling of the same questions just memorizes them.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

The same made-up rhythm as Chapter 5 (busy near dawn and dusk), each check that rhythm plus a bell-curve wobble of spread ${NOISE}. Each world has its own seeded notebook, quiz, envelope and starting network; the page opens on world no. ${PAGE_WORLD}, chosen from the first 30 because it shows each part of the story plainly (New world steps through others).

- The network: one input (the hour, squeezed to −1..1), ${HELPERS} tanh helpers, one output; it starts as a nearly flat line near the practice average (wide random input weights and shifts so the bends spread across the day, small random output weights). Plain gradient descent on half the average squared miss over the ${NOTEBOOK - QUIZ} practice checks, step size ${RATE} (the same as 0.05 on the average squared miss itself), up to ${n0(MAX_STEPS)} steps.
- The quiz is checked every ${EVERY} steps. Patience (in checks): ${PATIENCES.join(", ")}. With stopping by patience on, training stops after that many checks in a row without a new best and keeps the best curve seen. "Stop here" does the same by hand. Keep training carries on after a stop.
- The envelope opens only after a stop and scores the kept curve. The real miss (only a made-up world knows it) is the curve's expected typical miss on brand-new checks.

World no. ${PAGE_WORLD}: practice miss ${r(f.start.practice)} at the start, ${r(f.end.practice)} at ${n0(MAX_STEPS)} steps (it never rises between checks). The quiz is ${r(f.start.quiz)} at the start, best ${r(f.best.quiz)} at step ${n0(f.best.at)}, ${r(f.q20k)} at step 20,000 and ${r(f.end.quiz)} at the end. Real miss of the best-quiz curve ${r(f.best.real)}, of the end curve ${r(f.end.real)}; the envelope scores the best-quiz curve ${r(f.best.env)}. Stops: ${f.stops.map((s) => `patience ${s.patience}: stop ${n0(s.stop)}, kept step ${n0(s.at)}, real ${r(s.real)}${s.beatenAt ? `, beaten by the quiz at step ${n0(s.beatenAt)}` : ""}`).join("; ")}.

Over ${S.n} worlds (survey.json): the best-quiz curve beat the end curve on real miss in ${S.bestBeatsEnd} (${r(S.bestReal)} vs ${r(S.endReal)} on average). Average real miss of the kept curve by patience: ${S.byP.map((b) => `${b.patience}: ${r(b.real)} (median stop ${n0(b.medianStop)})`).join("; ")}. Patience 30 vs 3: same curve ${S.p30vs3.same}; judged by real miss, better ${S.p30vs3.better}, worse ${S.p30vs3.worse}. Kept curve's quiz below its real miss in ${S.flatter.quiz} worlds (mean ${r(S.flatter.meanQuiz)} vs ${r(S.flatter.meanReal)}); the envelope in ${S.flatter.env} (mean ${r(S.flatter.meanEnv)}); a quiz at the fixed step ${n0(S.flatter.fixedStep)} in ${S.flatter.fixedQuiz} (mean ${r(S.flatter.meanFixedQuiz)} vs ${r(S.flatter.meanFixedReal)}).

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.`,
    glow: "The paper: filled purple dots are practice checks, hollow dots the quiz, gold squares the envelope once it's open; the orange line is the network's curve now, and after a stop green dashes show the curve that was kept (they stay put if training goes on). Fig. 2: practice miss (purple) and quiz miss (orange), each labelled at its newest point, against steps on a powers-of-ten axis (equal stretches of training look wide early and tiny late); a green ring marks the quiz's best so far, a green flag a stop, a thin orange line the step now.",
    science: [
      "Goodfellow, Bengio & Courville, Deep Learning §7.8: early stopping is 'probably the most commonly used form of regularization in deep learning'. Algorithm 7.1 defines p, 'the \"patience,\" the number of times to observe worsening validation set error before giving up', with a counter that resets only on a new best, and returns the best parameters. For 'a simple linear model with a quadratic error function and simple gradient descent' it can be equivalent to L2 regularization when the settings are matched in a particular way (and only approximately in general); both use validation data to pick a setting, but early stopping tries every stopping time in one run. Algorithm 7.2: retrain on the training and validation data together for the chosen number of steps (the test set stays separate).",
      "Prechelt (1998): 'Real validation error curves almost always have more than one local minimum' (16 in his example); over 1,296 runs, slower stopping criteria gave 'about 4% on average' better generalization for 'about factor 4 longer' training.",
      "Keras EarlyStopping: patience defaults to 0 and restore_best_weights defaults to False.",
      "Rahaman et al. (2019), the spectral bias: 'lower frequencies are learned first'; with high-frequency noise 'the validation loss dips early in the training' (studied for ReLU networks).",
      "Nakkiran et al. (2020): epoch-wise double descent in large models with label noise; 'stopping the training when the test error starts to increase may not always be the best strategy.'",
      "History: Morgan & Bourlard (NIPS 2, 1989; published 1990) stopped training when an independent set showed 'no new test set performance improvement'; their 'test' set is today's validation set and their 'validation' set today's test set. Stopping iterations early in inverse problems goes back at least to Strand (1974), on Landweber's 1951 iteration.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.6 Early Stopping, §5.6.1 Understanding Early Stopping from the Variance Perspective).",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §7.8, https://www.deeplearningbook.org/contents/regularization.html",
      "Prechelt, Early Stopping — But When?, Neural Networks: Tricks of the Trade, LNCS 1524 (1998) 55–69, doi:10.1007/3-540-49430-8_3.",
      "Rahaman et al., On the Spectral Bias of Neural Networks, ICML 2019, arXiv:1806.08734.",
      "Nakkiran et al., Deep Double Descent, ICLR 2020, arXiv:1912.02292.",
      "Morgan & Bourlard, Generalization and Parameter Estimation in Feedforward Nets: Some Experiments, NIPS 2 (1990) 630–637.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.7-6.1-6.2-facts.md",
    ],
  };
}
