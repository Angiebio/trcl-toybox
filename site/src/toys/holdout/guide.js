// guide.js · Toy 5.2's briefing for a learner's AI helper, served as /holdout/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: Gemini's review: the envelope is not TRIPOD's external
// validation; "all turns", the pooled miss; why peeks practice on 30 checks)
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { NOTEBOOK, ENVELOPE, QUIZ, TURNS, DEGREES, PEEK, RULES, NOTES, PAGE_WORLD } from "./world.js";
import { search } from "./search.js";
import { GROUNDING, NOISE } from "../zoomies.js";

export const GOAL = "choose how wiggly Siggy's curve should be using only her notebook, then open the sealed envelope once to see how it really does.";

export function holdoutGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "holdout") };
  const f = search();
  const r = (n) => n.toFixed(2);
  return {
    toy,
    code,
    goal: `Siggy, a cartoon black kitten, has a notebook of ${NOTEBOOK} checks on how lively she was at different hours (synthetic), and her lab partner sealed ${ENVELOPE} more in an envelope. The learner's goal: ${GOAL} They hold out a quiz (hold-out validation), take turns (5-fold cross-validation), open the envelope once (an honest test-set score), and then peek: try many curves and keep the one the envelope likes best, and watch its envelope score flatter it.`,
    tutoring: [
      "Ask before telling: \"Why can't the practice miss choose the wiggle for you?\" works better than the answer.",
      `Don't hand over the picks. With the first quiz the lowest quiz miss is at wiggle ${f.quizPicks[0]}; the turns (first grouping) pick ${f.cvPick}. Other shuffles differ, which is the point of the "luck of the draw" note.`,
      "The four field notes count only for what the learner does after a tour step's preset: setting the quiz's pick with One quiz on; reshuffling until two different quiz picks have appeared; setting the turns' pick and only then opening the envelope (an honest score); and peeking 20 or more times until the favorite's envelope score beats its real miss.",
      "The real miss (shown after opening, and in Fig. 3) is something only a made-up world can give: the curve's expected typical miss on brand-new checks, worked out from Siggy's true rhythm. In real life nobody sees it; the envelope is our best stand-in, which is why it must not help choose.",
      "Common mix-ups: an untouched envelope gives an independent estimate that can still be lucky or unlucky (about right on average, a touch low since a typical miss is a square root); peeking doesn't train the curve (it still learns only from the notebook) and doesn't necessarily pick a worse one, it makes the envelope a quiz, so the winner's score flatters it; for each wiggle, cross-validation estimates how well fitting at that wiggle does on average over notebooks like this one, and once it has picked the winner, the winner's score is a little rosy too.",
      "Use their words first: notebook, quiz, taking turns, sealed envelope, peeking. Bring in training set, validation set, hold-out, k-fold cross-validation, test set and selection bias when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). For health students, in the TRIPOD statement's terms: the practice miss is apparent performance (optimistic); the quiz and the turns are internal validation; the envelope is fresh checks from the same made-up world, a held-out test set. It is not external validation, which tests the finished model where the world itself may differ: another time, place or group of patients (for Siggy, another cat or another season).",
    ],
    steps: STEPS,
    world: `${GROUNDING}

The same made-up rhythm as Toy 5.1 (busy near dawn and dusk), each check that rhythm plus a bell-curve wobble of spread ${NOISE}. The page shows world no. ${PAGE_WORLD}, chosen from the first 30 because it shows the typical case on both counts that matter here (an honest look lands close to the truth; peeking flatters by about the average amount).

- Notebook: ${NOTEBOOK} checks, one at a random time in each equal slice of the day. Envelope: ${ENVELOPE} checks, the same way. Reseal draws a fresh envelope.
- Wiggle: the polynomial degree, ${DEGREES[0]} to ${DEGREES[DEGREES.length - 1]}, least squares.
- One quiz: ${QUIZ} of the ${NOTEBOOK} sit out (a seeded shuffle; Reshuffle draws another). Take turns: ${TURNS} groups of ${NOTEBOOK / TURNS}; each sits out once; the average pools all ${NOTEBOOK} quiz misses. The final curve practices on all ${NOTEBOOK}.
- A peek: a curve of a random wiggle from ${PEEK.degrees[0]} to ${PEEK.degrees[1]}, practiced on a random ${PEEK.practiceOn} of the notebook, scored on the open envelope. The favorite is the best envelope score so far. Practicing on ${PEEK.practiceOn} at a time gives many different curves to choose among (a stand-in for many model tweaks); it also makes each curve a little worse on new checks than one fitted to all ${NOTEBOOK}, so the clean lesson is the favorite's envelope score against its own real miss. Step 6 opens the envelope at the turns' pick, wiggle ${f.cvPick} (${r(f.whole[f.cvPick].envelope)} / real ${r(f.whole[f.cvPick].real)}); after 20 peeks the favorite reads ${r(f.fav20.envelope)} / real ${r(f.fav20.real)}.

On the page's world: the first 20 quiz shuffles pick wiggles ${[...new Set(f.quizPicks)].sort((a, b) => a - b).join(", ")}; the turns pick ${f.cvPick}. At each wiggle, fitted to all ${NOTEBOOK} (practice / envelope / real miss): ${f.whole.map((w) => `${w.degree}: ${r(w.practice)} / ${r(w.envelope)} / ${r(w.real)}`).join("; ")}. After 20 peeks the favorite's envelope score is ${r(f.fav20.envelope)} and its real miss ${r(f.fav20.real)}.

Over many made-up worlds: across ${f.stability.shuffles} shuffles, a single quiz picked ${r(f.stability.quiz)} different wiggles on average and the turns ${r(f.stability.cv)} (${f.stability.worlds} worlds). Opening the envelope once for the turns' pick: average envelope score ${r(f.honest.envelope)} vs real miss ${r(f.honest.real)}, flattering in ${f.honest.flattered} of ${f.honest.n} worlds. After 50 peeks: ${r(f.peek50.envelope)} vs ${r(f.peek50.real)}, flattering in ${f.peek50.flattered} of ${f.peek50.n}.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.`,
    glow: "The paper: filled purple dots practice; hollow dots are the quiz (or the group sitting out this turn); in Take turns each group has its own shape; gold squares are the envelope's checks once it's open. The orange line is the curve (or, after a peek, the peeked favorite). Fig. 2: practice miss (purple), quiz miss or the all-turns miss (orange; all 40 quiz misses pooled into one typical miss, with each turn faint), and once the envelope is open, its score at every wiggle (gold). Fig. 3: the favorite's envelope score (gold) and real miss (green) after each peek; the dashed line is the wobble, the lowest real miss any curve could expect.",
    science: [
      "Model selection vs model assessment (Hastie, Tibshirani & Friedman, ESL §7.2): choose with training and validation data; assess the chosen model once on a test set kept 'in a vault'. If the test set is used repeatedly to choose, 'the test set error of the final chosen model will underestimate the true test error, sometimes substantially.'",
      "Hold-out goes back at least to Larson (1931). Stone (1974) used cross-validation to choose a predictor and assessed that choice with a second, outer layer ('two-deep', today's nested cross-validation); he credits Mosteller & Tukey (1968) for leave-one-out's first clear statement. Geisser (1975) is credited with splitting into k groups.",
      "k-fold cross-validation (ESL §7.10): typical k is 5 or 10. It estimates the average error of the fitting procedure over training sets, not the error of the one model you trained (ESL p. 242). Once it has picked a setting, its own score is optimistic (Varma & Simon 2006; Cawley & Talbot 2010): model selection must be redone inside any assessment.",
      "ESL §7.10.2 'the wrong and right way': choosing predictors on all the data, then cross-validating, gave 3% CV error where the true error was 50%.",
      "Reusing a holdout safely needs special methods (Dwork et al. 2015, the reusable holdout).",
      "For health students: TRIPOD (Collins et al. 2015) separates apparent performance (optimistic), internal validation (bootstrapping or cross-validation), and external validation on new participants.",
      "History drawer: the Netflix Prize (2006–2009) split its hidden answers into a public 'quiz' half for the leaderboard and a secret 'test' half that decided the prize, 'making it difficult for you to simply train and optimize against the answer oracle.' The two leaders tied on the test half (RMSE 0.8567); the earlier submission won.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.3 Generalization Issues in Model Tuning and Evaluation, §5.3.1 Evaluating with Hold-Out and Cross-Validation).",
      "Hastie, Tibshirani & Friedman, The Elements of Statistical Learning, 2nd ed., §7.2, §7.10, https://hastie.su.domains/ElemStatLearn/",
      "Stone, Cross-validatory choice and assessment of statistical predictions, JRSS B 36(2):111–147 (1974), doi:10.1111/j.2517-6161.1974.tb00994.x.",
      "Varma & Simon, Bias in error estimation when using cross-validation for model selection, BMC Bioinformatics 7:91 (2006), doi:10.1186/1471-2105-7-91; Cawley & Talbot, JMLR 11:2079–2107 (2010).",
      "Collins, Reitsma, Altman & Moons, the TRIPOD Statement, BMJ 350:g7594 (2015), doi:10.1136/bmj.g7594.",
      "Bennett & Lanning, The Netflix Prize, KDD Cup and Workshop 2007.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.1-5.2-5.4-facts.md",
    ],
  };
}
