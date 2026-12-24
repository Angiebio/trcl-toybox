// guide.js · Toy 4.7's briefing for a learner's AI helper, served as /newton/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/newton-gemini/): the sketch is a bowl, a pass or a dome; the field notes read
//   without a doubled "a walk"; saddle-free on the middle line, damped Newton, the symmetric half of
//   the table; notes count with saddle-free off.
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HILLS, GD_RATE, RULES, NOTES, SIZES, cost } from "./world.js";
import { search } from "./search.js";
import { big, bytes } from "./format.js";

export function newtonGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "newton") };
  const f = search();
  const word = (w) => (w.status === "arrived" ? `home in ${w.arrivedAt}` : w.status === "flew" ? `flies off at step ${w.steps}` : w.stopped ? `stops at (${w.at.map((v) => v.toFixed(2)).join(", ")}), the pass` : w.status);
  return {
    toy,
    code,
    goal: `Two walkers start from the same spot: Siggy, a cartoon black kitten, uses Newton's method (she reads the slope and the curve of the ground, the Hessian, sketches the shape of the ground near her, a bowl, a pass or a dome, and jumps to its flat point, with no learning rate), and GD uses plain gradient descent (slope only, with a good fixed learning rate per hill). The learner collects four field notes, each from a start she taps with the saddle-free switch off: Newton reaching the cushion in one step on a true bowl (the kittens' line-fit hill from Toy 2.3); Newton overshooting off the map on a soft valley where the ground barely curves far out; Newton stopping on the pass (a saddle point) of a double dip while GD reaches a dip; and the curvature dial set to a model size whose curvature table won't fit on a one-terabyte drive.`,
    tutoring: [
      "Ask before telling: \"What do you think Newton will do where the ground curves like a dome?\" works better than the answer.",
      "The key idea: gradient descent uses the slope and a learning rate; Newton's method also uses the curve to sketch the ground near where it stands (a bowl where the ground curves up every way, a pass or a dome where it curves down somewhere), and jumps to the sketch's flat point. Where the curve is the same everywhere (the kittens' line-fit hill), the sketch is exact and one step lands on the bottom; where the curve changes, the sketch can mislead. The curve does tell a bottom from a pass; Newton's jumping rule just doesn't check. Steps here are counted, not work: a Newton step costs much more.",
      `Hints if stuck: on the kittens' bowl any start works (${f.bowl.leaps} of ${f.bowl.starts} starts we tried land in one step). On the double dip, start a little above or below the middle line (setting 2 around ±0.25), not exactly on it: on the middle line the downhill direction points at the pass, so GD ends there too and the note won't tick. On the soft valley, start farther than about ${f.soft.line.toFixed(2)} from the middle in either setting. On the dial, 500,000 settings fill exactly one terabyte; a million is the first stop past it.`,
      "Watch for 'Newton always goes downhill' and 'Newton finds the minimum'. Newton finds a point where the slope is zero: a bottom, a pass (saddle) or a peak. Goodfellow et al.: 'Without appropriate modification, it can jump to a saddle point.'",
      "Watch for 'big networks can't use curvature at all'. They can't afford the full curvature table (d² numbers, about d³ work to solve), but there are cheap ways to use pieces of it: a Hessian-vector product costs about as much as one gradient (Pearlmutter 1994), which powers Hessian-free optimization and other approximations (Aggarwal §4.7).",
      "The saddle-free switch is Dauphin et al.'s idea (2014): use the absolute values of the curvatures. It divides each main direction's slope by |λ|, so its step points downhill, but a long leap can still land higher (near the band's edges, where the ground barely curves). From anywhere exactly on the middle line (setting 2 = 0) its first leap lands on the pass (the slope has no up-or-down part there), and on the pass there's no slope to push it off. Dauphin et al. used damping in practice.",
      `Plain Newton has no learning rate, but practical versions damp the leap: Goodfellow §8.6.1 adds a constant α along the Hessian's diagonal (Levenberg–Marquardt). With α = ${f.damped.alpha}, damped Newton gets home on the soft valley from the paw print in ${f.damped.soft.arrivedAt} leaps.`,
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS.map((s) => (s.after ? { ...s, say: `${s.say} (After the walk:) ${s.after}` } : s)),
    world: `Three hills. Each spot on a map is one pair of settings; the height is the ouch (the loss).
${HILLS.map((h) => `- ${h.name}: ${h.about} Paw print (${h.start.map((v) => +v.toFixed(2)).join(", ")}); GD's learning rate there: ${GD_RATE[h.key]}.`).join("\n")}

From each paw print (search.js):
${HILLS.map((h) => `- ${h.name}: Newton ${word(f.paw[h.key].newton)}; GD ${word(f.paw[h.key].gd)}; saddle-free Newton ${word(f.paw[h.key].saddleFree)}.`).join("\n")}

Across starts: on the kittens' bowl Newton lands in one step from all ${f.bowl.starts} starts tried. On the soft valley Newton heads home exactly when both |x| and |y| are below ${f.soft.line.toFixed(4)} (where sinh(2x) = 4x; checked on ${f.soft.matches} of ${f.soft.starts} starts), and GD gets home from all ${f.soft.gdHome}. On the double dip, from ${f.dip.inner} starts in the middle of the dome band (|y| ≤ 0.35, y ≠ 0) Newton stops on the pass every time and GD reaches a dip every time; from ${f.dip.outside} starts outside the band (|y| > 0.6) Newton reaches a dip every time; saddle-free Newton reaches a dip from ${f.dip.innerFixed} of the ${f.dip.inner} band starts and leaps off from the rest. A walk counts as stopped when its last step is shorter than ${RULES.stuck}.

The dial (4 bytes per number): ${SIZES.map((d) => { const c = cost(d); return `${big(d)} settings: curve ${big(c.curve)} numbers, ${bytes(c.bytes)}, roughly ${big(c.work).replace(/^about /, "")} multiplications`; }).join("; ")}. The first size whose curve exceeds 1 TB: ${big(f.firstTooBig)}. The table is symmetric, so storing only its upper half (d(d + 1)/2 numbers) is possible, but at a million settings that's still ${bytes(cost(1e6).halfBytes)}.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says.replace(/\.$/, "")})`).join("; ")}.`,
    glow: "The map: purple contour lines are levels of the ouch; the orange ring is the cushion; the paw print is the start. Siggy's face is Newton (blep at home, amazed when she flies off, puzzled when she stops on the pass); the lettered GD token and its dashed trail are plain gradient descent. Before a walk the GD token waits beside Siggy (display only; both start on the paw print). On the double dip a green-shaded band marks where, along setting 2 (up and down the map), the ground curves down like a dome (12y² − 4 < 0). Fig. 2 slices the hill along Newton's leap: the real ouch (solid purple) and Newton's sketch from the slope and curve where she stood, sliced the same way (dashed green); the ring is where the leap lands, the sketch's flat point. Its words name the sketch's shape: in the band the sketch is a pass, which can slice as an arch (from the paw print) or as an upright curve (from many other band starts).",
    science: [
      "Newton's step: w ← w − H⁻¹∇L, with H the Hessian (the curve). 'When f is a positive definite quadratic function, Newton's method consists of applying equation 4.12 once to jump to the minimum of the function directly' (Goodfellow et al. §4.3.1). For least squares that's the normal equations' answer.",
      "Newton solves for a point where the slope is zero, so 'Without appropriate modification, it can jump to a saddle point' and 'unmodified Newton's method' is attracted to maxima too (Goodfellow §8.2.3). Dauphin et al. (2014): if an eigenvalue is negative, 'the Newton step moves along the eigenvector in a direction opposite to the gradient descent step'.",
      "Dauphin, Pascanu, Gulcehre, Cho, Ganguli & Bengio (NeurIPS 2014) 'argue' that in high dimensions saddle points, not local minima, are the main obstacle, from random-function theory and measurements on small networks (10×10 downsampled MNIST and CIFAR-10); their saddle-free Newton uses |H| and is 'intractable' in full, so they work in a small Krylov subspace.",
      "Cost: 'Newton's method would require the inversion of a k × k matrix—with computational complexity of O(k³)... only networks with a very small number of parameters can be practically trained via Newton's method' (Goodfellow §8.6.1). A million parameters means 10¹² curvature numbers, 4 TB at 4 bytes each.",
      "Ways around the cost: Hessian-vector products cost about one gradient (Pearlmutter 1994); Hessian-free / truncated Newton with conjugate gradient (Martens 2010); quasi-Newton BFGS and L-BFGS (Aggarwal §4.7.2); K-FAC (Martens & Grosse 2015). Second-order methods also need much bigger mini-batches, because multiplying by H⁻¹ amplifies noise (Goodfellow §8.1.3).",
      "History (Ypma 1995): Newton (1669, polynomials, algebraic, published 1711), Raphson (1690, iterative), Simpson (1740, calculus form, systems of two equations; 1737, a maximum found by setting the gradient to zero). Ypma suggests 'Newton–Raphson–Simpson'.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.6 the Newton method, §4.6.1 the quadratic bowl, §4.6.2 a non-quadratic function, §4.6.3 the saddle-point problem, §4.7 fast approximations).",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §4.3.1, §8.2.3 and §8.6.1, https://www.deeplearningbook.org/contents/optimization.html",
      "Dauphin et al., Identifying and attacking the saddle point problem in high-dimensional non-convex optimization, NeurIPS 2014, arXiv:1406.2572.",
      "Pearlmutter, Fast Exact Multiplication by the Hessian, Neural Computation 6(1):147–160 (1994), doi:10.1162/neco.1994.6.1.147.",
      "Martens, Deep learning via Hessian-free optimization, ICML 2010.",
      "Ypma, Historical Development of the Newton–Raphson Method, SIAM Review 37(4):531–551 (1995), doi:10.1137/1037125.",
      "Brown et al., Language Models are Few-Shot Learners, NeurIPS 2020, arXiv:2005.14165 (GPT-3's 175 billion parameters).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.3-4.6-4.7-facts.md",
    ],
  };
}
