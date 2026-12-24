// guide.js · Toy 5.1's briefing for a learner's AI helper, served as /too-good/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: Gemini's review: squared units in the bias–variance split,
// a dotted purple average curve, a level line at 0)
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { PRACTICE_HOURS, HIDDEN_HOURS, RULES, NOTES, FIRST_DAY, clock } from "./world.js";
import { search } from "./search.js";
import { GROUNDING, NOISE } from "../zoomies.js";

export const GOAL = "pick how wiggly Siggy's curve should be, so it guesses the hollow hidden dots as well as it can, not just the filled ones it practiced on.";

export function tooGoodGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "too-good") };
  const f = search();
  const r = (n) => n.toFixed(2);
  const sweet = f.day1.filter((x) => x.hidden <= f.day1[f.best1].hidden * RULES.sweet).map((x) => x.degree);
  return {
    toy,
    code,
    goal: `Siggy, a cartoon black kitten, logged how lively she was at 12 times of day (the filled practice dots); 12 more checks were hidden from her (hollow dots). The learner's goal: ${GOAL} The wiggle slider is the degree of a polynomial fitted by least squares (0 = a level line, 1 = a straight line that can tilt, up to 11). Along the way they meet overfitting (a wiggle of 11 passes through every practice dot and misses the hidden ones badly), underfitting, and bias and variance (by refitting on fresh days from the same made-up world).`,
    tutoring: [
      "Ask before telling: \"What do you think the hidden miss will do if you add more wiggle?\" works better than the answer.",
      `Don't hand over the sweet spot. On day 1 it's a wiggle of ${sweet.join(", ")} (within 10% of the lowest hidden miss, ${r(f.day1[f.best1].hidden)} at ${f.best1}); on other days or with moved dots it shifts.`,
      `If they're stuck on "too stiff": a wiggle of d (1 or more) can turn around at most d − 1 times, and two humps with a dip between need three turns, so a wiggle of ${RULES.stiff} or less can't do it.`,
      "The four field notes count only for wiggles the learner sets (and days they ask for) after a tour step's preset; moving dots alone doesn't count: a perfect practice score (0.00), a wiggle of 3 or less, the sweet spot, and five day-curves at once at a wiggle of 3 or less and again at 9 or more (New day or Ten days, then the slider).",
      "Watch for the common mix-ups: a perfect practice score doesn't tell you how well a curve predicts (here, going from wiggle 6 to 11 made practice perfect and the hidden miss several times worse); the practice miss can never go up as the wiggle rises (each curve can copy the one before), so it can't choose the wiggle; variance here means how much the curve changes from day to day, not how noisy the dots are (the dots' own wobble is a third, separate part).",
      "After they solve it, Siggy notices she chose the sweet spot by looking at the hidden dots, which makes them less hidden. That's the next toy (5.2); you can ask them why it matters.",
      "Use their words first: practice dots, hidden dots, wiggle, typical miss, too stiff, too wiggly. Bring in training data, test data, polynomial degree, RMSE, underfitting, overfitting, bias and variance when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `${GROUNDING}

Siggy's real rhythm (known to the toy, shown only when asked) is 2 + 5·bump(hour, 6.5, 1.9) + 5.8·bump(hour, 19, 2.3), where bump(h, at, w) = exp(−((h − at)/w)²/2): busy near dawn and dusk, quiet at midday and midnight, on a 0–10 liveliness scale. Each day's checks are that rhythm plus a bell-curve wobble with spread ${NOISE}, from a seeded generator (day ${FIRST_DAY} is the default; New day walks on to 2, 3, 4 ...); a check can, rarely, wobble a little past 0 or 10.

- Practice hours: ${PRACTICE_HOURS.map(clock).join(", ")}.
- Hidden hours: ${HIDDEN_HOURS.map(clock).join(", ")}.
- The curve: a polynomial of degree d (the wiggle) in u, the hour rescaled to run from −1 to 1, fitted by least squares through an SVD. With 12 practice dots, d can be at most 11 for one answer; with fewer dots the toy refuses to draw and says why.
- The typical miss is the root mean square of the misses, in liveliness points. On a new day, no curve can expect better than ${NOISE}.

Day 1 (practice miss / hidden miss) at each wiggle: ${f.day1.map((x) => `${x.degree}: ${r(x.practice)} / ${r(x.hidden)}`).join("; ")}.

Over ${f.days.toLocaleString("en-US")} days at these hours: the hidden miss was lowest at wiggle 6 on ${f.bestCount[6]} days and at 6, 7 or 8 on ${f.bestCount[6] + f.bestCount[7] + f.bestCount[8]}; the wiggle-11 curve (perfect practice) did worse on the hidden dots than a flat line on ${f.perfectWorseThanFlat} days and was the worst of all twelve wiggles on ${f.perfectWorstOfAll}.

Bias² + variance + wobble at a random time on a new day (exact, squared misses): ${f.bv.map((x) => `${x.degree}: ${r(x.bias2)} + ${r(x.variance)} + ${r(x.noise2)}`).join("; ")}. Lowest total at wiggle ${f.bvBest}.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.`,
    glow: "The paper: filled purple dots are practice checks, hollow dots are hidden checks, the orange line is the fitted curve, gray ticks are each dot's miss (dashed for hidden dots), small orange triangles mark where the curve leaves the paper. Faint lilac lines are earlier days' curves. With 'show her real rhythm' on, green dashes are the true rule and a dotted purple curve the average curve over every possible day. Siggy's face: amazed at the perfect-practice surprise, blep when all four notes are found.",
    science: [
      "Least squares: choose the weights w to minimize the average squared miss, (1/N)·Σ(curve(xᵢ) − yᵢ)². The toy solves it through a singular value decomposition, which stays accurate when the polynomial's terms are nearly copies of each other.",
      "With N practice dots, a polynomial of degree N − 1 can pass through all of them (N numbers, N dots). Practice error can never rise with degree, because each lower-degree curve is also a curve of higher degree.",
      "Bias–variance for squared error (Geman, Bienenstock & Doursat 1992): expected squared miss on new data = bias² + variance + noise. All three are in squared units. Bias²: the squared gap between the average fit over all training sets and the truth; variance: the average squared distance one training set's fit strays from that average; noise: the data's own variance, σ² (its spread σ is 1 point here, so σ² is 1 squared point), which no model removes. Geman et al. say there is 'often' a trade-off; it isn't a law.",
      "Aggarwal's own slide example (1st ed., Ch. 4; 2nd-ed §5.1–5.2): a linear model vs an order-4 polynomial fitted to five points, 'Zero error on training data but wildly varying predictions'. He links polynomial order to network size: 'Choosing a neural network with fewer units per layer enforces economy.'",
      "Modern caveat: very large neural networks trained to fit their data exactly can still do well on new data; past the point of interpolation, test error can fall again ('double descent', Belkin, Hsu, Ma & Mandal 2019). Our slider stops at the interpolation point, where the classic U-shaped story holds.",
      "Runge's phenomenon (Runge 1901; Méray earlier) is a cousin: forcing a high-degree polynomial through equally spaced, noise-free points can swing wildly near the ends. Here the points are noisy and the fit is least squares.",
      "History drawer: 'with four parameters I can fit an elephant, and with five I can make him wiggle his trunk', a saying Enrico Fermi attributed to John von Neumann, as Freeman Dyson recalled it (Nature, 2004) from a 1953 meeting.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.1 Introduction, §5.1.2 Example: Polynomial Regression, §5.2 The Bias-Variance Trade-Off).",
      "Geman, Bienenstock & Doursat, Neural networks and the bias/variance dilemma, Neural Computation 4(1):1–58 (1992), doi:10.1162/neco.1992.4.1.1.",
      "Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed., Springer 2009, §7.3, https://hastie.su.domains/ElemStatLearn/",
      "Belkin, Hsu, Ma & Mandal, Reconciling modern machine-learning practice and the classical bias–variance trade-off, PNAS 116(32):15849–15854 (2019), doi:10.1073/pnas.1903070116.",
      "Dyson, A meeting with Enrico Fermi, Nature 427:297 (2004), doi:10.1038/427297a; Mayer, Khairy & Howard, Drawing an elephant with four complex parameters, Am. J. Phys. 78:648 (2010), doi:10.1119/1.3254017.",
      "Parker et al., Daily rhythms in food intake and locomotor activity in a colony of domestic cats, Animal Biotelemetry 7:25 (2019), doi:10.1186/s40317-019-0188-0 (the shape our made-up world borrows).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.1-5.2-5.4-facts.md",
    ],
  };
}
