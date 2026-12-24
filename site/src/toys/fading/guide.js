// guide.js · Toy 4.2's briefing for a learner's AI helper, served as /fading/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or checked by tests/fading.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MISSIONS, RANGES, START, work } from "./world.js";
import { sizeWords } from "../../widgets/graph/words.js";

export function fadingGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it).
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "fading") };
  const at = (s) => sizeWords(work({ ...START, ...s }).bottom);
  return {
    toy,
    code,
    goal: "Send a learning signal down a tall stack of layers, see how much of it reaches the bottom, and find settings that keep it from fading away or blowing up. The stack is made of copies of Siggy's neuron (Siggy is a cartoon black kitten): each layer takes the answer from below, times a pull (weight), plus a mood (bias), through a bend (an S curve, the sigmoid, or ReLU). The signal is how far the top answer moves per tiny nudge at each layer (the backpropagated gradient); it starts at 1 at the top. Four missions: keep it steady (between 1/2 and 2) through 20+ layers with an S, and with ReLU; switch a ReLU layer off so the signal at the bottom becomes exactly 0; and make an S stack's signal explode past 1,000.",
    tutoring: [
      "Ask before telling. \"Each layer multiplies by pull × slope. What happens if that's 0.25, ten times?\" works better than the answer.",
      "Don't hand over mission settings unless they ask outright. Hints, in order: (1) one way is to make every layer pass exactly 1: the S's slope is at most 0.25, at a total of 0, so a pull of 4 with every total at 0 (with the clue at 0.5, a mood of −2); other settings can win too, by growing and shrinking in turn; (2) ReLU's slope is 1 when it's on, so each layer passes its pull; (3) a negative mood pulls totals below 0; (4) a pull above 4 with the totals near 0 for long enough (one way: pull 6, mood −3, clue 0.5, and 18+ layers; or pull 8, mood −4, clue 0.5, 10+ layers).",
      "A bigger pull does not rescue an S stack in general: it pushes totals onto the flat ends where the slope is near 0 (Hochreiter & Schmidhuber 1997: \"the use of larger initial weights will not help\"). The knife edge only works while every total is exactly 0; moving the clue a little makes it fizzle.",
      "ReLU and careful initialization are partial fixes (Aggarwal's word). ReLU removes the 0.25 cap but the pull still multiplies, and an off unit (total below 0) passes back nothing for this input; it's only called dead if it's off for every input. One off layer stops this whole stack only because each layer is one neuron wide. At a total of exactly 0, ReLU has a corner and no slope; this toy uses 0 there (and counts totals within 1e-12 of 0 as 0, because slider steps like 0.05 aren't stored exactly). Real initialization draws random pulls of both signs, with a spread set by layer width; the toy's single hand-picked pull only stands in for the idea.",
      "The toy measures sensitivity only (no ouch, no steps). In training, each layer's own blames are built from the signal reaching it, so a faded signal makes the bottom layers' blames tiny and learning there crawls; it doesn't stop.",
      "This toy shares one pull and one mood across every layer, much as a recurrent network reuses its pulls through time. Real feedforward networks have their own pulls at each layer, many neurons per layer, and, carefully scaled, can largely avoid the problem (Goodfellow et al. 2016, §8.2.5).",
      "Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks).",
      "Toy words first: the signal (backpropagated gradient, here the sensitivity of the top answer), pull × slope (a layer's local derivative), fading (vanishing gradients), blowing up (exploding gradients), the flat ends (saturation), switched off (an inactive ReLU for this input), careful starting pulls (initialization). The learners are often outside computer science; keep math optional.",
    ],
    steps: STEPS,
    world: `**The stack:** layers (${RANGES.depth.min} to ${RANGES.depth.max}), bend (S curve or ReLU), pull w (${RANGES.pull.min} to ${RANGES.pull.max}), mood b (${RANGES.mood.min} to ${RANGES.mood.max}), clue x (${RANGES.clue.min} to ${RANGES.clue.max}). Every layer: total = w × (answer from below) + b; answer = bend(total). The signal at the top is 1; each layer hands it down times w × (the bend's slope at its total).
With an S, a pull of 1, no mood and a clue of 0.5: ${at({ depth: 3 })} reaches the clue through 3 layers, ${at({ depth: 10 })} through 10, ${at({ depth: 30 })} through 30.
Controls: the layers slider, the bend choice, the pull, mood and clue sliders, and a "look at layer" slider (or tap a bead) that shows one layer's total, slope and pull × slope. Not every control shows on every tour step.

**Missions:**
${MISSIONS.map((m, i) => `${i + 1}. ${m.title}: ${m.task}`).join("\n")}`,
    glow: "The chart lies the stack on its side: the clue on the left, the top on the right, a bead per layer. Above each bead, a dot shows the signal's size there, on a scale where each gridline is 1,000 times smaller than the one above it, so a steady shrink is a straight slope. Beads glow green with the signal (fading as it fades) and orange where it's bigger than 1. A cross on the floor means exactly 0; a down-triangle on the floor means smaller than the chart shows (but not 0); an up-triangle at the ceiling means off the chart (more than a million). The picked layer's value is written by its dot, and a small sketch shows where its total sits on its bend. The line under the chart writes the multiplication out, clue to top.",
    science: [
      "Signal at the clue = ∏ w · f′(z_k), one factor per layer (the chain rule). For the S, f′(z) = σ(z)(1 − σ(z)) ≤ 0.25, so with |w| ≤ 1 ten layers pass at most 0.25¹⁰ ≈ 9.5 × 10⁻⁷ (Aggarwal's slides: \"less than 0.25¹⁰ ≈ 10⁻⁶\").",
      "A factor above 1 with an S needs |w| > 4 and a total near 0; with |w| → ∞ the slope goes to zero faster than w grows (Hochreiter & Schmidhuber 1997, §3.1.3).",
      "ReLU: \"no gradient vanishing effect due to activation non-linearities of sigmoid or tanh units\" on the active paths (Glorot, Bordes & Bengio 2011); inactive units pass nothing (Goodfellow et al. 2016, §6.3.1).",
      "Initialization: Glorot & Bengio 2010 (Var[W] = 2/(n_in + n_out), derived for tanh-like units with f′(0) = 1); He et al. 2015 (std √(2/n) for ReLU): \"avoid reducing or magnifying the magnitudes of input signals exponentially\".",
      "History: Hochreiter's 1991 diploma thesis (German, recurrent networks) and Bengio, Simard & Frasconi 1994 (recurrent networks); \"independently discovered by separate researchers\" (Goodfellow et al. 2016, §10.7). Glorot & Bengio 2010 studied deep feedforward networks.",
      "Exploding signals are commonly clipped (Pascanu, Mikolov & Bengio 2013).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §4.3.2 \"The Vanishing and Exploding Gradient Problems\" (p. 124), §4.4.1–4.4.2, §4.5.1; first-edition slides: http://www.charuaggarwal.net/Chap3slides.pdf",
      "Hochreiter & Schmidhuber, \"Long short-term memory\", Neural Computation 9(8) (1997) 1735–1780, doi:10.1162/neco.1997.9.8.1735",
      "Bengio, Simard & Frasconi, IEEE Trans. Neural Networks 5(2) (1994) 157–166, doi:10.1109/72.279181",
      "Glorot & Bengio, AISTATS 2010, https://proceedings.mlr.press/v9/glorot10a.html; He, Zhang, Ren & Sun, ICCV 2015, doi:10.1109/ICCV.2015.123; Glorot, Bordes & Bengio, AISTATS 2011, https://proceedings.mlr.press/v15/glorot11a.html",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, https://www.deeplearningbook.org (§6.3.1, §8.2.5, §10.7)",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.5-4.2-4.5-facts.md",
    ],
  };
}
