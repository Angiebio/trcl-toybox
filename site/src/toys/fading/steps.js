// steps.js · the guided tour of Toy 4.2, "The Fading Signal", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds the stack's settings (depth, bend,
// pull, mood, clue) and the layer to look at. `show` reveals the bench a few controls at a time: "layer" (the
// layer inspector), "line" (the multiplication written out), "mood", "clue", "pull", "bend". Every number
// Siggy says is computed here from the presets, and tests/fading.test.js holds the words to the numbers.
//
// Philosophical: Siggy expects a bigger pull to rescue the signal and is surprised twice: first when it makes
// things worse, then when it works, but only on a knife edge. Hochreiter and Schmidhuber wrote down the same
// surprise in 1997: "the use of larger initial weights will not help".

import { work, START } from "./world.js";
import { sizeWords } from "../../widgets/graph/words.js";

const at = (s) => work({ ...START, ...s });
const p3 = (v) => Number(v.toPrecision(3)).toString();
const p4 = (v) => Number(v.toPrecision(4)).toString();
const three = at({}), ten = at({ depth: 10 }), big6 = at({ pull: 6, depth: 6 });
const knife = at({ pull: 6, mood: -3, depth: 8 }), off20 = at({ pull: 6, mood: -3, clue: 0.55, depth: 20 });
const relu = at({ bend: "relu", pull: 1.5, depth: 10 }), s15 = at({ pull: 1.5, depth: 10 });
export const SAID = {
  three: p3(three.bottom), slope1: p4(three.layers[0].road), ten: sizeWords(ten.bottom), quarter10: sizeWords(0.25 ** 10),
  big6: sizeWords(big6.bottom), big6total: p3(big6.layers[1].total), big6slope: p3(big6.layers[1].road / 6),
  knifeFactor: p3(knife.layers[0].factor), knife8: p3(knife.bottom), off20: sizeWords(off20.bottom),
  relu10: p3(relu.bottom), s15: sizeWords(s15.bottom),
};

export const SHOW_ALL = ["layer", "line", "mood", "clue", "pull", "bend"];

export const STEPS = [
  {
    id: "stack",
    title: "A tall stack",
    face: "happy",
    say: `I stacked three copies of my neuron. Each layer takes the answer from below, multiplies it by my pull, adds my mood (a head start), and calls that its total. My S turns the total into the layer's answer, for the next layer up. Learning needs a signal going the other way: how far my top answer moves per tiny nudge at each layer. It starts at 1 at the top. At the bottom, the clue, it's ${SAID.three}.`,
    task: "Drag the layers slider from 3 up to 10. How much signal reaches the clue now?",
    show: [],
    set: { ...START, layer: 1 },
  },
  {
    id: "times",
    title: "Pull times slope",
    face: "puzzled",
    say: `Each layer hands the signal down times two numbers: my pull, and my S's slope where that layer's total sits (the little sketch shows the spot). For layer 1, that's 1 × ${SAID.slope1} = ${SAID.slope1}. The next layer does it again, and the next. The line under the chart writes the multiplication out.`,
    task: "Tap each layer's bead (or use the layer slider) and read its two numbers.",
    show: ["layer", "line"],
    set: { ...START, layer: 1 },
  },
  {
    id: "quarter",
    title: "Never more than a quarter",
    face: "amazed",
    say: `My S is steepest in the middle, where its slope is 0.25, and flatter everywhere else. So with a pull of 1, every layer keeps at most a quarter of the signal. Ten layers: a quarter of a quarter of a quarter, ten times, is ${SAID.quarter10} at best. Here, ${SAID.ten} reaches the clue.`,
    task: "Try any mood and clue. Can you get more than a millionth through these ten layers?",
    show: ["layer", "line", "mood", "clue"],
    set: { ...START, depth: 10, layer: 1 },
  },
  {
    id: "bigger",
    title: "A bigger pull?",
    face: "puzzled",
    say: `If each layer multiplies by pull × slope, a bigger pull should help. I set it to 6 and... it's worse: ${SAID.big6} at the clue, with only six layers. A big pull pushes every total far out onto the S's flat end. Layer 2's total is ${SAID.big6total}, where the slope is just ${SAID.big6slope}.`,
    task: "Look at layer 2 and then layer 1. On the sketch, where does each total sit on the S: the steep middle or a flat end?",
    show: ["layer", "line", "mood", "clue", "pull"],
    set: { ...START, pull: 6, depth: 6, layer: 2 },
  },
  {
    id: "knife",
    title: "The knife edge",
    face: "amazed",
    say: `Now my mood cancels the pull's push exactly: with the clue at 0.50, every total lands at 0, the middle of the S, where the slope is 0.25. Pull × slope = 6 × 0.25 = ${SAID.knifeFactor}, more than 1, so the signal grows: ${SAID.knife8} at the clue after eight layers. It exploded! But I'm balanced on a knife edge.`,
    task: "Move the clue from 0.50 to 0.55, then drag the layers up to 20. What happens?",
    show: ["layer", "line", "mood", "clue", "pull"],
    set: { ...START, pull: 6, mood: -3, depth: 8, layer: 1 },
  },
  {
    id: "relu",
    title: "ReLU: a slope of 1",
    face: "happy",
    say: `With the clue at 0.55, the totals drifted off the middle onto the flat part, and at 20 layers just ${SAID.off20} got through. So I set things back (mood 0, clue 0.50, ten layers, pull 1.5). With my S, that passes ${SAID.s15}. Then I switched to ReLU: its slope is exactly 1 whenever its total is above 0, so nothing shrinks by a quarter. But my pull still multiplies: the signal grows to ${SAID.relu10}.`,
    task: "Drag the pull below 1, then above it. Which pull keeps the signal the same size all the way down?",
    show: ["layer", "line", "mood", "clue", "pull", "bend"],
    set: { ...START, bend: "relu", pull: 1.5, depth: 10, layer: 1 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Here I hand-pick one pull for a stack one neuron wide. Real networks have wide layers, and they start with random pulls, positive and negative, spread out by an amount chosen from the layer's width so the signal keeps its size on average: careful initialization. That and ReLU help, but neither is a cure. Four missions: keep the signal steady through 20 layers with an S, and with ReLU; switch a ReLU layer off; and make an S stack explode.",
    task: "Change anything on the bench. The missions below tick themselves, and the tracker under the chart counts them.",
    show: SHOW_ALL,
    set: { ...START, depth: 10, layer: 1 },
  },
];
