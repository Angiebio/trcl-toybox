// guide.js · Toy 8.3's briefing for a learner's AI helper, served as /forgetting/agents.md.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or checked by tests/forgetting.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MISSIONS, RANGES, START, SURE, work } from "./world.js";
import { sizeWords } from "../../widgets/graph/words.js";

export const GOAL = "stretch a long quiet after one squeak, see how much a tiny nudge at step 1 still moves Siggy's memory at the end, and find settings that keep that signal from fading away or blowing up.";

export function forgettingGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it).
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "forgetting") };
  const at = (s) => sizeWords(work({ ...START, ...s }).first);
  return {
    toy,
    code,
    goal: "Stretch a long quiet after one squeak, see how much a tiny nudge at step 1 still moves Siggy's memory at the end, and find settings that keep that signal from fading away or blowing up. Siggy (a cartoon black kitten) has one recurrent unit: each step, memory = tanh(w × old memory + 1 × sound), with the same memory pull w at every step and no bias. The tape is one sound at step 1 (from a woof at −1 to a squeak at +1) and quiet after it. \"The signal reaching step 1\" is d h_T / d h_1: if her memory at step 1 were nudged by a tiny amount, her memory at the end would move by this many times that amount (a sensitivity: not how important step 1 was, not a share and not a chance). Feedback from the end of a tape reaches step 1 through this number. Four missions: wash it out (w below 1, 20+ steps, under a millionth), keep it steady (30+ steps, between 1/2 and 2), blow it up (over 1,000), and keep her sure of the first sound for 30+ steps while the signal reaching step 1 is less than a thousandth.",
    tutoring: [
      "Ask before telling. \"Each step back multiplies by w × slope. What's the most tanh's slope can be?\" works better than the answer.",
      "Don't hand over mission settings unless they ask outright. Hints, in order: (1) tanh's slope is at most 1 (at a total of 0), so with w below 1 every factor is below 1; a small w and a long tape wash it out (one way: w = 0.4, 20 steps); (2) steady: one way is every total at 0 (a first sound of 0) and w = 1, so every factor is exactly 1; a small first sound with w = 1 also works; (3) blow it up: the knife edge (first sound 0) with w above 1 and enough steps (w = 1.3 needs 28 steps; w = 2 needs 11); (4) remembered but out of reach: w around 1.5 holds her memory near 0.86, where tanh's slope is about 0.26, so each step back multiplies by about 0.39; 30 steps is plenty.",
      "The forward memory and the backward signal are different things. Her memory can hold (w > 1 settles it at a value away from 0) while the signal back to step 1 fades, because a memory that's held sits on tanh's flat part. That doesn't freeze all learning: the blame on the shared memory pull still gets shares from the later steps; what fades is the part that comes from step 1. Bengio, Simard & Frasconi (1994): a system can be \"stable and resistant to noise or, alternatively, ... efficiently trainable by gradient descent, but not both\".",
      "Pascanu, Mikolov & Bengio (2013), for tanh units: a largest singular value of the recurrent weights below 1 (here, just |w| < 1) is sufficient for the signal to vanish; above 1 is necessary for it to explode, but not sufficient. Here, with w > 1, the blow-up only lasts while the memory stays near 0: once it grows, tanh flattens and the factors drop below 1.",
      "This is Toy 4.2's multiplication across time instead of up a stack. The difference: a recurrent unit uses the SAME w at every step (the deep learning textbook: \"Repeated application of the same parameters gives rise to especially pronounced difficulties\").",
      "A signal is not importance. With w = 1.5, step 1 decides whether she ends at +0.86 or −0.86, yet the signal reaching it is tiny: a tiny nudge can't flip a held memory. Gradient learning runs on tiny nudges, which is why it can't learn across the gap.",
      "The toy measures sensitivity only, no ouch and no learning steps. In training, the blame for something at step 1 travels back along this product, so when it's tiny, learning from step 1 crawls. Fixes people use: clipping (for blow-ups), and gated memories like the LSTM (Toy 8.4).",
      "Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks).",
      "Toy words first: memory (hidden state), memory pull (recurrent weight), the signal reaching step 1 (the gradient d h_T / d h_1), fading (vanishing gradients), blowing up (exploding gradients), the flat part (saturation). The learners are often outside computer science; keep math optional.",
    ],
    steps: STEPS,
    world: `**The tape:** length (${RANGES.length.min} to ${RANGES.length.max} steps), memory pull w (${RANGES.w.min} to ${RANGES.w.max}), the first sound (${RANGES.first.min} to ${RANGES.first.max}; positive is a squeak, negative a woof, 0 nothing). The ear pull is 1, there's no bias, and every step after the first is quiet (0). Her memory starts at 0. She's sure when her memory is past ±${SURE}.
With w = 0.9 and a full squeak, the signal reaching step 1 is ${at({ length: 10 })} after 10 steps, ${at({ length: 30 })} after 30, ${at({ length: 60 })} after 60.
Controls: the length slider, the memory pull, the first sound, and a "look at step" slider (or tap a step on the tape) that shows one step's sum, slope and w × slope. Not every control shows on every tour step.

**Missions:**
${MISSIONS.map((m, i) => `${i + 1}. ${m.title}: ${m.task}`).join("\n")}`,
    glow: "The tape runs left to right, one column per step: the first sound (a mouse for a squeak, a dog for a woof, with its loudness), then quiet steps (small circles). Under each, a box with her memory after that step (an orange bar up for squeak-ish, lilac down for woof-ish, the number under it), and arrows from each box to the next carrying the same memory pull chip. Under that, a green line of dots: the signal reaching each step from the end (how many times a tiny nudge to that step's memory would move her memory at the end), on a scale where each gridline is 1,000 times smaller than the one above (the last step is always exactly 1). A cross on the floor means exactly 0; a down-triangle means smaller than the scale shows; an up-triangle at the top means off the chart. Step 1's and the last step's sizes are written in words beside their dots. Above the controls: the signal reaching step 1 in words, her memory at the end, and the multiplication written out, step 2 to the end.",
    science: [
      "d h_T / d h_1 = ∏_{t=2..T} w · tanh′(z_t), with tanh′(z) = 1 − tanh²(z) ≤ 1 (equal to 1 only at z = 0). The scalar case of Pascanu, Mikolov & Bengio (2013), eq. 5; checked in the fact packet by finite differences.",
      "With |w| < 1 every factor is below 1, so the product shrinks at least as fast as w^(T−1) (the sufficient condition for vanishing in Pascanu et al., \"for tanh we have γ = 1\").",
      "A held memory: with w = 1.5, after a squeak and then quiet the memory settles at +0.859 (after a woof, −0.859; with nothing at all it stays at exactly 0): the nonzero solutions of tanh(1.5h) = h. Once settled, each step back multiplies by 1.5 × (1 − 0.859²) ≈ 0.394; the first few, while the memory is still climbing, pass a little more. 30 steps give about 2.9 × 10⁻¹² (computed).",
      "History: the problem was worked out for recurrent networks by Sepp Hochreiter (1991, a diploma thesis in German) and by Bengio, Simard & Frasconi (1994); \"independently discovered by separate researchers\" (Goodfellow et al. 2016, §10.7).",
      "Aggarwal's slides: \"Unless the values are exactly one, the partial derivatives will either continuously increase (explode) or decrease (vanish)\" (true for a repeated factor; with factors that differ, their product decides).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §8.3 \"The Challenges of Training Recurrent Networks\" (p. 278); first-edition slides: http://www.charuaggarwal.net/Chap7slides.pdf",
      "Bengio, Simard & Frasconi, \"Learning long-term dependencies with gradient descent is difficult\", IEEE Trans. Neural Networks 5(2) (1994) 157–166, doi:10.1109/72.279181",
      "Hochreiter, Untersuchungen zu dynamischen neuronalen Netzen, diploma thesis, TU München, 1991, https://people.idsia.ch/~juergen/SeppHochreiter1991ThesisAdvisorSchmidhuber.pdf",
      "Pascanu, Mikolov & Bengio, \"On the difficulty of training recurrent neural networks\", ICML 2013, PMLR 28(3):1310–1318, https://proceedings.mlr.press/v28/pascanu13.html",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.2.5 and §10.7, https://www.deeplearningbook.org",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-8-facts.md",
    ],
  };
}
