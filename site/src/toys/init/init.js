// init.js: how Siggy's network starts, and how it learns from
// there. This is the real code the toy runs, shown as it is.
// No libraries. (It borrows backward and step from Toy 2.2.)
import { backward, step } from "../../widgets/net/backprop.js";

// Two clues feed two helpers; the helpers feed Siggy. Every
// neuron uses the S. A network is two layers of pulls and
// moods, the same shape Toys 1.7 and 2.2 use.
const layers = (pullA, pullB, moodA, moodB, toSiggy) => [
  { pull: [pullA, pullB], mood: [moodA, moodB], bend: "sigmoid" },
  { pull: [toSiggy], mood: [0], bend: "sigmoid" },
];

// Start 1: twins. Every pull the same number, every mood 0.
export function twins(value) {
  const v = value;
  return layers([v, v], [v, v], 0, 0, [v, v]);
}

// The dice: the same seed always rolls the same numbers, so
// a start you liked can be rolled again. (mulberry32)
export function dice(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Start 2: random. Each pull is drawn evenly from -spread to
// +spread (one spread for the pulls into the helpers, one
// for the pulls into Siggy). Moods start at 0: random pulls
// already break the tie, so the moods don't need to.
export function random(spreads, seed) {
  const [s1, s2] = Array.isArray(spreads) ? spreads
    : [spreads, spreads];
  const roll = dice(seed);
  const pick = (s) => (roll() * 2 - 1) * s;
  const a = [pick(s1), pick(s1)], b = [pick(s1), pick(s1)];
  return layers(a, b, 0, 0, [pick(s2), pick(s2)]);
}

// Glorot and Bengio's 2010 rule for how wide to spread one
// layer of pulls: the square root of 6 / (neurons before +
// neurons after). Clues to helpers: 2 before, 2 after, so
// about 1.22. Helpers to Siggy: 2 and 1, so about 1.41.
export const glorot = (before, after) =>
  Math.sqrt(6 / (before + after));

// How alike are the two helpers? The biggest difference
// between helper A's numbers and helper B's: their two pulls
// in, their moods, and their pulls out to Siggy. 0 = twins.
export function twinGap([h, o]) {
  const A = [...h.pull[0], h.mood[0], o.pull[0][0]];
  const B = [...h.pull[1], h.mood[1], o.pull[0][1]];
  return Math.max(...A.map((a, i) => Math.abs(a - B[i])));
}

// One step of learning from all four things at once. Each
// thing's blame comes from backprop (Toy 2.2); the blames
// for each pull and mood are added up over the four, then
// every number moves a little against its total blame.
// It returns the new network, with the old network's ouch
// and blame: the ones that made this step.
export function trainStep(net, things, rate) {
  let ouch = 0, sum = null;
  for (const t of things) {
    const b = backward(net, t.clues, [t.want]);
    ouch += b.loss;
    sum = sum ? add(sum, b) : b;
  }
  return { net: step(net, sum, rate), ouch, blame: sum };
}

// Add two things' blames, pull by pull and mood by mood.
const add = (a, b) => ({
  blamePull: a.blamePull.map((L, l) => L.map((r, j) =>
    r.map((g, i) => g + b.blamePull[l][j][i]))),
  blameMood: a.blameMood.map((L, l) => L.map((g, j) =>
    g + b.blameMood[l][j])),
});
