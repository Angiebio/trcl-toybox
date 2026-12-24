// guide.js · Toy 10.2's briefing for a learner's AI helper (served as /graph-conv/agents.md), and the
// numbers the page states, computed from the toy's own code.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder; fact desk: research/toy-10.1-10.2-facts.md)
//   v0.2 (reviews/graph-conv-v1/): the GCN's 30 is rounds 4 and 5 (29 at 6); step 6 halves both
//   weights; member 32's two voices; the 289-pair comparison says it was scored with the answers.
//
// Practical: facts() replays every preset Siggy talks about and checks the cheap exhaustive claims
// at build time: every one of the 289 ways to reveal one member of each club, measured for how many
// rounds it takes to reach everyone; every non-leader pair for the earshot job; every dial setting
// and every round up to 100 for "Quiet the crowd". The expensive sweep (best guesses for all 289
// pairs, every dial setting, within 12 rounds) lives in tests/graph-conv.test.js, which holds the
// page's constants (SWEEP in world.js) to it.
// Philosophical: "adding up can't do it with these two" is a claim about 44,541 settings, so it
// gets 44,541 checks, every build.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { hops } from "../../widgets/graphnet/graph.js";
import { weightsFor } from "./conv.js";
import { KARATE, N, CLUB, F, PAIRS, LEADERS, JOB_PAIR, QUIET, EARSHOT, WEIGHTS, MAX_ROUND, JOBS, HOW, SWEEP, startScores, judge, tally, sweep, short } from "./world.js";

export const GOAL = "work out which side of a real karate club's split each member took, from just two clues: get as many of the other 32 right as you can.";

const grid = () => { const g = []; for (let v = WEIGHTS.min; v <= WEIGHTS.max + 1e-9; v += WEIGHTS.step) g.push(+v.toFixed(1)); return g; };
export const settingsFor = (how) => (how === "gcn" ? grid().map((friend) => ({ how, self: 1, friend })) : grid().flatMap((self) => grid().map((friend) => ({ how, self, friend }))));

/** How many rounds until every member has heard from one of the revealed pair. */
export function reachAll(pair) {
  const d = pair.map((r) => hops(F, r));
  return Math.max(...d[0].map((_, i) => Math.min(...d.map((x) => x[i]))));
}

