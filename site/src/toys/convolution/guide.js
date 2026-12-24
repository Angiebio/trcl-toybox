// guide.js · Toy 9.1's briefing for a learner's AI helper, served as /convolution/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
//   v0.2 (outside reviews): its own blurb, since the registry's said the cat's cortex slides a
//   filter (it doesn't); a 180-degree flip described as it really behaves; each filter's colour
//   scale is its own; the 1989 network read single digits cut from zip codes.
// Practical: built from the toy's own files (steps, world, filter.js), so it can't drift from the
// page; tests/convolution.test.js checks the claims it makes.
// Philosophical: a helper that knows the exact rule (every row adds to 0) can still choose not to
// say it, and ask the question that lets the learner see it.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { FILTERS, PROBES, RANGE, CHALLENGE } from "./world.js";

export const GOAL = "build a little 3-by-3 filter that lights up the up-and-down lines in Siggy's portrait and ignores her side-to-side whiskers.";
// The page's one-line description of the toy (the registry's line, proposed to match).
export const BLURB = "Slide a small filter across Siggy's portrait to find her up-and-down lines and her whiskers: a computer trick inspired by cells in a cat's visual cortex that respond to lines at particular angles.";

export function convolutionGuide(code) {
  const entry = TOYS.find((t) => t.slug === "convolution");
  const toy = { ...entry, blurb: BLURB, minutes: entry.minutes ?? 12 };
  const fm = (rows) => rows.map((r) => r.join(" ")).join(" / ");
  return {
    toy,
    code,
    goal: `The page's goal: "${GOAL}" Concretely, the learner edits nine whole numbers (${RANGE.min} to ${RANGE.max}) in a 3-by-3 filter. The toy slides it over a 16-by-16 picture of Siggy, a cartoon black kitten (a line drawing, every square 0 or 1), and shows the resulting 14-by-14 map. Two finders count toward the challenge ("n of 2"): ${CHALLENGE.map((c) => `${c.name.toLowerCase()} (${c.needs})`).join("; ")}.`,
    tutoring: [
      "Ask before telling. \"What does a side-to-side line look like to one row of the filter?\" works better than the rule.",
      "Don't hand over a winning filter unless they ask outright. The rule behind it: a filter says exactly 0 on flat ink and on every side-to-side line exactly when each of its three rows adds up to 0; it then lights up on up-and-down lines as long as some column doesn't add up to 0. Turned on its side (rows and columns swapped), the same holds for the whisker finder. Lead them to it with the test squares and the one-spot sum.",
      "The one-spot view shows the nine products for any square of the map (they tap it). Use it: \"Tap a square on a whisker. Which products are not zero?\"",
      "Presets from the filter drawer never count, and none of them passes either test. Credit needs a filter they changed themselves.",
      "Colors: orange is a total above 0, lilac below 0, plain paper exactly 0. \"Lights up\" means orange or lilac, anything but 0. Each filter gets its own color scale (full color is the most that filter could possibly say on 0-to-1 squares), so compare shades within one map; to compare two filters, read their numbers.",
      "Each test square tries all 16 spots where the window fits and shows the number farthest from 0, sign and all; it stays blank only if all 16 are 0. Some winning filters give 0 when the window is centered on the line and light up beside it; that's still a pass.",
      "A finder that passes the test squares can still light up on Siggy's slanted ears, her eyes, and where a side-to-side line stops inside the picture (the ends of her chin and of the top of her head): there ink meets paper going sideways, which is a small up-and-down edge. That's right, not a bug. Out along her whiskers, past her head, an up-and-down finder always says exactly 0.",
      "Use their words first: filter, map, spot, test square. The textbook words are kernel (or filter), feature map (or activation map), receptive field, and convolution (in deep learning, really cross-correlation: the filter isn't flipped).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `The picture: Siggy's portrait, 16 by 16, drawn as text in src/widgets/pixels/pictures.js. Up-and-down lines are the sides of her head (columns 5 and 12); side-to-side lines are the top of her head, her chin and two whiskers on each side that reach four squares past her head; her ears are slants; her eyes are short upright strokes, two squares tall. The learner can draw on it (a thin pen, one square wide, so squares stay 0 or 1), erase, clear, or put Siggy back.

The filter drawer (presets): ${Object.values(FILTERS).map((f) => `${f.name} [${fm(f.rows)}]`).join("; ")}.

The test squares are 6-by-6 patches: ${PROBES.map((p) => p.name.toLowerCase()).join(", ")} (the line runs down column 3, or along row 3). The filter slides over each, giving a 4-by-4 map, and the toy reports its strongest number. A filter "lights up" on a test square when that number isn't 0. Filter numbers are whole numbers and the squares are 0 or 1, so 0 really is exactly 0.

"Slide" animates the window over all 196 spots, building the map row by row; afterwards the map updates live as the filter or picture changes. The map is 14 by 14 because a 3-wide window fits 16 − 3 + 1 = 14 times across (no padding here; Toy 9.2 is about padding and strides).`,
    glow: "No kitten glow here: the map is the glow. Each map square is orange when the filter's total at that spot is above 0, lilac when below 0, plain paper at exactly 0; the strength of the color is the total divided by the most the filter could possibly say. The orange box on the picture is the filter's window for the spot shown up close; the orange outline on the map is the square that window made.",
    science: [
      "map[r][c] = sum over i, j of picture[r + i][c + j] * filter[i][j]: one dot product per spot, the same nine weights at every spot (weight sharing). Real convolutional layers also add a bias and pass each total through an activation such as ReLU (Aggarwal §9.2.3), which keeps only the positive (orange) side; the toy shows the raw totals.",
      "Deep-learning libraries compute cross-correlation (no kernel flip) and call it convolution (Goodfellow, Bengio & Courville 2016, §9.1). Mathematical convolution first turns the filter 180 degrees: a symmetric filter (Blur, All edges) is unchanged, a left-minus-right one like [-1 0 1] in each row swaps orange and lilac, and others can change the map's pattern. With learned filters it makes no difference: the network learns the turned-around numbers.",
      "Output width without padding, stride 1: n − k + 1 (16 − 3 + 1 = 14).",
      "Row-sum rule (checked exhaustively in the tests for weights −1..1 and on random filters −4..4): zero on flat ink and on side-to-side lines exactly when every row sums to 0.",
      "Weights: connecting all 256 picture squares to all 196 map squares separately would need 50,176; connecting each map square only to the 9 squares under its window, 1,764; using the same nine at every spot (weight sharing), 9.",
      "Biology: Hubel & Wiesel (1959, 1962) recorded single cells in anesthetized cats' visual cortex that responded best to a slit, edge or bar at a particular orientation and position; they called them simple and complex cells, not edge detectors. Fukushima's neocognitron (1980) borrowed the two kinds as S-cells and C-cells and learned without a teacher; LeCun et al. (1989) trained shared 5x5 filters with backpropagation to recognize handwritten digits cut from zip codes.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.1.1 history and biological inspiration, §9.2 the basic structure of a convolutional network).",
      "Hubel & Wiesel 1959, J. Physiol. 148:574-591, doi:10.1113/jphysiol.1959.sp006308; Hubel & Wiesel 1962, J. Physiol. 160:106-154, doi:10.1113/jphysiol.1962.sp006837; Hubel's Nobel lecture (1981), nobelprize.org.",
      "Fukushima 1980, Biological Cybernetics 36:193-202, doi:10.1007/BF00344251.",
      "LeCun et al. 1989, Neural Computation 1(4):541-551, doi:10.1162/neco.1989.1.4.541.",
      "Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), ch. 9, deeplearningbook.org.",
      "The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.1-9.2-9.3-facts.md",
    ],
  };
}
