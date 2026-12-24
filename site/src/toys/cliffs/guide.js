// guide.js · Toy 4.3's briefing for a learner's AI helper, served as /cliffs/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HILL, PAW, RATES, LEASHES, RULES, NOTES, leashText } from "./world.js";
import { search } from "./search.js";

export function cliffsGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say ten minutes
  const toy = { minutes: 10, ...TOYS.find((t) => t.slug === "cliffs") };
  const f = search();
  const r = (n, d = 2) => n.toFixed(d);
  const outcome = (w) => (w.status === "arrived" ? `home in ${w.arrivedAt}` : w.status === "flew" ? `flung off at step ${w.steps}` : `still walking at ${w.steps}`);
  return {
    toy,
    code,
    goal: `Get Siggy, a cartoon black kitten, from the paw print on a high plateau, down past a cliff, to her cushion in the valley in ${RULES.steps} steps or fewer, by choosing two things: her learning rate (how strongly she follows the slope; each step goes straight downhill with length learning rate × steepness) and a leash (gradient clipping by norm: if the slope is steeper than the leash, it's shrunk to the leash's length with its direction kept, so no step can be longer than learning rate × leash). The cliff's face is about ${Math.round(f.ratio)} times steeper than the plateau, so an ordinary learning rate makes one step on the face enormous and she's flung off the map.`,
    tutoring: [
      "Ask before telling: \"What do you think a step on the cliff's face will look like?\" works better than the answer.",
      `Don't give away the winning settings unless asked outright. From the paw print, ${f.right.length} of the ${RATES.length * LEASHES.length} combinations get her home in ${RULES.steps} steps or fewer (${f.right.map((w) => `${w.rate} with leash ${w.max}`).join("; ")}). No learning rate does it without a leash.`,
      `If they're stuck: without a leash, learning rates up to ${f.homeNoLeash.at(-1)} tiptoe home (the fastest takes ${f.bestNoLeash.arrivedAt} steps) and ${f.flewNoLeash[0]} and up are flung off. A leash shorter than the plateau's steepness (about ${r(f.plateau)}) cuts every step on the plateau too.`,
      "The four field notes (flung off, tiptoe, short leash, home in 8) only count for walks from the paw print with settings the learner picked, and they take different walks. That's deliberate: change one thing at a time.",
      "Watch for two mix-ups. She isn't falling off the cliff: her step is learning rate × steepness, and the face is very steep. And the learning rate is a multiplier, not the step's length; the leash is what caps the length.",
      "The leash keeps the slope's direction and only shortens it (that's clipping by norm). Clipping each setting separately (by value) can change the direction; this toy doesn't do that.",
      "Use their words first: steepness, leash, learning rate. Bring in gradient, norm and gradient clipping when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${HILL.about} Each spot on the map is one pair of settings (setting 1, setting 2), like a tiny network's two weights.

- Across the cliff the ouch is a gentle bowl (curvature 0.3) around the cushion plus a smooth drop of height 30 over a width of 1 (a smoothstep, 3z² − 2z³), so the face's steepest slope is 45 and the plateau's is about 1 to 2. Along the cliff it's a gentle bowl (curvature 0.08). The cliff runs at a 15° slant. The window is −5 to 5 both ways.
- The paw print is at (${PAW.join(", ")}) on the plateau, where the steepness is ${r(f.plateau)}. The cushion is every spot whose ouch is ${HILL.ring} or less, around (${HILL.goal.map((v) => r(v)).join(", ")}).
- Steepest ground on the map: about ${r(f.face, 1)} (on the face), ${r(f.ratio, 1)} times the paw print's.
- Learning rates on the slider: ${RATES.join(", ")}. Leashes: ${LEASHES.map(leashText).join(", ")} (off means no leash).
- Flying off means leaving the map's window.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.

Every learning rate with no leash, from the paw print (search.js):

| Learning rate | No leash |
|---|---|
${f.noLeash.map((w) => `| ${w.rate} | ${outcome(w)} |`).join("\n")}

With a leash: ${f.walks.filter((w) => w.max && w.status === "flew").length} of the leashed walks are still flung off (long leashes); the rest get home or tire. The fewest steps of all: ${f.fewest.arrivedAt} (learning rate ${f.fewest.rate}, leash ${f.fewest.max}).`,
    glow: "The map: purple contour lines are levels of the ouch, crowded together where the cliff is; the dashed orange ring is the cushion; the paw print is where the walk began; Siggy's face is where she is now (blep at the cushion, amazed when she's flung off); the purple trail is her path, and a faint dashed trail is the walk before. The green arrow is her next step. When the leash is about to cut, a dashed orange arrow shows the step the slope wanted, pointing the same way but longer. A dotted orange circle around her is the leash's reach (learning rate × leash). Fig. 2 plots the steepness under every step on a ten-times scale, with the leash as a dashed line and the steps it cut as orange dots.",
    science: [
      "Gradient descent: w ← w − η∇L, so each step's length is η × |∇L|. Where |∇L| is huge (a cliff), so is the step.",
      "Gradient clipping by norm (Pascanu, Mikolov & Bengio 2013, Algorithm 1): if ‖g‖ ≥ threshold, g ← threshold·g/‖g‖. It keeps the direction (one positive scale factor for the whole vector); Goodfellow et al. §10.11.1 note it guarantees 'each step is still in the gradient direction'. Clipping each component by value (Mikolov 2012) changes the direction but stays a descent direction, and experiments suggest both work similarly.",
      "Goodfellow et al. §8.2.4: on the face of an extremely steep cliff 'the gradient update step can move the parameters extremely far, usually jumping off the cliff structure altogether'; 'the gradient specifies not the optimal step size, but only the optimal direction within an infinitesimal region'. The cliff 'can be dangerous whether we approach it from above or from below'. This toy approaches from above; Pascanu et al.'s Fig. 6 and Goodfellow's Fig. 10.17 show the walk hitting the wall from below.",
      "Where cliffs come from: multiplying many factors together, especially in recurrent networks, where the same weight is applied at every time step (Goodfellow §8.2.4). Pascanu et al. hypothesized that when gradients explode the curvature does too, making a wall in the error surface; they call it a hypothesis with 'indirect empirical evidence', and their analysis is about recurrent networks. The page's science section draws their one-neuron loop, x ← w·σ(x) + b fifty times, error (σ(x₅₀) − 0.7)², rebuilt from their equation (8).",
      "Choosing the threshold: Pascanu et al. (ICML version) suggest looking at the average gradient norm; 'values from half to ten times this average can still yield convergence'. They used a threshold of 1. GPT-3 (Brown et al. 2020, Appendix B) clipped the global gradient norm at 1.0.",
      "Why a leash beats tiptoeing here: a fixed learning rate small enough for the steepest ground is too small everywhere else. Zhang, He, Sra & Jadbabaie (ICLR 2020) prove clipped gradient descent can converge arbitrarily faster than fixed-step gradient descent when the hill's curvature grows with its slope.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.3.2 vanishing and exploding gradients, §4.3.3 cliffs and valleys, §4.5.6 gradient clipping).",
      "Pascanu, Mikolov & Bengio, On the difficulty of training recurrent neural networks, ICML 2013, PMLR 28(3):1310–1318, https://proceedings.mlr.press/v28/pascanu13.html (arXiv:1211.5063).",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.2.4 and §10.11.1, https://www.deeplearningbook.org/contents/optimization.html and https://www.deeplearningbook.org/contents/rnn.html",
      "Mikolov, Statistical Language Models Based on Neural Networks, PhD thesis, Brno University of Technology, 2012, §3.3.2, http://www.fit.vutbr.cz/~imikolov/rnnlm/thesis.pdf",
      "Zhang, He, Sra & Jadbabaie, Why Gradient Clipping Accelerates Training, ICLR 2020, arXiv:1905.11881.",
      "Brown et al., Language Models are Few-Shot Learners, NeurIPS 2020, arXiv:2005.14165, Appendix B.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.3-4.6-4.7-facts.md",
    ],
  };
}
