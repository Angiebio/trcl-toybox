// guide.js · Toy 6.1's briefing for a learner's AI helper, served as /bumps/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder) (v0.2: the reviews' fixes, as on the page)
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MAPS, MAP_KEYS, WIDTHS, START_WIDTH, LINE_START, CHALLENGE, HEATER, HEATER2, WINDOW } from "./world.js";
import { search } from "./search.js";

export const GOAL = "split Siggy's cozy spots from the chilly ones. First try one straight line; then drag a bump onto the warm spot and see what a straight cut can do.";

export function bumpsGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "bumps") };
  const f = search();
  const c = MAPS.circle;
  const solvedTwo = f.two.solved.filter((r) => r.best === 0).map((r) => r.width);
  return {
    toy,
    code,
    goal: `Siggy, a cartoon black kitten, has a map of the lab floor: cozy spots near a radiator, chilly spots in a ring around them. The learner's goal: ${GOAL} One bump (a Gaussian radial basis function) re-plots every spot by its closeness to the bump; in that "bump space" a straight cut (a perceptron) splits them, and in the room that cut is a circle. Two bumps handle two warm spots; the same idea solves Toy 1.8's XOR. Bumps = hidden layer, straight cut = output layer: a radial basis function network.`,
    tutoring: [
      "Ask before telling: \"Is there any straight line with every chilly spot on one side and every cozy spot on the other?\" works better than the answer.",
      `Don't hand over placements. The warm spots are marked by pictures: the radiator at (${HEATER.join(", ")}) on the cozy circle; the radiator at (${HEATER2.join(", ")}) and the window at (${WINDOW.join(", ")}) on the two-spot map. On the fun map, bumps on the two fun corners work, and so do bumps on the two not-fun corners.`,
      `Try this (three borders): ${CHALLENGE.map((x) => `${x.name}: ${x.says}`).join(" ")} Credit needs the learner's own moves (dragging a bump, changing the width or the bump count, training or dragging the cut) on the map's own spots since its preset; the tour's starting bumps never separate a map.`,
      "Common mix-ups: the output is a score (each closeness times a pull, the weight, plus a mood, the bias); above 0 is cozy, below 0 chilly, exactly 0 counts as a mistake; the cut in bump space and the curved border in the room are both where the score is 0, the same decision seen two ways; the score is a strength, not a probability; closeness is a number from 0 to 1 (about 0.61 at a bump's solid ring, 0.14 at the dashed one), not a distance; with one bump, every spot sits on the bottom edge of Fig. 2 (only one number) and the border is a circle only when the cutoff lies between 0 and 1 (a negative pull puts cozy outside it); width matters (too narrow and far spots all read about 0, so the cut learns very slowly; too wide and the two warm spots' readings blur together); Play moves only the cut, never the bumps; Cover's theorem is a count of separable labelings (a probability only if labels are fair coin tosses), not a promise that more dimensions always separate.",
      "Use their words first: bump, closeness, bump space, cut, width. Bring in radial basis function, Gaussian, centre or prototype, bandwidth, hidden layer, feature space, linear separability and RBF network when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: warmth from a radiator, or the signal strength from a cell tower, fades with distance the same in every direction.",
    ],
    steps: STEPS,
    world: `Three maps, laid out by rule (no randomness), coordinates 0 to 1:
- Cozy circle: ${f.circle.cozy} cozy spots within 0.13 of the radiator and ${f.circle.n - f.circle.cozy} chilly spots in a ring 0.29 to 0.37 away. The best any straight line can do is ${f.circle.n - f.circle.bestLine} of ${f.circle.n} (all chilly): every cozy spot lies inside the chilly spots' outline.
- Two cozy spots: ${f.two.cozy} cozy spots (5 by the radiator, 5 by the window), ${f.two.n - f.two.cozy} chilly ones, one exactly halfway between the two warm spots (so no single circle, i.e. no single bump, can split them; and every cozy spot is inside the chilly spots' outline, which rules out a circle the other way round). With a bump on each warm spot, widths ${solvedTwo.join(", ")} separate them; wider ones don't. The rule of thumb "largest distance between bumps over √(number of bumps)" gives ${f.two.rule.width.toFixed(2)}, too wide here.
- Fun: Toy 1.8's twelve things (wiggle across, noise up): fun means it wiggles or makes noise but not both, exclusive-or (XOR).

The room map (Fig. 1): drag the bump letters A and B (or keyboard G + arrows). Fig. 2: every spot at (closeness to A, closeness to B), closeness = exp(−distance² / (2·width²)); 0 for B when there is no bump B. The cut is a perceptron (Toy 1.2's rule, step 0.5) starting at w = (${LINE_START.w.join(", ")}), b = ${LINE_START.b}, which never separates a map; Play trains it, its knobs drag it. Width stops: ${WIDTHS.join(", ")} (start ${WIDTHS[START_WIDTH]}).

With the bump on the radiator, the cut needs ${f.circle.solved.map((r) => `${r.width}: ${r.rounds === null ? "not finished in 5,000 rounds" : `${r.rounds} rounds`}`).join("; ")}.`,
    glow: "Fig. 1, the room: orange circles cozy (or fun), lilac squares chilly (or not fun); pictures mark the radiator and the window; each bump is a green ring (one width, solid; two widths, dashed) with its letter in a white circle; the purple ink is the border, the wash is orange where the network says cozy and lilac where it says chilly; dashed orange rings mark mistakes. Fig. 2, bump space: the same spots re-plotted; the purple line is the straight cut with two round knobs; Step, Play and Reset train it.",
    science: [
      "Aggarwal 2nd ed. eq. 6.1: hᵢ = exp(−‖X − μᵢ‖² / (2σᵢ²)); the hidden layer takes points 'in which the class structure might not be linearly separable, and transforms them into a new space that is (often) linearly separable'; he grounds this in 'Cover's theorem on separability of patterns'.",
      "Cover (1965), Theorem 1: there are C(N, d) = 2 Σ_{k=0}^{d−1} (N−1 choose k) homogeneously linearly separable dichotomies of N points in general position in d dimensions (proved in different forms by many authors, the proof going back to Schläfli). With random labels, P(2d, d) = ½. His Table I includes the hypersphere case φ(x) = (1, x, ‖x‖²): circles become flat cuts. Four points in the plane: 14 of 16 labelings are line-separable; the other two are XOR.",
      "Broomhead & Lowe (1988, Royal Signals and Radar Establishment, Malvern): RBF interpolation drawn as a layered network, 'learning is equivalent to the solution of a set of linear equations'; they solved XOR exactly with four centres, then tried 'just two radial basis function centers' on the opposite corners (0,0) and (1,1): without an output bias the sum 'does not reproduce the required qualitative details of the exclusive-OR function'; with a bias the surface could be 'floated' to the right level. They solved for weights; this toy's perceptron learns by mistake-driven nudges.",
      "Aggarwal's 1st-edition slides: prototypes 'sampled from data or ... centroids of clusters'; heuristic widths d_max/√m and 2·d_ave; the width can be tuned on validation data. Moody & Darken (1989): 'locally-tuned processing units' with hybrid self-organized and supervised learning. Park & Sandberg (1991): universal approximation with RBF networks.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (Ch. 6, §6.2–6.3).",
      "Broomhead & Lowe, Multivariable functional interpolation and adaptive networks, Complex Systems 2:321–355 (1988), https://www.complex-systems.com/abstracts/v02_i03_a05/",
      "Cover, Geometrical and statistical properties of systems of linear inequalities with applications in pattern recognition, IEEE Trans. Electronic Computers EC-14:326–334 (1965), doi:10.1109/PGEC.1965.264137.",
      "Moody & Darken, Fast learning in networks of locally-tuned processing units, Neural Computation 1:281–294 (1989), doi:10.1162/neco.1989.1.2.281.",
      "Park & Sandberg, Universal approximation using radial-basis-function networks, Neural Computation 3:246–257 (1991), doi:10.1162/neco.1991.3.2.246.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.7-6.1-6.2-facts.md",
    ],
  };
}
