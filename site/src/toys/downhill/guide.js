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
    goal: `Help Siggy, a cartoon black kitten, walk down a foggy hill to her cushion at the bottom in ${RULES.steps} steps or fewer, by choosing her learning rate: how strongly she follows the slope (a multiplier; each step goes straight downhill, with length = learning rate × steepness). The hill is the "ouch" (mean squared error) of a straight line fitted to her litter's weekly weigh-ins; each spot on the map is one line. Along the way the learner meets gradient descent and finds that a learning rate can be too small (a crawl), big enough to bounce across the valley but settle, too big (the bounces grow and she flies off), or just right.`,
    tutoring: [
      "Ask before telling: \"What do you think happens if she takes bigger steps?\" works better than the answer.",
      `Don't give away the winning learning rates unless asked outright. From the paw print, ${f.right.length} of the ${STEP_SIZES.length} slider settings get her to the cushion in ${RULES.steps} steps or fewer (${f.right.join(", ")}).`,
      `If they're stuck: a rate that zigzags a little is fine. From the paw print anything above ${r(f.flyOff)} flies off, and very small rates take dozens of steps.`,
      "The four field notes (tiny steps, zigzag, flew off, just right) only count for walks that start at the paw print with a learning rate the learner picked, and they take different walks (a fly-off and just right can't happen together). That's deliberate: change one thing at a time.",
      "Watch for the common mix-up: the learning rate is not the step's length. The step goes straight downhill and its length is learning rate × steepness, so strides shrink near the bottom even with the rate fixed.",
      "Use their words first: slope, how strongly she follows it, ouch, typical miss. Bring in gradient, learning rate, loss and mean squared error when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

Four kittens (${KITTENS.map((k) => k.name).join(", ")}) weighed at ${AGES[0]} to ${AGES[AGES.length - 1]} weeks old, 36 weigh-ins. A guess is a line: grams = base + gain × (weeks − 8). The map's two axes are the line's two parameters: base (its weight at 8 weeks, in grams; like a neuron's bias) and gain (grams per week; like a weight). In hill.js, x is weeks − 8. Age is counted from 8 weeks, the litter's average age, which makes the hill a tidy oval (Toy 2.6 shows why).

- The paw print, her first guess: a flat line at ${PAW[0]} g (base ${PAW[0]}, gain ${PAW[1]}).
- The best line: ${r(HILL.best[0], 1)} g at 8 weeks, gaining ${r(HILL.best[1], 1)} g a week (it meets birth at ${r(best[0], 1)} g). Its typical miss (root mean squared error) is ${r(Math.sqrt(HILL.floor), 1)} g.
- The cushion: every line whose typical miss is ${CUSHION_MISS} g or less.
- Learning rates on the slider: ${STEP_SIZES.join(", ")}.
- The hill curves ${r(f.stretch, 2)} times more sharply across the valley (gain) than along it (base). Three thresholds: below ${r(f.zigzag, 3)} (1/λmax) she never crosses the valley floor; from ${r(f.zigzag, 3)} to ${r(f.flyOff)} she crosses it every step but the crossings shrink, so she settles (at exactly ${r(f.flyOff)} she bounces forever); above ${r(f.flyOff)} (2/λmax) the crossings grow. Her first step or two above the limit can still lower the miss (progress along the valley) before the bounces take over. Below the limit a walk may briefly leave the map from a far start and come back; at or above it, leaving the map is flying off.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.

What every learning rate does from the paw print (search.js):

| Learning rate | What happens |
|---|---|
${f.walks.map((w) => `| ${w.size} | ${w.status === "arrived" ? `cushion in ${w.arrivedAt} steps${w.turns ? `, ${w.turns} turn${w.turns > 1 ? "s" : ""} back` : ""}` : w.status === "flew" ? `flies off the map after ${w.steps} steps` : `still walking after ${w.steps} steps${w.turns ? " (bouncing across the valley)" : ""}`} |`).join("\n")}`,
    glow: "The map: purple contour lines are levels of the ouch; the dashed orange ring is the cushion; the paw print is where the walk began; Siggy's face is where she is now (blep at the cushion, amazed when she flies off); the purple trail is her path; the green arrow is the step she's about to take; a faint dashed trail is the previous walk. Fog hides the hill except where she's walked. The growth chart shows the line for her current spot, with grey misses to each weigh-in. The cross-section shows the hill along her next step's direction and where the step lands.",
    science: [
      "Gradient descent: w ← w − η∇L. The gradient ∇L points uphill fastest; the negative gradient points downhill fastest (Goodfellow, Bengio & Courville, Deep Learning, §4.3).",
      "For this line fit, L(base, gain) = mean of (base + gain·x − y)², with x = weeks − 8. ∂L/∂base = 2·mean(miss), ∂L/∂gain = 2·mean(miss·x).",
      `The loss is a quadratic bowl with constant curvature (Hessian) [[2, 0], [0, ${r(HILL.hess[1][1], 3)}]], eigenvalues 2 and ${r(HILL.hess[1][1], 3)}. Fixed-rate gradient descent converges from every start if and only if 0 < η < 2/λmax = ${r(f.flyOff)}; it overshoots the steep direction (crosses the valley floor) when η > 1/λmax = ${r(f.zigzag, 3)} (LeCun et al. 1998, §5.1). The page's Fig. 3 ('past this slice's lowest point') is overshooting along the step's own line, a third, different notion.`,
      "The best single fixed rate for a quadratic bowl is 2/(λmin + λmax); at that rate each step multiplies the slowest part of the error by (κ − 1)/(κ + 1), κ = λmax/λmin (Goh 2017). LeCun's 'optimal' 1/λmax is a different sense of best.",
      "A straight line has two parameters, so its whole hill can be drawn (and least squares has a closed-form answer); real networks have far too many parameters to map, which is why training feels the local slope (backpropagation computes it) and steps.",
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
