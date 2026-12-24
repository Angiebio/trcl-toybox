// world.js · Toy 10.2's world: Zachary's karate club (34 members, 78 friendships, the club each
// member joined after the split), where each member sits on the map, and the challenge's jobs.
// v0.1 · 24DEC2026 · Flame Johnson (graph builder; fact desk: research/toy-10.1-10.2-facts.md §7)
//
// Practical: KARATE is the standard 78-edge version (NetworkX's karate_club_graph, identical in
// Newman's karate.gml, igraph and ergm.count; packet F7.4–F7.5), written here in Zachary's own
// numbering, 1 to 34, and stored 0-based. CLUB is the club each member joined after the split
// (NetworkX's "club" attribute, from Zachary's Table 3; F7.6): "hi" for Mr. Hi's, "off" for the
// officers'. Members 1 and 34 are the instructor and the president, whom Zachary called "Mr. Hi"
// and "John A." (pseudonyms, F7.3); everyone else is a number, and the page invents nothing about
// them. LAYOUT comes from tools/karate-layout.mjs (seeded); positions mean nothing, lines do.
//
// Philosophical: this is a map of real people's friendships from fifty years ago, kept by a
// researcher who changed their names. We use it the way the field has: gratefully, by number.

import { friendsOf, hops } from "../../widgets/graphnet/graph.js";
import { runLayers, oneLayer, guessOf } from "./conv.js";

const LIST = `1-2 1-3 1-4 1-5 1-6 1-7 1-8 1-9 1-11 1-12 1-13 1-14 1-18 1-20 1-22 1-32
2-3 2-4 2-8 2-14 2-18 2-20 2-22 2-31 3-4 3-8 3-9 3-10 3-14 3-28 3-29 3-33 4-8 4-13 4-14
5-7 5-11 6-7 6-11 6-17 7-17 9-31 9-33 9-34 10-34 14-34 15-33 15-34 16-33 16-34 19-33 19-34
20-34 21-33 21-34 23-33 23-34 24-26 24-28 24-30 24-33 24-34 25-26 25-28 25-32 26-32 27-30
27-34 28-34 29-32 29-34 30-33 30-34 31-33 31-34 32-33 32-34 33-34`;
export const KARATE = LIST.split(/\s+/).map((t) => t.split("-").map((x) => Number(x) - 1));
export const N = 34;
const HI = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 17, 18, 20, 22];
/** The club each member joined after the split: "hi" (Mr. Hi's) or "off" (the officers'). */
export const CLUB = Array.from({ length: N }, (_, i) => (HI.includes(i + 1) ? "hi" : "off"));
export const SIDE = { hi: 1, off: -1 };          // the score a revealed member starts with
export const NAMES = { 0: "Mr. Hi", 33: "John A." };
export const label = (i) => (NAMES[i] ? `${NAMES[i]} (member ${i + 1})` : `member ${i + 1}`);
export const short = (i) => NAMES[i] || `member ${i + 1}`;

// tools/karate-layout.mjs 7 (its output line: seed 7, box 380 x 330, closest pair 36.0 apart)
export const LAYOUT = [[121, 144], [108, 192], [163, 212], [76, 175], [56, 87], [133, 67], [96, 58], [79, 214], [199, 215], [154, 275], [96, 94], [184, 85], [22, 149], [143, 182], [198, 293], [266, 301], [130, 22], [59, 143], [316, 271], [179, 171], [302, 304], [35, 185], [231, 308], [311, 201], [306, 129], [336, 152], [358, 246], [276, 183], [230, 196], [324, 235], [176, 246], [245, 163], [253, 265], [242, 230]];
export const SIZE = [380, 330];
export const R = 11, HIT = 17;
const NAME_SIDE = { 0: "above", 33: "right" };   // where the two named members' names sit
export const NODES = Array.from({ length: N }, (_, i) => ({
  name: NAMES[i] || String(i + 1),
  x: LAYOUT[i]?.[0] ?? 0, y: LAYOUT[i]?.[1] ?? 0,
  label: NAMES[i] ? NAME_SIDE[i] : "none",
}));

