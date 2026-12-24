// guide.js · Toy 1.3's briefing for a learner's AI helper, served as /bias/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA; v0.2: each part counts where the line stops)
// v0.1 · 23DEC2026 · Flame Johnson (plane builder)
// Practical: built from the toy's own files; the pinned line's best is computed by lines.js. The
// registry entry has no play time yet (the toy is "planned" there until it ships), so this supplies one.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { AXES, POINTS, START, RATE, MIN_EACH } from "./world.js";
import { bestLine, bestPinned, lineMistakes } from "../../widgets/plane/lines.js";

export function biasGuide(code) {
  // The registry's blurb says "pinned to the middle"; the pin is at the zero-zero corner. Until the
  // registry is corrected, this guide says it right.
  const toy = { minutes: 10, ...TOYS.find((t) => t.slug === "bias"), blurb: "A line pinned to the corner can't always do the job. Set it free, and see what a bias is for." };
  const pinned = bestPinned(POINTS).mistakes;
  const row = (p) => `| ${p.name || (p.c === 1 ? "(a toy)" : "(a not-toy)")} | ${p.x[0].toFixed(2)} | ${p.x[1].toFixed(2)} | ${p.c === 1 ? "toy" : "not-toy"} |`;
  return {
    toy,
    code,
    goal: "Sort the toys (they wiggle more than halfway) from the not-toys (they wiggle less) with Siggy's line while it's pinned to the zero-zero corner (no bias), discover that no pinned line can do it in this room, then switch the bias (her \"mood\") on and get every point right. Finally, rearrange the points so a pinned line works, to see when a bias isn't needed.",
    tutoring: [
      "Ask before telling. \"What's her score at the corner, where wiggle and size are both zero?\" leads straight to the idea.",
      `The three challenges: (1) mood off, get the pinned line down to ${pinned} mistakes, the best any line through the corner can do here, and leave it there (each part counts when the knob is let go or the training paused, not in passing); (2) mood on, every point right; (3) mood off, move or erase points (keep at least ${MIN_EACH} of each kind) until a pinned line can get them all, and get it there.`,
      "Training with the bias off never settles here, and a nudge that fixes one point can upset another, so training doesn't hunt for the fewest mistakes. Suggest the knob for challenge 1 (or pausing when the count shows the best).",
      `Why no pinned line beats ${pinned}: in order of direction from the corner, the points run toy, not-toy, toy three times in a row; one cut through that order can't get any of those runs fully right. The page's Fig. 3 draws it.`,
      "Turning the bias on doesn't fix things by itself: it lets the line slide as well as turn, and training then finds pulls and a bias that work.",
      "If they can't reach the pinned best, suggest the Flip sides button: the toys should be on the lower-right side of a steep line.",
      "For challenge 3, a hint: a pinned line only sees each point's direction from the corner. The toys need to be in one wedge of directions and the not-toys in another.",
      "Use their words. The toy says pull and mood; the textbook words are weight and bias. A bias is a weight on an input that's always 1, and a threshold with its sign flipped.",
      "The learners are often outside computer science. Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `The playroom: toys wiggle more than halfway (wiggle above 0.5), not-toys wiggle less, whatever their size. Two features from 0 to 1: across, ${AXES.x.label}; up, ${AXES.y.label}.

| Thing | wiggle | size | label |
|---|---|---|---|
${POINTS.map(row).join("\n")}

Her starting line: ${START.w[0]}·wiggle ${START.w[1] < 0 ? "−" : "+"} ${Math.abs(START.w[1])}·size = 0, pinned (bias 0), toys on the side where the score is above 0; it makes ${lineMistakes(START.w, START.b, POINTS)} mistakes. The best any pinned line can do here is ${pinned} mistakes; with a bias, a line gets them all (training with the learning rule, nudge size ${RATE}, settles). With the bias off, training never settles here.`,
    glow: "The orange wash is where her line says \"toy\" (score above 0), the lilac wash \"not a toy\". A dashed ring marks a point on the wrong side. The orange dot at the corner is the pin, shown while the bias is off. Round knobs let the learner drag the line: one knob (it turns about the pin) with the bias off, two with it on.",
    science: [
      "With no bias the boundary w1·x1 + w2·x2 = 0 always contains the origin; the bias b moves it off.",
      "A bias is a weight on a constant input of 1; a threshold θ (fire when w·x > θ) is a bias with its sign flipped, b = −θ.",
      "A pinned line can split points only if, seen from the origin, one class lies within a half-turn the other stays out of; it only sees each point's direction from the origin.",
      "McCulloch and Pitts (1943) units fired when a fixed number of excitatory inputs were active: a threshold.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.2.1 Use of Bias).",
      "Weinberger, The Perceptron, Cornell CS4780 lecture notes: https://www.cs.cornell.edu/courses/cs4780/2018fa/lectures/lecturenote03.html",
      "McCulloch & Pitts 1943, doi:10.1007/BF02478259.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.2-1.3-1.8-facts.md",
    ],
    _checks: { split: bestLine(POINTS).mistakes === 0, pinnedHurts: pinned > 0 },
  };
}
