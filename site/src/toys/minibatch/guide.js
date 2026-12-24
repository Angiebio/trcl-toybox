// guide.js · Toy 2.4's briefing for a learner's AI helper, served as /minibatch/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or computed by search.js at build time.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HILL, PAW, STEP_SIZES, BATCH_SIZES, DECAY, RULES } from "./world.js";
import { search } from "./search.js";
import { CUSHION_MISS, GROUNDING } from "../litter.js";

const pct = (r) => `${(r * 100).toFixed(1).replace(/\.0$/, "")}%`;

export function minibatchGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say ten minutes
  const toy = { minutes: 10, ...TOYS.find((t) => t.slug === "minibatch") };
  const f = search();
  return {
    toy,
    code,
    goal: `Help Siggy, a cartoon black kitten, settle onto her cushion at the bottom of a foggy hill while looking at only a few of her litter's 36 weigh-ins per step (mini-batch stochastic gradient descent). The challenge: with ${RULES.maxBatch} or fewer weigh-ins a step, be on the cushion at step ${RULES.by} and on it at every step through step ${RULES.through}. The learner discovers that small batches are cheap but noisy, that a fixed learning rate big enough to arrive by step 20 usually keeps getting knocked off, and that turning the learning rate down as she goes (learning-rate decay) usually lets her settle. The learning rate is a multiplier on the slope, not a step length: each step's length is learning rate × steepness.`,
    tutoring: [
      "Ask before telling: \"What do you think the orange arrow will do with a batch of 1?\" works better than the answer.",
      `Don't hand over a winning setting unless asked outright. The key insight is decay: across ${f.shuffles} shuffles, the best fixed learning rate met the challenge ${pct(f.bestConstant.rate)} of the time, and the best decaying setting ${pct(f.bestShrinking.rate)}. Neither is a guarantee.`,
      "If a good setting fails once, that can be bad luck: suggest New shuffle. Each shuffle number always deals the same deck, so results replay exactly.",
      "The checklist only counts walks from the paw print with settings the learner chose (not straight from a tour step).",
      "A handful's slope is unbiased at a fixed spot, averaged over shuffles. The deck is dealt without replacement within a pass, so consecutive handfuls are not independent; don't claim more than that.",
      "Use their words first: a handful, a batch, how strongly she follows the slope, turning it down, typical miss. Bring in mini-batch SGD, learning rate, learning-rate decay, epoch and loss when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

The hill is the same as Toy 2.3's: the mean squared error of a line grams = base + gain × (weeks − 8) fitted to 36 weigh-ins of four kittens, aged 4 to 12 weeks. The paw print is a flat ${PAW[0]} g line. The cushion: lines with a typical miss of ${CUSHION_MISS} g or less (the best line's is ${Math.sqrt(HILL.floor).toFixed(1)} g).

- Each step deals the next handful from a seeded shuffle of the 36 (reshuffled when the deck runs out) and steps against that handful's slope.
- Batch sizes: ${BATCH_SIZES.join(", ")} (all divide 36). A batch of 36 is the whole litter: no noise at all.
- Learning rates: ${STEP_SIZES.join(", ")}. With decay on, step t (counting from 0) uses rate ÷ (1 + ${DECAY}·t): half by step 10.
- With the whole litter every step, the fewest weigh-ins that reach the cushion is ${f.fullFewestLooks} (${f.fullFewestSteps} steps × 36). Four at a time with decay from ${f.thrifty.size}, the median walk reached it after ${f.thrifty.median} weigh-ins. (The page's typical miss and dashed arrow use all 36 weigh-ins for display only.)

Success rates over ${f.shuffles} shuffles for batches of ${RULES.maxBatch} or fewer (search.js):

| Batch | Fixed rate: best success (rate) | Decaying: best success (rate) |
|---|---|---|
${BATCH_SIZES.filter((b) => b <= RULES.maxBatch).map((b) => {
  const best = (d) => f.rows.filter((r) => r.batch === b && r.decay === d).reduce((a, r) => (r.rate > a.rate ? r : a));
  const c = best(false), s = best(true);
  return `| ${b} | ${pct(c.rate)} (${c.size}) | ${pct(s.rate)} (${s.size}) |`;
}).join("\n")}`,
    glow: "The map: contour lines are levels of the ouch; the dashed orange ring is the cushion; the paw print is the start; Siggy's face is where she is now. The orange arrow is the last step, from the handful she was dealt; the dashed purple arrow is where the whole litter's slope would have sent her from the same spot. The growth chart lights the handful. Fig. 3 traces her typical miss each step, with the cushion's 60 g as a dashed line and steps 20 to 80 shaded.",
    science: [
      "A random mini-batch's average gradient at a fixed point is an unbiased estimate of the full gradient (Goodfellow, Bengio & Courville 2016, §8.1.3, §8.3.1, for i.i.d. draws). This toy deals without replacement within each pass (random reshuffling), so each handful is unbiased marginally over shuffles, but consecutive handfuls are not independent. Noise falls like σ/√B for independent draws; without replacement from 36 it falls to exactly zero at B = 36.",
      "With a constant learning rate, mini-batch noise does not vanish at the minimum, so SGD keeps fluctuating; full-batch descent can use a fixed rate. Under suitable assumptions, a sufficient condition for SGD to converge is Σε_k = ∞ and Σε_k² < ∞ (Goodfellow §8.3.1). The toy's ε₀/(1 + 0.1k) satisfies both; that says nothing about 80 steps.",
      "LeCun et al. (1998, §4.1): the variance of the fluctuations around the minimum is proportional to the learning rate; annealing like c/t is the classic fix.",
      "Robbins & Monro (1951) gave the step-size conditions for finding a setting from noisy measurements (their example was bioassay); they did not write about gradients or neural networks.",
      "Terminology: Aggarwal (§2.6.1) distinguishes stochastic gradient descent (one example) from mini-batch SGD; Goodfellow et al. (Algorithm 8.1) and many practitioners call the mini-batch update SGD too.",
      "History: Widrow and Hoff's LMS rule (1959–1960) learned from one pattern at a time, a batch of 1, on a hand-built 'Adaline'.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.6.1 Mini-Batch Stochastic Gradient Descent, §2.6.2 Learning Rate Decay, §3.2.2.1 Widrow-Hoff Learning).",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.1.3 and §8.3.1, https://www.deeplearningbook.org/contents/optimization.html",
      "LeCun, Bottou, Orr & Müller, Efficient BackProp, 1998, doi:10.1007/3-540-49430-8_2.",
      "Robbins & Monro, A Stochastic Approximation Method, Ann. Math. Statist. 22 (1951): 400–407, doi:10.1214/aoms/1177729586.",
      "Widrow & Hoff, Adaptive switching circuits, IRE WESCON Convention Record 1960, Part 4: 96–104; Widrow, Thinking about thinking: the discovery of the LMS algorithm, IEEE Signal Processing Magazine 22 (2005), doi:10.1109/MSP.2005.1407720.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.3-2.4-2.6-facts.md",
    ],
  };
}
