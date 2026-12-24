// guide.js · Toy 9.2's briefing for a learner's AI helper, served as /stride/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3) (v0.2: leftover room vs skipped squares told apart; every
//   shortcut says it assumes steps of 1; the 1989 padding as a reconstruction)
// Practical: built from the toy's own files (steps, world, size.js); tests/stride.test.js checks it.
// Philosophical: the helper should teach the count, not the formula. A learner who can count the
// window's starting spots can rebuild the formula any time; one who memorized it can't.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { N, KS, PS, SS, ROUNDS } from "./world.js";

export const GOAL = "predict how many squares wide the map will be, for any picture, window, padding and step, before the window slides.";

export function strideGuide(code) {
  const entry = TOYS.find((t) => t.slug === "stride");
  const toy = { ...entry, minutes: entry.minutes ?? 12 };
  const fmt = (x) => `picture ${x.n}, window ${x.k}, padding ${x.p}, step ${x.s}`;
  return {
    toy,
    code,
    goal: `The page's goal: "${GOAL}" The challenge has ${ROUNDS.length} rounds (${ROUNDS.map((r, i) => `${i + 1}. ${r.name.toLowerCase()}`).join("; ")}). In a round the settings are locked; the learner types the map's width, then "Slide to check" judges it before the map is shown. A wrong answer shows the true width and the count, and the next try at that round brings new numbers with the same idea, so the answer they just saw can't be reused.`,
    tutoring: [
      "Ask before telling. \"Where can the window's left edge start? Where must it stop?\" works better than the formula.",
      "Teach the count first: the window's left edge starts at 0, s, 2s, ... as long as the whole window fits in the padded picture. The number of starting spots is the map's width. The formula floor((n + 2p − k) / s) + 1 is the same count: the room to move (n + 2p − k), in whole steps of s (round down), plus the first spot.",
      "Don't give the answer to a round. Ask them to say the room to move, then how many whole steps fit, then add the first spot.",
      "The commonest slips: forgetting the +1 (the first spot), adding padding only once instead of on both sides (2p), and rounding up when a step doesn't fit (it rounds down: only whole steps count).",
      "Leftover room and skipped squares are different things. Leftover room may fall in the padding (then every picture square can still be covered) or in the picture (then the last columns and rows are missed). Separately, a step wider than the window jumps over squares in the middle even when the steps fit exactly (try a 1-wide window with steps of 2). The bench hatches every square the window never covers.",
      "The map has as many rows as columns here, so a 6-wide map is 6 by 6: 36 squares. A step of 2 keeps every other row and every other column of the step-1 stops, about a quarter of them.",
      "The picture is the middle of Siggy's 16-by-16 portrait; its content doesn't change the map's size. The filter is all 1s, so each map square is just the ink under the window: that keeps attention on size.",
      "Pictures and windows are square here, so one number (the width) is the whole answer. For a picture of different width and height, the rule works on each direction separately.",
      "Use their words first: window, pretend paper, step, map. The textbook words are filter (kernel), zero padding, stride, feature map. At stride 1: \"valid\" (no padding) gives n − k + 1, \"same\" or \"half\" (p = (k − 1)/2, odd k only) keeps the width n, and \"full\" (p = k − 1) gives n + k − 1. With bigger steps, use the full rule.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Settings: picture width n from ${N.min} to ${N.max} (the middle n by n of Siggy's portrait), window width k in {${KS.join(", ")}}, padding p in {${PS.join(", ")}} rings of zeros ("pretend paper"), step (stride) s in {${SS.join(", ")}}. The picture canvas shows the padded picture: dotted squares are padding; hatched squares are never covered by the window (when steps don't fit evenly, or, with the "how often" view on, squares looked at 0 times). The map and the count wait for Slide after every change. The "how often" view writes on each picture square how many of the window's stops include it.

The rounds' first tries: ${ROUNDS.map((r, i) => `round ${i + 1}: ${fmt(r.tries[0])}`).join("; ")}. Later tries use other settings of the same kind.`,
    glow: "No kitten glow: the orange box on the picture is the window at its current stop, and the orange outline on the map is the square that stop made. Darker map squares had more ink under the window.",
    science: [
      "Output width = floor((n + 2p − k) / s) + 1 (Dumoulin & Visin 2016, arXiv:1603.07285, Relationship 6). Without padding at stride 1: n − k + 1.",
      "At stride 1: half (same) padding p = (k − 1)/2 keeps the width for odd k; full padding p = k − 1 grows it by k − 1 (Dumoulin & Visin; Goodfellow et al. 2016 §9.5 gives MATLAB's names valid, same and full).",
      "Without padding, border squares are covered by fewer window stops: on a 5-by-5 picture with a 3-wide window, a corner once and the center nine times; with one ring of padding, the corner four times; with two, every square nine times. Goodfellow et al. (§9.5): border pixels \"influence fewer output pixels\" and can be \"somewhat underrepresented\".",
      "A stride of s keeps every s-th stop of the stride-1 slide, across and down (Dumoulin & Visin §1.1). The floor in the formula drops the leftover room; in an unpadded picture that leaves its last columns and rows unread, as Dumoulin & Visin note (\"some input units are left out\"). With padding the leftover may be pretend paper, and s > k skips squares in the middle regardless.",
      "Real networks: VGG pads 3x3 convolutions by 1 to keep the size (Simonyan & Zisserman 2015); AlexNet's first layer uses 11x11 filters at stride 4; LeCun et al. (1989) used stride 2 and a 'virtual background plane' of −1 (blank, in their images' scale) past the edges; their first layer's 8-by-8 maps from 16-by-16 digits are reproduced by two equal rings, our reconstruction (the paper doesn't give the arrangement).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.2.1 padding, §9.2.2 strides).",
      "Dumoulin & Visin, A guide to convolution arithmetic for deep learning, arXiv:1603.07285 (2016).",
      "Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §9.5, deeplearningbook.org.",
      "LeCun et al. 1989, Neural Computation 1(4):541-551, doi:10.1162/neco.1989.1.4.541.",
      "The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.1-9.2-9.3-facts.md",
    ],
  };
}
