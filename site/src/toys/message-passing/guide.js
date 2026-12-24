// guide.js · Toy 10.1's briefing for a learner's AI helper (served as /message-passing/agents.md),
// and the numbers the page states, computed from the toy's own code.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder; fact desk: research/toy-10.1-10.2-facts.md)
//   v0.2 (reviews/message-passing-v1/): weights, not shares; "at most k hops" scoped to layers that
//   listen only to neighbors; the pair-of-friendships count; the news settling points.
//
// Practical: facts() measures the friendship web from every cat (rings, the farthest cat, the
// center), tries every possible new friendship and every possible cut (all of them, not a sample),
// replays the presets Siggy talks about, and runs the over-smoothing to the round it settles. The
// page throws at build time if any of it drifts, and the tests hold the same numbers.
// Philosophical: "exactly one new friendship does it" is a strong sentence. It rests on trying all
// fifty, every build.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { friendsOf, hops, farthest, bridges, toggle } from "../../widgets/graphnet/graph.js";
import { percents } from "../../widgets/graphnet/format.js";
import { runRounds, shares, settlesAt } from "./listen.js";
import { CATS, N, FRIENDS, NEWS, TOP, JOBS, RADIUS, MATCH_ROUNDS, SIGGY, idOf, opinions, newsFrom, jobsNow } from "./world.js";

export const GOAL = "find out how many rounds it takes Siggy's news to reach all 12 cats, then find ways to make it faster.";

const spread = (v) => Math.max(...v) - Math.min(...v);

export function facts() {
  const fr = friendsOf(N, FRIENDS);
  const ecc = CATS.map((_, i) => farthest(fr, i));
  const diameter = Math.max(...ecc);
  const centers = CATS.filter((_, i) => ecc[i] === RADIUS).map((c) => c.name);
  const slowest = CATS.filter((_, i) => ecc[i] === diameter).map((c) => c.name);
  // every friendship that isn't there yet, tried one at a time
  const strangers = [];
  for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) if (!fr[a].includes(b)) strangers.push([a, b]);
  const siggyFarWith = (e) => farthest(friendsOf(N, toggle(FRIENDS, e[0], e[1])), SIGGY);
  const matchWays = strangers.filter((e) => siggyFarWith(e) <= MATCH_ROUNDS);
  const threeWays = strangers.filter((e) => siggyFarWith(e) <= 3);
  // and every pair of new friendships (1,225 of them) for the 2-round puzzle
  const twoWays = [];
  for (let x = 0; x < strangers.length; x++) for (let y = x + 1; y < strangers.length; y++) {
    if (farthest(friendsOf(N, [...FRIENDS, strangers[x], strangers[y]]), SIGGY) <= 2) twoWays.push([strangers[x], strangers[y]]);
  }
  const br = bridges(N, FRIENDS);
  // the presets Siggy describes
  const news = runRounds(newsFrom(SIGGY), fr, 8);
  const pip = idOf("Pip"), pepper = idOf("Pepper");
  const op = opinions(1);
  const talk = runRounds(op, fr, 400);
  const sp = talk.map(spread);
  const siggyShares3 = shares(fr, SIGGY, 3);
  const cutSP = friendsOf(N, toggle(FRIENDS, SIGGY, pepper));
  // how long each one-friendship cut takes to settle into camps, from the opinions and from the news
  const campsAt = br.map((e) => {
    const edges = FRIENDS.filter((x) => x !== e), f2 = friendsOf(N, edges);
    const at = (mode, start) => runRounds(start, f2, 400).findIndex((nums, round) => jobsNow({ edges, mode, source: SIGGY, round, nums }).includes("camps"));
    return { cut: e.map((i) => CATS[i].name).join("\u2013"), opinions: at("opinions", op), news: at("news", newsFrom(SIGGY)) };
  });
  const weightTotal = CATS.reduce((s, _, i) => s + fr[i].length + 1, 0);
  return {
    friendships: FRIENDS.length, radius: RADIUS, diameter, centers, slowest, siggyFar: ecc[SIGGY],
    strangers: strangers.length, matchWays: matchWays.map(([a, b]) => `${CATS[a].name}\u2013${CATS[b].name}`),
    threeWays: threeWays.map(([a, b]) => `${CATS[a].name}\u2013${CATS[b].name}`),
    strangerPairs: (strangers.length * (strangers.length - 1)) / 2,
    twoWays: twoWays.map((pr) => pr.map(([a, b]) => `${CATS[a].name}\u2013${CATS[b].name}`).join(" and ")),
    bridges: br.map((e) => e.map((i) => CATS[i].name).join("\u2013")),
    round1Heard: CATS.filter((_, i) => news[1][i] > 0 && i !== SIGGY).map((c) => c.name),
    pepper1: news[1][pepper],
    pipRound: hops(fr, SIGGY)[pip], pipValue: news[hops(fr, SIGGY)[pip]][pip], pipBefore: news[hops(fr, SIGGY)[pip] - 1][pip],
    opinions1: op, pepperSum: [op[pepper], ...fr[pepper].map((j) => op[j])], pepperTalk1: talk[1][pepper],
    siggyShares3, siggyPercents3: percents(siggyShares3),
    under01: sp.findIndex((v) => v < 0.1), under001: sp.findIndex((v) => v < 0.01),
    settle: settlesAt(op, fr, CATS.map((_, i) => i)), plain: op.reduce((a, b) => a + b, 0) / N,
    afterCutSiggyPepper: farthest(cutSP, SIGGY),
    campsAt, weightTotal,
    tenAt: (cat) => (TOP * (fr[idOf(cat)].length + 1)) / weightTotal,
    newsAt: (cat) => (NEWS * (fr[idOf(cat)].length + 1)) / weightTotal,
  };
}

