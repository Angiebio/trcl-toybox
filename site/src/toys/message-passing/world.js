// world.js · Toy 10.1's little world: twelve cats, sixteen friendships, the news and the opinions,
// and the three jobs of the challenge.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder; v0.2: two camps says what "settled" means, the reviews' catch)
//
// Practical: CATS holds each cat's name and where it sits on the map (hand-placed in a 380 × 300
// box; tests/message-passing.test.js checks that no cat, name or tap target runs into another).
// FRIENDS is the friendship web. Two friend groups are joined by one friendship (Luna and Tofu),
// and a short tail runs out to Pip, so the cats aren't all equally far from everyone: that's what
// makes "who should start the news?" a real question. Opinions are seeded (opinion set no. 1, 2,
// ...) so a learner who sees something odd can show someone else the same thing.
// jobsNow(state) says which of the challenge's jobs the bench does right now; toy.js only gives
// credit for them in the tour's last step or in free play, from the learner's own moves.
//
// Philosophical: a dozen cats is small enough to count every ring by hand, and big enough that
// your first guess about who reaches everyone fastest is probably wrong. Siggy's was.

import { seeded, pick } from "../../widgets/rl/rng.js";
import { friendsOf, hops, farthest, groups, changes, sameEdges } from "../../widgets/graphnet/graph.js";
import { runRounds } from "./listen.js";

export const SIZE = [380, 300];
export const R = 17, HIT = 25;

export const CATS = [
  { name: "Siggy", x: 42, y: 150 },
  { name: "Mochi", x: 102, y: 62 },
  { name: "Pepper", x: 134, y: 158 },
  { name: "Biscuit", x: 86, y: 244 },
  { name: "Luna", x: 192, y: 226 },
  { name: "Tofu", x: 240, y: 152 },
  { name: "Nori", x: 306, y: 120 },
  { name: "Olive", x: 232, y: 62 },
  { name: "June", x: 300, y: 36, label: "right" },
  { name: "Waffle", x: 350, y: 76, label: "below" },
  { name: "Clove", x: 344, y: 196 },
  { name: "Pip", x: 296, y: 256 },
];
export const N = CATS.length;
export const SIGGY = 0;
export const idOf = (name) => {
  const i = CATS.findIndex((c) => c.name === name);
  if (i < 0) throw new Error(`world.js: no cat called ${name}`);
  return i;
};
const pair = (a, b) => [idOf(a), idOf(b)].sort((x, y) => x - y);

export const FRIENDS = [
  pair("Siggy", "Mochi"), pair("Siggy", "Pepper"), pair("Siggy", "Biscuit"), pair("Mochi", "Pepper"),
  pair("Pepper", "Biscuit"), pair("Pepper", "Luna"), pair("Biscuit", "Luna"),
  pair("Luna", "Tofu"),
  pair("Tofu", "Nori"), pair("Tofu", "Olive"), pair("Nori", "Olive"), pair("Olive", "June"),
  pair("Nori", "Waffle"), pair("June", "Waffle"),
  pair("Waffle", "Clove"), pair("Clove", "Pip"),
];

export const NEWS = 100;      // the news cat's number; everyone else starts at 0
export const START_SET = 1;   // the opinion set the tour uses
export const TOP = 10;        // opinions run from 0 (hates the new vacuum) to 10 (loves it)

/** Opinion set no. `set`: a whole number from 0 to 10 for each cat, the same for everyone. */
export function opinions(set) {
  const rand = seeded(9002 + set);
  return CATS.map(() => pick(TOP + 1, rand));
}
/** The news: one cat at 100, everyone else at 0. */
export const newsFrom = (cat) => CATS.map((_, i) => (i === cat ? NEWS : 0));

// what the challenge's jobs ask, measured on the original web
const F0 = friendsOf(N, FRIENDS);
export const RADIUS = Math.min(...CATS.map((_, i) => farthest(F0, i)));
export const MATCH_ROUNDS = 4;   // the matchmaker's target for Siggy's news
export const SETTLED = 0.01;     // "settled": every cat in a group within this of each other

export const JOBS = [
  { key: "gossip", name: "Fastest gossip", short: `everyone in ${RADIUS} rounds`,
    want: `start the news at a cat whose news reaches every cat in the fewest rounds, and run it until everyone has heard (friendships as they were)` },
  { key: "match", name: "Matchmaker", short: `Siggy in ${MATCH_ROUNDS}`,
    want: `add one new friendship so that Siggy's news reaches every cat in ${MATCH_ROUNDS} rounds or fewer, and run it until everyone has heard` },
  { key: "camps", name: "Two camps", short: "never agree",
    want: "cut just one friendship so the cats split into two groups that can't hear each other, then keep them talking until each group settles on its own number (every cat in a group within 0.01 of the others; 50 rounds at a time helps)" },
];

/** Spread within each separate friend group, and the groups' values (their averages now). */
export function settled(nums, friends) {
  const g = groups(friends), out = new Map();
  nums.forEach((v, i) => { const s = out.get(g[i]) || []; s.push(v); out.set(g[i], s); });
  const parts = [...out.values()].map((vs) => ({ lo: Math.min(...vs), hi: Math.max(...vs), mean: vs.reduce((a, b) => a + b, 0) / vs.length }));
  return { parts, calm: parts.every((p) => p.hi - p.lo < SETTLED) };
}

/** Which jobs the bench does right now. state: { edges, mode, source, round, nums, countSelf } */
export function jobsNow({ edges, mode, source, round, nums, countSelf = true }) {
  const done = [];
  const fr = friendsOf(N, edges);
  const { added, cut } = changes(FRIENDS, edges);
  if (mode === "news") {
    const far = farthest(fr, source);
    if (sameEdges(edges, FRIENDS) && far === RADIUS && round >= far) done.push("gossip");
    if (added.length === 1 && cut.length === 0 && source === SIGGY && far <= MATCH_ROUNDS && round >= far) done.push("match");
  }
  if (added.length === 0 && cut.length === 1 && new Set(groups(fr)).size >= 2 && countSelf) {
    const s = settled(nums, fr);
    const values = s.parts.map((p) => p.mean).sort((a, b) => a - b);
    const apart = values.some((v, k) => k > 0 && v - values[k - 1] >= SETTLED);
    if (s.calm && apart) done.push("camps");
  }
  return done;
}

/** The whole bench, run from its starting numbers: every round's numbers, round 0 first. */
export const replay = (start, edges, round, countSelf = true) => runRounds(start, friendsOf(N, edges), round, countSelf);

/** Friendships away from a cat, on a given web. */
export const away = (edges, from) => hops(friendsOf(N, edges), from);
