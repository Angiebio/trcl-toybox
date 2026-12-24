// guide.js · toy 11.1's briefing for a learner's AI helper, served as /bandits/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: the reviews' corrections, reviews/bandits-v1/)
// Practical: the numbers here are computed from the toy's own files (world.js, kittens.js and the
// rl widget's bandit.js), and tests/bandits.test.js checks the guide against the page.
// Philosophical: a learner's helper should know the honest answer to "which rule is best?" (it
// depends) before the learner asks, so it can't hand them a myth with confidence.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { CHALLENGE_KITTEN, EPS, GOALS, JARS, KITTENS, RATES, SHORT_RUN, STORY, SUMMERS } from "./world.js";
import { kittens } from "./kittens.js";

const n = (v) => v.toLocaleString("en-US");
const one = (v) => v.toFixed(1);
const pct = (v) => `${Math.round(v * 100)}%`;

export function banditsGuide(code) {
  const entry = TOYS.find((t) => t.slug === "bandits");
  if (!entry) throw new Error("WIRING FAILURE: no bandits entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const g = kittens("greedy", SUMMERS.short), u = kittens("ucb", SUMMERS.short);
  const gl = kittens("greedy", SUMMERS.long), ul = kittens("ucb", SUMMERS.long);
  const e = kittens("epsilon", SUMMERS.short, EPS.tour), el = kittens("epsilon", SUMMERS.long, EPS.tour);
  return {
    toy,
    code,
    goal: `Help Siggy, a cartoon black kitten, find the best of four treat jars (${JARS.map((j) => j.short.toLowerCase()).join(", ")}) that look exactly alike, without wasting too many dips on the others. Each jar gives a treat with its own hidden chance. Along the way: exploring versus exploiting, three ways of choosing (greedy; curious, i.e. ε-greedy; benefit of the doubt, i.e. UCB1), and missed treats (regret) averaged over ${n(KITTENS)} simulated kittens. Then three things to find: (1) a kitten whose greedy run gets stuck with a worse jar as her favorite after ${SHORT_RUN} dips; (2) a curiosity setting that misses fewer than ${GOALS.short} treats on average over ${n(SUMMERS.short)} dips; (3) one that misses fewer than ${GOALS.long} over ${n(SUMMERS.long)} dips.`,
    tutoring: [
      "Ask before telling: \"before you press Play, guess which jar greedy Siggy will end up on.\"",
      "Don't hand over a winning curiosity setting unless asked outright. Hints that keep the thinking theirs: too little curiosity and some kittens stay stuck; too much and every kitten keeps paying for checking jars she already knows are worse; the longer the summer, the more that steady cost adds up.",
      `Be honest about which rule is best: it depends. On this bench a well-set curiosity dial misses fewer treats than UCB1 over both summers, but the best setting differs between them, and UCB1 needs no dial, ends with the best jar as favorite in ${pct(u.bestShare)} of kittens over ${n(SUMMERS.short)} dips, and has the cheapest late stretch over ${n(SUMMERS.long)} dips. Auer et al. (2002) found a well-tuned shrinking-ε rule almost always best in their experiments, and fragile when untuned. Don't teach \"UCB always beats ε-greedy\" or \"greedy never finds the best jar\" (here greedy's favorite is the best jar in ${pct(g.bestShare)} of kittens).`,
      "Missed treats (regret; strictly pseudo-regret) are measured against the best jar's average chance, not against luck: each dip into a worse jar adds the gap between the two chances, even when that dip gives a treat. They're worked out from the hidden chances, so the bench shows them only once the lids are lifted; Siggy never sees them while learning.",
      "A curious (ε-greedy) random check picks uniformly from all four jars, including the one she'd have picked anyway. UCB1's bonus shrinks for the jar she dips into and creeps up (through ln n) for jars left alone; the score (guess + bonus) is a priority for choosing, not a probability, and can exceed 1.",
      "Challenge ticks count only in the last tour step (\"Your turn\") and in free play, for runs and dial settings the learner made. Changing the rule or the dial replays the current kitten from the start with the same luck.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). The explore-or-exploit idea maps onto choosing treatments, restaurants or suppliers; keep the math optional.",
    ],
    steps: STEPS,
    world: `Four jars with hidden chances of a treat: ${JARS.map((j, i) => `${j.short.toLowerCase()} ${pct(RATES[i])}`).join(", ")} (the moon jar is best). Each kitten is a random seed; each jar has its own stream of luck per kitten, so every rule meets the same luck; Siggy has a separate coin for ties and exploring. Every rule first tastes each jar once (in the order fish, star, moon, heart). A single kitten gets ${SHORT_RUN} dips. The tour's story kitten is no. ${STORY}: the moon jar is empty on its first taste and greedy Siggy never returns to it; curious Siggy (ε = ${EPS.tour}) ends with the moon jar as her favorite. The challenge starts on kitten no. ${CHALLENGE_KITTEN}, whose greedy run finds the moon jar. The curiosity dial runs ${EPS.min} to ${EPS.max} in steps of ${EPS.step}; at 0 the curious rule is exactly greedy. Many-kitten averages use kittens no. 1 to ${KITTENS}. Over ${n(SUMMERS.short)} dips: greedy ${one(g.mean)} missed treats (best jar is favorite for ${pct(g.bestShare)}), curious at ${EPS.tour} ${one(e.mean)}, UCB1 ${one(u.mean)}. Over ${n(SUMMERS.long)} dips: greedy ${one(gl.mean)}, curious at ${EPS.tour} ${one(el.mean)}, UCB1 ${one(ul.mean)}; cost of the last stretch, per 1,000 dips: greedy ${one(gl.lastStretch)}, curious at ${EPS.tour} ${one(el.lastStretch)}, UCB1 ${one(ul.lastStretch)}.`,
    glow: "Under each jar, the purple bar is Siggy's guess (her treats from that jar ÷ her dips into it); the numbers say the guess and the count. Under the benefit-of-the-doubt rule, a striped extension above the bar is her bonus, √(2 ln n ÷ dips into that jar), cut at the top with a caret when it reaches past 100%, and the jar's score (guess + bonus) is printed under it. With the lids lifted, a green line marks the jar's real chance. After each dip a treat or the word \"empty\" pops up over the jar. The tallies count dips, treats and missed treats for the current kitten.",
    science: [
      "Greedy picks the highest sample average; ε-greedy does so except that with probability ε it picks uniformly at random; UCB1 picks the highest average + √(2 ln n / n_j) after playing each arm once (Auer, Cesa-Bianchi & Fischer 2002, Figure 1, rewards in [0, 1]).",
      "Regret after n plays = n·μ* − Σ_j μ_j E[T_j(n)] (Auer et al. 2002, p. 236). UCB1's expected regret is bounded by a logarithm of n uniformly over time; a constant ε gives regret that grows linearly; a decreasing ε_n can give logarithmic regret but needs tuning (they found a well-tuned ε_n-greedy almost always best in experiments).",
      "Lai & Robbins (1985): for policies that must do well on every problem (consistent policies), expected regret must grow at least logarithmically, asymptotically, at a rate set by how hard the arms are to tell apart.",
      "Sutton & Barto (2018), §2.3: on 2,000 random 10-armed problems, greedy often got stuck and found the optimal action in about one-third of tasks; ε = 0.1 explored more and found it sooner. §2.7: UCB generally beat ε-greedy on that testbed but is hard to extend beyond bandits.",
      "History: Thompson (1933) asked how to allocate patients between two treatments while learning; Robbins (1952) restated the problem for statistics; the name comes from Bush & Mosteller's \"two-armed bandit\" learning experiments of the 1950s (via Lattimore & Szepesvári 2020). Robbins did not invent or name it.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.2 Stateless Algorithms: Multi-Armed Bandits, p. 391).",
      "Auer, Cesa-Bianchi & Fischer 2002, Machine Learning 47:235–256, doi:10.1023/A:1013689704352.",
      "Sutton & Barto, Reinforcement Learning: An Introduction, 2nd ed., MIT Press 2018, http://incompleteideas.net/book/RLbook2020.pdf (Chapter 2).",
      "Thompson 1933, Biometrika 25:285–294, doi:10.1093/biomet/25.3-4.285; Robbins 1952, Bull. AMS 58:527–535, doi:10.1090/S0002-9904-1952-09620-8; Lai & Robbins 1985, Adv. Appl. Math. 6:4–22, doi:10.1016/0196-8858(85)90002-8.",
      "Lattimore & Szepesvári, Bandit Algorithms, Cambridge 2020, https://tor-lattimore.com/downloads/book/book.pdf.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md",
    ],
  };
}
