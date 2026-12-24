// steps.js · the guided tour of Toy 2.4, "A Few at a Time", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: `set` holds a step size, a batch size, whether steps shrink, and the shuffle number;
// `show` reveals walk, fit, batch, size, decay and trace a few at a time. No preset meets the
// challenge on its own shuffle (tests/minibatch.test.js walks each one), and a solve only counts
// for settings the learner chose.
// Philosophical: Siggy finds out that a rumor about the hill is cheap and roughly right, and that
// the trick is to stop listening so hard once she's close.

import { FULL } from "./world.js"; // not search.js: that one is for the build, it's too slow for a phone

export const SHOW_ALL = ["walk", "fit", "batch", "size", "decay", "trace"];

export const STEPS = [
  {
    id: "whole",
    title: "Every weigh-in, every step",
    face: "happy",
    say: "Back on my foggy hill. In Toy 2.3, every single step looked at all 36 of our weigh-ins before deciding which way was down. Thirty-six is nothing. But a real network's training set can be enormous, and checking all of it before every step gets slow.",
    task: "Press Walk and watch the counter of weigh-ins looked at climb by 36 a step.",
    show: ["walk"],
    set: { size: 0.1, batch: 36, decay: false, seed: 1 },
  },
  {
    id: "few",
    title: "A few at a time",
    face: "amazed",
    say: "So here's a cheaper idea. Shuffle the weigh-ins like a deck of cards and deal me four. I feel the slope using just those four, take a step, then deal the next four. The ones I'm using light up on the growth chart.",
    task: "Press Step a few times. Watch which weigh-ins light up, and where each handful sends me.",
    show: ["walk", "fit"],
    set: { size: 0.1, batch: 4, decay: false, seed: 1 },
  },
  {
    id: "arrows",
    title: "Two ideas of downhill",
    face: "puzzled",
    say: "Each handful has its own idea of which way is down. The orange arrow is where my four sent me; the dashed purple one is where all 36 would have. Sometimes they agree and sometimes they really don't. On average, though, a handful points the right way.",
    task: "Step slowly and compare the two arrows. Then try a batch of 1, and a batch of 12.",
    show: ["walk", "fit", "batch"],
    // a gentler step here: with a batch of 1, a step of 0.1 usually flies off (More to try asks why)
    set: { size: 0.05, batch: 4, decay: false, seed: 3 },
  },
  {
    id: "cheap",
    title: "Cheap steps",
    face: "happy",
    say: "Wobbly, yes. But each wobbly step costs four weigh-ins instead of 36. So the question isn't how many steps it takes me to reach my cushion. It's how many weigh-ins.",
    task: `Press Walk and look at the weigh-ins counter when I first touch my cushion. Walking with all 36, the fewest it can be is ${FULL.looks}.`,
    show: ["walk", "fit", "batch", "size", "trace"],
    set: { size: 0.1, batch: 4, decay: false, seed: 3 },
  },
  {
    id: "jitters",
    title: "The jitters",
    face: "puzzled",
    say: "Uh oh. I get close to my cushion fast, and then I can't sit still! Every handful nudges me a different way, and my steps never get any smaller, so I keep hopping on and off.",
    task: "Press Walk and watch Fig. 3, my typical miss step by step. Does it settle under the dashed line, or keep bouncing?",
    show: ["walk", "fit", "batch", "size", "trace"],
    set: { size: 0.12, batch: 4, decay: false, seed: 1 },
  },
  {
    id: "shrink",
    title: "Shrinking steps",
    face: "blep",
    say: "Here's the trick: start with big steps and make them smaller as I go. Early on I cover ground; later, each wobble is too small to knock me off my cushion. In the textbooks this is called learning-rate decay.",
    task: "Press Walk. Watch the step size readout fall, and my typical miss settle under the line.",
    show: SHOW_ALL,
    set: { size: 0.1, batch: 6, decay: true, seed: 1 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Now you. With 4 or fewer weigh-ins a step, get me onto my cushion by step 20, and keep me on it every step through step 80. The checklist under the map keeps score.",
    task: "Pick a batch size, a step size, and whether my steps shrink, then press Walk. New shuffle deals a different deck.",
    show: SHOW_ALL,
    set: { size: 0.05, batch: 36, decay: false, seed: 1 },
  },
];
