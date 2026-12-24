// guide.js · Toy 4.1's briefing for a learner's AI helper, served as /depth/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/depth-v1/): the wide layer's first-neuron rule said plainly; one neuron at 0 plus one per corner; a later neuron bends its input once but switches many times across the strip; repetition makes this zigzag cheap, not the only way depth helps; jiggle counts aren't likenesses; mode-scoped controls.
// Practical: every number here is computed from the toy's own files (world.js, pieces.js) or
// checked by tests/depth.test.js. GOAL, LEAD and BLURB are the page's own words, so the page and
// the guide can't drift apart (the registry's blurb will match BLURB once the toy goes live).

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { BILL, GALLIVAN_FOLDS, JIGGLE_SD, MAX_FOLDS, PEG_NAMES, SURVEY_N, survey, wideNeeds } from "./world.js";

export const GOAL = "fold a straight line into a zigzag, then find out which costs fewer neurons: stacking them in layers, or lining them up side by side in one layer.";
export const LEAD = "Here's one reason neural networks go deep, and its catch. Each layer of two neurons folds the line in half. How many teeth does that make, and what would the same zigzag cost if every neuron sat in one wide layer? Press Start, then Fold. No math needed.";
export const BLURB = "Each layer of two neurons folds a line in half and doubles its zigzag; one wide layer pays a neuron for every straight piece. Then jiggle the weights and watch the pattern fall apart.";

