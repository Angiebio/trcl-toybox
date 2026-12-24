// guide.js · Toy 8.1's briefing for a learner's AI helper, served as /rnn/agents.md.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or checked by tests/rnn.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { SOUNDS, TAPES, RANGES, LEARN, SURE, score } from "./world.js";

export const GOAL = "help Siggy remember the last noise she heard, a squeak or a woof, even after a long quiet.";

/** How many slider settings solve the five tapes (every step of both sliders, checked). */
export function countSolutions() {
  let n = 0, all = 0;
  const grid = (r) => Array.from({ length: Math.round((r.max - r.min) / r.step) + 1 }, (_, i) => Math.round((r.min + i * r.step) * 100) / 100);
  for (const w of grid(RANGES.w)) for (const u of grid(RANGES.u)) { all++; if (score({ w, u }) === TAPES.length) n++; }
  return { solutions: n, settings: all };
}

export function rnnGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it).
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "rnn") };
  const found = countSolutions();
  const word = (k) => (k === "quiet" ? "quiet" : k);
  return {
    toy,
    code,
    goal: `Help Siggy (a cartoon black kitten) remember the last noise she heard, a squeak or a woof, even after a long quiet. She hears one sound at a time and keeps one number as her memory (the hidden state h, from −1 to 1); she says squeak at +${SURE} or more and woof at −${SURE} or less (our cutoff, marked on the tape), and won't say in between; her memory is a lean, not a probability. Each step: total = w × (old memory) + u × (this sound), memory = tanh(total), with a squeak +1, a woof −1, quiet 0, and the same memory pull w and ear pull u at every step (a recurrent neural network with one unit, unrolled in time). The challenge: one setting of w and u that gets all five tapes right.`,
    tutoring: [
      "Ask before telling. \"What happens to her memory on a quiet step if the memory pull is 0.8?\" works better than the answer.",
      `Don't hand over a winning setting unless they ask outright. ${found.solutions.toLocaleString("en-US")} of the ${found.settings.toLocaleString("en-US")} slider settings get all five tapes right. Hints, in order: (1) on a quiet step the memory is multiplied by about w and squashed, so with w under 1 it shrinks every step; (2) past about 1.1 it settles at a value that stays above ${SURE}; (3) a big memory pull holds so hard that one woof can't knock it over, so the ear pull has to be bigger still; (4) at an ear pull of 1, no memory pull gets more than two tapes right.`,
      "It's recurrent because each step feeds its memory into the next. The same two knobs are used at every step: that's weight sharing, and it's why it can read a tape of any length. The tape draws the one unit once per step (unrolled in time); each chip is one knob, a multiplier (u on the arrows down from the sounds, w on the arrows between steps), and the chips of a kind all change together.",
      "Her memory is one number, a summary, not a recording: she can't replay the tape. Real recurrent networks carry a list of numbers (a vector), but it's still a fixed-size, lossy summary of the past (Goodfellow et al. 2016: \"a kind of lossy summary\").",
      `Learning (the last tour step): each tape's ouch is (last memory − target)² / 2, with targets +1 (squeak) and −1 (woof). Each lesson works out how each tape's ouch would change if w or u moved (backpropagation through time), adds the five tapes' blames, and steps downhill: knob − ${LEARN.rate} × total blame. Within a tape, each copy of the unit gets a share of the blame on w (shares can have either sign), and they add up to that tape's blame on w. From w = ${LEARN.start.w}, u = ${LEARN.start.u} it starts slowly (a small memory pull passes back a small signal) and finds all five within about fifteen lessons. Settings found by learning don't count for the challenge; it's meant to be done by hand.`,
      "The mood (bias) is 0 throughout, so that swapping squeaks and woofs exactly reverses her memory. Many real networks learn a bias.",
      "Toy words first: memory (hidden state h), memory pull (recurrent weight w), ear pull (input weight u), unrolled (unfolded in time), shares of blame (each time step's gradient contribution), a lesson (one step of gradient descent). The learners are often outside computer science; keep math optional.",
    ],
    steps: STEPS,
    world: `**Sounds:** a squeak (+1, the mouse at the mouse hole), a woof (−1, the dog next door), quiet (0). Her memory starts at 0.
**Knobs:** memory pull w (${RANGES.w.min} to ${RANGES.w.max}, steps of ${RANGES.w.step}), ear pull u (${RANGES.u.min} to ${RANGES.u.max}, steps of ${RANGES.u.step}).
**What she says at the end:** "squeak" if her last memory is at least ${SURE}, "woof" if it's at most −${SURE}, otherwise "can't remember".
**The five tapes (the challenge):**
${TAPES.map((t, i) => `${i + 1}. ${t.title}: ${t.sounds.map(word).join(", ")} → ${t.want}`).join("\n")}
Controls: Hear the next sound, Hear them all, Start the tape again; the five tape buttons; the two knobs; a "look at step" slider (or tap a step on the tape) showing that step's sum; and, in the last tour step and free play, One lesson, Ten lessons and Start learning again. Not every control shows on every tour step.`,
    glow: "The tape runs left to right, one column per sound (a mouse picture is a squeak, a dog picture a woof, a small circle quiet). Under each sound, a box shows her memory after that sound: an orange bar up for squeak-ish, a lilac bar down for woof-ish, the number under it. Arrows down from each sound carry a chip with the ear pull (u); arrows from each box to the next carry a chip with the memory pull (w). Every chip of a kind shows the same number and they pulse together when a knob moves. Columns she hasn't heard yet are faded with a question mark. While learning, green bars under the tape show each copy's share of the blame on w. Under the tape: Siggy's face and what she says, and the five tapes with a tick or a cross for the current knobs.",
    science: [
      "The unit: h_t = tanh(w·h_{t−1} + u·x_t), h_0 = 0 (Aggarwal's slides write h_t = tanh(W_xh x_t + W_hh h_{t−1}), with the weight matrices \"shared across layers\").",
      "Unrolling: Rumelhart, Hinton & Williams (1986) showed a recurrent net run for a while behaves like a feedforward net with \"the weights at each level ... the same\", and that the changes for each copy are added: \"the sum of these individually prescribed changes\". Backpropagation through time is backprop on that unrolled graph (Goodfellow et al. 2016, §10.2); Werbos (1990) is the classic tutorial.",
      "Parameter sharing \"makes it possible to extend and apply the model to examples of different forms (different lengths, here)\" (Goodfellow et al. 2016, ch. 10).",
      "History: Jordan (1986) fed a network's outputs back in; Elman (1990) fed back its hidden units through \"context units\" (the simple recurrent network). Elman trained his with ordinary backprop at each step, with the copy-back connections \"fixed at 1.0\"; he didn't use backpropagation through time.",
      "Holding a memory with w > 1 works because the unit has two settled states (near +0.86 and −0.86 at w = 1.5). Bengio, Simard & Frasconi (1994) call storing a bit this way \"information latching\" and show it fights with learning by gradient descent over long spans: Toy 8.3.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §8.2 \"The Architecture of Recurrent Neural Networks\" (p. 267), §8.2.2 \"Backpropagation Through Time\" (p. 273); first-edition slides: http://www.charuaggarwal.net/Chap7slides.pdf",
      "Elman, \"Finding structure in time\", Cognitive Science 14 (1990) 179–211, doi:10.1207/s15516709cog1402_1",
      "Jordan, Serial Order: A Parallel Distributed Processing Approach, ICS Report 8604, UC San Diego, 1986",
      "Rumelhart, Hinton & Williams, \"Learning internal representations by error propagation\", in Parallel Distributed Processing, vol. 1, MIT Press 1986, ch. 8, pp. 354–355",
      "Werbos, \"Backpropagation through time: what it does and how to do it\", Proceedings of the IEEE 78(10) (1990) 1550–1560, doi:10.1109/5.58337",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, ch. 10, https://www.deeplearningbook.org/contents/rnn.html",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-8-facts.md",
    ],
  };
}
