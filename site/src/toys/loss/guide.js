// guide.js · toy 1.6's briefing for a learner's AI helper, served as /loss/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or computed from ouch.js, and
// checked by tests/loss.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { LEAN, LOSSES, READINGS, TRUTHS, DIAL } from "./world.js";
import { losses } from "./ouch.js";

export function lossGuide(code) {
  const entry = TOYS.find((t) => t.slug === "loss");
  if (!entry) throw new Error("WIRING FAILURE: no loss entry in registry.js");
  const toy = { minutes: 8, ...entry }; // the registry's minutes win once it has them
  const at = (m) => LOSSES.map((l) => `${l.name.toLowerCase()} ${losses[l.key](m).toFixed(2)}`).join(", ");
  return {
    toy,
    code,
    goal: `A cartoon kitten guessed whether something was a toy; her guess is a "lean" from −4 (sure it's not) to 4 (sure it is), and the truth is ${TRUTHS.map((t) => `${t.name} (${t.truth > 0 ? "+1" : "−1"})`).join(" or ")}. Three meters (squared error, hinge loss, log loss) show how much each says "ouch". The learner drags her lean (and may flip the truth) to find five readings: ${READINGS.map((r) => `${r.name} (${r.want})`).join("; ")}.`,
    tutoring: [
      "Ask before telling: \"what do you think squared will say if she's right by 3?\"",
      "Everything depends on \"how right she was\", her lean times the truth (the margin). Help them see that flipping the truth mirrors the curves.",
      "Don't give positions for readings unless they ask. Hints: on the fence is lean 0; hinge stops caring from how-right 1 on; squared is back to 1 at how-right 2; all three meters pass 3 only when she's wrong by 3 or more.",
      "A reading counts only when the learner's own drag or truth flip makes it, in the challenge step or free play, and stays found.",
      "Be careful with the claim \"log loss punishes confident mistakes most\": it's true when the guess is a share (log loss is unbounded; squared error on a share is at most 1), but on a raw lean squared error grows fastest. The toy shows both (the dashed lilac curve is squared error on her share).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `Her lean runs from ${LEAN.min} to ${LEAN.max} in steps of ${LEAN.step}. With m = lean × truth: on the fence (m = 0) the meters read ${at(0)}; right by 1: ${at(1)}; right by 3: ${at(3)}; wrong by 3: ${at(-3)}. The dials run from 0 to ${DIAL}; past that the needle pins and says "off the dial", and the number keeps counting.`,
    glow: "No glowing kitten here: the meters' needles and the dots on the graph are the readout. The green dash on the graph is the slope of one chosen loss (how hard, and which way, learning would push her lean).",
    science: [
      "With truth y = ±1, lean ŷ and margin m = yŷ: squared (y − ŷ)² = (1 − m)²; hinge max(0, 1 − m); log loss ln(1 + e^−m) = −ln σ(m), the cross-entropy of the sigmoid's share for the true class; squared on the share (1 − σ(m))².",
      "Squared error penalizes predictions that are 'too correct' (Bishop 2006, §4.1.3).",
      "Hinge is the soft-margin SVM's loss: at the optimum the slack ξ = max(0, 1 − y·f(x)) (Cortes & Vapnik 1995; Bishop eqs. 7.44–7.45). Some writers' 'hinge' has its corner at 0 (the perceptron loss); this toy's is the margin-1 kind.",
      "With a sigmoid and log loss, the gradient with respect to the score is (share − truth as 0/1), so it doesn't stall when confidently wrong (Bishop eq. 4.91; Goodfellow et al. §6.2.2.2).",
      "Brier (1950) scored probability forecasts by squared error (his original sums both outcomes, range 0 to 2); Good (1952) proposed the logarithmic score.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.3.3 common loss functions; §3.2.2–3.2.5 least squares, SVM, logistic regression, comparison).",
      "Cortes & Vapnik 1995, doi:10.1007/BF00994018.",
      "Bishop 2006, Pattern Recognition and Machine Learning, §4.1.3 and §7.1.2 (free PDF from Microsoft Research).",
      "Goodfellow, Bengio & Courville 2016, Deep Learning, §6.2.2, https://www.deeplearningbook.org/contents/mlp.html",
      "Brier 1950, doi:10.1175/1520-0493(1950)078<0001:VOFEIT>2.0.CO;2; Good 1952, doi:10.1111/j.2517-6161.1952.tb00104.x; Gneiting & Raftery 2007, doi:10.1198/016214506000001437.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.4-1.5-1.6-facts.md",
    ],
  };
}
