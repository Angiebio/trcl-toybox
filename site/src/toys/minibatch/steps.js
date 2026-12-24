// steps.js · the guided tour of Toy 2.4, "A Few at a Time", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2, from the outside reviews (reviews/minibatch-v1/): step 1 explains the map, so the toy
//   stands on its own without 2.3 (GPT, Gemini); the knob is the learning rate, a multiplier, so
//   a fixed rate still makes steps of different lengths (GPT, Gemini); "right on average" now says
//   exactly what's true of a shuffled deck (GPT); the jitters and the fix say "usually", which is
//   what the rates show (GPT, Gemini); the weigh-ins count when she first reaches the cushion is
//   its own readout, so the 288 comparison holds (Gemini).
// v0.1: first tour.
//
// Practical: `set` holds a learning rate (`size`), a batch size, whether the rate turns down
// (`decay`), and the shuffle number; `show` reveals walk, fit, batch, size, decay and trace. No
// preset meets the challenge on its own shuffle (tests/minibatch.test.js walks each one), and the
// checklist only appears for the challenge and free play.
// Philosophical: Siggy finds out that a rumor about the hill is cheap and roughly right, and that
// the trick is to stop listening so hard once she's close.

import { FULL } from "./world.js"; // not search.js: that one is for the build, it's too slow for a phone

export const SHOW_ALL = ["walk", "fit", "batch", "size", "decay", "trace"];

export const STEPS = [
  {
    id: "whole",
    title: "Every weigh-in, every step",
    face: "happy",
    say: "I'm after the straight line that best fits my litter's 36 weigh-ins, the marks on the growth chart. Every spot on this foggy map is one line, and lower ground means smaller misses. So far, before every step, I've checked all 36 weigh-ins to feel which way is down. Thirty-six is nothing. But a real network's training data can be enormous, and checking all of it before every step gets slow.",
    task: "Press Walk. Watch the weigh-ins counter climb by 36 a step, and the orange line settle onto the marks.",
    note: "My cushion is every line whose typical miss is 60 g or less. Even the best line misses by about 46 g, because kittens differ.",
    show: ["walk", "fit"],
    set: { size: 0.1, batch: 36, decay: false, seed: 1 },
  },
  {
    id: "few",
    title: "A few at a time",
    face: "amazed",
    say: "So here's a cheaper idea. Shuffle the weigh-ins like a deck of cards and deal me four. I feel the slope from just those four, take a step, then deal the next four. When the deck runs out, it's shuffled again. The ones I'm using light up on the growth chart.",
    task: "Press Step a few times. Watch which weigh-ins light up, and where each handful sends me.",
    show: ["walk", "fit"],
    set: { size: 0.1, batch: 4, decay: false, seed: 1 },
  },
  {
    id: "arrows",
    title: "Two ideas of downhill",
    face: "puzzled",
    say: "Each handful has its own idea of which way is down. The orange arrow is where my four sent me; the dashed purple one is where all 36 would have, from the same spot. Sometimes they agree and sometimes they really don't. But if you took every way the deck could be shuffled, a handful's slope at any one spot would average out to exactly the whole litter's.",
    task: "Step slowly and compare the two arrows. Then try a batch of 1, and a batch of 12.",
    show: ["walk", "fit", "batch"],
    // a gentler rate here: with a batch of 1, a rate of 0.1 usually flies off (More to try asks why)
    set: { size: 0.05, batch: 4, decay: false, seed: 3 },
  },
  {
    id: "cheap",
    title: "Cheap steps",
    face: "happy",
    say: "Wobbly, yes. But each wobbly step uses four weigh-ins instead of 36. So the question isn't how many steps it takes me to reach my cushion. It's how many weigh-ins.",
    task: `Press Walk and look at "first reached the cushion" under the map (on a phone, "first on cushion"): the weigh-ins I had used by then. Walking with all 36, the fewest it can be is ${FULL.looks}.`,
    show: ["walk", "batch", "size", "trace"],
    set: { size: 0.1, batch: 4, decay: false, seed: 3 },
  },
  {
    id: "jitters",
    title: "The jitters",
    face: "puzzled",
    say: "Uh oh. With a learning rate big enough to get me here fast, I can't sit still! Near the bottom the whole litter's slope fades away, but a handful's slope doesn't, and at full strength every handful kicks me somewhere new. I keep hopping on and off.",
    task: "Press Walk and watch Fig. 3, my typical miss step by step. Does it stay under the dashed line after step 20, or keep bouncing over it?",
    show: ["walk", "batch", "size", "trace"],
    set: { size: 0.12, batch: 4, decay: false, seed: 1 },
  },
  {
    id: "shrink",
    title: "Turn it down as you go",
    face: "blep",
    say: "Here's the trick: start with a big learning rate and turn it down as I go. Early on I cover ground; later, a bad handful usually can't kick me far, so I settle. In the textbooks this is learning-rate decay.",
    task: "Press Walk. Watch the learning rate readout fall, and my typical miss settle under the line.",
    show: ["walk", "batch", "size", "decay", "trace"],
    set: { size: 0.1, batch: 6, decay: true, seed: 1 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Now you. Use 4 or fewer weigh-ins a step, and keep me on my cushion at every step from step 20 to step 80. Before step 20 I can wander; from step 20 on, one hop off and it doesn't count.",
    task: "You control the batch size, the learning rate, and whether it turns down. Press Walk; New shuffle deals a different deck. The checklist under the map keeps score.",
    show: SHOW_ALL,
    set: { size: 0.05, batch: 36, decay: false, seed: 1 },
  },
];
