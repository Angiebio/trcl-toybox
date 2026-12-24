// guide.js · toy 1.4's briefing for a learner's AI helper, served as /activations/agents.md.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: the outside reviews' corrections, reviews/activations-v1/)
// Practical: everything here is read from the toy's own files (shapes.js computes the flat spots
// and slopes from activations.js) or checked by tests/activations.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { ACTS, NEVER, RANGE, FLAT, LEAK, act, profile, describeSpots, describeSteepest } from "./shapes.js";

export function activationsGuide(code) {
  const entry = TOYS.find((t) => t.slug === "activations");
  if (!entry) throw new Error("WIRING FAILURE: no activations entry in registry.js");
  const toy = { minutes: 8, ...entry }; // the registry's minutes win once it has them
  const row = (a) => { const p = profile(a.key); return `| ${a.name} | ${a.range} | ${describeSteepest(p)} | ${describeSpots(p.spots)} |`; };
  return {
    toy,
    code,
    goal: `Six of seven activation functions (step, sign, sigmoid, tanh, hard tanh, ReLU, leaky ReLU) have a flat spot, where the slope is under ${FLAT}: find one on each by dragging the input along a graph, and catch the one that never goes flat (${NEVER.map((k) => act(k).name).join(", ")}) with the "This one never goes flat" button under the graph. Along the way they compare the shapes' ranges and slopes.`,
    tutoring: [
      "Ask before telling. \"What happens to the slope if you drag further out?\" works better than the answer.",
      `Don't name the shape that never goes flat unless they ask outright. If they're stuck, ask what the slope of each shape is below zero.`,
      "A find counts only when the learner moves the marker or picks the shape themselves, in the hunt step (the tour's last) or free play; earlier exploring is practice. Switching shapes while parked far out (say at 5) finds several at once: that's a real insight, not a cheat. The specimen label keeps each shape's flat spot hidden until it's found.",
      "If they press \"never goes flat\" on the wrong shape, Siggy says it does go flat somewhere and gives a nudge (further out, or the other side of zero).",
      "Use their words first: total, shape, answer, slope, flat spot. The textbook words are pre-activation, activation function, output, derivative and saturation.",
      "After the hunt, a bonus shape appears: the straight line (no activation). It never goes flat, but stacked straight lines stay straight, which is why networks need a bend (Toy 1.8).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `The graph runs from z = ${RANGE.min} to ${RANGE.max} in steps of ${RANGE.step}. "Flat" means a slope smaller than ${FLAT} in size. Our leaky ReLU leaks with slope ${LEAK} below zero (the 2013 paper used 0.01). Computed from the code:

| Shape | Answers | Steepest slope | Flat (slope under ${FLAT}) |
|---|---|---|---|
${ACTS.map(row).join("\n")}

At a jump (step, sign at 0) or a sharp corner (ReLU and leaky ReLU at 0, hard tanh at ±1) there is no single slope; the toy says so and doesn't count it as flat.`,
    glow: "There's no glowing kitten on this bench: the graph is the stage. The orange marker is the total, the dot is the answer, the green dash is the slope there, shading (optional) marks flat spots, and a small arrow at an edge means the curve keeps going (ReLU has no ceiling).",
    science: [
      "Formulas: step(z) = 1 if z > 0 else 0; sign(z); σ(z) = 1/(1 + e^−z); tanh(z) = 2σ(2z) − 1; hardtanh(z) = max(−1, min(1, z)); ReLU(z) = max(0, z); leaky(z) = z if z > 0 else αz.",
      "Slopes: σ′ = σ(1 − σ), at most 0.25; tanh′ = 1 − tanh², at most 1; ReLU′ is 0 below zero and 1 above; leaky ReLU′ is the leak below and 1 above; hard tanh′ is 1 strictly inside ±1 and 0 outside; step and sign are 0 except at the jump. At a jump (step, sign at 0) or corner (ReLU and leaky ReLU at 0, hard tanh at ±1) the slope is undefined (the code returns null). sign(0) = 0 in this code (Math.sign).",
      "Gradient descent learns from slopes. Deep inside a network, a nearly flat activation weakens the learning signal passing back through it, and an exactly flat one passes back nothing along that path for that example (other paths can still learn). Step/sign can't be trained this way (the perceptron has its own rule); saturated sigmoid/tanh units can make learning crawl (vanishing gradients); a ReLU whose total is negative for every example gets no signal to its own weights and can stay stuck (dying ReLU), though changes elsewhere can revive it. At a sigmoid output trained with cross-entropy, the loss's slope does not vanish (Toy 1.6).",
      "Leaky ReLU (Maas, Hannun & Ng 2013) used slope 0.01 and found it performed about the same as ReLU (word error rate 23.7 vs 23.6 per 100 words). Library defaults differ (PyTorch's LeakyReLU layer 0.01, Keras's LeakyReLU layer 0.3, as of Dec 2026). PReLU (He et al. 2015) learns the slope.",
      "Hard tanh: Collobert et al. 2011, 'slightly cheaper to compute (compared to the exact hyperbolic tangent), while leaving the generalization performance unchanged'.",
      "Without a nonlinearity, stacked layers collapse into one linear map (Aggarwal §1.5).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.3.1 choice of activation, §1.5 nonlinearity, §2.4.1 derivatives, §4.4.1–4.4.2.1 activation choice, dying neurons, leaky ReLU).",
      "Maas, Hannun & Ng 2013, https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf",
      "He, Zhang, Ren & Sun 2015 (PReLU), doi:10.1109/ICCV.2015.123.",
      "Collobert et al. 2011, JMLR 12:2493–2537, https://jmlr.org/papers/v12/collobert11a.html",
      "Krizhevsky, Sutskever & Hinton 2012 (AlexNet; ReLU vs tanh).",
      "Lu, Shin, Su & Karniadakis 2020 (dying ReLU), doi:10.4208/cicp.OA-2020-0165.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.4-1.5-1.6-facts.md",
    ],
  };
}
