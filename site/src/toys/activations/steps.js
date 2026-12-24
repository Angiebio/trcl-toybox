// steps.js · the guided tour of toy 1.4, "Pick Your Activation", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews, reviews/activations-v1/): the slope is defined before Siggy asks about
//   it; sign's answer at exactly zero matches the code; flat spots "can make learning crawl"
//   deep inside networks rather than stopping it (as Toy 1.1 v0.2 says); comparisons name exact
//   totals so two partners see the same thing; the hunt says when finds start counting.
// v0.1: first build.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`)
// and what to set on arrival (`set`: act, z, compare, flat). The plot and its readout are always
// on the bench. No preset parks the marker on a flat spot of its own shape, so the tour never
// hands over a find in the hunt (tests/activations.test.js checks).
// Philosophical: Siggy is trying on tails. She notices, compares and gets surprised; the learner's
// finger does the finding. Every number she says is computed in shapes.js or checked by a test.

export const SHOW_ALL = ["pick", "compare", "label", "flat", "hunt"];

export const STEPS = [
  {
    id: "tail",
    title: "My tail is a sigmoid",
    face: "amazed",
    say: "I'm named for my tail. It curls in an S, like the sigmoid, the curve that turned my total (my clues times their pulls, plus my mood) into an answer in Toy 1.1. Neural networks use lots of shapes for that last step. They're called activations, and today I'm trying them on. The slope says how much my answer changes when you nudge my total a little.",
    task: "Drag along the graph, or the orange marker at its foot. Does a small move change my answer more near 0 or near 5? Read the slope to check.",
    show: [],
    set: { act: "sigmoid", z: 1, compare: false, flat: false },
  },
  {
    id: "switch",
    title: "On or off",
    face: "happy",
    say: "The oldest activations are switches. Step answers 0 below zero and 1 above. Sign answers \u22121 below and +1 above, a perceptron's no or yes. Exactly at zero, both of them say 0. That jump is the only place they change.",
    task: "Switch between Step and Sign, and try \u22120.05, 0 and 0.05 (the arrow keys move the marker one step). Away from the jump, how much does a nudge change my answer?",
    show: ["pick"],
    set: { act: "step", z: 0 },
  },
  {
    id: "s-curves",
    title: "Two kinds of S",
    face: "blep",
    say: "Sigmoid and tanh are both S-shapes. Tanh runs from \u22121 to 1, centered on zero, and it's four times as steep in the middle: a slope of 1 where the sigmoid's is 0.25.",
    task: "Tick \u201cShow the others faintly\u201d, then switch between Sigmoid and tanh. Park the marker at 0 and read the slopes.",
    show: ["pick", "compare", "label"],
    set: { act: "tanh", z: 0.5, compare: false },
  },
  {
    id: "flat",
    title: "Where a nudge stops mattering",
    face: "amazed",
    say: "Out on the ends, my S gets so flat that a nudge to my total barely moves my answer. When the slope is under 0.01, I call it a flat spot, and the graph shades it. Toy 1.1 called this saturation. Deep inside big networks, flat spots like this can make learning crawl.",
    task: "With the sigmoid, drag right until the readout says flat. How far did you have to go? Then try the left end.",
    note: "Toy 4.2, The Fading Signal, is about that. At a network's very last step, a good way of scoring mistakes can cancel the flatness out: that's in Toy 1.6, The Ouch Meter.",
    show: ["pick", "compare", "label", "flat"],
    set: { act: "sigmoid", z: 2, flat: true },
  },
  {
    id: "relu",
    title: "Zero, then a ramp",
    face: "happy",
    say: "ReLU became the everyday choice for deep networks around 2012. Below zero it answers 0, perfectly flat. Above zero it passes my total straight through, slope 1, with no ceiling: the little arrow at the top of the graph means it keeps climbing.",
    task: "Drag from right to left across zero. What happens to the slope? What about the answer?",
    show: ["pick", "compare", "label", "flat"],
    set: { act: "relu", z: 1.5 },
  },
  {
    id: "cousins",
    title: "Two cousins",
    face: "blep",
    say: "Leaky ReLU is ReLU with the door left open a crack: below zero a little still gets through. Hard tanh is tanh drawn with a ruler, straight from \u22121 to 1, then level. It's a little cheaper for a computer to work out than the curvy one.",
    task: "Try Leaky ReLU, then Hard tanh. Read each one's slope at \u22120.5, then at \u22122. Which one changes its slope? What happens at exactly \u22121?",
    note: "Our leak is a slope of 0.1, so you can see it. The 2013 paper that named leaky ReLU used 0.01.",
    show: ["pick", "compare", "label", "flat"],
    set: { act: "leaky", z: 1 },
  },
  {
    id: "hunt",
    title: "Your turn: the flat-spot hunt",
    face: "happy",
    say: "Now the hunt, and from here on your finds count. Six of my seven shapes have a flat spot, where the slope is under 0.01 and a nudge barely moves my answer: park the marker on one for each. One shape never goes flat, anywhere. When you think you've caught it, press \u201cThis one never goes flat\u201d under the graph.",
    task: "Pick a shape and drag. The tracker under the graph ticks each one you find. The shading is off; turn it on if you want a hint.",
    show: SHOW_ALL,
    set: { act: "sigmoid", z: 0, flat: false, compare: false },
  },
];
