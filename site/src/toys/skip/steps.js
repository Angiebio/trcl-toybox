// steps.js · the guided tour of Toy 4.5, "Skip the Queue", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds the stack's settings (depth, bend,
// pull, mood, clue), which view is showing ("stack" or "block") and the layer to look at. `show` reveals the
// bench a few pieces at a time: "skips" (the skip stack's line), "switch" (the two views), "layer" (the layer
// inspector), "roads" (the road-length bars), "mood", "clue", "pull", "bend". Every number Siggy says is
// computed here from the presets; tests/skip.test.js holds the words to the numbers.
//
// Philosophical: Siggy arrives from Toy 4.2 discouraged (nothing she tried kept the signal alive without a
// knife edge), finds the shortcut, and then, being a good scientist, tries to break it. She can: the +1 is a
// road, not a promise.

import { work, block, START } from "./world.js";
import { sizeWords } from "../../widgets/graph/words.js";

const at = (s) => work({ ...START, ...s });
const p3 = (v) => Number(v.toPrecision(3)).toString();
const p4 = (v) => Number(v.toPrecision(4)).toString(); // the bench's own precision, for numbers shown there too
const w10 = at({}), b1 = block(START, START.clue), neg = at({ pull: -2 });
const layerRoad = b1.roads.find((r) => r.path.length > 2), skipRoad = b1.roads.find((r) => r.path.length === 2);
export const SAID = {
  plain10: sizeWords(w10.plainBottom), skip10: p3(w10.skipBottom),
  layerRoad: p4(layerRoad.product), skipRoad: p4(skipRoad.product), blockSum: p4(layerRoad.product + skipRoad.product),
  share0: p3(w10.share[0]), share1: p3(w10.share[1]), shareAll: sizeWords(w10.share[10]),
  neg: sizeWords(neg.skipBottom),
};

export const SHOW_ALL = ["skips", "switch", "layer", "roads", "mood", "clue", "pull", "bend"];

export const STEPS = [
  {
    id: "again",
    title: "The fading stack, again",
    face: "puzzled",
    say: `Here's my stack from The Fading Signal: ten layers of my neuron, each one pull × the answer from below, plus mood, through my S. The signal that learning needs starts at 1 at the top, and each layer passes down at most a quarter of it. Through ten layers, ${SAID.plain10} reaches the clue.`,
    task: "Drag the layers up to 20 and watch the purple line sink.",
    show: [],
    set: { ...START, view: "stack", layer: 1 },
  },
  {
    id: "shortcut",
    title: "Add a shortcut",
    face: "amazed",
    say: `Now the same stack with a skip around every layer: each layer hands on its answer plus its own input. Same pulls, same moods. Through the skips, ${SAID.skip10} reaches the clue, not ${SAID.plain10}. The green line hardly sinks at all.`,
    task: "Drag the layers from 2 up to 20. What happens to each line?",
    show: ["skips"],
    set: { ...START, view: "stack", layer: 1 },
  },
  {
    id: "block",
    title: "One block, two roads",
    face: "happy",
    say: `Let's zoom in on layer 1 with its skip. From the block's input to its output, there are two roads. Through the layer: × pull, × 1, × the S's slope, × 1, which is ${SAID.layerRoad} here. Around it, on the skip: × 1. Roads add (Pass the Blame showed why), so the block passes back ${SAID.skipRoad} + ${SAID.layerRoad} = ${SAID.blockSum}.`,
    task: "Tap the block's input to light both roads. Then drag the pull and watch only one road change.",
    show: ["skips", "switch"],
    set: { ...START, view: "block", layer: 1 },
  },
  {
    id: "plusone",
    title: "Where the +1 comes from",
    face: "amazed",
    say: "A plain layer passes the signal back times pull × slope: here, never more than a quarter. A block passes it back times 1 + pull × slope. The 1 is the skip road's slope, and no pull or mood can change it. So even a layer that passes back almost nothing can't stop the signal: it goes around.",
    task: "Look at a few layers. Each one's “passes back” is 1 plus its own road.",
    show: ["skips", "switch", "layer"],
    set: { ...START, view: "stack", layer: 3 },
  },
  {
    id: "roads",
    title: "1,024 roads",
    face: "amazed",
    say: `With a skip around each of ten layers, the signal can go through each layer or around it: 2 × 2 × … ten times, 1,024 roads. The bars add up the roads by how many layers they pass through. Skips alone: ${SAID.share0}. Through just one layer, all ten roads together: ${SAID.share1}. The one road through every layer works like a plain stack, multiplying every layer's slope, and it carries ${SAID.shareAll}.`,
    task: "Change the layers and the pull. Do most of the signal's roads go through many layers, or few?",
    show: ["skips", "switch", "layer", "roads", "pull"],
    set: { ...START, view: "stack", layer: 1 },
  },
  {
    id: "nopromise",
    title: "The +1 is no promise",
    face: "puzzled",
    say: `Let me try to break it. The layer's own slope is added to that 1, and it can be negative. With a pull of −2, every block passes back less than 1, and through ten of them ${SAID.neg} reaches the clue. A slope near −1 would cancel the skip almost completely. And a big positive slope makes the signal grow instead.`,
    task: "Find a pull and mood where a layer's own road is exactly −1. What does that block pass back?",
    show: ["skips", "switch", "layer", "roads", "mood", "clue", "pull", "bend"],
    set: { ...START, pull: -2, view: "stack", layer: 1 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Four missions. Get a signal through thirty layers with the skips while the plain stack's fades. Make the layers pass back nothing at all and check the skips still deliver. Make the skip stack fade anyway. And make it blow up.",
    task: "Change anything on the bench. The missions below tick themselves, and the tracker under the chart counts them.",
    show: SHOW_ALL,
    set: { ...START, view: "stack", layer: 1 },
  },
];
