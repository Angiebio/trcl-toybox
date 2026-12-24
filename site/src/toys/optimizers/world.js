// world.js · Toy 4.6's world: five made-up hills, six racers with their settings fixed once, the race
// itself, and the trophies.
// v0.1 · 23DEC2026 · Flame Johnson (facts: research/toy-4.3-4.6-4.7-facts.md)
//
// Practical: a race runs every racer from the same start for up to RULES.maxSteps steps, all at once
// (it's quick), and only then replays it on the map. A racer FINISHES when it reaches the cushion and
// stays there for the rest of the race (`settle`); `touch` is the first step it was on the cushion at
// all. The winner is the earliest settle; a tie names no winner. Each racer keeps the same settings
// on every hill (RACERS), the way you'd use one optimizer's settings on every problem.
// Philosophical: every hill here was built to bring out one racer's trick, and the page says so.
// What isn't built in is the lesson: a racer's trick on one hill is its handicap on another.

import { roundBowl, longValley, linedUp, plateau, bumpyHill } from "../../widgets/landscape/hills.js";
import { plain, momentum, nesterov, adagrad, rmsprop, adam } from "../../widgets/landscape/optimizers.js";
import { createWalker } from "../../widgets/landscape/walker.js";

export const HILLS = [roundBowl(), longValley(), linedUp(), plateau(), bumpyHill()];
export const hillOf = (key) => {
  const h = HILLS.find((x) => x.key === key);
  if (!h) throw new Error(`optimizers: no hill called "${key}"`);
  return h;
};

// Six racers, each with one fixed setting (learning rate, and keep = how much old speed or old
// steepness it remembers), chosen by hand once so that each finishes most races. A letter, a colour
// and a dash pattern each, so the race reads without colour too.
export const RACERS = [
  { key: "plain", token: "GD", name: "Plain gradient descent", short: "Plain", family: "plain", color: "#4a0873", dash: null,
    settings: "learning rate 0.3", make: () => plain({ rate: 0.3 }) },
  { key: "momentum", token: "Mo", name: "Momentum", short: "Momentum", family: "momentum", color: "#cf690f", dash: [7, 4],
    settings: "learning rate 0.06, keep 0.9", make: () => momentum({ rate: 0.06, keep: 0.9 }) },
  { key: "nesterov", token: "Ne", name: "Nesterov momentum", short: "Nesterov", family: "momentum", color: "#357526", dash: [2, 3],
    settings: "learning rate 0.06, keep 0.9", make: () => nesterov({ rate: 0.06, keep: 0.9 }) },
  { key: "adagrad", token: "AG", name: "AdaGrad", short: "AdaGrad", family: "own", color: "#8a6508", dash: null,
    settings: "learning rate 0.25", make: () => adagrad({ rate: 0.25 }) },
  { key: "rmsprop", token: "RP", name: "RMSProp", short: "RMSProp", family: "own", color: "#7a5a8f", dash: [7, 4],
    settings: "learning rate 0.1, keep 0.9", make: () => rmsprop({ rate: 0.1, keep: 0.9 }) },
  { key: "adam", token: "Ad", name: "Adam", short: "Adam", family: "own", color: "#1d0b26", dash: [2, 3],
    settings: "learning rate 0.1, keeps 0.9 and 0.999", make: () => adam({ rate: 0.1 }) },
];
export const racerOf = (key) => RACERS.find((r) => r.key === key);

export const RULES = { maxSteps: 300 };

/** Race every racer on `hill` from `start`. Returns each racer's walk, touch, settle and status. */
export function race(hill, start) {
  return RACERS.map((r) => {
    const walk = createWalker({ surface: hill, start, optimizer: r.make(), ring: hill.ring, stopOnArrival: false, maxSteps: RULES.maxSteps, margin: 0.5 });
    walk.run();
    let settle = null;
    if (walk.status !== "flew") {
      // the first step from which every position to the end is on the cushion
      let t = walk.losses.length - 1;
      if (walk.losses[t] <= hill.ring) {
        while (t > 0 && walk.losses[t - 1] <= hill.ring) t--;
        settle = t;
      }
    }
    return { key: r.key, walk, touch: walk.arrivedAt, settle, flew: walk.status === "flew" };
  });
}

/** The racer that settled first, or null if no one settled or two tied. */
export function winnerOf(results) {
  const done = results.filter((r) => r.settle !== null).sort((a, b) => a.settle - b.settle);
  if (!done.length) return null;
  if (done.length > 1 && done[1].settle === done[0].settle) return null;
  return done[0].key;
}

/** How a racer that never finished ended up, in words: measured from its walk, never guessed. */
export function endWords(r) {
  const w = r.walk;
  if (r.flew) return `flew off at step ${w.t}`;
  if (r.settle !== null) return `home at step ${r.settle}`;
  if (r.touch !== null) return `reached the cushion at step ${r.touch} but never settled`;
  if (Math.hypot(w.at[0] - w.start[0], w.at[1] - w.start[1]) < 0.1) return "hardly moved: the ground felt flat";
  const tail = w.path.slice(-100), [ex, ey] = w.at;
  if (tail.every(([x, y]) => Math.hypot(x - ex, y - ey) < 0.5)) return "caught short of the cushion";
  return `not home in ${RULES.maxSteps} steps`;
}

// Trophies: count only races the learner set up herself (picked the hill or tapped the start).
export const TROPHIES = [
  { key: "plain", name: "Plain wins", short: "GD", says: "won by plain gradient descent (GD)" },
  { key: "momentum", name: "Momentum wins", short: "Mo", says: "won by momentum or Nesterov (Mo, Ne)" },
  { key: "own", name: "Own step sizes win", short: "step", says: "won by AdaGrad, RMSProp or Adam (AG, RP, Ad)" },
  { key: "upset", name: "Upset", short: "upset", says: "on the same hill as one of your other races, from a different start, with a different winner" },
];

/** A race counts toward trophies only if the learner picked its hill or tapped its start herself. */
export const counts = ({ pickedHill = false, tappedStart = false } = {}) => pickedHill || tappedStart;

/**
 * Which trophies a learner-made race earns, given her earlier learner-made races (`log`: a list of
 * { hill, start, winner }). Returns the keys earned.
 */
export function trophiesFor({ hill, start, winner }, log = []) {
  const got = [];
  if (!winner) return got;
  got.push(racerOf(winner).family);
  const other = log.some((r) => r.hill === hill && r.winner && r.winner !== winner && Math.hypot(r.start[0] - start[0], r.start[1] - start[1]) > 1e-9);
  if (other) got.push("upset");
  return got;
}
