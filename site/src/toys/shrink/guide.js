// guide.js · Toy 5.4's briefing for a learner's AI helper, served as /shrink/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/shrink-gemini/): the look-alike families are the high powers; the 11-term diamond's
//   corners and edges; the baseline is the practice average; on six dots L1 keeps at most five terms
//   in our check; the leash never goes slack; Fig. 2's biggest weight keeps its sign.
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { DEGREE, LEASH, RULES, NOTES, lamText, PRACTICE_HOURS, HIDDEN_HOURS, clock } from "./world.js";
import { search, sixDots } from "./search.js";
import { GROUNDING, NOISE } from "../zoomies.js";

export const GOAL = "tame Siggy's wild curve without taking away its wiggle: put a leash on its weights and find a strength that guesses the hollow quiz dots well.";

export function shrinkGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "shrink") };
  const f = search();
  const SIX = sixDots();
  const r = (n) => (Number.isFinite(n) ? n.toFixed(2) : "n/a");
  const sweet = f.l2.map((x, i) => (i && x.hidden <= f.l2[f.bestL2].hidden * RULES.sweet ? lamText(LEASH[i]) : null)).filter(Boolean);
  return {
    toy,
    code,
    goal: `Siggy, a cartoon black kitten, has a wild curve (a polynomial of degree ${DEGREE}) through 12 practice checks of how lively she was (synthetic); 12 hollow checks are her quiz. The learner's goal: ${GOAL} The leash is a penalty on the weights: L2 (ridge, ½·λ·Σw²) shrinks every weight; L1 (lasso, λ·Σ|w|) shrinks and sets some exactly to zero, dropping terms. A two-weight picture shows why L1 makes exact zeros (the diamond's corners).`,
    tutoring: [
      "Ask before telling: \"What do you think happens to the biggest bar if you tighten the leash?\" works better than the answer.",
      `Don't hand over the strengths. On day 1, L2's quiz miss is within 10% of its best at ${sweet.join(", ")}; L1 keeps 3 or fewer terms (but some) at ${f.l1.map((x, i) => (i && x.used >= 1 && x.used <= RULES.few ? lamText(LEASH[i]) : null)).filter(Boolean).join(", ")}; the two-weight dot (Fig. 4, its own leash-length slider) sits on a corner at lengths ${f.corner.map((c, i) => (c ? `${(100 * i) / (f.corner.length - 1)}%` : null)).filter(Boolean).join(", ")}.`,
      "The four field notes count only for leashes the learner sets after a tour step's preset: L2 within 10% of its best quiz miss; L1 with 1 to 3 terms in use; L1 with the Fig. 4 dot on a corner of the diamond (exactly one of the two weights zero; Fig. 4 has its own leash-length slider); L1 dropping every term (a flat line).",
      "Common mix-ups: L1 doesn't always zero weights (only when the leash is strong enough); a zero means 'not needed given the other terms at this leash', not 'doesn't matter' (the high powers come in look-alike families, u⁷/u⁹/u¹¹ and u⁶/u⁸/u¹⁰, so L1 may keep one and drop another, and a nudged dot can swap them); ridge shrinks but essentially never zeroes; the diamond picture is for two weights (with 11 the diamond has 22 corners and 220 edges, all where most weights are exactly zero; in two dimensions an edge has no zero); the leash is not slack until taut: L2's pull grows with the weight (elastic), L1's is the same steady force on every nonzero weight; Fig. 4's length slider tightens as it shortens, the main strength slider as it grows.",
      `Six dots: with no leash 11 terms can't be pinned down; any leash draws a curve. L2 keeps all 11 terms; L1 kept at most 5 (one fewer than the dots) at every strength on ${SIX.sets} six-dot sets we tried, which matches what's known about the lasso for points in general position.`,
      "The leash is chosen with the hollow quiz dots here, which is fine for choosing; for an honest final score you'd need a sealed test set (Toy 5.2).",
      "Use their words first: leash, strength, weights, terms in use, dropped. Bring in regularization, penalty, λ, ridge (L2), lasso (L1), sparsity and weight decay when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

Day 1 of Toy 5.1: practice checks at ${PRACTICE_HOURS.map(clock).join(", ")}; quiz checks at ${HIDDEN_HOURS.map(clock).join(", ")}. Each check is the rhythm plus a bell-curve wobble of spread ${NOISE}. The learner can drag, add and remove practice dots.

- The curve: a polynomial of degree ${DEGREE} in u (the hour squeezed to run from −1 to 1). Before leashing, each power of u is rescaled to average 0 and typical size 1 on the practice dots, and the baseline (intercept: the curve's average over the practice dots, which equals the practice dots' average) is never leashed, so the tightest L1 leash is a flat line at the practice average (as Tibshirani 1996 and ESL §3.4.1 do). The weights in Fig. 2 are for those rescaled terms.
- L2 minimizes ½·mean(miss²) + ½·λ·Σw², solved exactly through the SVD. L1 minimizes ½·mean(miss²) + λ·Σ|w|, solved by following the exact lasso path and checked with a sweep of soft-thresholding.
- Strengths on the slider: none, then ${LEASH.slice(1).map(lamText).join(", ")} (each notch ×√10).

Day 1 at each strength (L2 practice / quiz / terms; L1 practice / quiz / terms): ${LEASH.map((l, i) => `${lamText(l)}: ${r(f.l2[i].practice)} / ${r(f.l2[i].hidden)} / ${f.l2[i].used}; ${r(f.l1[i].practice)} / ${r(f.l1[i].hidden)} / ${f.l1[i].used}`).join(" · ")}.

Over ${f.days} days at the same hours: the best L2 strength halved the no-leash quiz miss on ${f.halved}; L2 zeroed a weight at some strength on ${f.l2EverZero}; the best L1 strength dropped at least one term on ${f.l1Dropped}, keeping a median of ${f.medianUsedAtBest} of ${DEGREE}.

Fig. 4's two-term curve (u and u², same dots): no-leash weights ${f.two.ols.map((v) => v.toFixed(3)).join(" and ")}.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.`,
    glow: "The paper: filled dots practice, hollow dots are the quiz; the orange line is the leashed curve and the faint lilac line the no-leash curve. Fig. 3: practice (purple) and quiz (orange) misses at every strength for the chosen leash. Fig. 2: each term's weight as a bar (purple up, lilac down; a small 0 where a weight is exactly zero; arrows where a bar runs past ±20). Fig. 4: rings of equal practice miss around the no-leash best (+), the green diamond (L1) or circle (L2) of allowed weights, and the orange dot, the best pair inside.",
    science: [
      "Ridge regression (Hoerl & Kennard 1970) adds small positive amounts to the diagonal of X′X: 'take a little bias, and substantially reduce the variance'. They proved some k > 0 always beats least squares in expected squared error, but not which k; in practice it's chosen by validation. The name comes from Hoerl's 'ridge analysis' of response surfaces.",
      "The same mathematics is Tikhonov regularization, from Soviet work on unstable inverse problems (1943, 1963); Hoerl and Kennard don't cite it. In neural networks an L2 penalty 'is known as weight decay' (ESL §3.4.1); the two are equivalent for plain (stochastic) gradient descent but not for adaptive optimizers such as Adam (Loshchilov & Hutter, ICLR 2019).",
      "The lasso (Tibshirani 1996), 'least absolute shrinkage and selection operator': 'It shrinks some coefficients and sets others to 0.' Its geometry (his Fig. 3): elliptical contours centered at least squares meet a 'rotated square'; 'this will sometimes occur at a corner, corresponding to a zero coefficient'; ridge's disk has no corners, so zeros 'rarely' result.",
      "With uncorrelated standardized terms, the lasso is soft-thresholding: each least-squares weight moves toward zero by λ and stops at zero; ridge divides it by 1 + λ (Tibshirani 1996, eq. 3). That's the soft() function in the code.",
      "With strongly correlated terms the lasso 'tends to select only one variable from the group and does not care which one is selected' (Zou & Hastie 2005). On Siggy's day the odd powers (u, u³, u⁵ …) resemble one another, and so do the even ones (u², u⁴ …); an odd and an even power behave quite differently (u and u² have correlation near 0 here).",
      "Aggarwal's slides: 'L1-regularization leads to sparse parameter learning … L2-regularization generally provides better performance.' He explains L1 sparsity through the update rule (each step pushes every weight toward zero by the same amount), not the diamond.",
      "History: Tibshirani's retrospective (2011) says his most direct influence was Breiman's non-negative garrote, that 'as a Canadian I also wanted a gentler name', and that the paper 'did not receive much attention until years later.'",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.4 Penalty-Based Regularization, §5.4.2 L1-Regularization, §5.4.3 L1- or L2-Regularization?).",
      "Hoerl & Kennard, Ridge regression: biased estimation for nonorthogonal problems, Technometrics 12(1):55–67 (1970), doi:10.1080/00401706.1970.10488634.",
      "Tibshirani, Regression shrinkage and selection via the lasso, JRSS B 58(1):267–288 (1996), doi:10.1111/j.2517-6161.1996.tb02080.x; and the retrospective, JRSS B 73(3):273–282 (2011), doi:10.1111/j.1467-9868.2011.00771.x.",
      "Zou & Hastie, Regularization and variable selection via the elastic net, JRSS B 67(2):301–320 (2005), doi:10.1111/j.1467-9868.2005.00503.x.",
      "Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed., §3.4, https://hastie.su.domains/ElemStatLearn/",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.1-5.2-5.4-facts.md",
    ],
  };
}
