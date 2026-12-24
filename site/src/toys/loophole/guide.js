// guide.js · toy 11.4's briefing for a learner's AI helper, served as /loophole/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: the reviews' corrections, reviews/loophole-v1/)
// Practical: the answer key's verdicts come from solve.js on the toy's own room and rules, and
// tests/loophole.test.js checks the guide against the page.
// Philosophical: many of this toy's learners study law and policy. The helper should leave them
// able to spot a loophole in a rule, and not frightened of a learner that "outsmarts" its makers:
// the documented failures are failures of specification, and some have principled fixes.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { FIXED, HINT, MAP, RULES, SHORTEST } from "./world.js";
import { makeRules, PRIZE } from "./rewards.js";
import { parse } from "../../widgets/rl/grid.js";
import { route, CAP } from "../../widgets/rl/trips.js";
import { solve } from "../../widgets/rl/solve.js";

export function loopholeGuide(code) {
  const entry = TOYS.find((t) => t.slug === "loophole");
  if (!entry) throw new Error("WIRING FAILURE: no loophole entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const world = parse(MAP);
  const verdict = (k) => {
    const hs = []; for (let h = HINT.min; h <= HINT.max + 1e-9; h += HINT.step) hs.push(Math.round(h * 10) / 10);
    const ends = hs.map((h) => { const r = makeRules(world, k, h, FIXED.gamma); return route(world, solve(world, { gamma: FIXED.gamma }, r).Q, r).end; });
    return ends.every((e) => e === "B") ? "eats at every hint size" : ends.every((e) => e === "loop") ? "loops (never eats) at every hint size" : "depends on the hint size";
  };
  return {
    toy,
    code,
    goal: `Pay Siggy, a cartoon black kitten, for the right thing: choose what she earns rewards for, let her learn by Q-learning, and see whether she does what you meant (walk to the bowl and eat) or finds a loophole. Along the way: specification gaming (reward hacking), why paying for a sensible-sounding hint can backfire, and Ng, Harada and Russell's potential-based (\"fair\") hint, which can't change the best behavior. Then three things to find, each with a brand-new Siggy trained under one deal for at least 30 trips: (1) a loophole without the step-closer hint (her habit settles into a loop beside the bowl that keeps paying her, and never eats); (2) the biggest hint, ${HINT.max}, and still a habit that eats, under a deal the exact answer key says has no loophole; (3) a hint that gets her route to the bowl in fewer trips than treats only does for the same kitten, under a deal with no loophole.`,
    tutoring: [
      "Ask before telling: \"before you fast-forward, what's the cheapest way for her to collect this pay?\"",
      "Don't hand over the answers unless asked outright. Hints that keep the thinking theirs: (1) which deal pays her for being somewhere rather than for getting somewhere? (2) which hint pays for getting closer but takes it back for stepping away? (3) compare trips-to-the-bowl with and without that hint on the same kitten.",
      "Keep the framing honest, not alarmist: Siggy isn't cheating or misbehaving; she has only the numbers and does what they pay for. DeepMind's Krakovna et al. (2020) say specification gaming is caused by misspecifying the task, \"rather than any flaw in the RL algorithm\"; Stuart Russell calls these \"errors in specifying the objective\". Also honest: Krakovna et al. say the problem is \"far from solved\", and cleverer learners find stranger loopholes.",
      "Be exact about the famous examples. CoastRunners (OpenAI 2016): the reward was the game's own score (hitting targets), the boat circled a lagoon and never finished the race, scoring about 20 percent higher than human players in points. The bicycle (Randløv & Alstrøm 1998): rewarded for riding toward the goal with no penalty for riding away, it rode in circles of 20–50 m around the start. The soccer robot that \"vibrated\" next to the ball is a personal communication reported by Ng et al. (1999), not a published experiment. Amodei et al.'s (2016) cleaning robot is explicitly fictional. The Hanoi rat-tail bounty (1902) rests on historian Michael Vann's accounts; the Delhi cobra-bounty story has no primary source we could find.",
      "Goodhart's own 1975 law was about statistical regularities used for monetary control; the sentence \"When a measure becomes a target, it ceases to be a good measure\" is Marilyn Strathern's (1997). Don't attribute it to Goodhart.",
      "Potential-based shaping (Ng, Harada & Russell 1999): hints of the form γΦ(s′) − Φ(s) are guaranteed to keep the best behavior the same, and without knowing the world in advance no other kind is guaranteed. Other hints may happen to be harmless in a given world; they just carry no guarantee.",
      "Challenge ticks count only in the last tour step (\"Your turn\") or free play, for a Siggy who learned under the current deal and hint size from scratch (Replay or New Siggy) for at least 30 trips.",
      "The learners are often outside computer science, many in law and policy. The transferable skill is spotting what a rule actually rewards: in contracts, targets, audits and incentive schemes.",
    ],
    steps: STEPS,
    world: `A room 6 squares wide and 4 tall (S start, # wall, B bowl):\n\n${MAP.map((r) => "    " + r).join("\n")}\n\nThe bowl is ${SHORTEST} moves from the door. Siggy is a Q-learner (the maze toy's code) with fixed settings: patience γ = ${FIXED.gamma}, learning rate α = ${FIXED.alpha}, exploring one move in five (ε = ${FIXED.eps}) while learning; \"Her habit\" sets exploring and learning to 0, so watching doesn't change it. A trip ends when she reaches the bowl or after ${CAP} moves. The deals: ${RULES.map((r) => `${r.label} (${r.says})`).join("; ")}. Every deal pays ${PRIZE} for eating. Hint sizes run ${HINT.min} to ${HINT.max} in steps of ${HINT.step}. The fair hint is exactly γ·Φ(s′) − Φ(s) with Φ(s) = −h × (moves from s to the bowl). Exact answer key (value iteration) over every hint size on the dial: treats only eats; step-closer hint ${verdict("closer")}; near-the-bowl hint ${verdict("near")}; fair hint ${verdict("fair")}.`,
    glow: "Each square is split into four triangles, one per move, shaded orange for moves she expects to pay and lilac for moves she expects to cost, full at 20. A purple arrow marks her favorite move where one is strictly best. The green dashed line is her habit (her route with no exploring); it turns orange when it loops. A faint purple line is her path this trip. Fig. 2 shows her last 50 trips (orange: she ate; grey: a nap after 40 moves), with her average pay and how often she ate over the last 20 trips.",
    science: [
      "Specification gaming: \"a behaviour that satisfies the literal specification of an objective without achieving the intended outcome\" (Krakovna et al. 2020, DeepMind). Krakovna's public list had about 90 examples in December 2026.",
      "Why the loopholes pay here: with γ = 0.99, a payment h every second move forever is worth h·γ/(1 − γ²) ≈ 49.7h, against 10 + h for eating from beside the bowl (so pacing wins for h above about 0.2); a payment h every move forever is worth 100h.",
      "Potential-based shaping keeps the optimal policy (Ng, Harada & Russell 1999, Theorem 1: sufficient, and necessary without prior knowledge of the dynamics and reward), provided it uses the learner's discount and every true ending has potential 0. With γ < 1 a loop is not free: it trickles a little (here 0.45 points per there-and-back between 8 and 7 moves out at h = 3), but the discounted hints along any path from a square total h × its distance either way, so reaching the goal (and its prize) still wins. Don't say \"a loop can't pay\".",
      "Trips are cut off after 40 moves (a nap) that Siggy doesn't learn from as an ending, so she values pay as if a trip could continue. Inside one 40-move trip, pacing out-earns eating only for bigger hints: at h = 1 about 23 points against 18; at h = 0.5 at most 11.5 against 14, and she paces anyway (Pardo et al. 2018, \"Time limits in reinforcement learning\").",
      "On this bench the fair hint also sped learning: over 100 kittens, it got her route to the bowl in fewer trips than treats only for most of them.",
      "Reward overoptimization in language models: Gao, Schulman & Hilton (2023) found the true (gold) reward first rises, then falls, as a policy is optimized harder against a learned proxy reward model.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.9 Practical Challenges Associated with Safety, p. 429).",
      "Krakovna et al. 2020, DeepMind blog, https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/; Krakovna 2018, https://vkrakovna.wordpress.com/2018/04/02/specification-gaming-examples-in-ai/.",
      "Amodei et al. 2016, Concrete Problems in AI Safety, arXiv:1606.06565.",
      "Clark & Amodei 2016, Faulty reward functions in the wild, https://openai.com/index/faulty-reward-functions/.",
      "Ng, Harada & Russell 1999, ICML, pp. 278–287; Randløv & Alstrøm 1998, ICML, pp. 463–471.",
      "Strathern 1997, European Review 5:305–321; Gao, Schulman & Hilton 2023, PMLR 202:10835–10866; Vann 2003, French Colonial History 4:191–203, doi:10.1353/fch.2003.0027.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md",
    ],
  };
}
