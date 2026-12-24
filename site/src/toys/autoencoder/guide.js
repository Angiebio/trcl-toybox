// guide.js · Toy 3.3's briefing for a learner's AI helper, served as /autoencoder/agents.md.
// v0.2 · 23DEC2026 · Flame Johnson (plane builder) (v0.2: GPT's review; see steps.js and the page)
// Practical: every number is computed from the toy's own files at build time (the squeezer is
// trained exactly as the toy trains it), so the guide and the page can't drift from the bench.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { AXES, POINTS, BOX, START, RATE, CAP, CLOSE_DEG, SWING_DEG, lineAngle, pearson, worst, misses } from "./world.js";
import { autoencoderModel } from "../../widgets/plane/models.js";

export const GOAL = "train Siggy to squeeze each thing's two numbers into one and rebuild them, then use her misses to find the odd one out.";
export const MINUTES = 12;
/** Where the masking story puts its crowd: odd things near the other diagonal's corners. */
export const CROWD = [[0.05, 0.95], [0.95, 0.05], [0.15, 0.85], [0.9, 0.1]]; // each a fingertip from every thing

/** Train the toy's squeezer on these points until it settles (or the cap); returns the model. */
export function settle(points) {
  const m = autoencoderModel({ start: START, rate: RATE, cap: CAP });
  m.onPoints(points);
  let t = 0;
  while (!m.done(points) && t < 4 * CAP) { m.tick(points); t++; }
  return m;
}

export function facts() {
  const base = settle(POINTS);
  const P0 = pearson(POINTS);
  const W = worst(base.ae, POINTS);
  const first = misses(START, POINTS);
  const firstOrder = first.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
  const crowd = (k) => {
    const pts = [...POINTS, ...CROWD.slice(0, k).map((x) => ({ x, mine: true }))];
    const m = settle(pts);
    const w = worst(m.ae, pts);
    return { k, settled: m.settled, steps: m.steps, swing: lineAngle(m.ae.d, P0.dir), worst: w.index, worstIsOriginal: w.index < POINTS.length };
  };
  return {
    steps: base.steps, settled: base.settled, angle: lineAngle(base.ae.d, P0.dir), kept: P0.kept,
    worst: W.index, ratio: W.miss / W.next, boxMiss: W.miss,
    firstWorst: firstOrder.slice(0, 2),
    crowd3: crowd(3), crowd4: crowd(4),
  };
}

