// guide.js · Toy 2.5's briefing for a learner's AI helper, served as /gradcheck/agents.md.
// v0.1 · 23DEC2026 · Flame Johnson
// Practical: everything here is read from the toy's own files or checked by tests/gradcheck.test.js.
// The page's goal sentence and this goal say the same thing; the controls named here are the page's.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MISSIONS, RANGES, START, CHECKABLE, LOOK, work, valley } from "./homework.js";
import { NUDGES } from "../../widgets/graph/check.js";

export function gradcheckGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it), and
  // agentsMd() prints one, so the guide brings its own.
  const toy = { minutes: 15, ...TOYS.find((t) => t.slug === "gradcheck") };
  const w = work(START);
  const f = (v) => Number(v.toPrecision(4));
  const mood = valley(START, "b");
  return {
    toy,
    code,
    goal: "Check Siggy's homework. Siggy, a cartoon black kitten, worked out by hand how fast her \"ouch\" (loss) changes per tiny nudge of four steps in her decision relay: her score, her mood, the clue and her pull (the gradient, as backpropagation would compute it; the page calls them her slopes). The learner nudges a number a tiny bit, sees how far the ouch moves, divides by the nudge, and decides which of Siggy's four answers are right. On the way: a nudge that's too big gives a bent answer, one that's too small drowns in the computer's rounding, and nudging both ways is far more accurate. Four missions: make a big one-way check call a right slope \"probably wrong\"; make a tiny nudge (a billionth or smaller) put a right slope more than 1 part in 10,000 off (\"uncomfortable\" or worse); get within 1 part in a billion on the mood; and grade all four slopes.",
    tutoring: [
      "Ask before telling. \"What happens to the gap if you make the nudge ten times smaller?\" works better than the answer.",
      "Don't reveal which slopes are wrong unless the learner asks outright. Two are right and two are wrong. One wrong one (the pull's) hides at the starting setting: it also hides at a clue of 0 or a mood of −2 × pull × clue, because the S's slope is symmetric. The other (the clue's) hides where the clue equals the pull. Hints, in order: (1) check each slope both ways with a nudge around a ten-thousandth; (2) a check that passes builds confidence but proves nothing, and one that fails means a mistake; (3) try the pull with a different mood.",
      "Mission hints: (1) one way, a nudge of a tenth, on the score or the mood; (2) any check of a right slope with a nudge of a billionth or smaller, as long as it lands more than 1 part in 10,000 off (the one-way check at a trillionth usually does); (3) both ways, a ten-thousandth or a hundred-thousandth, on the mood.",
      "The gap is a share, not a difference: |measured − Siggy's| / the bigger of the two (CS231n's relative error). Its rule of thumb: above 1 in 100 probably wrong; 1 in 10,000 to 1 in 100 uncomfortable; below 1 in 10,000 is okay only where the curve has corners (this relay has none); below 1 in 10 million, happy.",
      "Too small a nudge isn't a bug in the toy. The computer keeps about 16 significant digits (IEEE 754 doubles); two nearly equal ouches share most of them, and subtracting cancels the shared digits, leaving rounding. The panel greys the shared digits. The very smallest nudges can give slightly different numbers in different browsers; the valley's shape is the same.",
      "Missions count settings the learner made themselves (not a tour preset), during the tour or after, and stay ticked. No tour step's preset meets any mission (a test checks). Missions 1 to 3 count only on a slope Siggy got right at that setting and that isn't zero.",
      "Toy words first: Siggy's slopes, her homework (analytic gradient), score (the S's output, σ(z)), nudge and divide (finite difference), one way (forward difference), both ways (centered difference), the gap (relative error), too big bends it (truncation error), too small drowns (round-off error, catastrophic cancellation). Bring in textbook words when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly; the toy needs no calculus.",
    ],
    steps: STEPS,
    world: `**The relay** (Toy 2.1's vacuum relay): clue x (${RANGES.x.min} to ${RANGES.x.max}), pull w (${RANGES.w.min} to ${RANGES.w.max}), mood b (${RANGES.b.min} to ${RANGES.b.max}), should y (0 = stay put, 1 = pounce). total z = w·x + b; answer a = σ(z); ouch L = (a − y)². Tap a step to see it; clue, pull and mood have sliders; should has two choices.
At the start (x = ${START.x}, w = ${START.w}, b = ${START.b}, y = ${START.y}), Siggy's answers: ${CHECKABLE.map((id) => `${LOOK[id].name} ${f(w.hw[id])}`).join(", ")}.

**The relay's key** (under the drawing): clue × pull, plus mood, through the S into a score from 0 to 1; ouch = (score − should)², should 0 = stay put, 1 = pounce.

**The check panel:** a nudge size slider (${NUDGES.length} sizes, a tenth down to a quadrillionth), one way (up) or both ways (up and down). It shows the ouch(es), what moved, the measured slope next to Siggy's slope, and the gap (the difference divided by the bigger size) in words with the rule-of-thumb verdict. For the mood at the start, one way with a tenth is ${(mood.oneWay[0] * 100).toFixed(1)}% off; both ways with a ten-thousandth is about 1 part in ${Math.round(1 / mood.bothWays[3] / 1e9)} billion off.

**The chart:** the gap at every nudge size for the picked step, one way and both ways, over bands for the rule of thumb (each step right is a nudge ten times smaller; lower is closer). A right slope usually makes a valley (both ways is exact on the score's parabola, so that line stays low until rounding); a wrong one makes a line that never comes down.

**The homework sheet** (on the bench from the start): the four slopes, each with \"right\" and \"wrong\" buttons for the learner's grade.

**Missions:**
${MISSIONS.map((m, i) => `${i + 1}. ${m.title}: ${m.task}`).join("\n")}`,
    glow: "Circles show values; Siggy's homework slopes are the green \"Siggy:\" lines beside four steps (four significant figures). The picked step has an orange ring. In the check panel, grey digits are the ones the two ouches share (they cancel when subtracted); in the slope rows, green digits are where the measured slope and Siggy's answer agree and orange where they part. On the chart, the orange dashed line is one way, the purple line both ways, and the big dot is the check in use.",
    science: [
      "One way: (L(w + h) − L(w)) / h has error of order h. Both ways: (L(w + h) − L(w − h)) / 2h has error of order h² (CS231n gradient-check notes; Baydin et al. 2018, eq. 2). On a parabola the both-ways nudge is exact in exact arithmetic; rounding still bites at tiny nudges.",
      "As h shrinks, truncation error falls and round-off error rises (Baydin et al. 2018, §2.1). The usual best nudge is near √ε ≈ 1.5 × 10⁻⁸ for one way and ∛ε ≈ 6 × 10⁻⁶ for both ways, ε = 2⁻⁵² (Shi, Xuan, Oztoprak & Nocedal 2023).",
      "CS231n's relative error |a − n| / max(|a|, |n|) and thresholds (1e-2, 1e-4, 1e-7). Aggarwal's first-edition slides use |G_e − G_a| / |G_e + G_a| < 10⁻⁶ (10⁻³ with ReLU) and a one-sided difference. Different formulas, different thresholds.",
      "A check at one point doesn't prove the gradient is right everywhere (CS231n, \"gradcheck during a characteristic mode of operation\"). Passing checks build confidence; they never prove correctness.",
      "JavaScript numbers are IEEE 754 binary64 doubles (ECMAScript spec, the Number type); 0.1 + 0.2 = 0.30000000000000004. Math.exp is \"implementation-approximated\", so the tiniest nudges can differ by browser.",
      "Werbos (1990): \"it is a good idea to test one's gradient calculations using explicit perturbations in order to be sure that there is no bug in one's code.\"",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0, §2.6.3 \"Checking the Correctness of Gradient Computation\" (p. 60); first-edition slides: http://www.charuaggarwal.net/Chap3slides.pdf",
      "Stanford CS231n, \"Neural Networks Part 3\", gradient checks: https://cs231n.github.io/neural-networks-3/#gradcheck",
      "Baydin, Pearlmutter, Radul & Siskind, \"Automatic differentiation in machine learning: a survey\", JMLR 18 (2018), https://jmlr.org/papers/v18/17-468.html",
      "Goldberg, \"What every computer scientist should know about floating-point arithmetic\", ACM Computing Surveys 23(1) (1991) 5–48, doi:10.1145/103162.103163",
      "Shi, Xuan, Oztoprak & Nocedal, Optimization Methods and Software 38(2) (2023) 289–311, doi:10.1080/10556788.2022.2121832",
      "Werbos, \"Backpropagation through time: what it does and how to do it\", Proc. IEEE 78(10) (1990) 1550–1560, doi:10.1109/5.58337",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.5-4.2-4.5-facts.md",
    ],
  };
}
