// guide.js · Toy 6.2's briefing for a learner's AI helper, served as /interpolate/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder) (v0.2: the reviews' fixes, as on the page)
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HOURS, WIDTHS, LEASHES, FEW, NUDGE, PAGE_DAY, RULES, NOTES, NOISE, GROUNDING, SHAKY, NONSENSE, clock, words } from "./world.js";
import { search } from "./search.js";

export const GOAL = "connect Siggy's dots with a curve made of little hills, one on each dot: wide enough to be smooth, not so wide that the sums go shaky. Then find out what to do when the dots wobble.";

export function interpolateGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "interpolate") };
  const f = search();
  const r = (n, d = 2) => n.toFixed(d);
  const row = (s) => f.table.find((t) => t.sigma === s);
  return {
    toy,
    code,
    goal: `Siggy, a cartoon black kitten, has twelve readings of how lively she is, one every two hours (synthetic). The learner's goal: ${GOAL} Each "bump" is a bell-shaped radial basis function; a bump on every dot with weights solved so the curve passes through every dot is exact interpolation (Aggarwal §6.3.4). The toy shows how the width trades smoothness against shakiness (ill-conditioning), and why noisy data are better smoothed (a weight penalty, or fewer bumps) than passed through.`,
    tutoring: [
      "Ask before telling: \"What happens between two dots when the bumps are much narrower than the gap?\" works better than the answer.",
      `Don't hand over the settings. With exact readings, widths ${f.picket.join(", ")} hours give a picket fence; ${f.hug.join(", ")} hours hug her real rhythm within ${RULES.hug} without turning shaky; from ${f.firstShaky.sigma} hours it is shaky; from ${f.firstRefused.sigma} hours the toy refuses to draw. On a wobbly day the toy shows the best any curve through every dot can do that day; a leash or a few bumps beat it (on all ${f.days.n} days we tried).`,
      "The four field notes count only for what the learner sets after a tour step's preset: a picket fence (exact readings, a bump on every dot, no leash, the curve sagging below 1 between dots); hugging the rhythm (same, with 'off her real rhythm', the typical gap, under 0.1 and not shaky); a shaky fit (same, shakiness past a million); and a wobbly day smoothed (a leash or a few bumps) closer to her real rhythm than the best curve through every dot can get that day.",
      "Common mix-ups: a bump is always a positive hill of height 1; its weight stretches or flips it, and all the weights are solved together, so a weight is not its dot's height; wide bumps make the WEIGHTS huge and cancelling while the curve itself stays fairly calm (the Nudge button shows both); the shakiness number (a condition number) is a worst-case warning about how much a small slip in the dots can grow in the weights, as a share of their size, not how wiggly the curve looks; when readings wobble, fitting every wobble can hide the rhythm, but too much smoothing erases real structure too, and in real life the width and leash would be checked on held-back readings (Toy 5.2), because 'off her real rhythm' needs a truth only a made-up world has.",
      "Use their words first: bumps, width, weights, shaky, leash. Bring in radial basis function, Gaussian, interpolation, condition number, ill-conditioning, ridge regularization when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: filling in a growth chart between clinic visits. Exact measurements can be joined up; noisy ones need a smoother line.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

The same made-up rhythm as Chapter 5 (busy near dawn and dusk). Twelve dots at ${HOURS.map(clock).join(", ")}: either her real rhythm exactly ("exact readings"), or one day's checks, the rhythm plus a bell-curve wobble of spread ${NOISE} (the page opens on day no. ${PAGE_DAY}, chosen from the first 30 days because smoothing's win there is close to the median over ${f.days.n} days; New day steps through others).

- A bump: φ(x) = exp(−(x − c)² / (2σ²)), tallest (1) at its center c, with width σ in hours. The curve is Σ wⱼ φⱼ(x), no constant term.
- A bump on every dot: twelve bumps on the twelve dots, weights solved exactly (twelve equations, twelve unknowns), through the SVD.
- A few bumps: ${FEW.min} to ${FEW.max} spread evenly over the day, weights by least squares.
- Leash: adds leash × |w|² to the average squared miss (ridge), stops ${LEASHES.filter(Boolean).join(", ")}.
- Width stops (hours): ${WIDTHS.join(", ")}.
- Shakiness: the condition number of the system solved (with a leash, of the leashed least-squares problem): a worst-case bound on how much a small relative change in the dots can grow, relatively, in the weights. Shaky past ${SHAKY.toLocaleString("en-US")}; the toy refuses past ${NONSENSE.toLocaleString("en-US")}.
- Nudge: lifts the ${clock(HOURS[6])} dot by ${NUDGE}.

Exact readings, a bump on every dot (width h: shakiness / biggest weight / off her real rhythm): ${f.table.map((t) => (t.ok ? `${t.sigma}: ${words(t.cond)} / ${words(t.biggest)} / ${r(t.off, 3)}` : `${t.sigma}: refused (${words(t.cond)})`)).join("; ")}. The best is ${f.best.sigma} hours (off by ${r(f.best.off, 3)}).

Nudge at ${f.calm.sigma} h: weights move by up to ${r(f.calm.weights)}, the curve by at most ${r(f.calm.curve, 3)}. At ${f.wild.sigma} h: weights by up to ${words(f.wild.weights)}, the curve by at most ${r(f.wild.curve, 3)}.

Very wide bumps head toward the polynomial of degree at most 11 through all twelve dots (off her real rhythm by ${r(f.poly.inside)} between the first and last reading, ${r(f.poly.off)} over the whole day, because beyond the readings it extrapolates): between the first and last dot, the biggest gap from that polynomial shrinks from ${r(f.toward[0].fromPoly)} at ${f.toward[0].sigma} h to ${r(f.toward[f.toward.length - 1].fromPoly)} at ${f.toward[f.toward.length - 1].sigma} h.

The wobbly day no. ${PAGE_DAY}: the best curve through every dot is off by ${r(f.page.interp.off)} (width ${f.page.interp.sigma} h); the best with a leash or a few bumps is off by ${r(f.page.smooth.off)}; ${f.page.beat} of the ${f.page.tried} leash or few-bump settings beat the best curve through every dot. Over ${f.days.n} days, smoothing beat the best curve through every dot on ${f.days.smoothWins}; on average ${r(f.days.smooth)} against ${r(f.days.interp)} (both chosen with the real rhythm, which only a made-up world allows).

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.`,
    glow: "The paper: purple dots are the readings; the orange line is the curve; thin purple curves are the separate bumps, each times its weight (the 'each bump × its weight' switch; a bump on its own is always a positive hill of height 1); the dashed green line is her real rhythm; small green marks on the floor show where bumps sit; with Nudge on, a faint lilac line is the curve from before the nudge; gray ticks show how far a smoothed curve misses each dot. Fig. 2: the weights as bars on a powers-of-ten scale (each faint line 100 times the last), with the weights from before a nudge as dashed outlines. Fig. 3: shakiness on a powers-of-ten gauge, marked where it turns shaky and where the toy gives up.",
    science: [
      "Aggarwal 2nd ed. eq. 6.1 writes the Gaussian basis function as exp(−‖x − μ‖² / (2σ²)), with σ the bandwidth; §6.3.4 is 'Application to Interpolation'. Other books write exp(−(εr)²) or exp(−γr²): the same knob, with ε² = γ = 1/(2σ²), so small ε means a wide bump.",
      "With distinct points the Gaussian interpolation matrix is positive definite, so exactly one set of weights passes through every dot (a classical result). Micchelli (1986) proved the same kind of guarantee for Hardy's multiquadrics, settling a conjecture of Franke.",
      "Wide bumps: the matrix becomes very ill-conditioned and the weights 'become extremely large in magnitude (some positive and others negative), and a vast amount of numerical cancellation then occurs' (Fornberg, Larsson & Flyer 2011), who add that 'the only thing that was ill-conditioned was the most immediate numerical algorithm'. In 1-D, as bumps flatten, the interpolant tends to the lowest-degree polynomial through all the points under conditions Driscoll & Fornberg (2002) prove (for Gaussians they observed, but did not prove, the condition). Schaback (1995): for the direct method, 'the error and the condition number cannot both be kept small'.",
      "Noisy data: Broomhead & Lowe (1988) wrote that a surface passing exactly through every training point is possible, 'However, all that this accomplishes is a fit to the noise on the training points which may oscillate wildly between the constraining \"knots.\"' They used fewer centers than points with least squares. Bishop (PRML §6.3): exact interpolation of noisy targets 'is undesirable because this corresponds to an over-fitted solution'. A weight penalty (ridge, Toy 5.4) is the other cure.",
      "History drawer: Hardy (1971) mapped irregular surfaces from scattered points with sums of multiquadrics; Franke's 1979 comparison of 29 methods found Hardy's 'consistently best or near best in terms of accuracy' while 'a certain skepticism persists because the method has no apparent mathematical basis'; Micchelli proved it always solvable (1986); Broomhead & Lowe made it a network (1988).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (Ch. 6, eq. 6.1; §6.3.4 Application to Interpolation).",
      "Broomhead & Lowe, Multivariable functional interpolation and adaptive networks, Complex Systems 2:321–355 (1988), https://www.complex-systems.com/abstracts/v02_i03_a05/",
      "Micchelli, Interpolation of scattered data, Constructive Approximation 2:11–22 (1986), doi:10.1007/BF01893414.",
      "Fornberg, Larsson & Flyer, Stable computations with Gaussian radial basis functions, SIAM J. Sci. Comput. 33(2):869–892 (2011), doi:10.1137/09076756X.",
      "Driscoll & Fornberg, Interpolation in the limit of increasingly flat radial basis functions, Comput. Math. Appl. 43:413–422 (2002), doi:10.1016/S0898-1221(01)00295-4.",
      "Schaback, Error estimates and condition numbers for radial basis function interpolation, Adv. Comput. Math. 3:251–264 (1995), doi:10.1007/BF02432002.",
      "Hardy, Multiquadric equations of topography and other irregular surfaces, J. Geophys. Res. 76(8):1905–1915 (1971), doi:10.1029/JB076i008p01905; Franke, A Critical Comparison of Some Methods for Interpolation of Scattered Data, NPS-53-79-003 (1979), https://hdl.handle.net/10945/35052",
      "Bishop, Pattern Recognition and Machine Learning, Springer 2006, §6.3.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.7-6.1-6.2-facts.md",
    ],
  };
}
