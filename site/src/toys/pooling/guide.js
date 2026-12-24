// guide.js · Toy 9.3's briefing for a learner's AI helper, served as /pooling/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3) (v0.2: the goal names all three slides and the dot; one
//   window's counts; max as the strongest response, not a yes or no; three kinds of "not minding")
// Practical: built from the toy's own files (steps, world, pool.js); the shares it states are
// computed by world.js forgiveness() and checked by tests/pooling.test.js.
// Philosophical: the helper's most useful sentence here is "it depends where the dot sits in its
// window". Everything true about pooling's tolerance follows from that.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { PICTURES, CHALLENGE, DOT, REACH, forgiveness } from "./world.js";

export const GOAL = "shrink Siggy's picture by pooling, then slide a dot to find one slide the smaller map ignores, one it notices, and one that just moves it over.";

export function poolingGuide(code) {
  const entry = TOYS.find((t) => t.slug === "pooling");
  const toy = { ...entry, minutes: entry.minutes ?? 12 };
  const f2 = forgiveness(2), f4 = forgiveness(4);
  return {
    toy,
    code,
    goal: `The page's goal: "${GOAL}" The challenge has three parts ("n of 3"): ${CHALLENGE.map((c) => `${c.name.toLowerCase()} (${c.needs})`).join("; ")}. Each is judged against the picture as it was before any slide, and only for slides the learner made with the slide buttons.`,
    tutoring: [
      "Ask before telling. \"Which window is the dot in now? Which one will it be in after you slide it?\" works better than the answer.",
      `The rule behind the first two parts: with max pooling, a lone dot can move anywhere inside its own window and the small map doesn't change; one square out of its window and it does. The dot starts at row ${DOT[0] + 1}, column ${DOT[1] + 1}, the top-left square of its 2-by-2 window, so sliding it right or down is forgiven, and left or up is noticed. Let them find that.`,
      "A whole-window slide (2 squares with 2-by-2 windows, 4 with 4-by-4), straight, moves the small map over by exactly one square, as long as nothing slides off the edge. That's the third part.",
      `Don't overclaim. Pooling makes a network a little less fussy about small shifts; it doesn't make it shift-proof. With the dot on each spot of one window in turn, four slides each, its one-square slides are forgiven ${f2.forgiven} of ${f2.tried} times (${Math.round(f2.share * 100)}%) with a 2-by-2 window and ${f4.forgiven} of ${f4.tried} (${Math.round(f4.share * 100)}%) with 4-by-4. With Siggy's whole portrait and 2-by-2 max pooling, none of the four one-square slides is forgiven.`,
      "For pictures of 0s and 1s, max pooling notices a slide exactly when some window gains its first ink or loses its last; ink can cross between windows unnoticed if every window keeps some. On graded maps (Siggy's edges), max keeps the strongest response in each window, not a yes or no.",
      "Three different kinds of \"not minding\": forgiven here means every number of the small map stayed the same (exact invariance to that slide); \"most numbers stayed the same\" is the weaker sense Goodfellow et al. mean by approximately invariant; a whole-window slide moving the small map over is equivariance (the map moves with the picture). None of them says what a whole network would decide.",
      "Every comparison is with the starting picture (before any slide). Press \"Back to start\" before trying another direction; for a whole-window slide, press the same arrow twice.",
      "Max keeps the biggest number in each window; average keeps the mean. They agree when every square in the window is the same.",
      "Use their words first: small map, window, slide, forgiven. The textbook words are pooled feature map, pooling region, translation (shift), and \"approximately invariant to small translations\" (Goodfellow et al. 2016).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Pictures (16 by 16, each square scaled 0 to 1 here): ${Object.values(PICTURES).map((p) => p.name).join(", ")}. "Siggy's edges" is Toy 9.1's all-edges filter [0 -1 0 / -1 4 -1 / 0 -1 0] run on her portrait with one ring of zero padding (so it stays 16 wide), negatives set to 0 (ReLU), divided by 4 so it fits 0 to 1: a real feature map. Pooling: max or average, over 2-by-2 or 4-by-4 windows that don't overlap (16 by 16 becomes 8 by 8 or 4 by 4). The slide buttons move the whole picture one square at a time, up to ${REACH} each way; what slides off the edge is lost and paper slides in. Drawing on the picture makes the drawing the new start (the slide resets). Tapping a square of the small map shows its window's numbers, the max and the average.`,
    glow: "No kitten glow: the orange box on the picture is the window behind the small-map square shown up close (outlined in solid orange). After a slide, every small-map square that differs from before the slide gets a dashed orange outline, and the page counts them.",
    science: [
      "Max pooling: the largest value in each window. Average pooling: the mean. With window size w and step w (no overlap), a 16-wide map becomes 16/w wide; in general floor((n − w)/s) + 1 (Dumoulin & Visin 2016, Relationship 7).",
      `Exact tolerance for a lone dot under max pooling: a one-square slide is forgiven when it stays inside the dot's window. Over the spots of one window, four slides each, that's (w − 1)/w: ${f2.forgiven} of ${f2.tried} (half) for w = 2, ${f4.forgiven} of ${f4.tried} (three quarters) for w = 4. A slide of exactly w moves the pooled map by one square (whatever falls off the edge is lost).`,
      "Goodfellow, Bengio & Courville (2016, §9.3): pooling helps make the representation \"approximately invariant to small translations\": \"the values of most of the pooled outputs do not change.\" Azulay & Weiss (2019, JMLR 20(184)): in their tests of large modern networks, shifting a picture down by one pixel changed the network's top answer on as many as 30% of images, depending on the network; strided subsampling ignores the sampling theorem. Zhang (2019, ICML): max pooling is a dense max followed by naive subsampling; blurring before subsampling restores some shift invariance.",
      "Overlapping pooling (AlexNet, 3-wide windows 2 apart) cut top-1/top-5 error by 0.4/0.3 points (Krizhevsky et al. 2012); Scherer et al. (2010) found max pooling significantly better than subsampling, and overlap no significant improvement.",
      "Biology: Hubel & Wiesel's (1962) complex cells responded to a properly oriented line or edge \"wherever it was placed in the field\", and they proposed, \"obviously tentative\", that complex cells pool simple cells with the same orientation at shifted positions. Fukushima's neocognitron (1980) built that as fixed C-cell layers over S-cells. Goodfellow et al. (§9.10): complex cells \"are invariant to small shifts in the position of the feature. This inspires the pooling units of convolutional networks.\"",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.2.3 ReLU, §9.2.4 pooling, §9.4.1 AlexNet).",
      "Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §9.3 and §9.10, deeplearningbook.org.",
      "Azulay & Weiss 2019, JMLR 20(184):1-25, jmlr.org/papers/v20/19-519.html; Zhang 2019, ICML, arXiv:1904.11486.",
      "Hubel & Wiesel 1962, J. Physiol. 160:106-154, doi:10.1113/jphysiol.1962.sp006837; Fukushima 1980, doi:10.1007/BF00344251.",
      "Krizhevsky, Sutskever & Hinton 2012, NeurIPS; Scherer, Müller & Behnke 2010, ICANN, doi:10.1007/978-3-642-15825-4_10.",
      "The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.1-9.2-9.3-facts.md",
    ],
  };
}
