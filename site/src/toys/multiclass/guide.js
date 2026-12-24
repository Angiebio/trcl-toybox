// guide.js · Toy 3.2's briefing for a learner's AI helper, served as /multiclass/agents.md.
// v0.3 · 24DEC2026 · Flame Johnson (plane builder) (v0.2: GPT's review; v0.3: Gemini's; see steps.js)
// Practical: the numbers are computed from the toy's own files at build time (world.js trains the
// softmax the way the toy does; models.js runs the multiclass perceptron), so the guide can't drift.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { AXES, NAMES, POINTS, NET, SOLVED_LOSS, WATCH_STEPS, TIE, TIE_MAX, trainSoftmax, junction } from "./world.js";
import { makeClassifier, step, mistakes } from "../../widgets/plane/softmax.js";
import { mcPerceptronModel } from "../../widgets/plane/models.js";

export const GOAL = "teach Siggy to sort things three ways (chase it, nap on it, run away), then try to stump her with things no straight borders can sort.";
export const MINUTES = 12;

export function facts() {
  const soft = trainSoftmax(POINTS);
  const m = mcPerceptronModel({ kinds: 3 });
  let beats = 0;
  while (!m.done(POINTS) && beats < 20000) { m.tick(POINTS); beats++; }
  // the first step at which every thing is right (well before "solved", which also needs low ouch)
  const c = makeClassifier(3);
  let firstRight = 0;
  for (let t = 1; t <= soft.steps; t++) { step(c, POINTS, NET.rate, NET.lambda); if (mistakes(c, POINTS) === 0) { firstRight = t; break; } }
  return { soft, firstRight, junction: junction(soft.c), perc: { settled: m.done(POINTS), nudges: m.nudges, rounds: m.passes } };
}

