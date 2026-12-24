// guide.js · Toy 2.3's briefing for a learner's AI helper, served as /downhill/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HILL, PAW, STEP_SIZES, RULES, NOTES } from "./world.js";
import { search } from "./search.js";
import { CUSHION_MISS, GROUNDING, KITTENS, AGES } from "../litter.js";
import { unwrite } from "../../widgets/landscape/measure.js";

export function downhillGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say ten minutes
  const toy = { minutes: 10, ...TOYS.find((t) => t.slug === "downhill") };
  const f = search();
  const best = unwrite(HILL.best, HILL.ruler);
  const r = (n, d = 2) => n.toFixed(d);
  return {
    toy,
    code,
    goal: `Help Siggy, a cartoon black kitten, walk down a foggy hill to her cushion at the bottom in ${RULES.steps} steps or fewer, by choosing her step size (the learning rate). The hill is the "ouch" (mean squared error) of a straight line fitted to her litter's weekly weights; each spot on the map is one line. Along the way the learner meets gradient descent and finds that a step can be too small (a crawl), too big (a zigzag or a fly-off), or just right.`,
    tutoring: [
      "Ask before telling: \"What do you think happens if she takes bigger steps?\" works better than the answer.",
      `Don't give away the winning step sizes unless asked outright. From the paw print, ${f.right.length} of the ${STEP_SIZES.length} slider settings get her to the cushion in ${RULES.steps} steps or fewer (${f.right.join(", ")}).`,
      `If they're stuck: a step size that zigzags a little is fine. Anything above ${r(f.flyOff)} flies off, and very small ones take dozens of steps.`,
      "The four field notes (tiny steps, zigzag, flew off, just right) only count for walks that start at the paw print with a step size the learner picked. That's deliberate: change one thing at a time.",
      "Use their words first: slope, step size, ouch, typical miss. Bring in gradient, learning rate, loss and mean squared error when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

Four kittens (${KITTENS.map((k) => k.name).join(", ")}) weighed at ${AGES[0]} to ${AGES[AGES.length - 1]} weeks old, 36 weigh-ins. A guess is a line: grams = base + gain × (weeks − 8). The map's two axes are the two weights: base (the line's weight at 8 weeks, in grams) and gain (grams per week). Age is counted from 8 weeks, the litter's average age, which makes the hill a tidy oval (Toy 2.6 shows why).

- The paw print, her first guess: a flat line at ${PAW[0]} g (base ${PAW[0]}, gain ${PAW[1]}).
- The best line: ${r(HILL.best[0], 1)} g at 8 weeks, gaining ${r(HILL.best[1], 1)} g a week (it meets birth at ${r(best[0], 1)} g). Its typical miss (root mean squared error) is ${r(Math.sqrt(HILL.floor), 1)} g.
- The cushion: every line whose typical miss is ${CUSHION_MISS} g or less.
- Step sizes on the slider: ${STEP_SIZES.join(", ")}.
- The hill curves ${r(f.stretch, 2)} times more sharply across the valley (gain) than along it (base). Fly-off line: ${r(f.flyOff)} (2 ÷ the steepest curvature). Overshooting starts above ${r(f.zigzag, 3)}.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.

What every step size does from the paw print (search.js):

| Step size | What happens |
|---|---|
${f.walks.map((w) => `| ${w.size} | ${w.status === "arrived" ? `cushion in ${w.arrivedAt} steps${w.turns ? `, ${w.turns} turn${w.turns > 1 ? "s" : ""} back` : ""}` : w.status === "flew" ? `flies off the map after ${w.steps} steps` : `still walking after ${w.steps} steps${w.turns ? " (bouncing across the valley)" : ""}`} |`).join("\n")}`,
    glow: "The map: purple contour lines are levels of the ouch; the dashed orange ring is the cushion; the paw print is where the walk began; Siggy's face is where she is now (blep at the cushion, amazed when she flies off); the purple trail is her path; the green arrow is the step she's about to take; a faint dashed trail is the previous walk. Fog hides the hill except where she's walked. The growth chart shows the line for her current spot, with grey misses to each weigh-in. The cross-section shows the hill along her next step's direction and where the step lands.",
    science: [
      "Gradient descent: w ← w − η∇L. The gradient ∇L points uphill fastest; the negative gradient points downhill fastest (Goodfellow, Bengio & Courville, Deep Learning, §4.3).",
      "For this line fit, L(base, gain) = mean of (base + gain·x − y)², with x = weeks − 8. ∂L/∂base = 2·mean(miss), ∂L/∂gain = 2·mean(miss·x).",
      `The loss is a quadratic bowl with constant curvature (Hessian) [[2, 0], [0, ${r(HILL.hess[1][1], 3)}]], eigenvalues 2 and ${r(HILL.hess[1][1], 3)}. Constant-step gradient descent converges if and only if η < 2/λmax = ${r(f.flyOff)}; it overshoots the steep direction when η > 1/λmax = ${r(f.zigzag, 3)} (LeCun et al. 1998, §5.1).`,
      "The best single fixed step for a quadratic bowl is 2/(λmin + λmax), which shrinks the error by (κ − 1)/(κ + 1) per step, κ = λmax/λmin (Goh 2017). LeCun's 'optimal' 1/λmax is a different sense of best.",
      "A straight-line fit scored by squared error has one bottom. Real neural networks' loss surfaces can have many local minima, flat regions and saddle points; gradient descent finds a good low point, not necessarily the lowest (Goodfellow et al. §4.3).",
      "History: Cauchy proposed stepping against the partial derivatives in 1847, to solve the equations for a heavenly body's orbit; he chose each step by a line search or 'small enough', not a fixed learning rate, and never proved it converges (Lemaréchal 2012).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.6 gradient-descent details, §3.2.2 least-squares regression, §4.3.1 the effect of gradient ratios).",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §4.3, https://www.deeplearningbook.org/contents/numerical.html",
      "LeCun, Bottou, Orr & Müller, Efficient BackProp, 1998, doi:10.1007/3-540-49430-8_2.",
      "Goh, Why Momentum Really Works, Distill 2017, doi:10.23915/distill.00006.",
      "Cauchy, Méthode générale pour la résolution des systèmes d'équations simultanées, Comptes rendus 25 (1847): 536–538, https://archive.org/details/comptesrendusheb25acad; Lemaréchal, Cauchy and the gradient method, Documenta Math. Extra Vol. ISMP (2012) 251–254, doi:10.4171/dms/6/27.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.3-2.4-2.6-facts.md",
    ],
  };
}
