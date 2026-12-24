// guide.js · Toy 7.1's briefing for a learner's AI helper, served as /hopfield/agents.md.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: the goal and the tour come from the page's own files; every number comes from
// claims.js, worked out by running the toy's code with fixed seeds, the same as the page.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { PICTURES, DEFAULT_STORED, REBUILD_MIN } from "./world.js";
import { fitCounts, fromStatic, recallRate, randomFit, pct } from "./claims.js";

// Until registry.js lists this toy's minutes, the guide says them itself (the registry wins once it does).
const MINUTES = 12;

export function hopfieldGuide(code) {
  const entry = TOYS.find((t) => t.slug === "hopfield");
  const toy = { ...entry, minutes: entry.minutes ?? MINUTES };
  const fits = fitCounts(), stat = fromStatic(1000), rec30 = recallRate(30, 200), rnd14 = randomFit(14, 200);
  return {
    toy,
    code,
    goal: "Rub out part of a picture Siggy (a cartoon black kitten) remembers, and see if she can rebuild it. Her memory is a Hopfield network of 100 squares (a 10 by 10 grid, ink or paper) storing three pictures: her face, a toy mouse and a feather. The challenge then asks for three finds: rebuild a stored picture from a cue with at least " + REBUILD_MIN + " of its 100 squares wrong, catch her settling on a ghost (a resting place that is not any stored picture or its negative), and overfill her memory until a stored picture won't hold still.",
    tutoring: [
      "Ask before telling. \"Which squares do you think will flip first?\" works better than an explanation.",
      "The three finds check themselves but only for cues and shelves the learner changed. If a tick doesn't come, check: was the cue made from a stored picture with Use as cue, then spoiled by at least " + REBUILD_MIN + " squares?",
      "For the ghost, starting from Static and pressing Remember a few times works: " + `in ${stat.n.toLocaleString("en-US")} starts from static with the default three stored, ${stat.ghost} ended on a ghost.`,
      "For overfilling, adding the fish and the heart is a good hint (they share the most ink). Every shelf of three pictures holds still; " + `${fits[3].fit} of the ${fits[3].shelves} shelves of four do.`,
      "Use their words: square, link, vote, energy, ghost; the textbook words are unit, weight, local field, energy function, spurious state. Bring the textbook words in when they're ready.",
      "Learners are often outside computer science. Keep the math optional; the votes map (Fig. 1) shows every number one square uses.",
    ],
    steps: STEPS,
    world: `A 10 by 10 grid, 100 squares, each +1 (ink) or −1 (paper). Six pictures can be stored (a box on the shelf for each); three are stored at the start: ${DEFAULT_STORED.join(", ")}.

${PICTURES.map((p) => `- ${p.name} (${p.key}): ${p.alt}`).join("\n")}

Controls: a cue grid (draw with Pen, rub out with Eraser, Smudge flips 10 random squares, Static is a coin toss per square, Undo, Clear), Remember (settle, animated), Step (one square), the shelf (store or unstore pictures, Use as cue), the votes map (Votes or Links for one square; tap a square on her memory grid), the energy curve, and in free play Update order (one at a time or all at once).`,
    glow: "The right-hand grid is her memory as it settles. The orange square is the one being asked; while she steps or remembers, the votes map follows it. When she's still, the map describes the square with the dashed green outline (tap a square to move it). Votes and links are shown divided by 100. Siggy's face on the tour card turns puzzled at a ghost and bleps at a new find.",
    science: [
      "Storage (Hebb's rule): w_ij = Σ over stored pictures of ξ_i ξ_j (whole numbers in the code, so ties are exact; textbooks and the bench's display divide by N = 100), w_ii = 0, so links are symmetric. Vote (local field): h_i = Σ_j w_ij s_j. Update: s_i = sign(h_i), unchanged when h_i = 0. Energy: E = −(1/2N) Σ_{i≠j} w_ij s_i s_j; a flip lowers E by 2|h_i|/N.",
      "The guarantee that E never rises needs symmetric links, no negative self-links (these have none) and one square at a time (Hopfield 1982). Updating all at once can end in a two-picture flicker: with the default three stored, a blank grid with one ink square (top row, third from the left) flickers.",
      `With the default three and ${rec30.flips} random squares flipped, recall was exact in ${pct(rec30.back, rec30.tries)}% of ${rec30.tries} seeded tries.`,
      `Capacity: Hopfield estimated about 0.15 N from simulations with random memories (N = 30 and 100); Amit, Gutfreund & Sompolinsky (1985) found 0.138 N for very large networks of random patterns, with up to about 1.5% of units wrong, and an abrupt loss beyond. In this 100-square net, ${pct(rnd14.still, rnd14.total)}% of 14 random pictures hold still exactly (200 nets). Correlated pictures like these overlap and fill up sooner.`,
      `Spurious states: whenever a stored picture holds still, its negative does too; some blends (majority votes of three stored pictures or their negatives) are stable, though not all. From ${stat.n} static starts: ${stat.memory} stored pictures, ${stat.negative} negatives, ${stat.ghost} ghosts.`,
      "History: Hopfield (1982) called his paper \"a new modeling of this old and fundamental question\"; related models came earlier (Nakano, Kohonen, Anderson, Amari, Little, early 1970s). Hopfield and Hinton shared the 2024 Nobel Prize in Physics.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§7.2 Hopfield networks).",
      "Hopfield 1982, PNAS 79(8):2554–2558, doi:10.1073/pnas.79.8.2554.",
      "Amit, Gutfreund & Sompolinsky 1985, PRL 55:1530, doi:10.1103/PhysRevLett.55.1530; PRA 32:1007, doi:10.1103/PhysRevA.32.1007; 1987, PRA 35:2293, doi:10.1103/PhysRevA.35.2293.",
      "McEliece, Posner, Rodemich & Venkatesh 1987, IEEE Trans. Inf. Theory 33(4):461–482, doi:10.1109/TIT.1987.1057328.",
      "Bruck 1990, Proc. IEEE 78(10):1579–1585, doi:10.1109/5.58341.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-7.1-7.2-5.8-facts.md",
    ],
  };
}
