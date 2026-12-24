// guide.js · Toy 4.4's briefing for a learner's AI helper, served as /dying-relu/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/dying-relu-gemini/): added laps green in Fig. 2; guesses below 0 on the graph;
//   prevention first; the knock-out warnings; each zero blame with its own reason.
// Practical: everything here is read from the toy's own files or checked by tests/dying-relu.test.js.

import { TOYS } from "../registry.js";
import { STEPS, SAID } from "./steps.js";
import { LAPS, START, CHALLENGE, RATE, KILL, TRAIN, WARMTH, MAX_NEW, SHAPES, DEAD, wakeZone } from "./world.js";

export function dyingReluGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it),
  // and agentsMd() prints one, so the guide brings its own.
  const toy = { minutes: 10, ...TOYS.find((t) => t.slug === "dying-relu") };
  const p = (q) => `pull w ${q.w}, mood b ${q.b}, Siggy's pull v ${q.v}, Siggy's mood c ${q.c}`;
  return {
    toy,
    code,
    goal: "Knock Siggy's purr helper off its ramp with one giant step, see why more practice can't bring it back, then get it back on the ramp two different ways. The network: a lap's warmth → one ReLU helper (total = w·warmth + b; answer = max(0, total)) → Siggy's purr = v·answer + c, trained by gradient descent on five practice laps. The topic is the dying ReLU: when every example's total is below zero, the unit outputs 0 with slope 0, gets no gradient, and stops learning from those examples; it can come back if its inputs change, and a leaky ReLU keeps a small gradient flowing.",
    tutoring: [
      "Ask before telling. \"Where are the dots on the ramp after that step?\" works better than \"it died\".",
      "Blame (the gradient) is an average of each lap's share. For the helper's pull and mood, each share is multiplied by the helper's slope at that lap's total: 1 on the ramp, 0 on the flat side. For Siggy's pull from the helper, each share is multiplied by the helper's answer, which is 0 on the flat side. So when every lap is on the flat side, those three blames are exactly 0, and training only changes Siggy's own mood: at the usual rate of 0.5 each step closes half the gap to the average purr (0.36). At rates near 2 that mood update oscillates, and above 2 it runs away.",
      "Some laps on the flat side is normal: the trained helper puts the two cold laps there and adds nothing for them; Siggy's guess for them is then just her own mood, which training brings to about 0. Dead means every lap on the flat side.",
      "In practice the usual advice is prevention: gentler learning rates first, or a leaky shape from the start. The toy's extra-warm lap stands in for a deeper network's inputs shifting as other units learn; it isn't a recipe for fixing a real network by making up data.",
      "Why each blame is zero when the helper is dead: the helper's pull and mood get 0 because the slope on the flat side is 0; Siggy's pull from it gets 0 because the helper's answer is 0 (∂L/∂v = avg(miss · answer)). Don't blame the slope for v.",
      "Don't say a dead ReLU can never come back. Here, with the same five laps and plain gradient descent, it can't: nothing moves its totals. A new lap whose total lands on the ramp (the orange band on the purr graph) sends blame again; in deeper networks a unit's inputs are other units' answers, which keep changing. A leaky ReLU sends a trickle of blame even from the flat side.",
      "Leaky ReLU isn't a guaranteed improvement: the 2013 paper that named it (slope 0.01) found it performed about the same as ReLU in a speech recognizer, while training slightly faster. The toy's leak of 0.1 is large so it shows; 0.01 is ten times slower to recover here.",
      `The challenge has three parts. (1) Knock the fresh helper out with one step (plain ReLU): from this start one step at a learning rate of 6.0 or more (at the slider's tenths) pushes every lap off the ramp. After a single step above 2 the toy puts the rate back to 0.5, because rescuing at a giant rate makes the numbers run away. (2) While it's dead, with plain ReLU, add a lap whose total lands on the ramp and train until a practice lap is back on the ramp. (3) While it's dead (or after every lap has fallen below zero), switch to a leak and train until a practice lap is back on the ramp. Up to a giant rate of 9.1, any lap in the orange band works within a few steps. From 9.2 the band is a sliver or gone (and Siggy's pull from the helper is about zero or below, so a lap's blame can point the wrong way); then only the leak works for sure (up to about 400 steps), or they can press Start over and use a smaller giant step.`,
      "Toy words first: helper (hidden unit), pull (weight), mood (bias), ramp / flat side (active / inactive region of the ReLU), blame (gradient), learning rate, ouch (loss: half the squared miss, averaged over the laps).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Synthetic data. Five practice laps (warmth → Siggy's real purr, purr = max(0, 2 × (warmth − 0.4))):

| Warmth | Purr |
|---|---|
${LAPS.map((l) => `| ${l.warmth} | ${l.purr.toFixed(1)} |`).join("\n")}

Network: total = w·warmth + b; answer = shape(total) with shape ReLU (0 below zero) or leaky (${SHAPES.filter((s) => s.leak).map((s) => s.leak).join(" or ")} × total below zero); purr guess = v·answer + c. Ouch = average over the laps of ½(guess − purr)². A step moves each number by −rate × its blame; learning rate ${RATE.min}–${RATE.max}, usually ${RATE.start}. One press of Train is ${TRAIN} steps.

The tour's helper starts at ${p(START)}. One step at a learning rate of ${KILL} from there leaves every lap on the flat side (${p({ w: +DEAD.w.toFixed(3), b: +DEAD.b.toFixed(3), v: +DEAD.v.toFixed(3), c: +DEAD.c.toFixed(3) })}); a new lap warmer than ${wakeZone(DEAD).from.toFixed(2)} would land on the ramp. The challenge's helper starts at ${p(CHALLENGE)}. New laps: up to ${MAX_NEW}, warmth ${WARMTH.min}–${WARMTH.max}, each with Siggy's real purr.`,
    glow: "The ramp plot (Fig. 1) draws the helper's shape against its total, with one dot per lap at that lap's total: filled where blame gets through, hollow where the slope is exactly 0 (ReLU's flat side, shaded green); with a leak the left side slopes a little, so dots below zero stay filled; added laps are green; a dashed ring is the lap you're about to add. After a helper has died, the readout counts the steps until a practice lap is back on the ramp. The purr graph (Fig. 2) shows Siggy's guess against warmth with the practice laps (purple) and added laps (green, as in Fig. 1); her guess can dip below 0 and the graph reaches down to −1.8 to show it; the orange band is where a new lap's total would be above zero. The numbers table gives each number with its blame, printed \"0 exactly\" when it is exactly zero.",
    science: [
      "For each lap: z = w·x + b, a = max(0, z), ŷ = v·a + c. With L = avg ½(ŷ − y)²: ∂L/∂w = avg(miss·v·f′(z)·x), ∂L/∂b = avg(miss·v·f′(z)), ∂L/∂v = avg(miss·a), ∂L/∂c = avg(miss). On the flat side f′ = 0 and a = 0, so with every lap there the first three are exactly 0 (the toy takes f′(0) = 0).",
      "Goodfellow, Bengio & Courville (2016, §6.3.1): rectified linear units \"cannot learn via gradient-based methods on examples for which their activation is zero.\" Dead = zero on every training example (CS231n; Karpathy); zero on some is normal (Glorot, Bordes & Bengio 2011: about 50% zeros after uniform initialization).",
      "Recovery: with fixed inputs and plain gradient descent, a dead unit stays dead. Arnekvist, Carvalho, Kragic & Stork (2020 preprint): \"Once dead, gradients are zero making recovery possible only if inputs change distribution.\" In a plain chain of layers, a layer silent for every example blocks all blame below it (Lu et al. 2020 prove deep narrow ReLU nets are likely to be born dead and then train to a constant); architectures with other paths differ. Sokar et al. (ICML 2023) found dormant units in deep RL mostly stay dormant. No peer-reviewed measurement of single units reviving via upstream changes was found; the toy's tests include a constructed two-layer example.",
      "Causes named in teaching sources: too high a learning rate or one large update (CS231n; Karpathy), unlucky initialization, depth. CS231n's \"as much as 40%\" dead is an illustration, not a cited measurement.",
      "Leaky ReLU: Maas, Hannun & Ng (2013), slope 0.01, \"Both the leaky and standard ReL networks perform similarly\". PReLU (He et al. 2015) learns the slope. Library defaults differ (PyTorch 0.01, Keras 0.3).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.4.1; §4.4.2 Dying Neurons and \"Brain Damage\", p. 130; §4.4.2.1 Leaky ReLU).",
      "Maas, Hannun & Ng 2013, https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf",
      "Glorot, Bordes & Bengio 2011, PMLR 15:315–323.",
      "Lu, Shin, Su & Karniadakis 2020, doi:10.4208/cicp.OA-2020-0165.",
      "Arnekvist, Carvalho, Kragic & Stork 2020, arXiv:2005.06195 (preprint).",
      "Sokar, Agarwal, Castro & Evci 2023, ICML, arXiv:2302.12902.",
      "Goodfellow, Bengio & Courville 2016, Deep Learning §6.3.1.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.7-4.4-5.5-facts.md",
    ],
  };
}