export function facts() {
  const base = { how: "sum", self: 1, friend: 1 };
  const t1 = sweep(LEADERS, base, 3);
  const rows1 = judge(LEADERS, base, 1), rows2 = judge(LEADERS, base, 2);
  // "Quiet the crowd", every dial setting and every round up to MAX_ROUND
  const quiet = {};
  for (const how of Object.keys(HOW)) {
    let best = 0, ok = 0, total = 0;
    const rounds = new Set();
    for (const o of settingsFor(how)) sweep(JOB_PAIR, o, MAX_ROUND).forEach((t, r) => { total++; if (t.right > best) best = t.right; if (t.right >= QUIET) { ok++; rounds.add(r); } });
    const at = (n) => sweep(JOB_PAIR, settingsFor(how).find((o) => o.friend > 0 && o.self > 0), MAX_ROUND).map((t, r) => (t.right === n ? r : -1)).filter((r) => r >= 0);
    quiet[how] = { best, ok, total, rounds: [...rounds].sort((a, b) => a - b), atBest: at(best) };
  }
  const loudSum = sweep(JOB_PAIR, base, 6), loudMean = sweep(JOB_PAIR, { ...base, how: "mean" }, 6);
  // the biggest score with adding up, round by round, for "watch it balloon"
  let h = new Array(N).fill(0); h[0] = 1; h[24] = -1;
  const biggest = [1];
  for (let r = 1; r <= 5; r++) { h = h.map((own, i) => own + F[i].reduce((s, j) => s + h[j], 0)); biggest.push(Math.max(...h.map(Math.abs))); }
  // member 12 hears Mr. Hi: the weight on his score, three ways
  const w12 = Object.fromEntries(Object.keys(HOW).map((how) => [how, weightsFor(11, F, { how, self: 1, friend: 1 }).from.find(([j]) => j === 0)[1]]));
  const own12 = Object.fromEntries(Object.keys(HOW).map((how) => [how, weightsFor(11, F, { how, self: 1, friend: 1 }).own]));
  // member 32 hears both Mr. Hi (16 friends) and member 26 (3 friends): step 5's comparison
  const w32 = Object.fromEntries(Object.keys(HOW).map((how) => { const w = weightsFor(31, F, { how, self: 1, friend: 1 }).from; return [how, { hi: w.find(([j]) => j === 0)[1], m26: w.find(([j]) => j === 25)[1] }]; }));
  const r32 = Object.fromEntries(Object.keys(HOW).map((how) => [how, judge([0, 25], { how, self: 1, friend: 1 }, 1)[31].guess]));
  // talking too long: averaging with the leaders revealed
  const half = { how: "mean", self: 0.5, friend: 0.5 };   // step 6: move halfway toward the friends' average
  const long = sweep(LEADERS, half, MAX_ROUND);
  const firstSlip = long.findIndex((t, r) => r > 2 && t.right < long[2].right);
  const oneSide = (r) => { const rows = judge(LEADERS, half, r).filter((x) => !x.revealed); return rows.every((x) => x.guess === rows[0].guess) ? rows[0].guess : null; };
  // where the halfway-averaging heads: Σ friends × start ÷ Σ friends = (16 − 17) ÷ 156, slightly orange
  const halfLimit = CLUB.reduce((acc, _, i) => acc + F[i].length * startScores(LEADERS)[i], 0) / F.reduce((acc, x) => acc + x.length, 0);
  const half100 = judge(LEADERS, half, MAX_ROUND).map((x) => x.score);
  const gcn9 = judge(LEADERS, { how: "gcn", friend: 1 }, 1)[8].guess, sum9 = judge(LEADERS, base, 1)[8].guess;
  const halfBiggest = Math.max(...Array.from({ length: MAX_ROUND + 1 }, (_, r) => Math.max(...judge(LEADERS, half, r).map((x) => Math.abs(x.score)))));
  const allSame = long.findIndex((_, r) => r > 2 && oneSide(r));
  // reach over every pair, and the earshot job's answers
  const reach = {};
  for (const p of PAIRS) { const k = reachAll(p); reach[k] = (reach[k] || 0) + 1; }
  const quietPairs = PAIRS.filter((p) => !p.some((r) => LEADERS.includes(r)));
  const earshot = quietPairs.filter((p) => reachAll(p) <= EARSHOT);
  return {
    edges: KARATE.length, members: N, his: CLUB.filter((c) => c === "hi").length, degrees: F.map((f) => f.length),
    round1: t1[1], round2: t1[2], ties1: rows1.map((r, i) => (r.reached && !r.guess && !r.revealed ? i + 1 : null)).filter(Boolean),
    wrong2: rows2.map((r, i) => (!r.revealed && r.guess && !r.right ? i + 1 : null)).filter(Boolean),
    quiet, loudSum: loudSum.map((t) => t.right), loudMean: loudMean.map((t) => t.right), biggest,
    w12, own12, w32, r32, halfBiggest, halfLimit, half100: [Math.min(...half100), Math.max(...half100)], gcn9, sum9, long: long.map((t) => t.right), firstSlip, allSame, allSameSide: allSame > 0 ? oneSide(allSame) : null,
    pairs: PAIRS.length, reach, quietPairs: quietPairs.length, earshot: earshot.map((p) => p.map((x) => x + 1)),
  };
}

