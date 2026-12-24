// guide.js · Toy 1.2's briefing for a learner's AI helper, served as /perceptron/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Practical: everything here is read from the toy's own files or computed by them at build time
// (the settle counts come from world.js, the "can a line split them" answers from lines.js).
// The registry entry has no play time yet (the toy is "planned" there until it ships), so the
// guide supplies one.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { AXES, POINTS, START, RATE, BREAK_ROUNDS, GAP0, SQUEEZE, settle } from "./world.js";
import { bestLine } from "../../widgets/plane/lines.js";

export function perceptronGuide(code) {
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "perceptron") };
  const base = settle(POINTS);
  const row = (p) => `| ${p.name || (p.c === 1 ? "(a toy)" : "(a not-toy)")} | ${p.x[0].toFixed(2)} | ${p.x[1].toFixed(2)} | ${p.c === 1 ? "toy" : "not a toy"} |`;
  return {
    toy,
    code,
    goal: "Train Siggy's line (a perceptron) to put every toy on one side and every not-toy on the other, by pressing Step or Play and watching Rosenblatt's rule correct one mistake at a time. Then do two harder things: narrow the widest empty street between the two kinds to half its width (a line must still fit) and train her again, and add a point that no straight line can get right, so she never settles.",
    tutoring: [
      "Ask before telling. \"Which way do you think the line will move if she gets the mouse wrong?\" works better than the answer.",
      `The three challenges: (1) train until a whole round passes with no mistakes; (2) change the points so a line still fits but the widest empty street between toys and not-toys is ${(SQUEEZE * GAP0).toFixed(2)} or narrower (it starts ${GAP0.toFixed(2)}; the page shows it under the map), then train to settle; (3) make the points unsplittable and let her train ${BREAK_ROUNDS} rounds.`,
      `For the squeeze, a hint if they're stuck: add a toy close to the not-toys without crossing over. A narrower street usually means more nudges than the starting ${base.nudges}, but not always: the count also depends on her starting line and the order she checks points. Novikoff's bound is a ceiling, not a forecast.`,
      "A nudge moves the missed point's own score toward the right side (up for a toy, down for a not-toy). It may not fix that point in one go, and it can make other points wrong. Don't tell them the line always moves toward the point.",
      "For breaking her, a hint: put a toy deep among the not-toys (or a not-toy among the toys). The page says when no line can split the points; that check is exact.",
      "If they ask why she never settles: with no line that gets everything right, every round has a mistake, and every mistake causes a nudge. It's the limit of one straight line (Toy 1.8 picks it up).",
      "Use their words. The toy says pull, mood, nudge, round and settled; the textbook words are weight, bias, update, epoch and converged.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `A map with two features from 0 to 1: across, ${AXES.x.label}; up, ${AXES.y.label}. Starting points:

| Thing | wiggle | size | label |
|---|---|---|---|
${POINTS.map(row).join("\n")}

Her first guess is the line ${START.w[0]}·wiggle + ${START.w[1]}·size ${START.b < 0 ? "−" : "+"} ${Math.abs(START.b)} = 0 ("big things are toys"), which is backwards. Her score is pull of wiggle × wiggle + pull of size × size + mood (the bias); above 0 she says toy. The score is a lean, not a probability. The nudge size (learning rate) is ${RATE}. Points are checked in order, round and round. A point exactly on the line counts as wrong. The widest empty street a line can leave on the starting map is ${GAP0.toFixed(2)} wide (the distance between the two kinds' convex hulls). From that start the starting points need ${base.nudges} nudges over ${base.rounds} rounds to settle. Learners can add, drag and erase points.`,
    glow: "The orange wash is where her line says \"toy\", the lilac wash \"not a toy\". A dashed ring marks a point on the wrong side. Siggy's face hops to the point being checked: happy when she got it right (no change), puzzled when she got it wrong (the line flinches, and the old line stays faintly dashed).",
    science: [
      "Score = w1·x1 + w2·x2 + b; she says toy when the score is above 0. On a mistake (y·score ≤ 0, y = ±1): w ← w + α·y·x and b ← b + α·y.",
      "Convergence theorem: if some line splits the points, the rule makes finitely many mistakes from any start. Novikoff's bound from zero: at most (R/γ)², R the longest point, γ the margin (distance from the best separating line to the nearest point, with the bias as a constant feature; not exactly the street on the map, but a narrow street forces a small γ). Novikoff (1962 talk, 1963 SRI report) said it was among the first theorems of Rosenblatt's group and often re-proved.",
      "The (y − ŷ) form of the update equals this rule with twice the nudge size away from ties, and traces the same lines only from a zero start; at a tie (score exactly 0) conventions differ, and this toy always nudges.",
      "The rule stops at the first line that works, not the widest-gap one (that's the SVM, Toy 3.1).",
      "If no line can split the points, every round has a mistake, so it never settles; the weights stay bounded (Block & Levin 1970).",
      "The Mark I Perceptron (Cornell Aeronautical Laboratory, funded by ONR and Rome Air Development Center) stored its weights as motor-driven potentiometers; it's at the Smithsonian's NMAH (not on view as of Dec 2026). The 1958 public demonstration ran on an IBM 704.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.2 perceptron, §1.2.1 bias, §1.2.2 its objective, §3.2.1 revisited).",
      "Rosenblatt 1958, doi:10.1037/h0042519.",
      "Novikoff, On Convergence Proofs for Perceptrons, SRI report, Jan 1963, DTIC AD0298258.",
      "Block 1962, doi:10.1103/RevModPhys.34.123; Block & Levin 1970, doi:10.1090/S0002-9939-1970-0265383-5.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.2-1.3-1.8-facts.md",
    ],
    // the checks this guide relies on, so a change to the world fails the build loudly
    _checks: { split: bestLine(POINTS).mistakes === 0, settled: base.settled },
  };
}
