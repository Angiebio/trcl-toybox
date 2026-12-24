// guide.js · Toy 2.2's briefing for a learner's AI helper, served as /backprop/agents.md.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: blame as sensitivity, the nudge check's reach, eq. 7)
// Practical: everything here is read from the toy's own files or checked by tests/backprop.test.js.

import { TOYS } from "../registry.js";
import { STEPS, SAID } from "./steps.js";
import { BLANKS, CHALLENGE, RANGES, TOUR, solveOf } from "./world.js";

export function backpropGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it),
  // and agentsMd() prints one, so the guide brings its own.
  const toy = { minutes: 15, ...TOYS.find((t) => t.slug === "backprop") };
  const t = solveOf(TOUR), c = solveOf(CHALLENGE);
  const f = (v) => v.toFixed(3);
  const netLine = (ex) => `helper A: pulls wiggle ${ex.start.W1[0][0]}, huge ${ex.start.W1[0][1]}, mood ${ex.start.b1[0]}; helper B: pulls wiggle ${ex.start.W1[1][0]}, huge ${ex.start.W1[1][1]}, mood ${ex.start.b1[1]}; Siggy: pulls A ${ex.start.v[0]}, B ${ex.start.v[1]}, mood ${ex.start.c}`;
  return {
    toy,
    code,
    goal: "Walk one mistake backward through a small 2-2-1 network (two clues, two helper neurons, Siggy the cartoon kitten as the output; every neuron a sigmoid), finding each pull's and mood's blame (the gradient of the loss) one layer at a time with real numbers; check a blame with a nudge (a centered finite difference); and take gradient steps that lower the loss. The challenge: a new example with new pulls, four blames to work out by hand, then halve the loss with steps.",
    tutoring: [
      "Ask before telling. \"Which two numbers on the network does this blame need?\" works better than the answer.",
      "\"Blame\" means sensitivity: how far the ouch would move per tiny nudge of that number, right now (a partial derivative). It isn't fault or a share of the mistake: blames can be negative and don't add up to the ouch. Finding them all is backpropagation; using them to change the numbers (the step) is learning.",
      "The nudge check (\"Check with a nudge\") works on a line (it nudges that pull) or a neuron (it nudges its mood, whose blame equals the blame at the neuron's total). A clue isn't one of Siggy's settings, so it has no check. It's hidden in the challenge.",
      "The challenge's four blanks are checked against the network as it is (within 4% or 0.002), and the blame is hidden on the bench until all four are right. Please don't just compute them for the learner. Walk them through one multiplication at a time: blank 1 needs Siggy's answer (shown under her); blank 2 needs blank 1 and helper A's answer; blank 3 needs blank 1, Siggy's pull from A, and A's answer; blank 4 needs blank 3 and the wiggle clue.",
      "If they took steps or changed numbers before filling the blanks, the right answers changed with the network. \"Start over\" puts the dog's network back.",
      "In the challenge, \"Take a step\" stays disabled until all four blanks are right, because a step changes the numbers the blanks are about. Halving the loss then takes two or three steps at the default learning rate.",
      "The loss is half the squared miss, L = ½(answer − should)², as in the 1986 paper. So the very first blame is just the miss. (Toy 2.1 used the squared miss without the half.)",
      "Toy words first: pull (weight), mood (bias), helper (hidden unit), answer (activation), ouch (loss), blame (gradient, ∂L/∂·), blame at a total (delta, ∂L/∂z), learning rate (η). Bring in textbook words when they're ready.",
      "Don't claim one example teaches the network much: with a single example the ouch is easy to drive near zero. Generalizing to new examples is a later chapter.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Two clues from Toy 1.1 (wiggle, huge; 0 to 1), two helpers, Siggy. Every neuron: total = Σ input × pull + mood, answer = σ(total). Loss L = ½(answer − should)².

**The tour (walked backward):** ${TOUR.name}, wiggle ${TOUR.x[0]}, huge ${TOUR.x[1]}, should ${TOUR.y[0]}. Starting network: ${netLine(TOUR)}.
Her answer ${f(t.out[0])}, loss ${f(t.loss)}. Blame at her total ${SAID.dOut}; on the pull from A ${SAID.dV1}; at helper A's total ${SAID.dA}; on the pull wiggle → A ${SAID.dW11}.

**The challenge (by hand):** ${CHALLENGE.name}, wiggle ${CHALLENGE.x[0]}, huge ${CHALLENGE.x[1]}, should ${CHALLENGE.y[0]}. Starting network: ${netLine(CHALLENGE)}. Her answer ${f(c.out[0])}, loss ${f(c.loss)} (half is ${f(c.loss / 2)}).
The four blanks: ${BLANKS.map((bk, i) => `(${i + 1}) ${bk.label} = ${bk.formula}`).join("; ")}.

Learning rate: ${RANGES.rate.min} to ${RANGES.rate.max}, starting at ${RANGES.rate.start}. A step moves every pull and mood by −rate × its blame.`,
    glow: "Lines are pulls (orange positive, lilac negative, thicker is bigger), each labelled with its value. Circles fill orange as their answer rises; Siggy's face is the output. When the blame walks back, green dashed lines and green numbers appear: each line's blame, and the blame at each neuron's total under it. \"Walk the blame back\" replays the walk one layer at a time. Tapping anything writes out how its numbers were worked out, forward and backward.",
    science: [
      "δ_out = (ŷ − y)·ŷ(1 − ŷ); ∂L/∂v_j = δ_out·h_j; ∂L/∂c = δ_out; δ_j = δ_out·v_j·h_j(1 − h_j); ∂L/∂w_ji = δ_j·x_i; ∂L/∂b_j = δ_j. With several outputs, δ_j sums over every pull leaving the helper.",
      "These match Rumelhart, Hinton & Williams (1986): eqs. 3–7 give the loss E = ½ΣΣ(y − d)² and the backward calculations (eq. 7 sums the blame over every connection leaving a unit), and eq. 8 the update Δw = −ε∂E/∂w.",
      "A centered nudge (L(w + h) − L(w − h))/2h agrees with backprop to many digits; it costs two network runs per number, which is why training uses backprop and checking uses nudges. Werbos (1990): \"it is a good idea to test one's gradient calculations using explicit perturbations in order to be sure that there is no bug in one's code.\"",
      "Gradient descent goes downhill from where it is; RHW 1986: \"the error-surface may contain local minima so that gradient descent is not guaranteed to find a global minimum.\" They also wrote that the procedure, \"in its current form, is not a plausible model of learning in brains.\"",
      "History, safely: backpropagation was discovered several times (control theory in the early 1960s; Linnainmaa's 1970 thesis on rounding errors; Werbos, who applied it to neural networks in a paper published in 1982); the 1986 Nature paper by Rumelhart, Hinton and Williams made it famous by showing what hidden units learn with it, and itself named David Parker and Yann Le Cun as independent discoverers. Avoid \"Hinton invented backprop\" and \"backprop was invented in 1986\".",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.4 backpropagation in neural networks, §2.4.1 derivatives of activation functions, §2.6.3 checking the correctness of gradient computation).",
      "Rumelhart, Hinton & Williams 1986, Nature 323:533–536, doi:10.1038/323533a0.",
      "Werbos 1982, doi:10.1007/BFb0006203; Werbos 1990, Proc. IEEE 78:1550–1560, doi:10.1109/5.58337.",
      "Griewank 2012, doi:10.4171/DMS/6/38; Baydin et al. 2018, JMLR 18, https://jmlr.org/papers/v18/17-468.html",
      "CS231n gradient checks: https://cs231n.github.io/neural-networks-3/#gradcheck",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.7-2.1-2.2-facts.md",
    ],
  };
}