export function graphConvGuide(code) {
  const entry = TOYS.find((t) => t.slug === "graph-conv");
  if (!entry) throw new Error("WIRING FAILURE: no graph-conv entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const f = facts();
  return {
    toy,
    code,
    goal: `${GOAL[0].toUpperCase()}${GOAL.slice(1)} The revealed member of Mr. Hi's club starts at +1, the revealed officer at −1, everyone else at 0; each round, every member's new score mixes its own with its friends' (added up, averaged as in GraphSAGE, or scaled as in Kipf & Welling's GCN), and its guess is the score's sign. The challenge has three jobs: ${JOBS.map((j) => `${j.name} (${j.want})`).join("; ")}.`,
    tutoring: [
      "Ask before telling: \"who is Mr. Hi's message reaching that member 25's isn't?\" The panel's table shows exactly how much each friend's score counts for the picked member, under each rule.",
      `Don't hand over answers unless they ask outright. Quiet the crowd: with members 1 and 25 revealed, adding up never gets past ${f.quiet.sum.best} of 32 and averaging never past ${f.quiet.mean.best}, over every dial setting and every round up to ${MAX_ROUND}; the GCN reaches ${f.quiet.gcn.best} at rounds ${f.quiet.gcn.atBest.join(" and ")} (and ${QUIET} or more at rounds ${f.quiet.gcn.rounds.join(", ")}). Within earshot: ${f.earshot.length} of the ${f.quietPairs} non-leader pairs reach everyone by round ${EARSHOT} (${f.earshot.map((p) => p.join("–")).join(", ")}); the hard corner is member 17. Perfect score: ${SWEEP.perfectPairs} of the ${f.pairs} pairs can get all 32 right within 12 rounds with some setting (for example members 4 and 24, with any of the three rules).`,
      "Jobs count only in the tour's last step or in free play, from the learner's own moves, and stay ticked.",
      "Keep the claims modest. Seeding the two labels as starting scores and spreading them is closer to label propagation than to how a GCN or GraphSAGE uses labels: a real network starts every member from input features, uses the known labels only to grade guesses and train its weights, and, because the trained weights apply everywhere, can classify members far from any label (GraphSAGE even on new graphs). The toy's \"not reached\" is an artifact of seeding labels. In GCN and GraphSAGE, how much each friend counts is fixed by friend counts, not learned; training learns weights on features, the same for every member, with a separate matrix per layer; learning per-neighbor weights is what graph attention adds. Here: one number per member, two hand-set dials, no nonlinearity, nothing trained. GraphSAGE also concatenates (equivalent to two weights), applies a ReLU, normalizes each embedding to unit length and samples a fixed number of neighbors (25, then 10, in its experiments).",
      `Normalizing isn't simply better. For each of the ${f.pairs} ways to reveal one member of each club we found each rule's best score over every dial setting within 12 rounds, using the known answers (a puzzle score, not accuracy on new cases). Against the better of the other two rules, the GCN won ${SWEEP.gcnBetter} times, tied ${SWEEP.gcnTied} and lost ${SWEEP.gcnWorse}. Xu et al. (2019): sum can tell neighborhoods apart that mean and max can't. Hamilton (2020): normalization "can also lead to a loss of information".`,
      "Zachary's club: 34 members, 78 friendships in the standard version, observed 1970 to 1972; the club split after a dispute between the instructor (\"Mr. Hi\", a pseudonym) and the president (\"John A.\"). The labels are the club each member joined after the split. Kipf & Welling's own karate demo used four communities from a clustering method, not this split, and one labeled node per community; this two-club challenge is the toy's own design.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.",
    ],
    steps: STEPS,
    world: `Zachary's karate club, ${f.members} members and ${f.edges} friendships (the standard version, as in NetworkX's karate_club_graph): the members who spent time together outside the club; by one account the club had about 60 members, and the others never met outside classes and meetings. The club each member joined after the split: Mr. Hi's club (${CLUB.map((c, i) => (c === "hi" ? i + 1 : null)).filter(Boolean).join(", ")}) and the officers' club (${CLUB.map((c, i) => (c === "off" ? i + 1 : null)).filter(Boolean).join(", ")}). Friend counts: ${f.degrees.map((d, i) => `${i + 1}:${d}`).join(" ")}. The friendships: ${KARATE.map(([a, b]) => `${a + 1}-${b + 1}`).join(" ")}. The learner picks one revealed member from each club (it starts at +1 for Mr. Hi's club, −1 for the officers'), how messages count (${Object.values(HOW).map((x) => x.name).join(", ")}), a weight for a member's own score and one for its friends' (0 to 2 in steps of 0.1; the GCN uses only the friends' dial, as its one shared weight: any positive setting gives the same guesses, and 0 wipes every score to 0 after one round), and the rounds (1 or 10 at a time, up to ${MAX_ROUND}). A score that is 0, or under a billionth of the biggest score, is no guess: a tie if the member has heard from a revealed member, "not reached" if it hasn't. Every tour step starts at round 0; no step's preset does a job. The map's positions come from a seeded spring layout (tools/karate-layout.mjs) and mean nothing; the lines are the data.`,
    glow: "Each member is a circle with its member number. With the map on Our guesses, purple means a positive score (a guess of Mr. Hi's club) and orange a negative one (the officers' club); darker means a bigger score next to this round's biggest. Scores aren't probabilities. White means no guess. A dashed outline: hasn't heard from either revealed member yet. A small ✗ tag: a wrong guess; \"=\" a tie. A thick green outline marks the two revealed members. With the map on The real clubs, the colors show the club each member joined.",
    science: [
      "Add them up (a basic GNN layer, Hamilton 2020, Eq. 5.7, one number per node, no nonlinearity): h_i ← s·h_i + f·Σ_{j∈N(i)} h_j.",
      "GraphSAGE's mean aggregator (Hamilton, Ying & Leskovec 2017): h_N(v) = mean of neighbors; h_v ← σ(W·CONCAT(h_v, h_N(v))), and W·CONCAT(a, b) = W_self·a + W_neigh·b, so one weight for self and one for neighbors. Here: h_i ← s·h_i + f·(1/d_i)Σ h_j, without σ or the unit-length normalization.",
      "Kipf & Welling's GCN (ICLR 2017): H^(l+1) = σ(D̃^{-1/2} Ã D̃^{-1/2} H^(l) W^(l)), Ã = A + I. Here: h_i ← w·(h_i/(d_i+1) + Σ_j h_j/√((d_i+1)(d_j+1))), one number per node, no σ. With one number and one weight, w only changes the size of every score, never a guess.",
      "Why normalize: in the paper, the renormalization trick keeps the operator's eigenvalues in check (I + D^{-1/2}AD^{-1/2} has eigenvalues in [0, 2], and repeating it 'can therefore lead to numerical instabilities and exploding/vanishing gradients'); Kipf's 2016 blog adds that unnormalized A 'will completely change the scale of the feature vectors'. Hamilton (2020): summing 'can be unstable and highly sensitive to node degrees'.",
      "What sum can do that mean can't (Xu et al. 2019): 'sum captures the full multiset, mean captures the proportion/distribution of elements of a given type, and the max aggregator ignores multiplicities', given a suitable encoding of each neighbor first (their Lemma 5); plain addition of these scores still loses things (+1 and −1 add to the same 0 as 0 and 0).",
      "Over-smoothing returns with many rounds (Li, Han & Wu 2018; Toy 10.1).",
      "Zachary (1977) used a max-flow/min-cut model on weighted ties; later accounts say it placed every member but member 9 on the side they joined (member 9 leaned to John A.'s faction but joined Mr. Hi's club).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§10.3.2 Graph Convolution Function, p. 368; §10.3.3 GraphSAGE, p. 369).",
      "Kipf & Welling, Semi-Supervised Classification with Graph Convolutional Networks, ICLR 2017, arXiv:1609.02907.",
      "Hamilton, Ying & Leskovec, Inductive Representation Learning on Large Graphs, NeurIPS 2017, arXiv:1706.02216.",
      "Hamilton, Graph Representation Learning, Synthesis Lectures on AI and ML 14(3), 2020, doi:10.1007/978-3-031-01588-5.",
      "Xu, Hu, Leskovec & Jegelka, How Powerful are Graph Neural Networks?, ICLR 2019, arXiv:1810.00826.",
      "Zachary, An Information Flow Model for Conflict and Fission in Small Groups, Journal of Anthropological Research 33(4):452–473 (1977), doi:10.1086/jar.33.4.3629752.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-10.1-10.2-facts.md",
    ],
  };
}
