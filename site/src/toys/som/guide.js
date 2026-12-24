// guide.js · Toy 12.6's briefing for a learner's AI helper, served as /som/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2 (reviews/som-v1/): a neighbor closes a share of its own gap; the twist count is a check,
//   not a proof; squares start at the crayons' green; a shelf map can be used again.
// Practical: the goal and the tour come from the page's own files; every number about many maps
// comes from claims.js, worked out by training maps 1 to 200 with the toy's code, as the page does.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { BOX, DEFAULTS, START, ORDER_CHOICES, TWIST_MIN, GREEN } from "./world.js";
import { PULL, FINE } from "./som.js";
import { atDefaults, hurried20, hurried10, startSmall } from "./claims.js";

// Until registry.js lists this toy's minutes, the guide says them itself (the registry wins once it does).
const MINUTES = 12;

export function somGuide(code) {
  const entry = TOYS.find((t) => t.slug === "som");
  const toy = { ...entry, minutes: entry.minutes ?? MINUTES };
  const d = atDefaults(), h20 = hurried20(), h10 = hurried10(), small = startSmall();
  const fewest = Math.min(...d.layouts.map(([, c]) => c)), most = Math.max(...d.layouts.map(([, c]) => c));
  return {
    toy,
    code,
    goal: `Press Train and watch a jumble of colors sort itself into a map where colors that look alike sit side by side. The map is a self-organizing map (Kohonen) of 100 squares (10 by 10), each holding a color; it learns from a box of ${BOX.length} crayons that all have the same green (${GREEN} of 255) and differ in red and blue. The challenge then asks for three finds: twist a map (at least ${TWIST_MIN} of the ${BOX.length} crayons twisted), untwist it (the same map number, no twisted crayons, with dials the learner chose), and two maps with no twisted crayons that are laid out differently.`,
    tutoring: [
      "Ask before telling. \"Which corner do you think orange will land in?\" or \"What do you think happens if the reach shrinks right away?\" works better than an explanation.",
      `The finds check themselves but only for maps the learner made: after moving a dial or pressing New map since the last tour step. If a tick doesn't come, check that.`,
      `For "twist a map", squeezing the ordering time to 10 or 20 steps, or setting the starting reach to 1, works: with ordering 10, ${h10.twistedMaps} of ${h10.n} maps had at least ${TWIST_MIN} twisted crayons; with starting reach 1, ${small.twistedMaps} of ${small.n}.`,
      `For "untwist it", the usual dials (starting reach ${DEFAULTS.start}, ordering ${DEFAULTS.order.toLocaleString("en-US")}) and the same map number do it: with those dials, ${d.tidy} of ${d.n} maps had no twisted crayons. Train doesn't change the map number; New map does.`,
      "For \"two right answers\", New map then Train, a couple of times: the layout (which corner orange and pink land in) changes with the map number.",
      "Use their words: square, crayon, best match, pull, reach, twisted crayon, map number. The textbook words are unit (weight vector), input, best-matching unit, learning rate, neighborhood radius, topographic error, random seed.",
      "Learners are often outside computer science. Keep the math optional; the net view (Fig. 2) shows a twist as a fold.",
    ],
    steps: STEPS,
    world: `A 10 by 10 map of squares, each holding a color [red, green, blue] from 0 to 1. Each starts with random red and blue and the crayons' green. The squares never move; their colors change. The crayon box: ${BOX.length} crayons, green fixed at ${GREEN} of 255, red and blue drawn at random (seed 7). Each step draws one crayon at random and puts it back. A map number (the seed) fixes the random start and the order of the draws; changing a dial replays the same map number from its start.

Controls: Train (animates the whole run; Pause and Keep going), Step (one crayon), New map (the next map number), Starting reach (${START.min} to ${START.max} squares, default ${DEFAULTS.start}), Ordering time (${ORDER_CHOICES.join(", ")} steps, default ${DEFAULTS.order}), Names on the squares, Show twists, a Squares/Net switch on narrow screens, and a shelf of the last six finished maps (each with a "Map no. N again" button that reloads that map number with the current dials). Tapping a square (or arrow keys on the map) reads its color as numbers and how many crayons call it home.

The schedule: during the ordering time the reach shrinks in a straight line from the starting reach to 1 square and the pull fades from ${PULL[0]} to ${PULL[1]}; then ${FINE} steps of fine-tuning with reach 1 and the pull fading to ${PULL[2]}.`,
    glow: "Fig. 1 is the map as squares (a table; each square's name is its text). The orange box marks the last crayon's best match and the dashed circle the reach: the best match closes the pull's share of its own color gap to the crayon, a square on the circle about 0.61 times that share of its own gap (so it can travel farther, if it started farther away). When the map is still, a dark line joins each twisted crayon's best square to its runner-up. A line can stand for several crayons; the counter gives the total. Fig. 2 draws each square as a knot at its red (across) and blue (up) amounts (all squares and crayons share the same green, so nothing is hidden), tied to its grid neighbors, over the crayons; twisted crayons get a ring. Fig. 3 is the schedule. Siggy's face turns puzzled at a twisted map and bleps at a new find.",
    science: [
      "Best match: c = argmin_i ‖x − m_i‖. Update: m_i ← m_i + α(t) exp(−d²/2σ(t)²)(x − m_i), d the grid distance from i to c (Kohonen 1990's form; Kohonen 1982 used the largest inner product with re-normalized weights).",
      "A twisted crayon: its best and second-best squares don't touch (any of the 8 surrounding squares counts as touching). Zero twisted crayons is one useful check, not a proof of a sorted map: it doesn't test every pair of neighboring squares. The share of twisted crayons is a version of the topographic error (Kiviluoto 1996); the SOM Toolbox counts only edge-sharing squares on a rectangular grid (its default grid is hexagonal). " + `With the edge-only rule, half the default maps here had ${d.edgeOnlyHalf} or more of ${BOX.length}; with corners counted, all had 0.`,
      `Measured on maps 1–${d.n}: usual dials, ${d.tidy}/${d.n} with no twisted crayons; ordering 20 steps, ${h20.tidy}/${h20.n} (mean ${h20.mean.toFixed(1)} twisted); ordering 10, ${h10.tidy}/${h10.n} (mean ${h10.mean.toFixed(1)}); starting reach 1, ${small.tidy}/${small.n} (mean ${small.mean.toFixed(1)}).`,
      `A square has eight turnings and flippings; Kohonen (1982) saw his maps come out in "eight equally probable symmetrical alternatives".` + ` Here, all ${d.layouts.length} layouts appeared among ${d.n} default maps, each ${fewest} to ${most} times; the layout is read from which way red and blue grow, so a corner square itself may hold a nearby color.`,
      "Kohonen (1990): start the neighborhood wide and shrink it; \"If the neighborhood is too small to start with, the map will not be ordered globally\". Erwin, Obermayer & Schulten (1992) proved for a 1D chain that the basic SOM is not gradient descent on a single energy function, and that a Gaussian neighborhood above a threshold width has no metastable states.",
      "History: Kohonen found the process in early 1981 (2nd Scandinavian Conference on Image Analysis); the journal paper is Biological Cybernetics, January 1982. Competitive learning and topographic self-organization came earlier (von der Malsburg 1973; Willshaw & von der Malsburg 1976; Amari 1980). Don't say Kohonen invented competitive learning.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.6 Competitive Learning; §12.6.2 Kohonen Self-Organizing Map).",
      "Kohonen 1982, Biological Cybernetics 43:59–69, doi:10.1007/BF00337288.",
      "Kohonen 1990, Proceedings of the IEEE 78(9):1464–1480, doi:10.1109/5.58325.",
      "Kohonen 2013, Neural Networks 37:52–65, doi:10.1016/j.neunet.2012.09.018.",
      "Kiviluoto 1996, Proc. ICNN'96 vol. 1:294–299, doi:10.1109/ICNN.1996.548907.",
      "Erwin, Obermayer & Schulten 1992, Biological Cybernetics 67:35–45, doi:10.1007/BF00201800, and 67:47–55, doi:10.1007/BF00201801.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.6-3.4-facts.md",
    ],
  };
}
