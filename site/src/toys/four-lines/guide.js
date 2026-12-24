// guide.js · Toy 3.1's briefing for a learner's AI helper, served as /four-lines/agents.md.
// v0.3 · 24DEC2026 · Flame Johnson (plane builder)
//   v0.3 (Gemini's review): three teachers add up an ouch, the perceptron doesn't (bullet 2 no longer
//   contradicts the perceptron bullet); halos are a point's say, with its direction; arrows point
//   into the point; "an estimate, not a promise" (here a score is the raw number before the S-curve).
//   v0.2 (GPT's review): logistic's number is an estimate of a chance (house words: a score, not a
//   promise, until checked); halos are sensitivity, not a forecast; arrows, not dashed halos;
//   challenge hints that the code backs (the yarn plus one far toy; not every point moves LS).
// Practical: every number here is computed from the toy's own files at build time (world.js fits
// the four lines with linear.js; lines.js checks whether a line can split the points), so the
// guide can't drift from the page. The registry has no play time until the toy ships, so the
// guide supplies one.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { AXES, POINTS, YARN, C, LAMBDA, ROUNDS, TOY_CORNER, NOT_TOY_CORNER, IGNORE_DRAG, IGNORE_STILL, IGNORE_LS, fitAll, mistakesOf, moved } from "./world.js";
import { margin } from "../../widgets/plane/linear.js";
import { bestLine } from "../../widgets/plane/lines.js";

export const GOAL = "drag the ball of yarn around the map and watch which of four line-drawing rules moves its line, and why.";
export const MINUTES = 12;

/** The numbers the page and the guide both state, from the toy's own code. */
export function facts() {
  const at = (x) => POINTS.map((p, i) => (i === YARN ? { ...p, x } : p));
  const base = fitAll(POINTS), toy = fitAll(at(TOY_CORNER)), bad = fitAll(at(NOT_TOY_CORNER));
  const T = ["perceptron", "squares", "svm", "logistic"];
  const FAR = [0.03, 0.97], far = fitAll(at(FAR));
  const badPts = at(NOT_TOY_CORNER);
  return {
    notToyCorner: NOT_TOY_CORNER,
    lsOthers: badPts.filter((p, i) => i !== YARN && margin(bad.squares, p) <= 0).length,
    apple2: { at: FAR, squares: mistakesOf(far.squares, at(FAR)), svm: mistakesOf(far.svm, at(FAR)), logistic: mistakesOf(far.logistic, at(FAR)) },
    base, street: 2 / Math.hypot(...base.svm.w),
    sv: base.svm.tugs.filter((t) => t > 0).length,
    flinch: Object.fromEntries(T.map((t) => [t, moved(base[t], toy[t])])),
    badWrong: Object.fromEntries(T.map((t) => [t, mistakesOf(bad[t], at(NOT_TOY_CORNER))])),
    badSettled: bad.perceptron.settled,
    badBest: bestLine(at(NOT_TOY_CORNER)).mistakes,
    startWrong: Object.fromEntries(T.map((t) => [t, mistakesOf(base[t], POINTS)])),
  };
}

