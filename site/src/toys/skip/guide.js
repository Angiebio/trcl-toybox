// guide.js · Toy 4.5's briefing for a learner's AI helper, served as /skip/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/skip-gemini/): the page's new goal; the block is the "ReLU before addition" shape,
//   not the follow-up's recommended one; a skip carries the signal past a layer but doesn't teach it.
// Practical: everything here is read from the toy's own files or checked by tests/skip.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MISSIONS, RANGES, START, work } from "./world.js";
import { sizeWords } from "../../widgets/graph/words.js";

export function skipGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it).
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "skip") };
  const w = work(START), w30 = work({ ...START, depth: 30 });
  return {
    toy,
    code,
    goal: "Compare a tall stack with the same stack with a shortcut around every layer, and see how much more of the learning signal reaches the bottom; then find out exactly why, and when it still fails. The stack is made of copies of Siggy's neuron (Siggy is a cartoon black kitten): pull (weight) × the answer from below, plus mood (bias), through a bend (an S curve or ReLU). With a skip, each layer hands on its answer plus its own input (a residual block). The signal is how far the top answer moves per tiny nudge at each layer, starting at 1 at the top. Four missions: get the signal through 30 S layers with skips (between 1/2 and 2) while the plain stack's falls below a millionth; make every layer pass back nothing and see the skips still deliver exactly 1; make the skip stack's signal smaller than 1/1000 anyway; make it bigger than 1,000.",
    tutoring: [
      "Ask before telling. \"A block has two roads back. What does the road around the layer multiply by?\" works better than the answer.",
      "The signal is a sensitivity (how much the top answer moves per tiny nudge at a layer), and sizes like '1 in 2.87 million' are shares of the 1 at the top, not chances. The one sentence to protect: a block passes the signal back times 1 + (the layer's own road, pull × the bend's slope). The bend's slope is never negative; the pull can be. The 1 is the skip road's slope, exactly 1, and nothing on the bench can change it. It is a road, not a promise: a negative layer road eats into it (exactly −1 cancels it to 0), and a big positive one makes the signal grow.",
      "Don't hand over mission settings unless they ask outright. Hints, in order: (1) the tour's stack, with more layers; (2) a pull of 0 makes every layer's road 0; (3) mission 3 is by size (either sign): one way is a layer road of exactly −1, with the S a pull of −4 with that layer's total at 0 (clue 0.5, mood 2), or with ReLU on a pull of −1 (clue 0.5, mood 1); (4) ReLU, on, with a positive pull: each block passes back 1 + pull.",
      "The toy's block is y = bend(pull × input + mood) + input: a clean shortcut (slope exactly 1, nothing after the sum), but its layer ends in the bend, so with the S or ReLU it can only add. That is the \"ReLU before addition\" arrangement He et al.'s Identity Mappings paper tried and found worse (7.84% vs 6.61% CIFAR-10 error for ResNet-110, Table 2) because the residual is non-negative and the forward signal only grows; their recommended block puts the activation before the weights (pre-activation). Don't call the toy's block the recommended form.",
      `A skip carries the signal past a layer to the layers below; it doesn't teach that layer. A layer's own pull and mood learn through its own slope, so a flat or dead layer still learns nothing. In the 30-layer S stack (mission 1), the totals climb to about ${w30.skip.layers.at(-1).total.toFixed(1)} and ${w30.skip.layers.filter((l) => l.road < 0.01).length} of 30 layers have a road under 0.01: the signal gets past them on the skips, but they would barely learn. Real ResNets use normalization.`,
      "Don't overclaim history. The 2016 ResNet paper says vanishing gradients had been \"largely addressed\" by initialization and normalization, and that its problem (deeper plain nets training worse) was \"unlikely to be caused by vanishing gradients\"; its stated idea was that residuals are easier to optimize. The +1 argument is from the follow-up (He et al., Identity Mappings, 2016), which says cancellation is \"unlikely\" \"for a mini-batch\". Veit et al. (2016): residual networks \"do not resolve the vanishing gradient problem by preserving gradient flow throughout the entire depth\"; they shorten the effective paths. Shortcuts predate ResNet (highway networks, May 2015, gated).",
      "The roads: n skips make 2ⁿ roads (around or through each layer). The bars add them up by how many layers they pass through. At the starting settings short roads carry most of the signal and the road through every layer is the faintest (fainter than the plain stack, because the skips change what reaches each layer on the way up); when the layers' own roads are big (ReLU, pull 2), the long roads carry the most. Veit et al.'s short-paths result is a measurement on trained networks, not a law.",
      "The toy's stack is one neuron per layer, one shared pull and mood. With the S, sums grow as you go up (every S adds something positive), which helps level the skip stack's signal off; real ResNets use normalization and careful starting pulls.",
      "Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks).",
      "Toy words first: skip (skip connection, identity shortcut), block (residual block), the layer's own road (the residual branch's derivative), what a block passes back (its local derivative, 1 + ∂F/∂x), the signal (backpropagated gradient, here the sensitivity of the top answer). The learners are often outside computer science; keep math optional.",
    ],
    steps: STEPS,
    world: `**The stack:** layers (${RANGES.depth.min} to ${RANGES.depth.max}), bend (S curve or ReLU), pull w (${RANGES.pull.min} to ${RANGES.pull.max}), mood b (${RANGES.mood.min} to ${RANGES.mood.max}), clue x (${RANGES.clue.min} to ${RANGES.clue.max}). Each layer: total = w × (what comes in) + b; answer = bend(total). Plain: the layer hands on its answer. With a skip: answer + its input. Both stacks always share the same settings.
At the start (S, pull 1, mood 0, clue 0.5, 10 layers): plain ${sizeWords(w.plainBottom)} reaches the clue; with skips, ${sizeWords(w.skipBottom)}.
Views: "The whole stack" (the chart with both lines, the signal reaching the clue through each, and the road-length bars) and "One block" (the picked layer's block drawn as a relay; tap its input to light both roads, written out and added). On the right: a "look at layer" slider showing that layer's total, slope, own road, what the block passes back, and a sketch of its bend.

**Missions:**
${MISSIONS.map((m, i) => `${i + 1}. ${m.title}: ${m.task}`).join("\n")}`,
    glow: "On the chart, the clue is on the left and the top on the right; each dot is the signal at that layer's output, 1 at the top, each gridline 1,000 times smaller; a hollow dot is negative. The plain stack is the dashed purple line; the stack with skips the solid green one. A cross on the floor means exactly 0; a down-triangle, too small to show; an up-triangle, off the top. In the block view, green numbers on the arrows are local slopes; the lit roads are the two from the block's input to its output. The bars (Fig. 2) are to scale, so roads carrying a millionth look flat.",
    science: [
      "A block y = F(x) + x has slope 1 + F′(x); a stack of them passes back ∏(1 + w f′(z_k)), which multiplies out into 2ⁿ road products (one per choice of skip or layer at each block).",
      "He, Zhang, Ren & Sun (2016, Identity Mappings): the gradient splits into a term that \"propagates information directly without concerning any weight layers\" and one through the weight layers; cancellation is \"unlikely\" \"for a mini-batch\"; a scaled shortcut λ makes the product \"exponentially large\" (λ > 1) or \"exponentially small and vanish\" (λ < 1).",
      "He, Zhang, Ren & Sun (2016, CVPR): \"We hypothesize that it is easier to optimize the residual mapping\"; vanishing gradients \"largely addressed by normalized initialization … and intermediate normalization layers\"; degradation \"unlikely to be caused by vanishing gradients\". ILSVRC 2015: an ensemble with 3.57% top-5 test error, first place; a 1,202-layer CIFAR-10 network trained to under 0.1% training error but tested worse than their 110-layer one.",
      "Veit, Wilber & Belongie (2016): residual networks are a collection of 2ⁿ paths; \"most of the gradient in a residual network with 110 layers comes from paths that are only 10-34 layers deep\".",
      "Shortcuts predate ResNet; highway networks (Srivastava, Greff & Schmidhuber, May 2015) used gated shortcuts. LSTM's constant error carousel (1997) is a slope-1 road through time.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §4.4.3 \"Using Skip Connections\" (p. 131), §9.4.5 \"ResNet\" (p. 335).",
      "He, Zhang, Ren & Sun, \"Deep residual learning for image recognition\", CVPR 2016, doi:10.1109/CVPR.2016.90",
      "He, Zhang, Ren & Sun, \"Identity mappings in deep residual networks\", ECCV 2016, doi:10.1007/978-3-319-46493-0_38",
      "Veit, Wilber & Belongie, \"Residual networks behave like ensembles of relatively shallow networks\", NeurIPS 2016, https://arxiv.org/abs/1605.06431",
      "Srivastava, Greff & Schmidhuber, \"Highway networks\" (2015), https://arxiv.org/abs/1505.00387",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.5-4.2-4.5-facts.md",
    ],
  };
}