export function autoencoderGuide(code) {
  const toy = { minutes: MINUTES, ...TOYS.find((t) => t.slug === "autoencoder") };
  const f = facts();
  const nm = (i) => POINTS[i]?.name || "an unnamed thing";
  const row = (p) => `| ${p.name || "(unnamed)"} | ${p.x[0].toFixed(2)} | ${p.x[1].toFixed(2)} |`;
  return {
    toy,
    code,
    goal: "Squeeze each thing's two numbers (size and weight) into one number, rebuild the two from it, and use the misses to find the odd one out. The squeezer is a linear autoencoder with one hidden number, trained by gradient descent. Three challenges: train it until it settles on Pearson's line (PCA's first line); make a new odd one of your own; and swing its line over with a crowd of odd things (masking).",
    tutoring: [
      "Ask before telling. \"Which thing do you think one number can't describe well?\" works better than pointing at the box.",
      "The idea: the squeezer turns (big, heavy) into one number h; the rebuilder turns h back into two numbers. Every rebuild lands on one line. The orange gap from each thing to its rebuild is its miss; training shrinks the average squared miss.",
      `Challenge 1 (squeeze it): from a fresh start, press Play until the status says Settled, within ${CLOSE_DEG}° of Pearson's line. On the starting points that's ${f.steps} steps, ending ${f.angle.toFixed(2)}° from it.`,
      "Challenge 2 (a new odd one): after the squeezer settles, the thing it rebuilds worst must be one the learner added or moved. Hint: add a thing far from the line, like a big light thing or a tiny heavy one, then press Play. A far top-left or bottom-right corner works.",
      `Challenge 3 (swing the line): after settling, the line must sit at least ${SWING_DEG}° from where it settles on the starting points. Hint: one odd thing only tilts it a little; a crowd of odd things near the other diagonal's corners swings it. In our test, ${f.crowd3.k} odd things swung it ${f.crowd3.swing.toFixed(0)}°, and ${f.crowd4.k} swung it ${f.crowd4.swing.toFixed(0)}°.`,
      "Precise wording matters here. It's a linear squeezer (straight-line rules plus offsets) trained on squared misses. When one direction has the most spread, its best possible answer is Pearson's line (PCA's first principal component), with each thing rebuilt at the foot of a perpendicular; in a perfectly round cloud every line through the middle ties. Its weights aren't unique (double the squeezer, halve the rebuilder: same rebuilds), so the one number's scale means nothing by itself. With bends and more layers, autoencoders can learn curves; this one can't.",
      "'Settled' means the misses stopped shrinking, which isn't proof: a first guess can sit exactly on a saddle (two things stacked vertically with the flat first guess), where every slope is zero. The toy compares its misses with the best any line can do and says 'Stuck' then; 'Start the squeezer over' tries a first guess turned 25° more (back to flat every seventh press).",
      "The biggest miss is a first candidate to investigate, not a verdict: every bunch of things has a biggest miss. The 1995 gearbox study trained on normal examples only and then judged new ones; this toy trains on everything and ranks the same things.",
      "Masking and swamping: squared misses let far things pull the line toward themselves. A crowd of odd things can swing it so they rebuild well and hide their oddness (masking), and ordinary things then look odd (swamping). Rebuild error doesn't always flag outliers.",
      "Settling: on a nearly round cloud the best line is barely better than its neighbours, so gradient descent creeps; the toy's 'settled' rule can stop a degree or so short there, and after a long creep it pauses and says so.",
      "Scales matter: both features run 0 to 1 here, so a miss counts the same on either axis. Changing units (grams for kilograms) would change the best line.",
      "Use their words: squeeze, rebuild, miss, the one number, Pearson's line. Textbook words: encoder, decoder, code or hidden unit, reconstruction error, first principal component.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `A map with two features from 0 to 1: across, ${AXES.x.label}; up, ${AXES.y.label}. The things have no kinds; an autoencoder has no answers to learn, only the points:

| Thing | big | heavy |
|---|---|---|
${POINTS.map(row).join("\n")}

The squeezer starts as h = big − 0.5 and rebuilds (h + 0.5, 0.5): it keeps the size and guesses a middling weight. That first guess rebuilds ${nm(f.firstWorst[0])} and ${nm(f.firstWorst[1])} worst. Training is full-batch gradient descent on the average squared miss, step size ${RATE}. "Settled" means ten steps in a row that each lower the average squared miss by less than a ten-millionth of itself (or by less than 1e-12); after ${CAP} steps since the points last changed without settling, it pauses and says it's still creeping. On the starting points it settles after ${f.steps} steps, ${f.angle.toFixed(2)}° from Pearson's line, which keeps ${(f.kept * 100).toFixed(1)}% of the spread. Then it rebuilds ${nm(f.worst)} worst, with a miss ${f.ratio.toFixed(1)} times the next longest. Learners can tap a thing to read its one number and rebuild, add, drag and erase things, show Pearson's line, and start the squeezer over.`,
    glow: "The purple line is where every rebuild lands. Each thing has a small hollow orange dot (its rebuild) and an orange gap to it (its miss). A green dashed line, when switched on, is Pearson's line (PCA). An orange ring marks the thing rebuilt worst.",
    science: [
      "A linear network trained on squared error has one best answer, the projection onto the principal subspace, and no other valleys: Baldi & Hornik (1989): \"E has a unique minimum corresponding to the projection onto the subspace generated by the first principal vectors of a covariance matrix associated with the training patterns. All the additional critical points of E are saddle points.\" Unique as a map, not as weights (their p. 54), and only when the spread is bigger in one direction than the other (if every direction ties, so do the lines). Saddles are real places a run can stop.",
      "Bourlard & Kamp (1988) showed by linear algebra (SVD) that the optimal auto-associator is a linear projection.",
      "Pearson (1901) asked for the line of closest fit, minimizing the squared perpendicular distances; it passes through the centroid and runs along the major axis of the cloud.",
      "Reconstruction error as an outlier score: Japkowicz, Myers & Gluck (1995), helicopter gearbox fault detection; Aggarwal §3.4.4.",
      "Classical PCA is sensitive to outliers; components get \"attracted toward outlying points\" (Hubert, Rousseeuw & Vanden Branden 2005), which can mask them and swamp good points (Rousseeuw & Hubert 2018, doi:10.1002/widm.1236).",
      "The toy's tests check that its squeezer, trained from this start, settles within a tenth of a degree of PCA's line on the starting points with every rebuild within a thousandth of its perpendicular foot, and that a saddle start is reported as stuck.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.4.1 linear autoencoder with a single hidden layer, §3.4.1.1 connections with SVD, §3.4.4 outlier detection).",
      "Baldi & Hornik, Neural Networks 2 (1989) 53–58, doi:10.1016/0893-6080(89)90014-2.",
      "Bourlard & Kamp, Biological Cybernetics 59 (1988) 291–294, doi:10.1007/BF00332918.",
      "Pearson, Philosophical Magazine 2 (1901) 559–572, doi:10.1080/14786440109462720.",
      "Hubert, Rousseeuw & Vanden Branden, Technometrics 47 (2005) 64–79, doi:10.1198/004017004000000563.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.1-3.2-3.3-facts.md",
    ],
    _checks: { settled: f.settled, close: f.angle < CLOSE_DEG, boxWorst: f.worst === BOX, swing: f.crowd4.swing >= SWING_DEG && f.crowd4.settled },
  };
}
