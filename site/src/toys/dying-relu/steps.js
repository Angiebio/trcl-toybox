// steps.js · the guided tour of Toy 4.4, "Dying ReLUs", as data.
// v0.3 · 24DEC2026 · Flame Johnson (facts: research/toy-2.7-4.4-5.5-facts.md C1–C7, and
//   toy-1.4-1.5-1.6-facts F8.1–F8.4 for leaky ReLU, as Toy 1.4 uses them)
//   v0.3 (reviews/dying-relu-gemini/): step 1 says how Siggy's guess uses the helper's
//   answer (her pull from it, her mood); step 2 arrives after one press of Train, not 300 steps, so
//   its blame is clearly not zero, and says tiny blame from tiny misses isn't death; a leak's left
//   side is "below zero", never "the flat side"; Toy 1.4 named by its title.
//   v0.2 (reviews/dying-relu-v1/, GPT): the helper's total and the ReLU rule introduced in order;
//   the data said to be made up; ouch and blame defined; a prediction before the giant step instead
//   of the answer; the helper's answer kept apart from Siggy's guess; the average purr at rate 0.5;
//   the leak's step counts left for the learner to find (the bench now counts them).
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds { from: "start" |
// "trained" | "dead" | "challenge", shape, rate, probe } and the laps go back to the five
// practice laps on every step. `show` reveals "learn" (rate and buttons), "fit" (the purr graph),
// "numbers" (the four numbers and their blame), "newlap" (adding a lap) and "shape" (the leak).
// Every number Siggy says is worked out below from purr.js, the code the page shows.
// Philosophical: the honest version of this story has two halves. A helper whose every example
// lands on the flat side really does stop learning, and waiting doesn't help. And it isn't gone:
// change what lands where, or leave the door ajar, and it can come back.

import { START, CHALLENGE, LAPS, DEAD, KILL, TRAIN, RATE, train, step, blame, onRamp, wakeZone, lap } from "./world.js";

// Step 2 arrives after one press of Train: fitted well enough that the cold laps sit on the flat
// side and Siggy's mood is about 0, but not so long that every blame has shrunk to nearly nothing.
export const FIT_STEPS = TRAIN;
const fit = train(START, LAPS, 0, RATE.start, FIT_STEPS);
const settled = train(DEAD, LAPS, 0, RATE.start, 300);
const backAt = (leak, laps = LAPS) => {
  let p = settled;
  for (let t = 1; t <= 5000; t++) { p = step(p, laps, leak, RATE.start); if (onRamp(p, LAPS) > 0) return t; }
  return null;
};
const f2 = (v) => v.toFixed(2);
const meanPurr = LAPS.reduce((s, l) => s + l.purr, 0) / LAPS.length;

// The numbers the tour quotes. tests/dying-relu.test.js checks each one.
export const SAID = {
  fitRamp: onRamp(fit, LAPS), kill: String(KILL), deadRamp: onRamp(DEAD, LAPS),
  mean: f2(meanPurr), wake: f2(wakeZone(DEAD).from), leak1: backAt(0.1), leak01: backAt(0.01),
  rate: String(RATE.start), train: TRAIN,
};
if (SAID.fitRamp !== 3 || SAID.deadRamp !== 0 || !SAID.leak1 || !SAID.leak01 || blame(DEAD, LAPS, 0).g.w !== 0) {
  throw new Error("WIRING FAILURE: the tour's helper no longer does what the tour says it does");
}
export const PRESETS = { start: START, trained: fit, dead: DEAD, settled, challenge: CHALLENGE };
export { lap };

export const SHOW_ALL = ["learn", "fit", "numbers", "newlap", "shape"];

export const STEPS = [
  {
    id: "ramp",
    title: "A helper with a ramp",
    face: "happy",
    say: "In this toy, five friends let me sit on their laps, and we made up a rule for my purr: none on a cold lap, and on a warm one, the warmer the louder. My helper learns it from those five practice laps. First it multiplies the lap's warmth by its pull and adds its mood: that's its total. Then the ReLU rule keeps a total above zero and turns anything below zero into 0: that's its answer. My purr guess is my pull from the helper times its answer, plus my own mood, so it can dip below 0. Each dot on the ramp is one lap's total.",
    task: "Press “Train 100 steps” a few times and watch my purr guess bend to fit the five laps.",
    show: ["learn", "fit"],
    set: { from: "start", shape: "relu", rate: RATE.start },
  },
  {
    id: "flat",
    title: "No blame from the flat side",
    face: "amazed",
    say: `Look where the dots ended up: ${SAID.fitRamp} on the ramp, and the two cold laps on the flat side, where my helper adds nothing. (My guess for them is then just my own mood, which training has brought to about 0. Right!) The ouch says how far off my guesses are; a number's blame says how the ouch would change if that number were nudged. A dot on the flat side sends no blame back to my helper's pull and mood, because the slope there is 0. Some dots there is normal.`,
    task: "Take one step and read the blame on my helper's pull and mood. They come only from the laps on the ramp.",
    note: "As my guesses fit better, the misses shrink and so does the blame. Tiny blame from tiny misses is a helper that's nearly done, not a dead one; a dead one's blame reads 0 exactly.",
    show: ["learn", "fit", "numbers"],
    set: { from: "trained", shape: "relu", rate: RATE.start },
  },
  {
    id: "giant",
    title: "One giant step",
    face: "amazed",
    say: `Back to the start. Now one step with a learning rate of ${SAID.kill}, twelve times my usual 0.5. A step heads downhill from where I am, but a giant one can overshoot. Predict: how many dots will still be on the ramp after it?`,
    task: "Make your guess, then take one step and count the orange dots. (I'll set the learning rate back to 0.5 afterwards.)",
    show: ["learn", "fit", "numbers"],
    set: { from: "start", shape: "relu", rate: KILL },
  },
  {
    id: "dead",
    title: "Waiting doesn't help",
    face: "puzzled",
    say: `Every lap is on the flat side now. My helper answers 0 to all of them, so the blame on its pull and its mood is exactly 0 (slope 0), and so is the blame on my pull from it (its answer is 0). My guess is a flat line. Only my own mood still learns: at my usual rate each step closes half the gap to my average purr, ${SAID.mean}, and then it stops. This is a dead ReLU.`,
    task: `Learning rate ${SAID.rate}: press Train a few times. Does my helper's pull or mood move at all?`,
    note: "Its inputs here are the laps' warmths, and those never change, so nothing will move its totals back onto the ramp. Not while the practice laps stay the same.",
    show: ["learn", "fit", "numbers"],
    set: { from: "dead", shape: "relu", rate: RATE.start },
  },
  {
    id: "wake",
    title: "Where would it wake?",
    face: "happy",
    say: `My helper isn't broken. It's quiet because of where these laps put its totals. The orange band on the purr graph shows where a new lap's total would land on the ramp: any lap warmer than ${SAID.wake}. A lap like that would send blame back again.`,
    task: "Drag along the purr graph to move the new lap into the orange band, press “Add this lap”, then train. Does my helper wake up?",
    note: "In a bigger network, a helper's inputs are other helpers' answers, and those keep changing as they learn, so a quiet helper can wake up that way too.",
    show: ["learn", "fit", "numbers", "newlap"],
    set: { from: "settled", shape: "relu", rate: RATE.start, probe: 0.6 },
  },
  {
    id: "leaky",
    title: "Leave the door ajar",
    face: "blep",
    say: "There's another way back. A leaky ReLU lets a little through below zero: a slope of 0.1 here (the 2013 paper that named it used 0.01). Then the left side isn't flat anymore: every lap below zero still sends back a trickle of blame, and my helper can learn its way back to the ramp.",
    task: "Switch to Leaky 0.1 and train. Then press “Start over”, switch to Leaky 0.01 and train again. Which one gets a lap back on the ramp sooner?",
    note: "Watch the numbers start to move before any dot crosses zero; the bench counts the steps until the first practice lap is back on the ramp. A leak isn't a guaranteed fix, either: when it was introduced it did about as well as plain ReLU, not better (Toy 1.4, Pick Your Activation, has that story).",
    show: ["learn", "fit", "numbers", "shape"],
    set: { from: "settled", shape: "relu", rate: RATE.start },
  },
  {
    id: "challenge",
    title: "Your turn: knock it out, wake it up",
    face: "happy",
    say: "A fresh helper with different numbers. First knock it out yourself: every practice dot off the ramp in one step. Then get a practice dot back on the ramp two ways: once by adding a lap, keeping the plain ramp, and once with a leak. Start over in between if you like.",
    task: "Find a learning rate big enough to push every practice dot off the ramp in one step (I'll set it back to 0.5 after). Then bring one back: a lap in the orange band, or a leak.",
    show: SHOW_ALL,
    set: { from: "challenge", shape: "relu", rate: RATE.start },
  },
];
