// steps.js · the guided tour of Toy 8.4, "Gates for Remembering", as data.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds the five dials (kS, kR, wS, wR, o),
// the tape (an index into TAPES) and the step to look at (look). `show` reveals the bench a few dials at a time,
// plus "matters" (the bottom row of the tape: how much each step's belt still matters at the end) and "look"
// (one step up close). Every number Siggy says is computed here from the presets; tests/lstm.test.js holds the
// words to the numbers.
//
// Philosophical: Siggy opens every gate halfway, the way you'd set dials you don't understand yet, and finds
// each one's job by what goes wrong without it. The last job she finds is the one the 1997 cell didn't have:
// letting go.

import { TAPES, HALF, hear } from "./world.js";
import { work } from "../forgetting/world.js";
import { sizeWords } from "../../widgets/graph/words.js";
import { tapeNum, sureNum } from "../../widgets/tape/tape.js";

const at = (tape, d) => hear(TAPES[tape], { ...HALF, ...d });
const belt = (r, i) => tapeNum(r.steps[i].c);
const half = at(0, {}), keep1 = at(0, { kR: 1 }), shut = at(0, { kR: 1, wR: 0 });
const GOOD = { kS: 0.5, kR: 1, wS: 1, wR: 0, o: 1 };
const good = at(0, GOOD), leak = at(0, { ...GOOD, kR: 0.95 });
const both = at(2, { ...GOOD, kS: 1 });
export const SAID = {
  half1: belt(half, 0), halfEnd: belt(half, 39), halfAns: sureNum(half.steps[39].h),
  keepEnd: belt(keep1, 39), keepAns: sureNum(keep1.steps[39].h),
  shut1: belt(shut, 0), shutEnd: belt(shut, 39), shutAns: sureNum(shut.steps[39].h),
  goodAns: sureNum(good.steps[39].h), goodMatters: sizeWords(good.belt[0]),
  held40: sizeWords(work({ length: 40, w: 1.5, first: 1 }).first),
  leakMatters: sizeWords(leak.belt[0]), leakAns: sureNum(leak.steps[39].h),
  bothBefore: belt(both, 18), bothAfter: belt(both, 19),
};

export const SHOW_ALL = ["kR", "wR", "wS", "o", "kS", "matters", "look"];

export const STEPS = [
  {
    id: "belt",
    title: "A belt for memories",
    face: "puzzled",
    say: `This memory is different. Instead of one number, squashed at every step, I have a belt (the cell state) that carries a number along, and three gates, each set by dials from 0 (shut) to 1 (wide open); keep and write get two dials each, one for a squeak or woof and one for a rustle. Keep: how much of the belt stays on at each step. Write: first I squeeze each sound into a number between −1 and 1 with tanh, an S-shaped curve (a squeak becomes 0.96), and write lets some of that onto the belt. Show: I squeeze the belt's number with tanh too, and show lets some of it out as my answer. Every gate is half open now. The squeak goes on as ${SAID.half1}, but half the belt falls off every step while rustles get written on, and by step 40 the belt holds ${SAID.halfEnd}: all rustle, no squeak.`,
    task: "Drag keep, on a rustle, all the way to 1. What's on the belt at step 40 now?",
    show: ["kR"],
    set: { tape: 0, ...HALF, look: 0 },
  },
  {
    id: "shut",
    title: "Shut out the rustles",
    face: "amazed",
    say: `Now nothing falls off: the squeak's ${SAID.half1} is still in there. But every rustle still gets half-written onto the belt, and on this tape they mostly push the other way. They pile up on top: by step 40 the belt is ${SAID.keepEnd}, and my answer is ${SAID.keepAns}. I almost said woof!`,
    task: "Drag write, on a rustle, all the way down to 0.",
    show: ["kR", "wR"],
    set: { tape: 0, ...HALF, kR: 1, look: 0 },
  },
  {
    id: "show",
    title: "Write it, show it",
    face: "puzzled",
    say: `The squeak rides the belt untouched now: ${SAID.shut1} at step 1, ${SAID.shutEnd} at step 40. But only half of it went on, and I'm only showing half of the belt, so my answer is ${SAID.shutAns}. Not sure enough.`,
    task: "Open show all the way to 1 first: did the belt change? Then open write, on a squeak or woof, all the way too.",
    show: ["kR", "wR", "wS", "o"],
    set: { tape: 0, ...HALF, kR: 1, wR: 0, look: 0 },
  },
  {
    id: "matters",
    title: "Nothing fades on the belt",
    face: "amazed",
    say: `My answer is ${SAID.goodAns}, a squeak, 39 steps later. To learn from a mistake at step 40, training sends a signal back along the tape. Look at the bottom row, the signal: if a tiny bit were added to the belt at a step, how much of it would still be on the belt at step 40? On the way back, the belt multiplies by keep and nothing else, no slope. Keep is 1, so the signal reaching step 1 is exactly ${SAID.goodMatters}. In The Forgetting Problem (Toy 8.3), a plain memory with a memory pull of 1.5 held its memory forward too, but passed back only ${SAID.held40} over the same 40 steps: every step shrank the signal.`,
    task: "Drag keep, on a rustle, down to 0.95. How much signal reaches step 1 now? And what happens to my answer?",
    note: "Tap any step on the tape (or use the step slider) to see its gates worked out.",
    show: ["kR", "wR", "wS", "o", "matters", "look"],
    set: { tape: 0, ...GOOD, look: 0 },
  },
  {
    id: "forget",
    title: "A new noise",
    face: "puzzled",
    say: `With keep at 0.95, the signal reaching step 1 is only ${SAID.leakMatters} by step 40, and my answer fades to ${SAID.leakAns}. So keep stays at 1 on a rustle. Now I've put tape 3 on and set both keep dials to 1. On this tape a woof comes after the squeak, and with keep at 1 on a squeak or woof, the woof just adds on: the belt goes from ${SAID.bothBefore} to ${SAID.bothAfter}. The first LSTM, in 1997, had no keep gate at all: its belt always kept everything (a new sound could cancel an old one, as here, but nothing could clear it), and it was emptied before each new tape. In 1999 and 2000, Felix Gers, Jürgen Schmidhuber and Fred Cummins gave it a gate it could learn: the forget gate.`,
    task: "Turn keep, on a squeak or woof, down, so a new noise replaces the old one.",
    show: ["kR", "wR", "wS", "o", "kS", "matters", "look"],
    set: { tape: 2, ...GOOD, kS: 1, look: 19 },
  },
  {
    id: "challenge",
    title: "Your turn: five tapes",
    face: "happy",
    say: "Five tapes, forty steps each, and one setting of the five dials for all of them. Here you set the gates by hand for two kinds of sound. In a real LSTM, each gate is a tiny neuron of its own that looks at what it hears (usually as several numbers, so a squeak or woof can look different from a rustle) and at the last answer, and works out how open to be; learning sets its weights.",
    task: "Set the dials so all five tapes come out right. The tracker under the tape counts them.",
    show: SHOW_ALL,
    set: { tape: 0, ...HALF, look: 0 },
  },
];
