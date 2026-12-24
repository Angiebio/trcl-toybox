// guide.js · Toy 8.4's briefing for a learner's AI helper, served as /lstm/agents.md.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or checked by tests/lstm.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { TAPES, DIALS, DIAL_RANGE, DIAL_NAMES, U, SURE, SOLUTION_COUNT, allRight } from "./world.js";

export const GOAL = "set the three gates on Siggy's memory belt so she remembers the last squeak or woof across a forty-step tape of rustling grass, on all five tapes at once.";

/** How many settings of the five dials solve all five tapes (every step of every dial). Slow (four million
 *  settings), so the page states SOLUTION_COUNT and tests/lstm.test.js checks it against this. */
export function countSolutions() {
  const g = Array.from({ length: Math.round((DIAL_RANGE.max - DIAL_RANGE.min) / DIAL_RANGE.step) + 1 }, (_, i) => Math.round((DIAL_RANGE.min + i * DIAL_RANGE.step) * 100) / 100);
  let n = 0, all = 0;
  for (const kS of g) for (const kR of g) for (const wS of g) for (const wR of g) for (const o of g) {
    all++;
    if (allRight({ kS, kR, wS, wR, o })) n++;
  }
  return { solutions: n, settings: all };
}

export function lstmGuide(code) {
  const found = SOLUTION_COUNT;
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it).
  const toy = { minutes: 15, ...TOYS.find((t) => t.slug === "lstm") };
  return {
    toy,
    code,
    goal: `Set the three gates on Siggy's memory belt so she remembers the last squeak or woof across a forty-step tape of rustling grass, on all five tapes at once. Siggy (a cartoon black kitten) has one LSTM cell: a belt (the cell state c) and three gates, each from 0 (shut) to 1 (open). Each step: kept = keep × belt; belt = kept + write × tanh(${U} × sound); answer = show × tanh(belt). Keep is the forget gate f (1 keeps everything), write the input gate i, show the output gate o. A squeak is +1, a woof −1, a rustle a small value between −0.3 and 0.3. She says squeak at +${SURE} or more and woof at −${SURE} or less (our game rule; her answer is not a probability), and can't remember in between. The learner sets keep and write separately for a squeak-or-woof and for a rustle, and show once: five dials. The challenge: one setting that gets all five 40-step tapes right.`,
    tutoring: [
      "Ask before telling. \"What happens to the belt on a rustle if keep is 0.95, thirty-nine times?\" works better than the answer.",
      `Don't hand over a winning setting unless they ask outright. ${found.solutions.toLocaleString("en-US")} of the ${found.settings.toLocaleString("en-US")} dial settings solve all five tapes. Hints, in order: (1) on a rustle, keep has to be all the way at 1: even 0.95 keeps only 0.95³⁹ ≈ 0.135 of the belt; (2) on a rustle, write has to be shut (0), or the rustles pile up and drag the memory off; (3) write on a squeak or woof wide open, and show near 1, so the answer gets past ${SURE}; (4) on a squeak or woof, keep has to be low, so a new noise replaces the old one instead of adding to it (two tapes have a squeak and then a woof, or a woof and then a squeak).`,
      "Keep (the forget gate) means keep: 1 keeps everything, 0 forgets everything. Its textbook name is the opposite way round, which trips people up.",
      "Why the belt matters: on the way back, the belt multiplies by keep and nothing else (no tanh slope), so with keep at 1 a nudge to the belt at step 1 is still all there at step 40 (the bottom row, the signal, shows exactly 1). Compare Toy 8.3, where a memory held by a pull of 1.5 passes back about 0.39 per step. Along the belt's own road the slope is exactly the forget gate's value (Aggarwal's slides: \"Partial derivative of c_t with respect to c_{t−1} is f\").",
      "LSTM doesn't make vanishing gradients impossible: with keep below 1 the belt's road still shrinks as keep^steps, and other roads through the network can still fade. Aggarwal's wording: \"less likely to cause vanishing gradients\".",
      "Simplifications to say if asked: in a real LSTM each gate is a sigmoid neuron that looks at the current input and the last answer h (f = σ(W_f x + R_f h + b_f)); here each gate's openness is set by hand for two kinds of sound, and nothing looks at the last answer. With the sound coded as one number (−1 to 1), one sigmoid gate couldn't do this: a sigmoid of one number can't open for both +1 and −1 yet shut near 0, so a real gate needs a feature like \"is this a squeak or a woof?\" or several input numbers. A sigmoid gate gets very close to 0 and 1 but never exactly; the dials allow exact 0 and 1 so the extremes are easy to see, and the challenge's strictness (keep exactly 1 and write exactly 0 on a rustle) comes from the dial steps and the forty-step tapes. In this toy the belt is the only road between steps, so d c_T/d c_1 = ∏ f is the whole derivative; in a full LSTM it's the direct belt path, and other paths through h also carry learning signal. Real LSTMs carry many numbers per step, and learning sets their gates' pulls.",
      "History, carefully: Hochreiter & Schmidhuber described LSTM in a 1995 technical report and published it in 1997; that cell had input and output gates and a self-connection fixed at 1.0 (the constant error carousel), but no forget gate. Gers, Schmidhuber & Cummins added the forget gate (ICANN 1999; Neural Computation 2000). The \"conveyor belt\" picture is Christopher Olah's (2015 blog post).",
      "Toy words first: belt (cell state c), keep (forget gate f), write (input gate i), show (output gate o), answer (hidden state h), the new sound ready to write (the candidate, tanh of the input). The learners are often outside computer science; keep math optional.",
    ],
    steps: STEPS,
    world: `**Sounds:** a squeak (+1), a woof (−1), a rustle (a value from −0.3 to 0.3; on each tape the rustles lean against the memory she should keep). Each tape is 40 steps.
**Dials:** ${DIALS.map((k) => DIAL_NAMES[k]).join("; ")}; each from ${DIAL_RANGE.min} to ${DIAL_RANGE.max} in steps of ${DIAL_RANGE.step}.
**What she says at the end:** "squeak" if her last answer is at least ${SURE}, "woof" if at most −${SURE}, otherwise "can't remember".
**The five tapes (the challenge):**
${TAPES.map((t, i) => `${i + 1}. ${t.title} → ${t.want}`).join("\n")}
Controls: the five dials, the five tape buttons, and a "look at step" slider (or tap a step on the tape) that works one step's gates out. Not every control shows on every tour step.`,
    glow: "The tape runs left to right, one column per sound (a mouse for a squeak, a dog for a woof, a tuft of grass for a rustle, with its value). Under the sounds, the belt: a lilac conveyor band with the belt's number at each step as an orange bar up or a lilac bar down. A write chip comes down from each sound onto the belt, and a keep chip sits on the belt between steps; under the belt, her answer at each step, with a show chip on the arrow down. Each chip shows its gate's openness as a number (×1, ×0, ×0.5) and a thin green fill. From tour step 4: a green line of dots, the signal along the belt: of a tiny bit added to the belt at each step, how much is still on the belt at the end, on a scale where each gridline is 1,000 times smaller (a cross on the floor is exactly 0).",
    science: [
      "The cell (vanilla LSTM without peepholes, Greff et al. 2017): c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t, h_t = o_t ⊙ tanh(c_t), with f, i, o sigmoid gates and g = tanh(...) the candidate.",
      "∂c_t/∂c_{t−1} = f_t along the belt, so ∂c_T/∂c_1 = ∏ f_t: exactly 1 when every keep is 1 (the 1997 constant error carousel: identity activation and self-weight 1.0).",
      "Gers, Schmidhuber & Cummins (2000): \"we replace standard LSTM's constant CEC weight 1.0 by the multiplicative forget gate activation\"; they started it near 1, so the cell \"will not explicitly forget anything until it has learned to forget.\"",
      "Greff et al. (2017): \"the forget gate and the output activation function [are] its most critical components\". Jozefowicz et al. (2015): \"adding a bias of 1 to the LSTM's forget gate closes the gap between the LSTM and the GRU.\"",
      "Olah (2015): \"The cell state is kind of like a conveyor belt.\"",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §8.5 \"Long Short-Term Memory (LSTM)\" (p. 285), §8.6 \"Gated Recurrent Units (GRUs)\" (p. 287); first-edition slides: http://www.charuaggarwal.net/Chap7slides.pdf",
      "Hochreiter & Schmidhuber, \"Long short-term memory\", Neural Computation 9(8) (1997) 1735–1780, doi:10.1162/neco.1997.9.8.1735",
      "Gers, Schmidhuber & Cummins, \"Learning to forget: continual prediction with LSTM\", Neural Computation 12(10) (2000) 2451–2471, doi:10.1162/089976600300015015",
      "Greff, Srivastava, Koutník, Steunebrink & Schmidhuber, \"LSTM: a search space odyssey\", IEEE TNNLS 28(10) (2017) 2222–2232, doi:10.1109/TNNLS.2016.2582924",
      "Jozefowicz, Zaremba & Sutskever, \"An empirical exploration of recurrent network architectures\", ICML 2015, PMLR 37:2342–2350",
      "Olah, \"Understanding LSTM Networks\" (2015), https://colah.github.io/posts/2015-08-Understanding-LSTMs/",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-8-facts.md",
    ],
  };
}
