// guide.js · toy 11.2's briefing for a learner's AI helper, served as /maze/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: the reviews' corrections, reviews/maze-v1/)
// Practical: the thresholds here come from the exact answer key (solve.js) on the toy's own map,
// and tests/maze.test.js checks the guide against the page.
// Philosophical: the helper should know the difference between "she's stuck" and "she's right":
// a Siggy who goes to the door treat may be impatient by design, or may never have explored.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { DIALS, MAP, ROUTE_AROUND, ROUTE_SHORT, SLIP, START } from "./world.js";
import { parse, PAYS } from "../../widgets/rl/grid.js";
import { route, CAP } from "../../widgets/rl/trips.js";
import { solve } from "../../widgets/rl/solve.js";

export function mazeGuide(code) {
  const entry = TOYS.find((t) => t.slug === "maze");
  if (!entry) throw new Error("WIRING FAILURE: no maze entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const world = parse(MAP);
  const opt = (g, slip = 0) => route(world, solve(world, { gamma: g, slip }).Q);
  const first = (slip, ok) => { for (let g = 0.01; g <= 0.99 + 1e-9; g = Math.round((g + 0.01) * 100) / 100) if (ok(opt(g, slip))) return g; return null; };
  const dry = first(0, (r) => r.end === "B"), wet = first(SLIP, (r) => r.end === "B");
  const around = first(SLIP, (r) => r.end === "B" && r.path.length - 1 === ROUTE_AROUND);
  return {
    toy,
    code,
    goal: `Teach Siggy, a cartoon black kitten, her way to a bowl of treats in a small maze, by letting her try: she starts knowing nothing and learns by Q-learning. Along the way: how good news travels backward from a reward, why exploring matters (with little exploring she keeps returning to a single treat by the door), learning the best route while wandering at random (off-policy), patience (the discount factor) deciding between a small treat now and a bowl later, and the learning rate on a slippery floor. Then three things to teach a brand-new Siggy: (1) on the dry floor, a route straight to the bowl in ${ROUTE_SHORT} moves; (2) a short-sighted Siggy whose route goes to the door treat because her patience is low enough that it truly is the best bet; (3) on the mopped floor, a route to the bowl with steady arrows (fewer than 10 arrow changes in all over her last 20 trips).`,
    tutoring: [
      "Ask before telling: \"before you fast-forward, where do you think the orange will spread first?\"",
      "Don't hand over dial settings unless asked outright. Hints that keep the thinking theirs: (1) she can't learn about a bowl she never reaches, so think about exploring; (2) work out 3 × patience against 10 × patience⁵, or slide patience and watch the route; (3) on a slippery floor, how much should one surprising slide change her mind?",
      `Be exact about stuck versus short-sighted: with patience ${START.gamma} and little exploring, Siggy usually keeps going to the door treat even though the bowl is better (she never found it). Below patience ${dry.toFixed(2)} on the dry floor, the door treat really is the better bet for her. The challenge's second case needs the second kind.`,
      "Off-policy: the update uses the best guess from the square she lands on, not the move she'll actually make, so even 100% random exploring teaches the best route. Q-values are the discounted points expected when she follows her best-looking moves afterward, not what she'll collect while exploring. Her route line shows the greedy policy (always her favorite move, no exploring, no slipping).",
      "At learning rate 1, only the guess for the move just made is replaced (by the reward plus the discounted best guess where she landed), not everything she knows; on the slippery floor one surprising slide can still flip that square's arrow. After a 40-move nap she restarts at the door without treating the nap as an ending.",
      "Q-learning's convergence proof (Watkins & Dayan 1992) needs every move tried in every square again and again, a table of values, bounded rewards and a learning rate that shrinks over time. This bench keeps the learning rate fixed, so on the slippery floor the values keep wobbling; a smaller rate wobbles less. Don't say Q-learning always finds the best route, and don't say it works the same with neural networks.",
      "Challenge ticks count only for a Siggy who was brand-new in the last tour step (\"Your turn\") or in free play (New Siggy or Replay makes one) and trained there.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). Keep the math optional; the trade-offs (explore or exploit, now or later, how much one experience should count) are everyday ones.",
    ],
    steps: STEPS,
    world: `A room 7 squares wide and 5 tall, drawn as text (S start, # wall, t treat, B bowl, V vacuum):\n\n${MAP.map((r) => "    " + r).join("\n")}\n\nStepping onto the treat by the door pays ${PAYS.t}, the bowl ${PAYS.B}, the vacuum ${PAYS.V}; each ends the trip and she starts again at S. Every other move pays 0; bumping a wall or the edge leaves her where she was. A trip also ends after ${CAP} moves (a nap, not learned from as an ending). The door treat is 2 moves from S; the bowl is ${ROUTE_SHORT} moves straight along the middle row, past the square above the vacuum, or ${ROUTE_AROUND} moves around through the top passage. Dials: exploring ε ${DIALS.eps.min} to ${DIALS.eps.max}; patience γ ${DIALS.gamma.min} to ${DIALS.gamma.max}; learning rate α ${DIALS.alpha.min} to ${DIALS.alpha.max}. The mopped floor makes ${Math.round(SLIP * 100)}% of moves slide to one side (left or right of the intended direction, equally likely). Q-values start at 0. Exact answer key (value iteration): on the dry floor the bowl beats the door treat from patience ${dry.toFixed(2)}; on the mopped floor from ${wet.toFixed(2)}, and from ${around.toFixed(2)} the best route goes around the vacuum (${ROUTE_AROUND} moves). The tour's kittens are fixed seeds; each step's claims are checked in the toy's tests.`,
    glow: "Each square is split into four triangles, one per move (up, right, down, left), shaded by her Q-value for that move: the discounted points she expects if she follows her favorite moves afterward (orange positive, lilac negative, stronger for bigger values, full at 10; blank means a guess of 0, often an untried move). A purple arrow shows her favorite move where one move is strictly best (lilac if even her favorite looks bad). The green dashed line is her route now: her favorite moves with no exploring and no slips, drawn only as far as she has a favorite (a tie stops it; orange if it loops). Hatched squares (the bottom corridor and the square below the bowl) can never be reached, because the treat and the vacuum end any trip that steps on them. A faint purple line is her path this trip. Fig. 2 shows her last 50 trips as colored ticks (orange bowl, gold door treat, lilac vacuum, grey nap) and how many squares changed their favorite move in the last trip.",
    science: [
      "Q-learning update (Watkins 1989, one-step Q-learning; Watkins & Dayan 1992, eq. 1): Q(s,a) ← (1 − α)Q(s,a) + α[r + γ max_b Q(s′,b)], with no future term at the end of a trip. Equivalent to Sutton & Barto (6.8): Q ← Q + α[target − Q].",
      "Discounting: the next reward counts fully and each extra step multiplies a reward's worth by γ (Sutton & Barto §3.3 count the delay so a reward k steps ahead is worth γ^(k−1); Watkins & Dayan count γ^s; both consistent within themselves).",
      "Convergence (Watkins & Dayan 1992): with a lookup table, bounded rewards, every action sampled in every state repeatedly, and learning rates whose sum diverges and whose squares' sum converges, Q converges to the optimal values with probability 1. Not guaranteed with other representations; Mnih et al. (2015) note neural-network Q-learning can be unstable or diverge.",
      "Off-policy versus on-policy: Q-learning learns the greedy policy's values while behaving ε-greedily; SARSA learns the values of the behavior itself. Sutton & Barto's cliff walking (Example 6.6): Q-learning learns the edge path but falls off while exploring; SARSA learns a safer path.",
      "Deep Q-learning (Mnih et al. 2015): a convolutional network instead of the table, one network trained separately per game with the same design and settings, reaching \"a level comparable to that of a professional human games tester\" across 49 Atari games (above 75% of the human tester's score on 29, on a scale where random play is 0). Not \"superhuman at all 49\", and not one network playing every game.",
      "History: Thorndike's puzzle-box cats (1898) were among the first lab studies of trial-and-error learning (he also studied chicks), and his 1911 book gives the best-known statement of the Law of Effect, which Sutton & Barto cite as the root of trial-and-error learning. Q is usually read as \"quality\" (Watkins's answer as reported by the Simons Institute blog, 2022).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.3 framework, p. 393; §11.5 bootstrapping, p. 398; §11.5.1 Q-learning, p. 399; §11.5.4 SARSA, p. 404).",
      "Watkins 1989, Learning from Delayed Rewards, PhD thesis, Cambridge (scan: https://www.cs.rhul.ac.uk/~chrisw/new_thesis.pdf).",
      "Watkins & Dayan 1992, Machine Learning 8:279–292, doi:10.1007/BF00992698.",
      "Sutton & Barto, Reinforcement Learning: An Introduction, 2nd ed., MIT Press 2018, http://incompleteideas.net/book/RLbook2020.pdf (§6.5, Example 6.6, §3.3).",
      "Mnih et al. 2015, Nature 518:529–533, doi:10.1038/nature14236.",
      "Thorndike 1898, Psychological Review Monograph Supplements 2(4); Thorndike 1911, Animal Intelligence, p. 244 (http://psychclassics.yorku.ca/Thorndike/Animal/).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md",
    ],
  };
}
