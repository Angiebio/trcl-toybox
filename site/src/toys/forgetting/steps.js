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
    say: `Here's my memory from Remember the Last Squeak, with a memory pull of 0.9: one squeak at step 1, then quiet. My memory fades, ${SAID.h1} after the squeak and ${SAID.h10} by step 10. Now a different question, the one learning needs: if my memory at step 1 were nudged a tiny bit, how many times that nudge would my memory at the end move? That's the signal reaching step 1, the one learning needs. After 10 steps: ${SAID.ten}, so a nudge of 0.001 at step 1 moves the end by about 0.0001.`,
    task: "Drag the length from 10 up to 30. How much signal reaches step 1 now?",
    show: [],
    set: { ...START, look: 1 },
  },
  {
    id: "times",
    title: "Each step multiplies",
    face: "puzzled",
    say: `Each step, I multiply my old memory by my pull, add the sound, and squash the total with tanh, an S-shaped curve from −1 to 1 (the sketch shows it). Where the S is steep, a small change gets through; where it's flat, it barely does. So walking back from step 10 to step 1, each step multiplies the signal by my memory pull times tanh's slope at that step (steps 10 down to 2; step 1 is where the walk stops). Step 2's factor is 0.9 × ${SAID.slope2} = ${SAID.factor2}, and every factor uses the same memory pull. The line above the sliders writes the whole multiplication out.`,
    task: "Tap a few steps on the tape (or use the step slider) and read each one's two numbers.",
    show: ["look", "line"],
    set: { ...START, look: 1 },
  },
  {
    id: "most",
    title: "Never more than the pull",
    face: "amazed",
    say: `tanh is steepest where its total is 0, with a slope of exactly 1, and flatter everywhere else. So on the way back, each step keeps at most my memory pull's worth. With 0.9, ten steps (nine multiplications) keep at most 0.9 × 0.9 × 0.9 ... nine times: ${SAID.most10}. Under 1, the learning signal has to fade, however long the memory lasts.`,
    task: "Try any first sound: louder, softer, a woof, even 0. Can more than that reach step 1 after ten steps?",
    show: ["look", "line", "first"],
    set: { ...START, look: 1 },
  },
  {
    id: "hold",
    title: "Hold on tight",
    face: "puzzled",
    say: `So I turned my memory pull up to 1.5, as in the last toy. Now I remember! My memory climbs to ${SAID.holdH} and stays there to the end of the 20 steps. But the signal reaching step 1 is only ${SAID.hold20}. My memory sits out on tanh's flat part, where the slope is just ${SAID.holdSlope}, so once it has settled, each step back multiplies by 1.5 × ${SAID.holdSlope} = ${SAID.holdFactor}.`,
    task: "Drag the length past 30. Am I still sure of the squeak? And how much signal reaches step 1?",
    show: ["look", "line", "first", "w"],
    set: { ...START, w: 1.5, length: 20, look: 1 },
  },
  {
    id: "knife",
    title: "The knife edge",
    face: "amazed",
    say: `Now nothing at all at step 1: a first sound of 0. My memory stays at exactly 0 the whole way, where tanh's slope is 1, so each step back multiplies by 1.5: a tiny nudge at step 1 would be ${SAID.knife12} times bigger by the end. It blew up! Not my memory, which can never leave −1 to 1: the sensitivity. And I'm balanced on a knife edge.`,
    task: "Move the first sound to 0.05, then drag the length up to 30. What happens?",
    show: ["look", "line", "first", "w"],
    set: { ...START, w: 1.5, first: 0, length: 12, look: 1 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fading, holding, blowing up: it's all one multiplication, with the same memory pull at every step. In 1994 Yoshua Bengio, Patrice Simard and Paolo Frasconi showed it's a trade-off, not bad luck: a memory that holds steady against noise passes back so little that gradient descent finds it hard to learn across a long gap. Four missions.",
    task: "Change anything on the bench. The missions below tick themselves, and the tracker under the tape counts them.",
    show: SHOW_ALL,
    set: { ...START, look: 1 },
  },
];