export const F = friendsOf(N, KARATE);
export const HOW = {
  sum: { name: "Add them up", short: "add up" },
  mean: { name: "Average (GraphSAGE)", short: "average" },
  gcn: { name: "Kipf & Welling's GCN", short: "GCN" },
};
export const WEIGHTS = { min: 0, max: 2, step: 0.1 };
export const MAX_ROUND = 100;
export const TIE = 1e-9;   // a score this small next to the biggest one is a tie, not a guess

/** The starting scores: +1 for the revealed Mr. Hi's-club member, −1 for the revealed officers'. */
export function startScores(revealed) {
  const h = new Array(N).fill(0);
  for (const i of revealed) h[i] = SIDE[CLUB[i]];
  return h;
}

/** Judge every member after `round` rounds: its guess, and whether it's right. */
export function judge(revealed, opts, round) {
  const h = runLayers(startScores(revealed), F, round, opts)[round];
  const big = Math.max(...h.map(Math.abs));
  const near = revealed.map((r) => hops(F, r));
  return h.map((v, i) => {
    const reached = near.some((d) => d[i] <= round);
    const guess = guessOf(v, big, TIE);
    return { score: v, reached, guess, revealed: revealed.includes(i), right: guess === CLUB[i] };
  });
}

/** Right, wrong and no-guess counts among the members whose club wasn't revealed. */
export function tally(rows) {
  const open = rows.filter((r) => !r.revealed);
  return {
    of: open.length,
    right: open.filter((r) => r.right).length,
    wrong: open.filter((r) => r.guess && !r.right).length,
    tie: open.filter((r) => r.reached && !r.guess).length,
    unheard: open.filter((r) => !r.reached).length,
  };
}

export const JOB_PAIR = [0, 24];   // Mr. Hi (16 friends) and member 25 (3 friends)
export const LEADERS = [0, 33];
export const QUIET = 28, EARSHOT = 2;
export const JOBS = [
  { key: "earshot", name: "Within earshot", short: `everyone by round ${EARSHOT}`,
    want: `reveal two members, neither Mr. Hi nor John A., so that every member has heard from one of them by round ${EARSHOT}` },
  { key: "quiet", name: "Quiet the crowd", short: `${QUIET}+ right`,
    want: `with Mr. Hi (member 1) and member 25 revealed, get at least ${QUIET} of the other 32 right` },
  { key: "perfect", name: "Perfect score", short: "32 of 32",
    want: "reveal any two members, one from each club, and get every one of the other 32 right" },
];

/** Which jobs the bench does right now. state: { revealed, opts, round } */
export function jobsNow({ revealed, opts, round }) {
  const t = tally(judge(revealed, opts, round)), done = [];
  const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  if (round <= EARSHOT && t.unheard === 0 && !revealed.some((r) => LEADERS.includes(r))) done.push("earshot");
  if (same(revealed, JOB_PAIR) && t.right >= QUIET) done.push("quiet");
  if (t.right === t.of) done.push("perfect");
  return done;
}

/** Every round's tally from 0 to maxRound, run once (for the exhaustive checks). */
export function sweep(revealed, opts, maxRound) {
  const near = revealed.map((r) => hops(F, r));
  const out = [];
  let h = startScores(revealed);
  for (let round = 0; round <= maxRound; round++) {
    if (round > 0) h = oneLayer(h, F, opts);
    const big = Math.max(...h.map(Math.abs));
    const rows = h.map((v, i) => {
      const guess = guessOf(v, big, TIE);
      return { score: v, reached: near.some((d) => d[i] <= round), guess, revealed: revealed.includes(i), right: guess === CLUB[i] };
    });
    out.push(tally(rows));
  }
  return out;
}

/** Every way to reveal one member from each club: [Mr. Hi's-club member, officers'-club member]. */
export const PAIRS = CLUB.flatMap((c, a) => (c === "hi" ? CLUB.flatMap((d, b) => (d === "off" ? [[a, b]] : [])) : []));

/** The expensive sweep, stated on the page and recomputed by tests/graph-conv.test.js: for each of
 *  the 289 pairs, the best right-count over every dial setting and rounds 0 to 12, per rule. */
export const SWEEP = { rounds: 12, perfectPairs: 72, gcnBetter: 112, gcnTied: 112, gcnWorse: 65 };
