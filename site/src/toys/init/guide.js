// guide.js · Toy 2.7's briefing for a learner's AI helper, served as /init/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/init-gemini/): "Back to twins" for a fresh start; the plateau warning says what
//   we tried; why three things land on 0.67; the Glorot slope argument the right way round.
// Practical: everything here is read from the toy's own files (world.js, steps.js, stats.json) or
// checked by tests/init.test.js, so the guide can't drift from the page.

import { TOYS } from "../registry.js";
import { STEPS, SAID } from "./steps.js";
import { THINGS, RATE, BATCH, PATIENCE, GLOROT, SPREAD, TWIN_VALUE } from "./world.js";
import STATS from "./stats.json";

export function initGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it),
  // and agentsMd() prints one, so the guide brings its own.
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "init") };
  const n = (v) => v.toLocaleString("en-US");
  return {
    toy,
    code,
    goal: "Choose how Siggy's little network starts, so that training can teach her two helpers different jobs and she gets all four things right. The network has two clues (wiggle, noise; each 0 or 1), two helper neurons and Siggy, a cartoon kitten, as the output; every neuron is a sigmoid. The puzzle is Toy 1.8's exclusive-or: a thing is fun if it wiggles or makes noise, but not both. The topic is weight initialization: a symmetric start (every weight equal) keeps the hidden units identical forever, random starts break the symmetry, and the scale of the randomness matters.",
    tutoring: [
      "Ask before telling. \"What do you notice about helper A's fingerprint and helper B's?\" works better than \"they're twins\".",
      "The core idea: with identical starting numbers, the two helpers get identical blame from backprop and take identical steps, so they stay identical however long they train. Two identical helpers act like one, and one helper can only draw one straight line, which can't solve this puzzle (Toy 1.8). So twins top out at three of four.",
      "The four numbers tied to a helper are its two pulls in, its mood and the pull from it to Siggy; all four must match for twins, and changing any one of them breaks the tie. Mini-batches don't break the tie (both twins see the same examples); per-unit randomness such as dropout does. Random biases aren't needed; random weights suffice. Changing Siggy's own mood doesn't break the tie either: it belongs to neither helper.",
      `The challenge has three parts. (1) From the twin start (every pull ${SAID.twinValue}, moods 0), change exactly one helper number, then train until all four are right. (2) The same with a change of 0.05 or less: from this start every helper number nudged by ±0.05 got there within a few hundred steps in our tests. (3) After a solve, press "Copy helper A into helper B" and train ${n(BATCH)} more steps: the twin gap stays 0 and she falls back to three of four or fewer. Please don't hand over which number to change; any helper number works.`,
      "If they nudge AFTER the twins have trained to their plateau, it won't help within four presses of Train: in our tests no single change to any helper number, from ±0.05 up to ±8, got out within 2,000 steps, because by then the helpers sit on the flat ends of their S. (On a grid of changes in steps of 0.5, only a giant cut to a helper's pull out to Siggy, by 5.5 or more, got out within 20,000 steps, after about 4,000 to 12,000.) Editing a number makes the current network a new start, so for the challenge they should press \"Back to twins\" for a fresh twin start before nudging. \"Rewind to step 0\" keeps their edit.",
      "Say what was measured: \"not solved within 2,000 steps\" is not \"impossible\". Random starts usually work here but not always; give the counts below rather than \"always\" or \"never\". For big starts, say \"fewer finished\", not \"they get stuck because\": the unfinished ones all ended with helpers saturated, which is what we measured.",
      "Why three things land on 0.67 at the twin plateau: the twins' one cut puts the sock alone on one side, and their answers for the feather, bag and vacuum are all near 1, so Siggy gives those three one pooled score, and the score with the smallest squared misses for targets 1, 1, 0 is their mean, 2/3. The equal clue pulls inside each helper only decide which cut the twins find (they tie the feather to the bag).",
      "Glorot's recipe assumes zero-centered neurons with slope 1 at zero (tanh-like). The logistic sigmoid's slope there is 1/4, which by their own sum would call for a spread four times WIDER, not narrower; on this toy spread 0.5 did best and the wide spreads did worse, so the lesson is that a recipe is a first guess to tune, not that a gentle slope wants small weights.",
      "Toy words first: pull (weight), mood (bias), helper (hidden unit), answer (activation), ouch (loss), blame (gradient), start (initialization), spread (initialization scale), twins (a symmetric initialization), flat end of the S (saturation).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Four things, clues [wiggle, noise], and what Siggy should say (1 fun, 0 not fun):

| Thing | wiggle | noise | should |
|---|---|---|---|
${THINGS.map((t) => `| ${t.name} | ${t.clues[0]} | ${t.clues[1]} | ${t.want} |`).join("\n")}

Network 2-2-1, every neuron total = Σ input × pull + mood, answer = σ(total). Siggy calls a thing fun when her answer is above 0.5. Training: every step adds up each pull's and mood's blame over all four things (half the squared miss, as in Toy 2.2) and moves every number by −${RATE} × its blame. One press of Train is ${n(BATCH)} steps.

Starts: Twins (every pull the same value, ${TWIN_VALUE.min} to ${TWIN_VALUE.max}; moods 0). Random (each pull drawn evenly from −spread to +spread, spread ${SPREAD.min} to ${SPREAD.max}; moods 0; a numbered dice roll so a start can be repeated). Glorot's spreads (${GLOROT[0].toFixed(2)} for the pulls into the helpers, ${GLOROT[1].toFixed(2)} for the pulls into Siggy, from √(6/(neurons before + neurons after))).

Measured (dice rolls 1–${STATS.seeds}, "solved" = all four right within ${n(PATIENCE)} steps): ${STATS.spreads.map((r) => `spread ${r.spread}: ${r.solved}/${STATS.seeds}${r.median ? ` (median ${r.median} steps)` : ""}`).join("; ")}; Glorot's spreads: ${STATS.glorot.solved}/${STATS.seeds} (median ${STATS.glorot.median}). From twins (${SAID.twinValue}) alone: never, at most 3 of 4.`,
    glow: "Lines are pulls (orange positive, lilac negative, thicker is bigger), labeled with their values; each neuron shows its answer for the thing selected under the network, and its mood under it. Siggy says fun when her score is above 0.5 (each thing under the network shows her score, with a tick or cross for right or wrong). The fingerprints table shows each helper's answer for all four things, and a line under it names what each helper is high for (its job). Matching fingerprints are only a clue: two helpers can answer alike but have different pulls out to Siggy. The twin gap is the biggest difference between any of helper A's numbers and helper B's (two pulls in, mood, pull out); only 0 means twins. Fig. 1, Siggy's map, colors her score over every mix of wiggle and noise, orange where she says fun; with twins the orange region is always one side of a straight line. The flat-end count is how many of the helpers' eight answers sit where the S's slope is under 0.01.",
    science: [
      "Symmetry: if two hidden units share activation, inputs and parameters, backprop gives them identical gradients, so a deterministic update keeps them identical (Goodfellow, Bengio & Courville 2016, §8.4). Here δ_j = δ_out·v_j·h_j(1−h_j) is equal for twins, so all their pulls' gradients are equal.",
      "Twins can't solve XOR: Siggy's output is a monotone function of one linear total w1·x1 + w2·x2 + b, so her 'fun' region is a half-plane.",
      "Rumelhart, Hinton & Williams (1986, PDP vol. 1, p. 330): \"If all weights start out with equal values and if the solution requires that unequal weights be developed, the system can never learn.\" Their fix: \"starting the system with small random weights.\" They called the equal start \"a kind of local maximum\" (not \"an unstable equilibrium\").",
      "Scale: LeCun et al. 1998 (std 1/√m for normalized inputs); Glorot & Bengio 2010 normalized initialization, Var = 2/(n_in + n_out), drawn from U[−√6/√(n_in+n_out), +√6/√(n_in+n_out)], derived under a linear-regime assumption for sigmoid/tanh/softsign; He et al. 2015 for ReLU, std √(2/n_in), biases 0. Goodfellow et al.: these criteria \"often do not lead to optimal performance\"; the scale is tuned in practice.",
      "With all weights and biases zero, this toy's four examples make every gradient exactly zero (the misses cancel), so nothing moves. In general the output layer can still learn from a symmetric start; only the hidden units can't become different.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.7.3 Initialization, p. 66; §4.5.1).",
      "Rumelhart, Hinton & Williams 1986, in Parallel Distributed Processing vol. 1, pp. 318–362 (p. 330).",
      "LeCun, Bottou, Orr & Müller 1998, Efficient BackProp, doi:10.1007/3-540-49430-8_2.",
      "Glorot & Bengio 2010, PMLR 9:249–256, https://proceedings.mlr.press/v9/glorot10a.html",
      "He, Zhang, Ren & Sun 2015, ICCV, doi:10.1109/ICCV.2015.123.",
      "Goodfellow, Bengio & Courville 2016, Deep Learning §8.4, https://www.deeplearningbook.org/contents/optimization.html",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.7-4.4-5.5-facts.md",
    ],
  };
}
