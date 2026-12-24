// steps.js · the guided tour of Toy 4.8, "Keep It Steady", as data.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//
// Practical: step 1's ask is the goal's first move (press "The layers before her learn"). `show` reveals parts of the bench a few at a time (totals, drift, steady, batch, dials,
// use, stats); `set` puts the world back to a known place. Every preset starts from the first batch
// with the layers before her at the start, steadying off, stretch 1 and shift 0, and no preset
// solves a challenge item (tests/batchnorm.test.js checks, and credit only counts in the challenge
// step and free play anyway). The numbers Siggy quotes are tested too.
// Philosophical: Siggy is the neuron here, standing on ground that keeps moving. She doesn't explain
// batch norm; she needs it, tries it, and is surprised what it can and can't do.

export const SHOW_ALL = ["totals", "drift", "steady", "batch", "dials", "use", "stats"];
const FRESH = { reset: true };

export const STEPS = [
  {
    id: "drift",
    title: "The ground moves",
    face: "puzzled",
    say: "I'm a neuron in the middle of a network. Six things come through in a batch, and I give each one a number, my total. The next neuron reads my totals through its S-curve: in the steep middle, different totals get different answers. But the layers before me are learning too, and every time they change, my totals shift and stretch. I didn't do anything!",
    task: "Press \u201cThe layers before her learn\u201d a few times and watch the S. How many of my six things can the next neuron tell apart?",
    show: ["totals", "drift"],
    set: FRESH,
  },
  {
    id: "steady",
    title: "Keep it steady",
    face: "amazed",
    say: "Here's the trick, batch normalization. Before I pass my totals on, take away the batch's average, then divide by its spread. Now whatever the layers before me do, the six numbers I pass on have an average of 0 and a spread of 1.",
    task: "Tick \u201cKeep it steady\u201d, then press \u201cThe layers before her learn\u201d again. Do the numbers I pass on move?",
    note: "The 2015 paper that introduced this said it helps because each layer stops chasing a moving target. In 2018 another team shook the numbers up again on purpose, right after the steadying, and training went almost as well. Why it helps is still argued about: more in the science below.",
    show: ["totals", "drift", "steady", "stats"],
    set: FRESH,
  },
  {
    id: "together",
    title: "Batch-mates",
    face: "puzzled",
    say: "Something odd: the number I pass on for one thing depends on the other five. They share an average and a spread, so if one thing's total moves, all six steady numbers move. And the same thing in a different batch can get a different steady number.",
    task: "Drag one total and watch all six numbers I pass on. Then press \u201cNew batch\u201d: if a thing stays in, does its steady number stay the same?",
    show: ["totals", "drift", "steady", "batch", "stats"],
    set: { reset: true, steady: true },
  },
  {
    id: "dials",
    title: "My own stretch and shift",
    face: "blep",
    say: "An average of 0 and a spread of 1 isn't always what the next neuron needs. So I get two dials of my own: a stretch (gamma, \u03b3) and a shift (beta, \u03b2). After steadying, I multiply by the stretch and add the shift. In a real network, training tunes these two like any other weight. Here, you do.",
    task: "Set the stretch to 2 and the shift to 1. What are the average and spread of the numbers I pass on now?",
    show: ["totals", "drift", "steady", "batch", "dials", "stats"],
    set: { reset: true, steady: true },
  },
  {
    id: "use",
    title: "One at a time",
    face: "amazed",
    say: "Training's over and the network is in use. Now things often come one at a time, like this bumblebee. A batch of one is its own average and has no spread: take the average away and nothing's left, so every thing would get the same number, just my shift. That's why, all through training, I kept running averages of every batch's average and spread.",
    set: { reset: true, steady: true, trained: true },
    task: "Switch to \u201cIn use\u201d and drag the bumblebee's total with \u201cthis one alone\u201d. Does the next neuron's answer move? Then try \u201cthe running averages\u201d.",
    show: ["totals", "drift", "steady", "batch", "dials", "use", "stats"],
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things for you, and from here on they count. Keep the next neuron telling all six apart through three training moves in a row. Undo my steadying with my own dials, so every number I pass on matches my total. And make one newcomer's total matter, once the network is in use.",
    task: "The tracker under the S counts what you've done. Every control is on the bench now.",
    show: SHOW_ALL,
    set: FRESH,
  },
];
