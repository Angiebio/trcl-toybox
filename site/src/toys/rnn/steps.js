// steps.js · the guided tour of Toy 8.1, "Remember the Last Squeak", as data.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds the knobs (w, u), which tape is in
// the player (tape, an index into TAPES), how much of it she has heard (upTo: -1 for nothing yet, null for all)
// and the step to look at (look). `show` reveals the bench a few controls at a time: "w", "u", "look" (one step
// up close), "tapes" (the five tapes and their checks), "learn" (learning the knobs). Every number Siggy says is
// computed here from the presets; tests/rnn.test.js holds the words to the numbers.
//
// Philosophical: Siggy expects memory to be a place where things are kept. She finds out it's a number that has
// to be carried, step after step, by a pull she can set too weak (it fades), too strong (it can't let go), or
// just right. And then she finds out a network can learn that pull by itself.

import { TAPES, hear, score } from "./world.js";
import { tapeNum } from "../../widgets/tape/tape.js";

const at = (tape, knobs) => hear(TAPES[tape], knobs).steps.map((s) => s.h);
const n2 = (v) => tapeNum(v);
const zero = at(0, { w: 0, u: 1 }), eight = at(0, { w: 0.8, u: 1 }), hold = at(0, { w: 1.5, u: 1 });
const stuck = at(2, { w: 2.5, u: 1.5 });
export const SAID = {
  first: n2(zero[0]), firstAfter: n2(zero[1]),
  eight: eight.slice(0, 3).map(n2), eightLast: n2(eight[eight.length - 1]),
  hold: n2(hold[hold.length - 1]),
  stuckBefore: n2(stuck[3]), stuckAfter: n2(stuck[4]), stuckLast: n2(stuck[stuck.length - 1]),
  bestAtU1: Math.max(...Array.from({ length: 61 }, (_, i) => score({ w: i * 0.05, u: 1 }))),
};

export const SHOW_ALL = ["w", "u", "look", "tapes", "learn"];

export const STEPS = [
  {
    id: "listen",
    title: "One sound at a time",
    face: "happy",
    say: `I'm listening at the mouse hole. A squeak means the mouse is there; a woof from the dog next door sends it running. The sounds come one at a time, and after each one I keep a single number as my memory, from −1 to 1: near 1 means "the last noise was a squeak", near −1 "a woof". Past ±0.5, I'm sure.`,
    task: "Press Hear the next sound, again and again, to the end of the tape. At the end, do I still remember the squeak?",
    show: [],
    set: { tape: 0, w: 0, u: 1, upTo: -1, look: 0 },
  },
  {
    id: "pull",
    title: "Give the old memory a pull",
    face: "puzzled",
    say: `I forgot it at once! After the squeak my memory was ${SAID.first}, and one quiet step later it was ${SAID.firstAfter}. Each step, I add two pulls: my memory pull (w) times my old memory, and my ear pull (u) times the new sound (+1 for a squeak, −1 for a woof, 0 for quiet). Then I squash the total to between −1 and 1 (with tanh). My memory pull is 0, so the old memory counts for nothing.`,
    task: "Drag the memory pull up to 0.8. How long does the squeak last now?",
    show: ["w"],
    set: { tape: 0, w: 0, u: 1, upTo: null, look: 1 },
  },
  {
    id: "same",
    title: "One unit, used at every step",
    face: "amazed",
    say: `Look at the little chips on the tape. Every arrow from one step to the next carries my memory pull, and every arrow down from a sound carries my ear pull. It looks like eight machines, but it's one, used eight times and drawn once per step. People call that unrolling it in time. Same two knobs, every step.`,
    task: "Drag the memory pull, then the ear pull, and watch every chip on the tape change at once.",
    show: ["w", "u"],
    set: { tape: 0, w: 0.8, u: 1, upTo: null, look: 1 },
  },
  {
    id: "hold",
    title: "Past 1, it holds",
    face: "puzzled",
    say: `With a memory pull of 0.8, each quiet step keeps only part of my memory: ${SAID.eight.join(", ")}... and by the end, ${SAID.eightLast}. I'm not sure of anything. A pull under 1 shrinks it every step. What if it's more than 1?`,
    task: "Drag the memory pull past 1. Find where I'm still sure of the squeak at the end of the tape.",
    note: "Tap any step on the tape (or use the step slider) to see its sum worked out.",
    show: ["w", "u", "look"],
    set: { tape: 0, w: 0.8, u: 1, upTo: null, look: 2 },
  },
  {
    id: "stuck",
    title: "Stuck on the squeak",
    face: "puzzled",
    say: `A big memory pull holds: with 1.5 my memory settles at ${SAID.hold} through all that quiet. But here's a new tape, a squeak and then a woof, and a much bigger memory pull, 2.5. Before the woof my memory is ${SAID.stuckBefore}; the woof only knocks it down to ${SAID.stuckAfter}, and it climbs back to ${SAID.stuckLast}. I'm sure it was a squeak. Wrong!`,
    task: "Raise the ear pull until the woof wins and I end up sure it was a woof.",
    show: ["w", "u", "look"],
    set: { tape: 2, w: 2.5, u: 1.5, upTo: null, look: 4 },
  },
  {
    id: "challenge",
    title: "Your turn: five tapes",
    face: "happy",
    say: "A memory has to hold through the quiet, and let go when a new noise comes. Here are five tapes. One setting has to get all five right: no fiddling between tapes, because a real network uses the same knobs on everything it hears.",
    task: "Find one memory pull and one ear pull that get all five tapes right. The tracker under the tape counts them.",
    show: ["w", "u", "look", "tapes"],
    set: { tape: 0, w: 1, u: 1, upTo: null, look: 0 },
  },
  {
    id: "learn",
    title: "Let it learn",
    face: "amazed",
    say: "You found the knobs by hand. A network finds them by learning. After hearing all five tapes, it works out how its ouch (how wrong it was) would change if each knob moved a little, and nudges both knobs downhill: one lesson. Because the same memory pull is used at every step, each step's copy of the unit gets its own share of the blame, and the shares add up. The green bars under the tape are those shares, for this tape.",
    task: "Press One lesson a few times, then Ten lessons. Watch the shares, the knobs and the tracker.",
    show: ["w", "u", "tapes", "learn"],
    set: { tape: 0, w: 0.5, u: 0.5, upTo: null, look: 0 },
  },
];
