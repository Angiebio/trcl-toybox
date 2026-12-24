// guide.js · Toy 2.1's briefing for a learner's AI helper, served as /blame/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or checked by tests/blame.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MISSIONS, RANGES, START, work } from "./relay.js";

export function blameGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it),
  // and agentsMd() prints one, so the guide brings its own.
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "blame") };
  const w = work("relay", START.relay);
  const f = (v, d = 3) => v.toFixed(d);
  return {
    toy,
    code,
    goal: "Siggy, a cartoon black kitten, pounced on the robot vacuum and her \"ouch\" (loss) was big. The learner finds how much of the blame belongs to each number in her decision (her clue, her pull and her mood) by nudging each one and watching how far the ouch moves, then by passing the blame back through the relay with the chain rule. Four missions test it: make the pull's blame negative; make the pull blameless while the ouch is still above 0.1; make the ouch above 0.8 while the pull's blame is under 0.01; and on a second relay, find where two roads cancel.",
    tutoring: [
      "Ask before telling. \"If this step's slope were zero, what would happen to everything behind it?\" works better than the answer.",
      "Don't hand over mission settings unless they ask outright. Hints, in order: (1) the pull's blame is twice the miss × the S's slope × the clue, so its sign follows the miss: make her answer fall short of what she should have done (switch \"should\" to pounce); (2) a product is zero when any factor is zero: set the clue to 0, then check the ouch is still above 0.1; (3) push her total far out where the S is flat (a big pull on a strong clue, plus a big mood) while she should have stayed put; (4) on two roads the blame is 2 − 2 × squeak.",
      "Missions only count settings the learner made after the last tour step, and they stay ticked once met. No tour step's preset meets any of them (a test checks).",
      "A nudge is a measurement; blame is a calculation. They agree for small nudges and drift for big ones because the slopes change along the way. That's expected, not a bug.",
      "Toy words first: relay (computational graph), runner or step (node), local slope (local derivative), blame (the derivative of the ouch with respect to a number), ouch (loss), pass the blame back (backpropagation). Bring in textbook words when they're ready.",
      "This toy's ouch is the squared miss, (answer − should)². Toy 2.2 uses half of it, as the 1986 paper did. Don't mix them up when checking numbers.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `**The vacuum relay** (a chain): clue x (it wiggles; ${RANGES.x.min} to ${RANGES.x.max}), pull w (${RANGES.w.min} to ${RANGES.w.max}), mood b (${RANGES.b.min} to ${RANGES.b.max}), should y (0 = stay put, 1 = pounce).
m = w × x; total z = m + b; answer a = σ(z); ouch L = (a − y)².
At the start (x = ${START.relay.x}, w = ${START.relay.w}, b = ${START.relay.b}, y = ${START.relay.y}): a = ${f(w.value.a)}, L = ${f(w.value.L)}, the S's slope = ${f(w.local.a[0])}, blame on the pull = ${f(w.blame.w)}, on the clue = ${f(w.blame.x)}, on the mood = ${f(w.blame.b)}.

**Two roads** (a fork): squeak s (${RANGES.s.min} to ${RANGES.s.max}); interest i = 2s; fear f = s²; urge u = i − f. Blame on the squeak = 2 − 2s (road 1 gives 2, road 2 gives −2s), zero at s = 1, which is also where the urge is biggest.

**Missions:**
${MISSIONS.map((m, i) => `${i + 1}. ${m.title}: ${m.task}`).join("\n")}`,
    glow: "Purple arrows show which way numbers run. Green numbers on the arrows are local slopes; green \"blame\" lines under each step appear when the blame is passed back (it sweeps from the ouch backward). A nudge leaves orange tags on every step that moved (only steps after the nudged one move). The road from the picked step to the ouch lights green, and the inspector writes its multiplication out.",
    science: [
      "Chain rule along one road: ∂L/∂w = ∂L/∂a · ∂a/∂z · ∂z/∂m · ∂m/∂w = 2(a − y) · σ(z)(1 − σ(z)) · 1 · x.",
      "Where a value takes several roads, add them (Aggarwal's slides call this pathwise aggregation; Rumelhart, Hinton & Williams 1986, eq. 7, sum over all connections leaving a unit).",
      "Passing the blame back computes every step's blame in one sweep, reusing shared work (dynamic programming, Aggarwal §2.3.2). Listing every road is the slow way and explodes in big networks.",
      "A one-sided nudge (L(w + h) − L(w))/h has error of order h; the centered nudge (L(w + h) − L(w − h))/2h has error of order h² (CS231n gradient-check notes; Baydin et al. 2018 eq. 2).",
      "Reverse-mode differentiation was described by Seppo Linnainmaa in his 1970 master's thesis on rounding errors (published in English in 1976), with no mention of neural networks. It has been found again several times in different fields (Griewank 2012).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§2.2 the computational graph abstraction, §2.3 backpropagation in computational graphs, §2.3.1 the chain rule, §2.3.2 dynamic programming).",
      "Olah, \"Calculus on Computational Graphs: Backpropagation\" (2015), https://colah.github.io/posts/2015-08-Backprop/",
      "Baydin, Pearlmutter, Radul & Siskind, \"Automatic differentiation in machine learning: a survey\", JMLR 18 (2018), https://jmlr.org/papers/v18/17-468.html",
      "Griewank, \"Who invented the reverse mode of differentiation?\", Documenta Mathematica Extra Vol. ISMP (2012) 389–400, doi:10.4171/DMS/6/38; Linnainmaa, BIT 16 (1976) 146–160, doi:10.1007/BF01931367.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.7-2.1-2.2-facts.md",
    ],
  };
}