export function multiclassGuide(code) {
  const toy = { minutes: MINUTES, ...TOYS.find((t) => t.slug === "multiclass") };
  const f = facts();
  const row = (p) => `| ${p.name || "(unnamed)"} | ${p.x[0].toFixed(2)} | ${p.x[1].toFixed(2)} | ${NAMES[p.c]} |`;
  return {
    toy,
    code,
    goal: "Teach Siggy to sort things three ways (chase it, nap on it, run away) with a softmax classifier, then try to stump her with things no straight borders can sort. Three challenges: train softmax until it sorts all three kinds; with it trained, find a near-tie, a spot where every kind gets between a quarter and 40% of the share; and stump her: hide a thing inside another kind's rubber band, then watch softmax train and see what stays wrong.",
    tutoring: [
      "Ask before telling. \"Where do you think all three shares would be equal?\" works better than pointing at the spot.",
      "The core idea: each kind gets its own straight-line score, pulls (weights) × features + mood (bias), and the biggest score wins. Softmax turns the three scores into shares that add up to 100%. A border is where two kinds tie for the lead, so it's a straight piece of a line that stops where a third kind takes over; each kind's territory is one convex piece (no dents or holes). It's the no-dents part that traps a hidden thing: a territory with a bay could reach in. The limit comes from the scores being straight-line scores of these two features, not from having one score per kind: networks with bent scores can carve much stranger territories.",
      `Challenge 1 (sort): with the softmax brain, press Play from a fresh start until every thing is in its own territory and the average ouch (log loss) is under ${SOLVED_LOSS}. On the starting points every thing is right after ${f.firstRight} steps, but "solved" takes ${f.soft.steps} (step size ${NET.rate}): the ouch keeps falling as the right kinds' shares grow. With other points a perfect sort can be impossible.`,
      `Challenge 2 (a near-tie): with softmax solved, put the probe ("Read the map") where every kind's share is between ${Math.round(TIE * 100)}% and ${Math.round(TIE_MAX * 100)}%. That's right next to where the three borders meet (exactly there, a third each). Hint: drag the probe slowly toward the meeting point and watch the bars even out.`,
      `Challenge 3 (stump her): add or move a thing so it sits inside the rubber band of a different kind (switch the rubber bands on to see them), then let softmax train ${WATCH_STEPS} steps. Something stays wrong: maybe that thing, maybe a neighbor softmax gives up for it, because a territory can't have a hole or a dent. Hint: a chase toy among the nap things.`,
      "The shares are softmax's estimated chances (in statistics, its predicted probabilities). Whether a 90% share comes true about 90% of the time on new things is calibration, which has to be checked. On this page a 'score' is the raw number before softmax, so say it this way: an estimate, not a promise, until it's checked.",
      `Ouch is −ln(the share the right kind gets), the natural log: ${Math.log(3).toFixed(2)} at a third each (where every brain starts), 0 at 100%. An average of ${SOLVED_LOSS} is what she'd have if every right kind got about ${Math.round(100 * Math.exp(-SOLVED_LOSS))}%.`,
      "To see a kind vanish, erase its things and press Reset before Play; a trained brain keeps its old territory, because Play stops once the rest are sorted surely enough.",
      "\"Inside another kind's rubber band\" is enough to make a perfect sort impossible for one straight-line score per kind (convexity), but it isn't the only way: some arrangements are impossible without any point inside another's band. The toy only claims the first.",
      "The multiclass perceptron (brain switch) uses the same kind of scores and straight borders but stops as soon as every answer is right (if possible); on the probe it shows raw scores, not percentages.",
      "Use their words: chase it, nap on it, run away; score, share, territory, border, rubber band, ouch. Textbook words: logit or score, softmax probability, decision region, decision boundary, convex hull, cross-entropy.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `A map with two features from 0 to 1: across, ${AXES.x.label}; up, ${AXES.y.label}. Starting points (kind 0 ${NAMES[0]}, purple squares; kind 1 ${NAMES[1]}, orange circles; kind 2 ${NAMES[2]}, green triangles):

| Thing | moves | loud | kind |
|---|---|---|---|
${POINTS.map(row).join("\n")}

Softmax starts with every pull and mood at zero (a three-way tie everywhere, a third each) and takes full-batch gradient-descent steps on the average log loss plus a small penalty, λ/2 times the sum of squared pulls, with λ = ${NET.lambda} and step size ${NET.rate}. "Solved" means every thing right and average log loss under ${SOLVED_LOSS}: on the starting points, ${f.soft.steps} steps. Then its three borders meet near (${f.junction.map((v) => v.toFixed(2)).join(", ")}). The multiclass perceptron starts at zero too, checks things in order, and on a mistake adds the thing (and 1 to the mood) to the right kind's numbers and subtracts it from the kind that wrongly won (a tie for the top counts as a mistake); on the starting points it settles after ${f.perc.nudges} nudges in ${f.perc.rounds} rounds. Learners can add things of all three kinds, drag and erase them, read the map with the probe, and show each kind's rubber band (convex hull).`,
    glow: "Each kind's territory is washed in its color: lilac for nap, orange for chase, green for run away. Purple ink marks the borders, where two scores tie. A dashed ring marks a thing in the wrong territory. The probe is a small crosshair; the bars beside the map show softmax's shares there (or the perceptron's raw scores). Dashed outlines in the three colors are the rubber bands, when switched on.",
    science: [
      "With one linear score per class and the biggest winning, the border between two classes is where they tie for the lead, a straight line, and every class's region is convex: Bishop (2006, §4.1.2): \"The decision regions of such a discriminant are always singly connected and convex.\"",
      "Three separate yes/no votes (one-versus-the-rest, or one-versus-one) can leave ambiguous regions (Bishop §4.1.2, Fig. 4.2, crediting Duda and Hart 1973). Comparing the yes/no scores and taking the biggest removes the gaps, and that rule has the same shape as one score per class. But it isn't softmax: the lines are trained separately, so their scores share no scale, and a class sitting between the other two can't be split from 'the rest' by any straight line. Softmax trains the scores together. Rifkin & Klautau (JMLR 2004) argue one-vs-all with well-tuned classifiers is \"as accurate as any other approach\".",
      "The softmax classifier is multinomial logistic regression (Aggarwal §3.3.3's title). With two classes it reduces to the sigmoid of the score difference.",
      "Softmax's gradient (of the log loss) for one point and one class is (share − 1 if that's the true class, else share) times the features; for the class's mood (bias), the same number without the features. The toy's penalty is on the pulls only.",
      "The multiclass perceptron's \"max update\" raises the true class and lowers the highest-scoring wrong class (Crammer & Singer 2003, §8); on data one-score-per-class can sort, it makes at most 2R²/γ² mistakes (their Theorem 3).",
      "Softmax was named by John Bridle in 1989–90 (Toy 1.5).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.3.1 multiclass perceptron, §3.3.2 Weston–Watkins SVM, §3.3.3 multinomial logistic regression).",
      "Bishop, Pattern Recognition and Machine Learning, Springer 2006 (§4.1.2; §4.3.4).",
      "Crammer & Singer, Ultraconservative online algorithms for multiclass problems, JMLR 3 (2003) 951–991.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.1-3.2-3.3-facts.md",
    ],
    _checks: { solved: f.soft.solved, junction: Boolean(f.junction), perc: f.perc.settled },
  };
}