export function messagePassingGuide(code) {
  const entry = TOYS.find((t) => t.slug === "message-passing");
  if (!entry) throw new Error("WIRING FAILURE: no message-passing entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const f = facts();
  const fr = friendsOf(N, FRIENDS);
  return {
    toy,
    code,
    goal: `${GOAL[0].toUpperCase()}${GOAL.slice(1)} Each round, every cat's new number is the average of its own number and its friends' numbers. The challenge has three jobs: ${JOBS.map((j) => `${j.name} (${j.want})`).join("; ")}.`,
    tutoring: [
      "Ask before telling: \"which cats are one friendship away? two?\" Counting rings by hand (breadth-first) is the whole skill, and the toy's \"show friendships away\" tags check it.",
      `Don't hand over answers unless they ask outright. Fastest gossip: the cats whose news reaches everyone in ${f.radius} rounds are ${f.centers.join(", ")} (Siggy's news needs ${f.siggyFar}). Matchmaker: ${f.matchWays.length} of the ${f.strangers} possible new friendships get Siggy's news everywhere in ${MATCH_ROUNDS} rounds or fewer; exactly ${f.threeWays.length} gets it there in 3 (${f.threeWays.join(", ")}), and exactly ${f.twoWays.length} of the ${f.strangerPairs.toLocaleString("en-US")} pairs of new friendships gets it there in 2 (${f.twoWays.join("; ")}). Two camps: the friendships whose loss splits the web are ${f.bridges.join(", ")}.`,
      "Jobs count only in the tour's last step or in free play, from the learner's own moves, and stay ticked. Changing a friendship, the starting numbers or the rule starts the rounds over.",
      "Keep the claims modest. Each cat has one number and the rule is a plain average; nothing is trained. Many graph neural networks carry several numbers per node and learn how to transform and combine them (Toy 10.2 adds weights). \"Rounds are hops\" is exact here: a round carries a number at most one friendship, so k rounds reach at most k friendships, and with cats counting themselves exactly the cats within k. For GNNs whose layers each use only immediate neighbors, k layers can draw on at most k hops; other designs can reach farther.",
      "On over-smoothing: plain averaging with each cat counting itself, on a connected group, always ends with everyone equal (an average weighted by friends + 1). Li, Han & Wu (2018) proved this for the bare smoothing step and named the risk; with learned weights and nonlinearities between rounds it depends on the weights (Oono & Suzuki 2020). Don't say \"GNNs can't go deep\".",
      "Message passing and attention are cousins: in attention each word computes how much to take from each other word; here the friendships fix the weights.",
      "The panel's weights are influence, not contribution: after k rounds a cat's number is a weighted average of the starting numbers, and a weight says how much the number rises if that start rises by 1. What a cat adds right now is weight × start (after 3 rounds of opinion set 1, Pepper has the biggest weight in Siggy's number, 0.25 to her own 0.23, but Siggy's own start adds a hair more: 2.0275 to Pepper's 2.0272).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.",
    ],
    steps: STEPS,
    world: `Twelve cats: ${CATS.map((c, i) => `${c.name} (friends: ${fr[i].map((j) => CATS[j].name).join(", ")})`).join("; ")}. ${f.friendships} friendships. Two friend groups are joined by Luna\u2013Tofu, with a tail out to Clove and Pip. Siggy's news: Siggy starts at ${NEWS}, everyone else at 0; a cat whose number isn't 0 has heard (with cats counting their own numbers). Opinions: a whole number from 0 to ${TOP} per cat, seeded (opinion set no. 1 is ${f.opinions1.join(", ")} in the order above; New opinions moves to set 2, 3, ...). The learner can change one cat's starting opinion, start the news at any cat, run 1, 10 or 50 rounds, switch on "Change friendships" (tap two cats to join or cut them), switch off "each cat counts its own number too", and show friendships away (tags). Every tour step starts at round 0 with the friendships as they were; no step's preset does a job.`,
    glow: "Each cat's head fills from the bottom with its number (100 is full for the news, 10 for opinions), and the number is printed inside (\"<.01\" means above 0 but under 0.01). An orange ring: in news mode, the cat has heard (the news reached it at some round); with opinions, its starting number has a weight above 0 in the picked cat's number now, under the rule in use. Small round tags count friendships away from the news cat (or the picked cat). Little dots run along the friendships when a round is played, unless the reader prefers reduced motion; the numbers and the round counter carry the same information.",
    science: [
      `The rule: h_i ← (h_i + Σ_{j∈N(i)} h_j) / (d_i + 1), i.e. h ← (D + I)^{-1}(A + I) h, with A the friendship (adjacency) matrix, D the diagonal of friend counts and I the identity ("counting itself" is the self-loop A + I that Kipf & Welling's GCN also uses, with each connection divided by √((d_i + 1)(d_j + 1)) instead). Without counting itself: average over friends only (h ← D^{-1}A h), and a cat with no friends keeps its number.`,
      "Rounds are hops: after k rounds a node's number depends only on nodes within k edges. Xu et al. (2019): \"After k iterations of aggregation, a node is represented by its transformed feature vector, which captures the structural information within the node's k-hop neighborhood.\" Kipf & Welling (2017): a GCN with K layers depends on \"the Kth-order neighborhood\". Checked exhaustively here for every start cat and every round.",
      `Over-smoothing: with self-loops on a connected graph, repeated averaging converges to Σ(d_i + 1)h_i(0) / Σ(d_j + 1) for every node (the random walk with self-loops is irreducible and aperiodic; Levin, Peres & Wilmer, Markov Chains and Mixing Times, Thm 4.9). Opinion set 1 settles at ${f.settle.toFixed(3)} (the plain mean is ${f.plain.toFixed(3)}); every cat is within 0.1 of every other from round ${f.under01} and within 0.01 from round ${f.under001}. Separate groups settle separately. Without self-loops a bipartite group (two cats who only have each other) can swap values forever.`,
      "Li, Han & Wu (AAAI 2018): \"the graph convolution of the GCN model is actually a special form of Laplacian smoothing, which is the key reason why GCNs work, but it also brings potential concerns of over-smoothing with many convolutional layers.\" Their theorem is for the smoothing operator alone (no weights, no nonlinearity) on graphs with no bipartite components; the limit is per connected component. Oono & Suzuki (ICLR 2020) extend it to ReLU GCNs whose weights are small enough. Kipf & Welling found 2- or 3-layer models best on their citation datasets.",
      "History: Gori, Monfardini & Scarselli (IJCNN 2005) and Scarselli et al. (IEEE TNN 2009) presented the \"graph neural network\" model, whose nodes exchange information until a stable equilibrium (a fixed point); today's networks run a fixed number of rounds. Gilmer et al. (ICML 2017) gathered many models under the name Message Passing Neural Networks. DeGroot (1974) modeled a committee \"reaching a consensus\" by pooling opinions.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§10.3 Graph Neural Networks: The General Framework, pp. 364–368; §10.3.1 The Neighborhood Function, p. 368).",
      "Kipf & Welling, Semi-Supervised Classification with Graph Convolutional Networks, ICLR 2017, arXiv:1609.02907.",
      "Li, Han & Wu, Deeper Insights into Graph Convolutional Networks for Semi-Supervised Learning, AAAI 2018, doi:10.1609/aaai.v32i1.11604 (arXiv:1801.07606).",
      "Oono & Suzuki, Graph Neural Networks Exponentially Lose Expressive Power for Node Classification, ICLR 2020, arXiv:1905.10947.",
      "Xu, Hu, Leskovec & Jegelka, How Powerful are Graph Neural Networks?, ICLR 2019, arXiv:1810.00826.",
      "Gilmer, Schoenholz, Riley, Vinyals & Dahl, Neural Message Passing for Quantum Chemistry, ICML 2017, PMLR 70:1263–1272.",
      "Scarselli, Gori, Tsoi, Hagenbuchner & Monfardini, The Graph Neural Network Model, IEEE Transactions on Neural Networks 20(1):61–80 (2009), doi:10.1109/TNN.2008.2005605.",
      "DeGroot, Reaching a Consensus, Journal of the American Statistical Association 69(345):118–121 (1974), doi:10.1080/01621459.1974.10480137.",
      "Levin & Peres (with Wilmer), Markov Chains and Mixing Times, 2nd ed., AMS 2017, https://pages.uoregon.edu/dlevin/MARKOV/mcmt2e.pdf.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-10.1-10.2-facts.md",
    ],
  };
}

