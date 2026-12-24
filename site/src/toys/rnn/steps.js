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
    say: `I'm listening at the mouse hole. A squeak means the mouse is there; a woof from the dog next door sends it running. The sounds come one at a time, and after each one I keep a single number as my memory, from −1 to 1: near 1 means "the last noise was a squeak", near −1 "a woof". It isn't a chance, just which way I lean and how hard. At my line, ±0.5 (dashed on the tape), or beyond it, I'll say which; inside it, I won't.`,
    task: "Press the orange button to hear the next sound, again and again, to the end of the tape. At the end, do I still remember the squeak?",
    show: [],
    set: { tape: 0, w: 0, u: 1, upTo: -1, look: 0 },
  },
  {
    id: "pull",
    title: "Give the old memory a pull",
    face: "puzzled",
    say: `I forgot it at once! After the squeak my memory was ${SAID.first}, and one quiet step later it was ${SAID.firstAfter}. Each step, I add two pulls: my memory pull (w) times my old memory, and my ear pull (u) times the new sound (+1 for a squeak, −1 for a woof, 0 for quiet). Then I squash the total with an S-shaped curve called tanh, so my memory stays between −1 and 1 instead of growing without end. My memory pull is 0, so the old memory counts for nothing.`,
    task: "Drag the memory pull up to 0.8. How long does the squeak last now?",
    show: ["w"],
    set: { tape: 0, w: 0, u: 1, upTo: null, look: 1 },
  },
  {
    id: "same",
    title: "One unit, used at every step",
    face: "amazed",
    say: `Look at the little chips on the tape. Each one is a multiplier. Every arrow from one step to the next carries my memory pull (w), which multiplies my old memory; every arrow down from a sound carries my ear pull (u), which multiplies the sound (so on a quiet step, the ear pull adds nothing). It looks like eight machines, but it's one, used eight times and drawn once per step: unrolled in time. Same two knobs, every step.`,
    task: "Drag the memory pull and watch every w chip change at once. Then the ear pull, and its u chips.",
    show: ["w", "u"],
    set: { tape: 0, w: 0.8, u: 1, upTo: null, look: 1 },
  },
  {
    id: "hold",
    title: "Past 1, it can hold",
    face: "puzzled",
    say: `With a memory pull of 0.8 (and an ear pull of 1), each quiet step keeps only part of my memory: ${SAID.eight.join(", ")}... and by the end, ${SAID.eightLast}. I'm not sure of anything. A pull of 1 or less shrinks my memory on every quiet step. Above 1, a memory can last forever. But will it stay past my line?`,
    task: "Drag the memory pull past 1. Try 1.05, then 1.10: which keeps me sure of the squeak at the end of the tape?",
    note: "Tap any step on the tape (or use the step slider) to see its sum worked out.",
    show: ["w", "u", "look"],
    set: { tape: 0, w: 0.8, u: 1, upTo: null, look: 2 },
  },
  {
    id: "stuck",
    title: "Stuck on the squeak",
    face: "puzzled",
    say: `A big memory pull holds: with 1.5 my memory settles at ${SAID.hold} through all that quiet. But here's a new tape, a squeak and then a woof, and I've set my memory pull to 2.5 and my ear pull to 1.5. Before the woof my memory is ${SAID.stuckBefore}; the woof only knocks it down to ${SAID.stuckAfter}, and it climbs back to ${SAID.stuckLast}. I'm sure it was a squeak. Wrong!`,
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
    say: "You found the knobs by hand. A network finds them by learning. Each tape gets an ouch for missing its target (+1 for a squeak, −1 for a woof). A lesson works out how the five tapes' ouches would change if each knob moved a little, adds those blames up, and nudges both knobs downhill. Because the same memory pull is used at every step, each step's copy of the unit gets its own share of the blame, and the shares add up; some can point the other way. The green bars under the tape are this tape's shares.",
    task: "Press One lesson a few times, then Ten lessons. Watch the shares, the knobs and the tracker.",
    show: ["w", "u", "tapes", "learn"],
    set: { tape: 0, w: 0.5, u: 0.5, upTo: null, look: 0 },
  },
];
