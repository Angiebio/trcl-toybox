// guide.js · toy 11.3's briefing for a learner's AI helper, served as /policy/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (policy builder) (v0.2: the reviews' corrections, reviews/policy-v1/)
// Practical: the numbers here are computed from the toy's own files (world.js, litter.js, the rl
// widget's gradient.js, and Toy 11.1's kittens.js for the comparison), and tests/policy.test.js
// checks the guide against the page: the same controls, the same goal, the same lines.
// Philosophical: a helper who knows that "the baseline only reduces noise" is half the story, and
// that "she climbs out eventually" has a proof only for one version, can keep a student honest
// without taking the puzzle away from them.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { BIG_KITTEN, BONUS, CHALLENGE_KITTEN, DIPS, GOALS, JARS, KITTENS, NOISE, RATES, STOPS, STORY, TOUR, stopOf } from "./world.js";
import { litter } from "./litter.js";
import { kittens } from "../bandits/kittens.js";
import { EPS as EPS11 } from "../bandits/world.js";

const n = (v) => v.toLocaleString("en-US");
const one = (v) => v.toFixed(1);
const two = (v) => v.toFixed(2);
const pct = (v) => `${Math.round(v * 100)}%`;

export function policyGuide(code) {
  const entry = TOYS.find((t) => t.slug === "policy");
  if (!entry) throw new Error("WIRING FAILURE: no policy entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const U = litter({ step: TOUR.step, compare: true }), Z = litter({ step: TOUR.step, compare: false });
  const B = litter({ step: TOUR.big, compare: true });
  const usual = STOPS.map((step) => litter({ step, compare: true }));
  const okGood = STOPS.filter((_, i) => usual[i].good >= GOALS.good);
  const okMissed = STOPS.filter((_, i) => usual[i].missed < U.missed);
  const g = kittens("greedy", DIPS), u = kittens("ucb", DIPS), e = kittens("epsilon", DIPS, EPS11.tour);
  return {
    toy,
    code,
    goal: `Help Siggy, a cartoon black kitten, build a habit for the best of four treat jars (90% odds of picking it) without locking onto a worse one; the learner chooses how big her nudges are. The jars are ${JARS.map((j) => j.short.toLowerCase()).join(", ")}, the same jars and luck as Toy 11.1. She keeps odds of picking each jar (a softmax over how much she leans toward each), rolls them to choose, and after every dip nudges them: up for the jar she picked if its pay beat her usual (her average pay so far), down if not (Sutton and Barto's gradient bandit, the simplest REINFORCE). The learner presses Step, Play or Fast-forward, and can change the nudge size (step size α), whether she compares with her usual or with 0 (the baseline), and whether every dip pays ${BONUS} extra points. Then three things to find: (1) a kitten who forms a habit (odds of 90% or more) for a worse jar while comparing with her usual; (2) a nudge size where at least ${GOALS.good} of ${KITTENS} kittens end ${n(DIPS)} dips with a moon habit; (3) a nudge size where the ${KITTENS} kittens miss fewer treats on average than the tour's ${two(TOUR.step)} (${one(U.missed)}).`,
    tutoring: [
      "Ask before telling: \"before you press Fast-forward, which jar do you think she'll form a habit for, and roughly by which dip?\"",
      "Don't hand over a nudge size that clears line 2 or 3 unless asked outright. Hints that keep the thinking theirs: a big nudge learns fast but can commit to whatever got lucky early; a tiny one rarely goes wrong but may not decide within 1,000 dips; the safest setting and the thriftiest setting need not be the same.",
      "On the baseline, be precise: comparing with any number fixed before she picks (her usual, 0, anything that doesn't depend on which jar she picked) leaves the AVERAGE nudge unchanged. A good comparison, like her usual here, shrinks the swing; a bad one can grow it (against 0 with 4 bonus points is effectively a comparison 4 below her pay, and the swings balloon). With the lids lifted the page works out the average next nudge exactly both ways (an average over every way the next dip could go, not a prediction of the next dip). But it's not only noise: a low comparison makes most surprises positive, so she commits to whatever she does (Chung et al. 2021 call it committal behavior); that's what the 4 points do against 0, while with her usual they change nothing at all.",
      `Don't say a big nudge makes her stuck \"forever\". For the version without a baseline (comparing with 0), bounded pay and no ties, Mei et al. (NeurIPS 2024) proved her chance of picking the best jar tends to 100% in the long run, with probability 1, at any fixed nudge size; but the long run can be very long. Baudry et al. (NeurIPS 2025) found a sharp step-size threshold, about the size of the gap, for two arms; with more arms it is more complicated. For the version with her usual and a big nudge, no theorem either way was found. On this bench at ${TOUR.big}, ${B.ever} of ${KITTENS} kittens had a worse-jar habit at some point and ${B.climbed} climbed out within ${n(DIPS)} dips.`,
      `Be honest about which is better, odds or guesses: it depends. Here, over ${n(DIPS)} dips, odds at ${two(TOUR.step)} missed ${one(U.missed)} treats on average against greedy ${one(g.mean)}, curious (${EPS11.tour}) ${one(e.mean)} and UCB1 ${one(u.mean)}; but over the first 100 dips greedy did better, ${U.wrong} of ${KITTENS} odds-kittens locked onto a worse jar, and UCB1's kittens all ended favoring the best jar. On Sutton and Barto's 10-armed testbed, UCB \"seems to perform best\". Policy methods earn their keep beyond bandits (huge or continuous action spaces, deliberately random policies, networks).`,
      "She must choose by rolling her own odds; the expected nudge equals the gradient of expected pay only then. That's why the page has no 'you pick' mode.",
      "\"Odds\" on this page means probabilities of picking each jar (the everyday word), not the statistician's p/(1−p). The 90% habit line is the toy's own convention, not part of the method.",
      "Challenge ticks count only in the last tour step (\"Your turn\") and in free play, for settings the learner changed since the bench last took a preset. Changing the nudge size, the comparison or the 4 points replays the current kitten from the start with the same luck.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). Reinforcing what beat expectations, and the danger of praising everything, map onto habits, incentives and training; keep the math optional.",
    ],
    steps: STEPS,
    world: `Four jars with hidden chances of a treat: ${JARS.map((j, i) => `${j.short.toLowerCase()} ${pct(RATES[i])}`).join(", ")} (the moon jar is best). A treat pays 1 point, an empty dip 0, plus ${BONUS} if \"${BONUS} points just for dipping\" is ticked. Each kitten is a random seed; each jar has its own stream of luck per kitten, shared with Toy 11.1; Siggy's dice for rolling her odds are a separate stream. Every kitten gets ${n(DIPS)} dips. She starts leaning toward no jar (odds 25% each). Her usual is the average pay of her earlier dips; her first dip counts as its own usual, so it moves nothing. The nudge-size slider has ${STOPS.length} stops: ${STOPS.map(two).join(", ")}. The tour's story kitten is no. ${STORY} (at ${two(TOUR.step)} with her usual she forms a moon habit; against 0 she forms a habit for a worse jar first and later climbs out); kitten no. ${BIG_KITTEN} at ${TOUR.big} forms a heart habit within a few dips and keeps it; the challenge starts on kitten no. ${CHALLENGE_KITTEN} at ${two(TOUR.step)}, who never forms a worse-jar habit. Litters are kittens no. 1 to ${KITTENS}. At ${two(TOUR.step)} with her usual: ${U.good} moon habits, ${U.wrong} worse-jar habits, ${one(U.missed)} missed treats on average; against 0: ${Z.good}, ${Z.wrong}, ${one(Z.missed)}. At ${TOUR.big} with her usual: ${B.good}, ${B.wrong}, half the habits formed by dip ${n(B.firstMedian)}. Line 2 is cleared (with her usual) by nudge sizes ${okGood.map(two).join(", ")}; line 3 by ${okMissed.map(two).join(", ")}; nothing against 0 clears either.`,
    glow: `Under each jar, the purple bar is Siggy's odds of picking it (they add up to 100%; printed as whole percents by largest remainder, never shown at 90% before reaching it, and \"<1%\" or \">99%\" rather than 0 or 100); a dashed line marks 90% (a habit), and a jar with a habit glows; a dotted mark shows where the bar was before the last dip, and a small ▲ or ▼ says by how many percentage points it moved. The small \"lean\" number is her preference for that jar. With the lids lifted, each jar's real chance of a treat appears under it as \"treats 75%\" (never on the bar), missed treats show in the tallies, and a line under the jars gives the average and the swing of her next nudge to the moon jar's lean, over every way the next dip could go, worked out exactly from the hidden chances, both with her usual and against 0. In the ${KITTENS}-kitten figure each square is one kitten after ${n(DIPS)} dips, colored by the jar she favors: solid for a habit, pale while still deciding, slashed for a habit for a worse jar. The nudge check under the table scores dips ${NOISE.from} to ${NOISE.to} of every kitten two ways (her way and the other comparison, same jar, same pay) and prints each way's average and swing (standard deviation).`,
    science: [
      "Softmax odds π(a) = e^{H(a)} / Σ_b e^{H(b)}; after a dip into A with reward R: H(A) += α(R − R̄)(1 − π(A)), H(b) −= α(R − R̄)π(b) for b ≠ A (Sutton & Barto 2018, §2.8, eqs. 2.11–2.12; R̄ is the average of earlier rewards, R̄_1 = R_1).",
      "The expected update equals the gradient of expected reward, so the rule is stochastic gradient ascent (S&B pp. 38–40). Any baseline that doesn't depend on the chosen action leaves the expected update unchanged and changes its variance (p. 40). Chung, Thomas, Machado & Le Roux (ICML 2021): the baseline also changes committal behavior, and for natural policy gradient it can decide convergence.",
      "Global convergence of the stochastic gradient bandit to the best arm was proved for small constant steps (Mei et al., ICML 2023) and for any constant step (Mei et al., NeurIPS 2024), both for the version without a baseline, with bounded rewards and distinct means. Baudry et al. (NeurIPS 2025): past a step size on the order of the reward gap, regret can grow polynomially on some instances.",
      "REINFORCE (Williams 1992): Δw = α(r − b)∂ln g/∂w, \"REward Increment = Nonnegative Factor × Offset Reinforcement × Characteristic Eligibility\"; in a bandit it is the gradient bandit. Sutton (1984) studied reinforcement comparison. The policy gradient theorem: Marbach & Tsitsiklis, then independently Sutton, McAllester, Singh & Mansour (2000). AlphaGo's RL policy network used REINFORCE with a baseline (Silver et al. 2016); InstructGPT was fine-tuned with PPO, a policy-gradient method, in what its authors call a bandit environment (Ouyang et al. 2022; Schulman et al. 2017).",
      "Aggarwal 2nd ed.: §11.6 Policy Gradient Methods (p. 407), §11.6.2 Likelihood Ratio Methods (p. 409), §11.6.3 Actor-Critic Methods (p. 411), §11.6.4 Continuous Action Spaces (p. 413). The book's reference list includes Williams 1992, Sutton et al. 2000 and Silver et al. 2016; the other sources here are the toy's own.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.6, p. 407; §11.6.2, p. 409).",
      "Sutton & Barto, Reinforcement Learning: An Introduction, 2nd ed., MIT Press 2018, http://incompleteideas.net/book/RLbook2020.pdf (§2.8, Figure 2.6, Chapter 13).",
      "Williams 1992, Machine Learning 8:229–256, doi:10.1007/BF00992696.",
      "Chung, Thomas, Machado & Le Roux 2021, ICML, PMLR 139:1999–2009, https://proceedings.mlr.press/v139/chung21a.html.",
      "Mei et al. 2024, NeurIPS, doi:10.52202/079017-2371 (arXiv:2502.07141); Mei et al. 2023, ICML, PMLR 202 (arXiv:2402.17235); Baudry et al. 2025, NeurIPS.",
      "Silver et al. 2016, Nature 529:484–489, doi:10.1038/nature16961; Schulman et al. 2017, arXiv:1707.06347; Ouyang et al. 2022, arXiv:2203.02155.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md (section 7).",
    ],
  };
}
