// guide.js · Toy 9.5's briefing for a learner's AI helper, served as /feature-maps/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: GPT's review; see the page's header)
// Practical: built from the toy's own files (steps, world, rules, inside.js); the numbers are the
// training script's (net-facts.json), checked by tests/feature-maps.test.js.
// Philosophical: the helper's most useful habit here is to ask "what else could explain that?"
// every time a picture from inside the network seems to say something.

import { TOYS } from "../registry.js";
import { STEPS, STAR } from "./steps.js";
import { SCORE, FACTS, FILTERS, FAVORITES } from "./world.js";
import { PARTS } from "./rules.js";
import { COVER } from "./inside.js";

export const GOAL = "look inside a little network that reads digits: see where each of its six pattern-spotters (filters) lights up, then cover parts of a digit to test what its answer depends on, and find out how that test can fool you.";

// The registry's blurb says "see what each filter lights up for"; the page says this instead.
export const BLURB = "Look inside a small trained network: see where each filter lights up, cover parts of a digit to test its answer, and find out why a pretty map isn't proof.";

export function featureMapsGuide(code) {
  const entry = TOYS.find((t) => t.slug === "feature-maps");
  const toy = { ...entry, minutes: entry.minutes ?? 12, blurb: BLURB };
  const kinds = [...new Set(FAVORITES[STAR].map((f) => f.digit))];
  return {
    toy,
    code,
    goal: `The page's goal: "${GOAL}" The challenge has three parts ("n of 3"): ${PARTS.map((p) => `${p.name} (${p.needs})`).join("; ")}. Each is checked on the trained network, for covers the learner placed; tour steps never place a cover.`,
    tutoring: [
      "Ask before telling. \"Before you put the cover there, what do you think the answer will become?\" works better than the answer.",
      "A map shows where one filter's little 3-by-3 pattern matched the picture strongly (after ReLU, negatives are 0). It doesn't say what the filter \"means\". The six maps share one scale for the picture on show, so a dim map is a small response; which responses matter most to the answer is another question (pooling and the scoring layer's signed weights decide that).",
      `A filter is not a concept. Filter ${STAR + 1} has ink-above, paper-below numbers, and its eight brightest spots in the training digits were in ${kinds.length} different digits (${kinds.join(", ")}). Any name for a filter is the learner's guess.`,
      "The occlusion test (covering part of the picture, after Zeiler & Fergus 2014): a drop in the right answer's share can mean the covered part mattered, or that the covered picture is now unlike anything in the lessons (Hooker et al. 2019), or that it honestly became a different digit (an 8 with part of its top rubbed out might look like a 6). Paper and ink covers ask different questions (Fong & Vedaldi 2017).",
      `The sanity check: the same network before its lessons (its random starting numbers) still makes maps that follow the ink, because blank paper is all zeros and each filter's bias starts at 0, so every spot away from the ink works out to exactly 0 (the filter's nine numbers themselves don't sum to zero). But it reads only ${SCORE.blank.pct}% of the strangers' digits right, against ${SCORE.test.pct}% trained. Even an untrained network makes convincing maps; whether training helped shows in how often each reads new handwriting right (Adebayo et al. 2018 made the same check for saliency methods).`,
      "The shares are the network's vote among the ten digits: a score, not a promise. They can be high and wrong.",
      "Use their words first: map, filter, pattern-spotter, cover, sweep, before its lessons. The textbook words: feature map, convolutional filter (kernel), activation, occlusion sensitivity, saliency, model-parameter randomization test.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `The network (cnn.js, the same kind Toy 9.4 trains): ${FILTERS} filters of 3x3 on a 20x20 picture → six 18x18 maps → ReLU → 2x2 max pooling (9x9 each) → a fully connected scoring layer (486 numbers per digit) → softmax; ${FACTS.model.parameters.toLocaleString("en-US")} numbers. Trained offline in numpy (tools/train-feature-maps.py) on UCI optdigits: ${SCORE.train.n.toLocaleString("en-US")} digits by 30 writers, ${FACTS.model.steps} steps chosen on a validation slice of those writers; tested once on ${SCORE.test.n.toLocaleString("en-US")} digits by 13 other writers: ${SCORE.test.right.toLocaleString("en-US")} right (${SCORE.test.pct}%). Untrained (same seed's starting numbers): ${SCORE.blank.right} right (${SCORE.blank.pct}%). Digits: 30 strangers' digits it reads right (three of each) and ${6} it misreads; or the learner's drawing, sized like Toy 1.9's (32x32 pad → standardized → 2x2 averages → 16x16 → framed). Cover: ${COVER}x${COVER} squares of paper (0) or ink (1), placed by tapping (the tapped square near its middle) or by arrow keys and Enter. Sweep: every cover position (17x17), colored by how much the right digit's share fell. Each filter's favorite spots: its 8 highest map squares across the training digits, one per picture.`,
    glow: "No kitten glow. Maps: purple, brighter where the filter matched more strongly, one shared scale per picture. Filter numbers: orange for plus, purple for minus. Sweep: warm where covering lowered the right answer's share, cool where it raised it. An orange box marks the cover; a dashed one, where the keyboard would put it.",
    science: [
      `This network: ${SCORE.test.pct}% of 1,797 strangers' digits right; ${SCORE.blank.pct}% before training. The JavaScript forward pass matches numpy's on 120 held-out digits (tests/feature-maps.test.js).`,
      "Zeiler & Fergus (2014, ECCV; arXiv 1311.2901): visualized a trained network's features and ran \"a sensitivity analysis of the classifier output by occluding portions of the input image\" with a grey square; in their figure, covering a Pomeranian's face changed the answer to \"tennis ball\". Their visualizations of AlexNet's first layers showed problems that led them to smaller first-layer filters and stride, and a better network.",
      "Olah, Mordvintsev & Schubert (2017, Distill): some units respond to \"strange mixtures of ideas\"; \"neurons are not necessarily the right semantic units for understanding neural nets.\" Olah et al. (2020, Zoom In): \"polysemantic neurons\".",
      "Adebayo et al. (2018, NeurIPS, Sanity Checks for Saliency Maps): compare an explanation on the trained model with the same method on \"a randomly initialized untrained network of the same architecture\"; \"visual inspection is a poor guide\". (They tested saliency methods, not occlusion.)",
      "Hooker et al. (2019): covered or removed inputs \"come from a different distribution\" than the training data. Fong & Vedaldi (2017): \"the meaning of an explanation depends on the meaning of the changes applied to the input\". Shorten & Khoshgoftaar (2019): an 8 with its top part cropped out \"is not any different from a '6'\".",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.5.1 Visualizing the Features of a Trained Network; §9.4.2 ZFNet).",
      "Zeiler & Fergus 2014, ECCV, doi:10.1007/978-3-319-10590-1_53; Olah, Mordvintsev & Schubert 2017, Distill, doi:10.23915/distill.00007; Olah et al. 2020, Distill, doi:10.23915/distill.00024.001.",
      "Adebayo et al. 2018, NeurIPS, arXiv:1810.03292; Hooker et al. 2019, NeurIPS, arXiv:1806.10758; Fong & Vedaldi 2017, ICCV, doi:10.1109/ICCV.2017.371; Rudin 2019, Nat. Mach. Intell., doi:10.1038/s42256-019-0048-x.",
      "Alpaydin & Kaynak 1998, UCI, doi:10.24432/C50P49.",
      "The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.4-9.5-facts.md",
    ],
  };
}
