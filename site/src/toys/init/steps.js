// steps.js · the guided tour of Toy 2.7, "Don't Start as Twins", as data.
// v0.1 · 23DEC2026 · Flame Johnson (facts: research/toy-2.7-4.4-5.5-facts.md, B1–B8)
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
  midSolved: row(0.5).solved,
};
if (twinRun.at !== null || rnd.at === null || smallRun.at !== null || bigRun.at !== null) {
  throw new Error("WIRING FAILURE: the tour's starts no longer do what the tour says they do");
}

export const SHOW_ALL = ["train", "prints", "blame", "value", "random", "glorot", "edit", "copy"];

export const STEPS = [
  {
    id: "puzzle",
    title: "Fun, but not too much",
    face: "puzzled",
    say: `Toy 1.8's puzzle again. A thing is fun if it wiggles or makes noise, but not both: the feather and the paper bag are fun, the sock is boring, the robot vacuum is too much. My two helpers can solve it if training teaches them two different jobs. This time, before training, every pull starts at the same number: ${SAID.twinValue}.`,
    task: "Press “Train 500 steps” a few times. How many of the four do I get right?",
    show: ["train"],
    set: { start: "twins", value: tv },
  },
  {
    id: "twins",
    title: "Twins",
    face: "amazed",
    say: `Stuck at ${SAID.twinRight} of 4: I call the vacuum fun (${SAID.vacuum}). Look at my helpers. Same pulls, same mood, same answer for every thing. They're twins! And two copies of one helper are really just one helper. One helper can only split the map with one straight line, and Toy 1.8 showed one line can't do this puzzle.`,
    task: "Compare helper A's fingerprint with helper B's. Then read the twin gap under them: the biggest difference between their numbers.",
    show: ["train", "prints"],
    set: { start: "twins", value: tv, trained: PATIENCE },
  },
  {
    id: "same",
    title: "Same blame, same change",
    face: "puzzled",
    say: "Why don't they drift apart? They get the same clues and give the same answers, so backpropagation hands them exactly the same blame, so every step changes them by exactly the same amount. Same start, same lessons, same change, forever. (My own mood changes too, but it belongs to neither helper.)",
    task: "Take one step and compare the blame on A's numbers with B's. Then pick a different shared value with the slider and train again. Still twins?",
    show: ["train", "prints", "blame", "value"],
    set: { start: "twins", value: tv },
  },
  {
    id: "dice",
    title: "Roll the dice",
    face: "happy",
    say: "The fix, used since the 1980s: start every pull at a different random number. Now my helpers differ from the very first step, so their blame differs too, and training can pull them into two different jobs.",
    task: "Press Train. Then roll a few new random starts with the same spread, and train each one. Do they all get there?",
    note: `We rolled ${SAID.seeds} random starts with this spread (1): ${SAID.rndSolved} got all four right within ${SAID.patience} steps. The others weren't solved within ${SAID.patience} steps, so random isn't a guarantee, only a much better bet.`,
    show: ["train", "prints", "blame", "random"],
    set: { start: "random", spread: TOUR.random.spread, seed: TOUR.random.seed },
  },
  {
    id: "small",
    title: "Too small",
    face: "puzzled",
    say: `What if the random numbers are tiny? Then my helpers start almost as twins: here they differ by ${SAID.smallGap} at most. Training does pull them apart in the end, but slowly.`,
    task: "Train this start (spread 0.1) for 2,000 steps: press Train four times. How many does it get?",
    note: `Only ${SAID.smallSolved} of ${SAID.seeds} starts this small got all four right within ${SAID.patience} steps.`,
    show: ["train", "prints", "blame", "random"],
    set: { start: "random", spread: TOUR.small.spread, seed: TOUR.small.seed },
  },
  {
    id: "big",
    title: "Too big",
    face: "amazed",
    say: `And huge numbers? Then some of my helpers' totals start far from zero, out on the flat ends of their S, where a nudge barely moves the answer (Toy 1.4's flat spots). Blame comes back through the S's slope, so on a flat end almost none gets through. This start has ${SAID.bigFlat} of my helpers' 8 answers on a flat end.`,
    task: "Train it for 2,000 steps, then count the flat ends again. Roll a few more big starts too.",
    note: `${SAID.bigSolved} of ${SAID.seeds} starts with spread 8 got all four right within ${SAID.patience} steps, against ${SAID.midSolved} with spread 0.5. The big ones that did get there were quick (half of them within ${SAID.bigMedian} steps), so a big start is a gamble, not a sure loss.`,
    show: ["train", "prints", "blame", "random"],
    set: { start: "random", spread: TOUR.big.spread, seed: TOUR.big.seed },
  },
  {
    id: "recipes",
    title: "A recipe for the spread",
    face: "blep",
    say: `So the spread matters. In 2010 Xavier Glorot and Yoshua Bengio worked out a recipe for it: spread a layer's pulls by the square root of 6 ÷ (neurons before + neurons after). For me that's ${SAID.glorotA} for my helpers' pulls and ${SAID.glorotB} for mine. In 2015 Kaiming He and colleagues worked out one for ReLU neurons. Neither is a promise: the textbooks say to treat the spread as something to tune.`,
    task: "Press “Glorot's spreads”, then roll a few starts and train each.",
    note: `${SAID.glorotSolved} of ${SAID.seeds} Glorot starts got all four right within ${SAID.patience} steps.`,
    show: ["train", "prints", "blame", "random", "glorot"],
    set: { start: "glorot", seed: 1 },
  },
  {
    id: "challenge",
    title: "Your turn: one nudge",
    face: "happy",
    say: `Back to twins, every pull ${SAID.twinValue}. Before you train, change just one of my helpers' numbers. Can training pull my helpers apart from there and get all four? How small a nudge will do? When you've solved it, copy helper A into helper B and train again.`,
    task: "Tap a line or a helper on the network, change that one number (the nudge buttons help), then train. The tracker under the network ticks each part.",
    show: SHOW_ALL,
    set: { start: "twins", value: tv },
  },
];
