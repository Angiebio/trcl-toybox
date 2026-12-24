// steps.js · the guided tour of Toy 8.3, "The Forgetting Problem", as data.
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds the tape's settings (length, w, first)
// and the step to look at (look). `show` reveals the bench a few controls at a time: "look" (one step up close),
// "line" (the multiplication written out), "first" (the first sound's slider), "w" (the memory pull). The length
// slider is always there. Every number Siggy says is computed here from the presets; tests/forgetting.test.js
// holds the words to the numbers.
//
// Philosophical: Siggy expects that if her memory lasts, she can learn from it. The surprise of this toy, and of
// Bengio, Simard and Frasconi's 1994 paper, is that the two pull against each other.

import { work, START } from "./world.js";
import { sizeWords } from "../../widgets/graph/words.js";
import { tapeNum } from "../../widgets/tape/tape.js";

const at = (s) => work({ ...START, ...s });
const p3 = (v) => Number(v.toPrecision(3)).toString();
const ten = at({}), thirty = at({ length: 30 }), hold = at({ w: 1.5, length: 20 }), knife = at({ w: 1.5, first: 0, length: 12 });
const holdSlope = 1 - hold.last ** 2;
export const SAID = {
  h1: tapeNum(ten.steps[0].h), h10: tapeNum(ten.last), ten: sizeWords(ten.first), thirty: sizeWords(thirty.first),
  slope2: p3(ten.factors[1] / 0.9), factor2: p3(ten.factors[1]), most10: sizeWords(0.9 ** 9),
  holdH: tapeNum(hold.last), hold20: sizeWords(hold.first), holdSlope: p3(holdSlope), holdFactor: p3(1.5 * holdSlope),
  knife12: p3(knife.first),
};

export const SHOW_ALL = ["look", "line", "first", "w"];

export const STEPS = [
  {
    id: "quiet",
    title: "A squeak, then quiet",
    face: "happy",
    say: `Here's my memory from Remember the Last Squeak, with a memory pull of 0.9: one squeak at step 1, then quiet. My memory fades, ${SAID.h1} after the squeak and ${SAID.h10} by step 10. Now a different question, the one learning needs: if my memory at step 1 had been a tiny bit different, how far would my memory at the end move? That's how much step 1 still matters. After 10 steps: ${SAID.ten}.`,
    task: "Drag the length from 10 up to 30. How much does step 1 matter now?",
    show: [],
    set: { ...START, look: 1 },
  },
  {
    id: "times",
    title: "Each step multiplies",
    face: "puzzled",
    say: `Walking back from the end, each step multiplies by two numbers: my memory pull, and tanh's slope where that step's total sits. At step 2, that's 0.9 × ${SAID.slope2} = ${SAID.factor2}. The next step does it again, with the same memory pull, and the next. The line under the tape writes the whole multiplication out.`,
    task: "Tap a few steps on the tape (or use the step slider) and read each one's two numbers.",
    show: ["look", "line"],
    set: { ...START, look: 1 },
  },
  {
    id: "most",
    title: "Never more than the pull",
    face: "amazed",
    say: `tanh is steepest where its total is 0, with a slope of exactly 1, and flatter everywhere else. So on the way back, each step keeps at most my memory pull's worth. With 0.9, ten steps (nine multiplications) keep at most 0.9 × 0.9 × 0.9 ... nine times: ${SAID.most10}. Under 1, the learning signal has to fade, however long the memory lasts.`,
    task: "Try any first sound: louder, softer, a woof, even 0. Can step 1 matter more than that after ten steps?",
    show: ["look", "line", "first"],
    set: { ...START, look: 1 },
  },
  {
    id: "hold",
    title: "Hold on tight",
    face: "puzzled",
    say: `So I turned my memory pull up to 1.5, as in the last toy. Now I remember! My memory settles at ${SAID.holdH} and stays there for all 20 steps. But step 1 matters only ${SAID.hold20}. My memory sits out on tanh's flat part, where the slope is just ${SAID.holdSlope}, so each step back multiplies by 1.5 × ${SAID.holdSlope} = ${SAID.holdFactor}.`,
    task: "Drag the length past 30. Am I still sure of the squeak? And how much does step 1 matter now?",
    show: ["look", "line", "first", "w"],
    set: { ...START, w: 1.5, length: 20, look: 1 },
  },
  {
    id: "knife",
    title: "The knife edge",
    face: "amazed",
    say: `Now nothing at all at step 1: a first sound of 0. My memory sits at exactly 0 the whole way, where tanh's slope is 1, so each step back multiplies by 1.5, and step 1 matters ${SAID.knife12} at the end. It blew up! But there's nothing in my memory to learn from, and I'm balanced on a knife edge.`,
    task: "Move the first sound to 0.05, then drag the length up to 30. What happens?",
    show: ["look", "line", "first", "w"],
    set: { ...START, w: 1.5, first: 0, length: 12, look: 1 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fading, holding, blowing up: it's all one multiplication, with the same memory pull at every step. In 1994 Yoshua Bengio, Patrice Simard and Paolo Frasconi showed this is a trade-off, not bad luck: a memory that holds steady against noise is one gradient descent finds hard to learn across a long gap. Four missions.",
    task: "Change anything on the bench. The missions below tick themselves, and the tracker under the tape counts them.",
    show: SHOW_ALL,
    set: { ...START, look: 1 },
  },
];