export function fourLinesGuide(code) {
  const toy = { minutes: MINUTES, ...TOYS.find((t) => t.slug === "four-lines") };
  const f = facts();
  const row = (p) => `| ${p.name || (p.c === 1 ? "(a toy)" : "(a not-toy)")} | ${p.x[0].toFixed(2)} | ${p.x[1].toFixed(2)} | ${p.c === 1 ? "toy" : "not a toy"} |`;
  return {
    toy,
    code,
    goal: `Drag the ball of yarn around the map and watch which of four line-drawing rules moves its line, and why. The four are the perceptron, least squares, a linear support vector machine (SVM) and logistic regression, each fitting the same 12 points. Then three challenges: make least squares get a point wrong using only points that are too right; find a point the SVM ignores; and with one bad apple, make least squares give up more points than the SVM.`,
    tutoring: [
      "Ask before telling. \"If the yarn goes even deeper into toy land, which teacher do you think will mind?\" works better than the answer.",
      "The heart of it: three teachers add up an ouch for each point's margin m (margin = +1 or −1 for the right answer, times the score) and pick the line with the smallest total. Least squares: (1 − m)², so points past m = 1 count too, more the farther they go. SVM: max(0, 1 − m) plus a penalty on narrow streets, so points beyond the street's edge count for nothing. Logistic: log(1 + e^(−m)), so everyone counts a little and far-right points almost nothing. The perceptron is the odd one out: it adds up no useful total (see below); it nudges on each mistake or tie and stops after a clean pass. Its criterion, max(0, −m), counts only mistakes.",
      `Challenge 1 (trip up least squares): least squares must get at least one point wrong while every point sits on or beyond the edges of the SVM's street (so they're all obviously right, and a line could get them all with room to spare). Hint if stuck: drag the yarn into the bottom-right corner and add one more toy nearby, about (0.84, 0.03); least squares then misclassifies an ordinary toy near its line. The yarn alone isn't enough here. This is the picture in Bishop's textbook (2006, Fig. 4.4).`,
      `Challenge 2 (a point the SVM ignores): one drag of at least ${IGNORE_DRAG} (the map is 1 across) during which the SVM's line never moves ${IGNORE_STILL} or more, while least squares' line moves at least ${IGNORE_LS}. Dragging the yarn into the toy corner does it. Not every halo-less point works: some barely move least squares.`,
      "Challenge 3 (one bad apple): make the points unsplittable and get least squares to make more mistakes than the SVM. Hint: drag one toy deep into the not-toy corner (top left). The deeper, the more least squares leans.",
      "Don't say the SVM is \"robust to outliers\" without the qualifier: it ignores points far on the right side; points inside its street or on the wrong side still pull it, each with a capped pull.",
      "Logistic regression's 0-to-1 number is the model's estimate of a probability (a score of 0, on the line, becomes 0.5). Whether it deserves trust as a chance is calibration: check whether, of the things it gives about 80%, about 8 in 10 turn out right. On this page a 'score' is the raw number before the S-curve, so say it this way: an estimate, not a promise, until it's checked.",
      "The halos show each point's say: how sensitive its ouch is to its score right now (for the SVM, where the hinge has a corner, the solver's multiplier αᵢ/C). A haloed point on its own side pushes the line away; a point on the wrong side draws the line toward it, for every teacher. Halos don't predict exactly how far the line will move if the point is dragged. They're scaled per teacher, so compare halos within one map, and read the ring beyond each mark (pictured points have bigger marks). Small arrows appear only for least squares, pointing into points whose score is past +1 or −1: least squares pulls its line toward those.",
      "The perceptron doesn't minimize a useful total: its criterion, the sum of max(0, −m), is zero for the all-zeros line too. Describe it by what it does: nudge on every mistake or tie, stop after a clean round.",
      "\"Moved\" in the table is how far a line moved during the learner's last drag: the farthest any part of the new line (inside the map) sits from the old one, in map units.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly; the words on the page are say, ouch, street, halo.",
    ],
    steps: STEPS,
    world: `A map with two features from 0 to 1: across, ${AXES.x.label}; up, ${AXES.y.label}. Starting points:

| Thing | wiggle | size | label |
|---|---|---|---|
${POINTS.map(row).join("\n")}

The ball of yarn is the point to drag. On the starting points every teacher gets all 12 right (mistakes: perceptron ${f.startWrong.perceptron}, least squares ${f.startWrong.squares}, SVM ${f.startWrong.svm}, logistic ${f.startWrong.logistic}). The SVM's street is ${f.street.toFixed(3)} wide (exactly the widest any line could leave here) and has ${f.sv} support vectors; the yarn is not one of them.

Dragging the yarn to (${TOY_CORNER.join(", ")}), deep in toy land, moves the lines by: perceptron ${f.flinch.perceptron.toFixed(3)}, least squares ${f.flinch.squares.toFixed(3)}, SVM ${f.flinch.svm.toFixed(3)}, logistic ${f.flinch.logistic.toFixed(3)} (map units). Dragging it to (${NOT_TOY_CORNER.join(", ")}), deep among the not-toys, makes the points unsplittable (the best any line can do is ${f.badBest} wrong); then least squares gets ${f.badWrong.squares} wrong, the SVM ${f.badWrong.svm}, logistic ${f.badWrong.logistic}, and the perceptron never settles.

Settings: the perceptron starts from all zeros, checks points in order, nudges by 1, and gets ${ROUNDS} rounds (passes through all the points) to settle before the toy says it can't (then it keeps wandering, one pass every 0.4 s; the page says "passes"). Least squares uses targets +1 and −1 and is solved exactly (the normal equations). The SVM minimizes (w₁² + w₂²)/2 + C × (sum of hinge ouches) with C = ${C}, solved by SMO. Logistic regression minimizes the sum of log ouches + (λ/2)(w₁² + w₂²) with λ = ${LAMBDA} (the bias is not penalized), solved by Newton's method. Learners can add, drag and erase points, pick whose line is drawn thick, and switch halos and the SVM's street on and off.`,
    glow: "The thick line is the teacher the learner picked; its orange side says toy and its lilac side not a toy. The other teachers are thin lines: perceptron purple (solid), least squares orange (dashed), SVM green (solid, with a dotted street), logistic regression gold (dash-dot), labeled P, LS, SVM and LR. A dashed ring marks a mistake for the thick-line teacher. The ring of a halo beyond a point's mark is that point's say over the thick line; a small dark arrow pointing into a point (least squares only) means its line is being pulled toward that point. Keyboard: arrows move a cursor, G picks up the nearest point, arrows carry it, G puts it down.",
    science: [
      "Every teacher scores a point the same way, s = w₁x₁ + w₂x₂ + b, and says toy when s > 0. They differ only in the ouch they add up (Aggarwal §3.2 frames all four as one-layer networks with different losses).",
      "Least squares penalizes points that are 'too correct': Bishop (2006, §4.1.3): \"The sum-of-squares error function penalizes predictions that are ‘too correct’ in that they lie a long way on the correct side of the decision boundary.\"",
      "The SVM's street is 2/‖w‖ wide (Cortes & Vapnik 1995, eq. 13); only support vectors determine it (their p. 275). With a soft margin, support vectors include points on the edges, inside the street and on the wrong side (Bishop §7.1.1). The soft margin is \"still sensitive to outliers because the penalty for misclassification increases linearly\" (Bishop p. 332).",
      "Without its penalty, logistic regression has no best line on points a line can split: its pulls grow forever (Bishop §4.3.2). Gradient descent's direction then creeps, very slowly, toward the max-margin direction (Soudry et al. 2018, for lines through the origin).",
      "The perceptron stops at the first line with no mistakes, which depends on its start and the order of the points (Bishop §4.1.7), and never settles when no line works.",
      "Widrow and Hoff's rule (1960) learned from the error before the threshold, (desired − score), which is least squares; Widrow later noted it \"may fail to separate training patterns that are linearly separable\" (Widrow & Lehr 1990).",
      "The toy's SVM solver checks itself: with a big C on splittable points its street equals the exact widest street computed geometrically (tests/plane-ch3.test.js).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.2.1 perceptron revisited, §3.2.2 least squares, §3.2.2.1 Widrow–Hoff, §3.2.3 SVMs, §3.2.4 logistic regression, §3.2.5 comparison).",
      "Bishop, Pattern Recognition and Machine Learning, Springer 2006 (§4.1.3, Fig. 4.4; §4.1.7; §4.3.2; §7.1).",
      "Cortes & Vapnik, Support-vector networks, Machine Learning 20 (1995) 273–297, doi:10.1007/BF00994018.",
      "Widrow & Hoff, Adaptive switching circuits, IRE WESCON Convention Record Part 4 (1960) 96–104; Widrow & Lehr, 30 years of adaptive neural networks, Proc. IEEE 78 (1990) 1415–1442, doi:10.1109/5.58323.",
      "Platt, Sequential Minimal Optimization, Microsoft Research MSR-TR-98-14 (1998); Fan, Chen & Lin, JMLR 6 (2005) 1889–1918.",
      "Soudry et al., The implicit bias of gradient descent on separable data, JMLR 19 (2018).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.1-3.2-3.3-facts.md",
    ],
    _checks: { split: bestLine(POINTS).mistakes === 0, svmStill: f.flinch.svm < IGNORE_STILL, lsLeans: f.badWrong.squares > f.badWrong.svm },
  };
}
