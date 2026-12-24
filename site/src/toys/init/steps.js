// steps.js · the guided tour of Toy 2.7, "Don't Start as Twins", as data.
// v0.3 · 24DEC2026 · Flame Johnson (facts: research/toy-2.7-4.4-5.5-facts.md, B1–B8)
//   v0.3 (reviews/init-gemini/): the Glorot note no longer implies a gentler slope wants a smaller
//   spread (it wants a wider one, and wider did worse here); the pulls into Siggy are called that
//   everywhere, never "mine" in one step and "a helper's" in the next; backpropagation and ReLU get
//   plain glosses; step 6 points at the flat-end counter and says how often the starts that did
//   finish ended flat too (the comparison group); the challenge step says "0.05 or less" and names
//   the "Back to twins" button.
//   v0.2 (reviews/init-v1/): the 0.5 rule and "a score, not a promise" in step 1; twins are judged by
//   the twin gap, not the fingerprints (a different pull into Siggy hides there); spread is defined;
//   every comparison gets four presses (2,000 steps); "stuck" became "not finished", with what the
//   unfinished runs looked like; Glorot's recipe loses here and the step says so.
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` holds the start to load:
//   { start: "twins", value } | { start: "random", spread, seed } | { start: "glorot", seed }
//   plus `trained` (steps to run before the learner arrives, for a step about a plateau).
// `show` reveals bench parts: "train", "prints" (the fingerprints), "blame" (the blame table),
// "value" (the shared value), "random" (spread and dice), "glorot", "edit" (change one number),
// "copy" (copy helper A into helper B). Every number Siggy quotes is worked out below from the
// same code the bench runs (stats.json is checked against stats.js by tests/init.test.js).
// Philosophical: Siggy discovers that her helpers are twins by looking at them, not by being told.
// The fix, the trouble with too little and too much, and the recipes come in the order a
// curious kitten would bump into them.

import { solveWithin } from "./stats.js";
import { random, twins, twinGap } from "./init.js";
import { TOUR, GLOROT, PATIENCE, flatAnswers, judge, rightCount } from "./world.js";
import STATS from "./stats.json";

const row = (s) => STATS.spreads.find((r) => r.spread === s);
const twinRun = solveWithin(twins(TOUR.twins));
const tv = TOUR.twins;
const rnd = solveWithin(random(TOUR.random.spread, TOUR.random.seed));
const small = random(TOUR.small.spread, TOUR.small.seed), smallRun = solveWithin(small);
const big = random(TOUR.big.spread, TOUR.big.seed), bigRun = solveWithin(big);
const vac = judge(twinRun.net).find((r) => r.key === "vacuum");
const f2 = (v) => v.toFixed(2);

// The numbers the tour quotes. tests/init.test.js checks each against a fresh run.
export const SAID = {
  twinValue: String(tv), twinRight: rightCount(twinRun.net), vacuum: f2(vac.score),
  rndAt: rnd.at, rndSolved: row(1).solved, smallGap: f2(twinGap(small)), smallSolved: row(0.1).solved,
  smallRight: rightCount(smallRun.net), bigFlat: flatAnswers(big), bigFlatAfter: flatAnswers(bigRun.net),
  bigSolved: row(8).solved, bigMedian: row(8).median, glorotA: f2(GLOROT[0]), glorotB: f2(GLOROT[1]),
  glorotSolved: STATS.glorot.solved, seeds: STATS.seeds, patience: PATIENCE.toLocaleString("en-US"),
  midSolved: row(0.5).solved, bigStuck: 200 - row(8).solved, bigStuckFlat: row(8).stuckFlat,
  bigDone: row(8).solved, bigDoneFlat: row(8).doneFlat, wideSolved: row(4).solved,
};
if (twinRun.at !== null || rnd.at === null || smallRun.at !== null || bigRun.at !== null || SAID.bigStuckFlat !== SAID.bigStuck
  || SAID.bigDoneFlat * 2 >= SAID.bigDone || SAID.wideSolved >= SAID.glorotSolved) {
  throw new Error("WIRING FAILURE: the tour's starts no longer do what the tour says they do");
}

export const SHOW_ALL = ["train", "prints", "blame", "value", "random", "glorot", "edit", "copy"];

export const STEPS = [
  {
    id: "puzzle",
    title: "Fun, but not too much",
    face: "puzzled",
    say: `A thing is fun if it wiggles or makes noise, but not both: the feather and the paper bag are fun, the sock is boring, the robot vacuum is too much. Each helper multiplies each clue by a pull, adds its mood and squeezes the total through an S; I do the same with my helpers' answers. My score runs from 0 to 1, and above 0.5 I say fun (a score, not a promise). Training can teach my two helpers two different jobs. But this time every pull starts at the same number: ${SAID.twinValue}.`,
    task: "Press “Train 500 steps” a few times. How many of the four do I get right?",
    show: ["train"],
    set: { start: "twins", value: tv },
  },
  {
    id: "twins",
    title: "Twins",
    face: "amazed",
    say: `Stuck at ${SAID.twinRight} of 4: the vacuum scores ${SAID.vacuum}, above 0.5, so I call it fun. Look at my helpers: the same pulls in, the same mood, the same pull out to me, so the same answer for every thing. They're twins! Two copies of one helper are really just one helper, and one helper can only cut my map of the four things with one straight line. On the map the feather and the bag sit in opposite corners, and no straight cut keeps those two together with the other two outside.`,
    task: "Compare helper A's fingerprint with helper B's, and look at my map. Then read the twin gap: the biggest difference between any of their numbers. Matching fingerprints are a clue; a twin gap of 0 is the proof.",
    show: ["train", "prints"],
    set: { start: "twins", value: tv, trained: PATIENCE },
  },
  {
    id: "same",
    title: "Same blame, same change",
    face: "puzzled",
    say: "Why don't they drift apart? Same pulls in, same mood, same pull out to me: working back from each miss (that's backpropagation) hands them exactly the same blame, so every step changes them by exactly the same amount. Same start, same lessons, same change, forever. My own mood and the two pulls into me still learn, so my score does change. What can't change is my helpers becoming different.",
    task: "Take one step and compare the blame on A's numbers with B's. Then pick a different shared value with the slider and train again. Still twins?",
    show: ["train", "prints", "blame", "value"],
    set: { start: "twins", value: tv },
  },
  {
    id: "dice",
    title: "Roll the dice",
    face: "happy",
    say: "The fix, used since the 1980s: roll dice for every pull. The spread sets the range: at spread 1, each pull gets its own random number between −1 and +1. Now my helpers differ from the very first step, so their blame differs too, and training can pull them into two different jobs.",
    task: "Press Train. Then roll a few new random starts with the same spread and give each four presses of Train (2,000 steps). Do they all get there?",
    note: `We rolled ${SAID.seeds} random starts with this spread (1): ${SAID.rndSolved} got all four right within ${SAID.patience} steps. The others weren't solved within ${SAID.patience} steps, so random isn't a guarantee, only a much better bet.`,
    show: ["train", "prints", "blame", "random"],
    set: { start: "random", spread: TOUR.random.spread, seed: TOUR.random.seed },
  },
  {
    id: "small",
    title: "Too small",
    face: "puzzled",
    say: `What if the random numbers are tiny? Then my helpers start almost as twins: the start I set up here has them within ${SAID.smallGap} of each other. Training can pull them apart, but slowly.`,
    task: "Train this start (spread 0.1) for 2,000 steps: press Train four times. How many does it get?",
    note: `Only ${SAID.smallSolved} of ${SAID.seeds} starts this small got all four right within ${SAID.patience} steps.`,
    show: ["train", "prints", "blame", "random"],
    set: { start: "random", spread: TOUR.small.spread, seed: TOUR.small.seed },
  },
  {
    id: "big",
    title: "Too big",
    face: "amazed",
    say: `And huge numbers? Then some of my helpers' totals start far from zero, out on the flat ends of their S, where a nudge barely moves the answer (Toy 1.4's flat spots). For that thing, the blame on the helper's own pulls and mood has to come back through the S's slope, so on a flat end almost none gets through. (Its pull out to me can still change.) The start I set up here has ${SAID.bigFlat} of my helpers' 8 answers on a flat end.`,
    task: "Train it for 2,000 steps (four presses), then read the flat-end count under the fingerprints again. Roll a few more big starts too.",
    note: `${SAID.bigSolved} of ${SAID.seeds} starts with spread 8 got all four right within ${SAID.patience} steps, against ${SAID.midSolved} with spread 0.5. All ${SAID.bigStuck} that didn't finish ended with at least half their helper answers on a flat end. Of the ${SAID.bigDone} that did, trained on to the same ${SAID.patience} steps, only ${SAID.bigDoneFlat} did. The big ones that finished were quick (half of them within ${SAID.bigMedian} steps), so a big start is a gamble, not a sure loss.`,
    show: ["train", "prints", "blame", "random"],
    set: { start: "random", spread: TOUR.big.spread, seed: TOUR.big.seed },
  },
  {
    id: "recipes",
    title: "A recipe for the spread",
    face: "blep",
    say: `So the spread matters. In 2010 Xavier Glorot and Yoshua Bengio worked out a recipe that picks it from how many neurons sit on each side of a layer of pulls: for me that's ${SAID.glorotA} for the pulls into my helpers and ${SAID.glorotB} for the pulls into me. In 2015 Kaiming He and colleagues worked one out for ramp-shaped neurons (ReLUs). A recipe is a good first guess, not a promise: the textbooks say to tune the spread.`,
    task: "Press “Glorot's spreads”, then roll a few starts and give each four presses of Train.",
    note: `${SAID.glorotSolved} of ${SAID.seeds} Glorot starts got all four right within ${SAID.patience} steps. On this tiny network spread 0.5 did better (${SAID.midSolved}). The recipe was worked out for deep stacks of neurons centered on zero with a slope of 1 there. My S is centered on 0.5 with a slope of 0.25, and redoing their sum for that gentler slope asks for a wider spread, not a narrower one; wider did worse here (spread 4: ${SAID.wideSolved}). On one small layer the recipe is a first guess to tune.`,
    show: ["train", "prints", "blame", "random", "glorot"],
    set: { start: "glorot", seed: 1 },
  },
  {
    id: "challenge",
    title: "Your turn: one nudge",
    face: "happy",
    say: `Back to twins, every pull ${SAID.twinValue}. Before you train, change just one of the four numbers tied to one of my helpers: its two pulls in, its mood, or the pull from it to me. Can training pull my helpers apart from there and get all four? Then try it with a nudge of 0.05 or less. When you've solved it, look at what each helper learned, then press “Copy helper A into helper B” and train again.`,
    task: "Tap a line or a helper on the network, change that one number (the nudge buttons help), then train. Between tries, press “Back to twins” for a fresh twin start. The tracker under the network ticks each part.",
    show: SHOW_ALL,
    set: { start: "twins", value: tv },
  },
];