export function depthGuide(code) {
  const entry = TOYS.find((t) => t.slug === "depth");
  if (!entry) throw new Error("WIRING FAILURE: no depth entry in registry.js");
  const toy = { ...entry, minutes: entry.minutes ?? 12, blurb: BLURB };
  const s6 = survey(6), s10 = survey(10);
  const row = (b) => `| ${b.folds} | ${b.deep} | ${b.teeth.toLocaleString("en-US")} | ${b.pieces.toLocaleString("en-US")} | ${b.wide.toLocaleString("en-US")} |`;
  return {
    toy,
    code,
    goal: `Fold a straight line into a zigzag with a stack of ReLU layers (two neurons each), then try to copy zigzags with one wide layer of neurons (pegs the learner switches on), and compare the price in neurons. The page's "Your turn": (1) copy the 2-tooth zigzag with one wide layer and no spare neurons (exactly ${wideNeeds(2)} pegs: 0, 2/8, 4/8, 6/8); (2) copy the 4-tooth zigzag with one wide layer (all 8 pegs); (3) predict how many neurons one wide layer needs for a ${GALLIVAN_FOLDS}-fold zigzag (${wideNeeds(GALLIVAN_FOLDS).toLocaleString("en-US")}; the stack needs ${2 * GALLIVAN_FOLDS}).`,
    tutoring: [
      "Ask before telling. \"What did the second fold do to the tent?\" or \"Where does the dashed zigzag turn a corner that your line doesn't?\" works better than the answer.",
      "Don't give away which pegs copy the 2-tooth zigzag, or the 12-fold number, unless they ask outright. Nudge: each neuron in the wide layer bends the line at its own peg only; the line can't climb before its first neuron's spot (every neuron answers 0 there).",
      "Ticks count only after the learner's own tap on a peg or a target, or their own Check; tour presets never place pegs. If the learner's line already follows a straight stretch of the zigzag, a peg added inside that stretch gets a pull of 0 and bends nothing: the toy says so, and the 'no spare neurons' tick needs exactly the four useful pegs.",
      "If they answer 4,095 for 12 folds, they counted corners: one more neuron is needed to start the climb (the peg at 0). 24 is the stack's bill; 2,048 is the number of teeth.",
      "Keep the claim honest. Depth makes this zigzag far cheaper; it doesn't make every function cheaper, and one wide layer can approximate any continuous function with enough neurons. The zigzag's weights are hand-set; the jiggle shows how fragile they are, and training isn't guaranteed to find weights like these.",
      "Use their words first: fold (layer), neuron (ReLU unit), pull and mood (weight and bias), straight piece (linear region), corner, tooth, stack (deep), one wide layer (shallow).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional; the folding picture carries the idea.",
    ],
    steps: STEPS,
    world: `The strip runs from x = 0 to 1. A fold is a layer of two ReLU neurons, relu(x) and relu(x − 0.5) on the first layer, and relu(2a − 4b) and relu(2a − 4b − 0.5) after that (a, b: the layer before's two neurons); the answer is 2a − 4b of the last layer. It folds from 0 to ${MAX_FOLDS} times (Fold and Unfold buttons; the fold is animated unless the learner prefers reduced motion). Under the graph, the strip is drawn opened out with a crease at every corner.

The bill (computed by pieces.js, exactly):

| Folds | Stack's neurons | Teeth | Straight pieces | One wide layer needs |
|---|---|---|---|---|
${BILL.map(row).join("\n")}

The wide layer: eight pegs at ${PEG_NAMES.join(", ")}. Each peg switched on is one neuron relu(x − t). The toy solves the pulls so the line stays at 0 until the first neuron's spot, then passes through the target zigzag at each later neuron's spot and at the strip's end. Targets: 1, 2 or 4 teeth (1, 2 or 3 folds). Checked over all 256 peg choices: the 1-tooth tent needs pegs 0 and 4/8 (2 neurons), the 2-tooth zigzag 0, 2/8, 4/8, 6/8 (4), and the 4-tooth zigzag all 8.

The jiggle: every pull and mood of the stack gets a bell-curve nudge with spread ${JIGGLE_SD} (seeded; "jiggle no. 1", "no. 2", … are the same for everyone), and the pieces are counted exactly again. Over jiggles nos. 1–${SURVEY_N}: at 6 folds (64 pieces exact) the middle jiggle keeps ${s6.median}, the most ${s6.most}, and ${s6.keptAll} of ${SURVEY_N} keep 64 or more; at 10 folds (1,024 exact) the middle keeps ${s10.median} and the most ${s10.most}. A jiggle can also add a corner or two (a first-layer neuron's bend slides onto the strip).`,
    glow: "There's no glowing kitten on this bench: the graph is the stage. The purple line is the stack's answer (orange when jiggled, with the exact zigzag faint behind it, or orange for the wide layer's line against a dashed target); the green dashed line at ½ is where the next fold will fold. The paper strip under the graph has a crease at every corner. The network picture beside the bench draws one circle per neuron, each with a little bend.",
    science: [
      "The tent: tent(x) = 2·relu(x) − 4·relu(x − ½) on [0, 1]. Composed k times it has 2^(k−1) teeth, 2^k straight pieces and 2^k − 1 corners, at the multiples of 1/2^k, with slopes ±2^k (Telgarsky 2016, Lemma 3.11: 'f^k has 2^(k−1) copies of f'). Telgarsky's own tent adds an outer ReLU, which changes nothing on [0, 1]; here the adding-up is absorbed into the next layer's weights, as Montúfar et al. (2014) describe.",
      "One wide layer with m ReLU neurons on one input makes at most m corners, so at most m + 1 straight pieces (Montúfar et al. 2014's shallow count with one input; Arora et al. 2018). For this zigzag it needs exactly 2^k: one per corner, plus one, because with one neuron per corner every pull changes the slope by ±2^(k+1) and the first piece's slope (2^k) can't be a sum of those. With a skip connection (the input also wired straight to the answer), 2^k − 1 will do.",
      "Universal approximation: one hidden layer can approximate any continuous function on a box, given enough neurons (Cybenko 1989 for sigmoids; Leshno et al. 1993 for any non-polynomial activation, including ReLU). Depth changes the price, not what's possible. Cybenko: 'the overwhelming majority of approximation problems will require astronomical numbers of terms.'",
      "Telgarsky (2016): for every k there are networks with Θ(k³) layers and Θ(1) nodes per layer that networks with O(k) layers can't approximate unless they have Ω(2^k) nodes. It's a representation result (such weights exist), not a training result.",
      "Hanin & Rolnick (2019): slightly perturbing the sawtooth network's weights (Gaussian noise, standard deviation 0.1) 'ruins this beautiful structure'; at initialization the average number of pieces along a line grows linearly in the number of neurons, and empirically stays far below the maximum after training. The toy's jiggle repeats their perturbation.",
      "Folding: Montúfar et al. (2014) describe each hidden layer as folding the space of the layer before, so a deep network re-uses pieces of computation exponentially often; spots folded onto each other get the same answer from then on. That's why the cheap zigzag repeats one tooth: depth pays off for patterns that repeat (Aggarwal §4.2.1 on repeated regularities).",
      "Edges to shapes: in trained vision networks, early layers often hold edge-, line- and curve-like detectors and later layers larger, more class-specific patterns (Zeiler & Fergus 2014; Olah et al. 2020, who call their claims speculative). 'Layer 1 edges, layer 2 shapes' is a cartoon, not a law.",
      "Circuits: Håstad (1986) proved parity needs exponentially many gates in bounded-depth Boolean circuits; Telgarsky presents his result as the neural-network analog of such depth hierarchy theorems.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.2 Why Is Depth Beneficial?, p. 120; §4.2.1 hierarchical feature engineering; §9.2.7 and §9.4.7).",
      "Telgarsky, 'Benefits of depth in neural networks', COLT 2016, PMLR 49:1517–1539, https://proceedings.mlr.press/v49/telgarsky16.html; and 'Representation benefits of deep feedforward networks', arXiv:1509.08101.",
      "Montúfar, Pascanu, Cho & Bengio, 'On the number of linear regions of deep neural networks', NeurIPS 2014, arXiv:1402.1869.",
      "Arora, Basu, Mianjy & Mukherjee, 'Understanding deep neural networks with rectified linear units', ICLR 2018, arXiv:1611.01491.",
      "Hanin & Rolnick, 'Complexity of linear regions in deep networks', ICML 2019, PMLR 97:2596–2604, arXiv:1901.09021.",
      "Cybenko 1989, doi:10.1007/BF02551274; Leshno, Lin, Pinkus & Schocken 1993, doi:10.1016/S0893-6080(05)80131-5.",
      "Zeiler & Fergus, ECCV 2014, doi:10.1007/978-3-319-10590-1_53; Olah et al., 'Zoom In', Distill 2020, doi:10.23915/distill.00024.001.",
      "Håstad 1986, STOC, doi:10.1145/12130.12132.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.1-facts.md",
    ],
  };
}
