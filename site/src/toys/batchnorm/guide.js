// guide.js · Toy 4.8's briefing for a learner's AI helper, served as /batchnorm/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder; v0.2: the reviews' corrections, reviews/batchnorm-v1/)
// Practical: everything here is read from the toy's own files or computed from batchnorm.js and
// world.js, and checked by tests/batchnorm.test.js. GOAL is the page's goal line too.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { POOL, NEWCOMER, FIRST_BATCH, START, MOMENTS, RANGES, UNDO_TOL, ONE_MOVE, STORM, TRAINED_BATCHES, NUDGE, totalsOf, passOn, nextNeuron } from "./world.js";

export const GOAL = "keep Siggy's six numbers steady while the layers before her keep changing them, so her S-curve still gives her six things clearly different answers. Press Start, then \u201cThe layers before her learn\u201d.";

export function batchnormGuide(code) {
  const entry = TOYS.find((t) => t.slug === "batchnorm");
  if (!entry) throw new Error("WIRING FAILURE: no batchnorm entry in registry.js");
  const toy = { minutes: 10, ...entry }; // the registry's minutes win once it has them
  const apart = MOMENTS.map((m) => nextNeuron(passOn(totalsOf(FIRST_BATCH, m), { steady: false })).apart);
  return {
    toy,
    code,
    goal: `A cartoon kitten, Siggy, is one neuron in the middle of a network. For each of six things in a batch (six examples) the layers before her hand her a total, which she reads through her own sigmoid S-curve. The learner presses "The layers before her learn", which shifts and stretches all her totals (plus a small per-thing reshuffle), and sees her answers pile up on a flat end of her S, where different totals give nearly the same answer (counted as printed, to two decimals) and learning gets almost no signal. Their goal: ${GOAL} Along the way they meet batch normalization just before the nonlinearity (subtract the batch's mean, divide by its standard deviation), its learned scale and shift (gamma, beta; beta replaces the bias), and training (batch statistics) versus use (saved running averages).`,
    tutoring: [
      "Ask before telling: \"what do you think happens to her answers if all six totals move far to the right?\"",
      "Don't hand over the challenge settings unless they ask outright. Hints: steady through the storm needs \"Keep it steady\" on (and a stretch that isn't tiny); undo it needs the stretch set to the batch's spread and the shift to the batch's average (both printed under the bars); the newcomer needs \"In use\" with \"the running averages\", because a batch of one always comes out as just the shift.",
      "Challenge items count only for the learner's own moves in the tour's last step or in free play, and stay ticked.",
      "Be honest about why batch norm helps. The 2015 paper (Ioffe & Szegedy) explained it as reducing \"internal covariate shift\"; Santurkar et al. (2018) injected changing noise after batch norm and training was nearly unaffected, and argued it smooths the loss landscape instead. It's still debated. The toy shows what batch norm does (steadies the numbers), not a settled reason it helps.",
      "Batch norm sets each unit's mean to 0 and variance to just under 1 over the batch (then applies gamma and beta). It doesn't make anything Gaussian or change the shape of the distribution. The toy's training button only imitates shared shifts and stretches plus a small reshuffle; real training changes totals in many more ways, which batch norm passes through.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `Twelve things, six per batch (the first batch: ${FIRST_BATCH.map((i) => POOL[i].label).join(", ")}). Each has a base; Siggy's total for thing i is stretch × (base + nudge_i) + shift, where (stretch, shift, nudges) describes the layers before her: (${START.stretch}, ${START.shift}, no nudges) at the start, then the moments ${MOMENTS.map((m) => `(${m.stretch}, ${m.shift})`).join(", ")}, each with per-thing nudges of up to ${NUDGE}, in a loop, one per press of "The layers before her learn". Totals run ${RANGES.total.min} to ${RANGES.total.max}; the stretch (gamma) ${RANGES.gamma.min} to ${RANGES.gamma.max}; the shift (beta) ${RANGES.beta.min} to ${RANGES.beta.max}. Without steadying, she gives ${apart.join(", ")} different answers (of the first batch's six) at those moments; with it, 6 at every one. "New batch" draws six others (seeded). In use, a bumblebee (${NEWCOMER.label}) is steadied either by its own numbers (a what-if: always giving beta) or by running averages (each training batch counts for 0.1; the "in use" step starts as if ${TRAINED_BATCHES} batches had passed; the challenge needs at least one). Challenge thresholds: ${STORM} presses in a row; undo within ${UNDO_TOL}; the newcomer's answer must move ${ONE_MOVE}.`,
    glow: "The stage is Siggy's own S-curve: each thing's picture sits at the total going into her S (across) and her answer (up); chips underneath print every answer to two decimals, grouping equal ones. The shaded band is the steep middle. A read-out counts her different answers; under the bars, the batch's spread and average and those of the steadied totals.",
    science: [
      "Algorithm 1 (Ioffe & Szegedy 2015): mu_B = mean, sigma_B^2 = (1/m) sum (x - mu_B)^2, x_hat = (x - mu_B)/sqrt(sigma_B^2 + eps), y = gamma x_hat + beta. Here eps = 1e-5 (PyTorch's default).",
      "Shifting all totals, or stretching them by a positive factor, leaves x_hat unchanged (up to eps); gamma = sqrt(sigma_B^2 + eps), beta = mu_B recovers this batch's original values (the paper, with population statistics: \"we could recover the original activations, if that were the optimal thing to do\"). One learned pair can't undo every batch. Placed \"immediately before the nonlinearity\"; \"the role of the bias is subsumed by beta\".",
      "A training example's output depends on its batch-mates; the paper found this \"advantageous to the generalization of the network\" in their experiments. At inference it uses population statistics; libraries keep running averages (PyTorch momentum 0.1 = share replaced, starting at mean 0, variance 1; Keras momentum 0.99 = share kept). The running variance uses the unbiased n/(n - 1) estimate.",
      "The paper's \"14 times fewer steps\" was batch norm plus a 5x learning rate and other changes; batch norm alone matched the baseline in under half the steps.",
      "Santurkar, Tsipras, Ilyas & Madry 2018: distributional stability \"has little to do with the success of BatchNorm\"; it makes the landscape smoother. Bjorck et al. 2018: mainly allows larger learning rates. Layer normalization (Ba, Kiros & Hinton 2016) works per example and the same in training and use.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.8 Batch Normalization, p. 150; §8.3.1 layer normalization).",
      "Ioffe & Szegedy 2015, ICML, PMLR 37:448-456, arXiv:1502.03167.",
      "Santurkar, Tsipras, Ilyas & Madry 2018, NeurIPS, arXiv:1805.11604; Bjorck, Gomes, Selman & Weinberger 2018, arXiv:1806.02375.",
      "Ba, Kiros & Hinton 2016, arXiv:1607.06450.",
      "Rahimi & Recht 2017, NIPS Test of Time talk text, https://archives.argmin.net/2017/12/05/kitchen-sinks/",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.8-12.3-5.6-facts.md",
    ],
  };
}
