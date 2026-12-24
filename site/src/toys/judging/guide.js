// guide.js · toy 5.3's briefing for a learner's AI helper, served as /judging/agents.md.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: the outside reviews' corrections, reviews/judging-v1/ and -v2/)
// Practical: the numbers here are computed from the toy's own files (world.js, cases.js and the
// judge widget's judge.js), and tests/judging.test.js checks the guide against the page.
// Philosophical: many of this toy's learners are clinicians, pharmacists and policy students, and
// their helper may be the one explaining PPV at midnight before an exam. So the guide asks the
// helper to be exact the way a good clinical teacher is: natural frequencies first, the base rate
// always named, and no rule of thumb stated as a law.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { CATS, CLINIC, COMMON, SHOW, SPREAD } from "./world.js";
import { CASES, START, cutoffText, judge } from "./cases.js";
import { auc, pairs } from "../../widgets/judge/judge.js";
import { pct, score } from "../../widgets/judge/display.js";

export function judgingGuide(code) {
  const entry = TOYS.find((t) => t.slug === "judging");
  if (!entry) throw new Error("WIRING FAILURE: no judging entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const home = judge(START), show = judge({ ...START, common: SHOW });
  const lazy = judge({ ...START, common: SHOW, cut: SPREAD.length });
  const f = ({ n, d }) => `${n} of ${d} (${pct(n, d)})`;
  const area = auc(home.levels);
  return {
    toy,
    code,
    goal: `Move the cutoff on a vet's quick test for a made-up cat illness ("whisker wilt") in a synthetic population of ${CATS.toLocaleString("en-US")} cats, and find out what a positive result really means at two places: Siggy's clinic, where cats come in with droopy whiskers and ${CLINIC}% have it, and a cat show, where ${SHOW}% do. Then crack three cases: ${CASES.map((c, i) => `(${i + 1}) ${c.want}`).join("; ")}. Along the way: the confusion matrix in natural frequencies, sensitivity and specificity as a trade-off along the cutoff, positive and negative predictive values that depend on the base rate, why accuracy misleads for a rare condition, the ROC curve and its area as a measure of ranking, and calibration (whether a score of 0.9 means 9 in 10) as a separate question.`,
    tutoring: [
      "Ask before telling: \"before you slide to the cat show, guess: will more or fewer of the flagged cats be truly sick?\"",
      "Speak in natural frequencies first, then percents: \"390 of the 450 flagged cats\" before \"PPV 86.7%\". The page always shows both, and every percent is a share of whole cats on screen.",
      "Don't hand over the cases' settings unless asked outright. Hints that keep the thinking theirs: case 1 is about the shares (sensitivity and specificity), so the answer is the same at every place; for case 2, a positive's meaning depends on both the cutoff and the place, so suggest holding one still and moving the other (flagging every cat also works, sneakily: a positive then means exactly the base rate, and Siggy says so); case 3 is the mirror of the tour's lazy test (which flagged no cat at the cat show): ask what would make flagging every cat look accurate.",
      "Cases count only when the learner's own move makes them, in the last tour step (\"Your turn: three cases\") or in free play, and stay ticked. Earlier steps are practice and each starts from its own preset.",
      "Be exact about what stays put. In this toy, the \"how common\" slider changes only the mix of sick and healthy cats and keeps exactly the same pattern of scores among the sick cats and among the healthy cats (each place is a different crowd of 1,000), so sensitivity, specificity, the ROC curve and its area stay exactly the same. PPV, NPV and calibration change; accuracy changes too, except at the one cutoff where sensitivity equals specificity (scores above 0.50, 84% each), where it is 84% at every place. In real clinics, what changes the base rate (referral, spectrum of disease, the reader's expectations) can shift sensitivity and specificity too: across 23 meta-analyses, specificity tended to be lower where the condition was more common (Leeflang et al. 2013, CMAJ), and they say they cannot claim prevalence causes it. Don't teach \"sensitivity and specificity never change\", and don't teach \"prevalence changes sensitivity\".",
      "Keep \"a score is not a promise\" (the toy box's house wording): the test's scores are calibrated only at Siggy's clinic, where it was tuned. At the cat show, a score above 0.9 means only about 1 in 3 (21 of 59 cats). The overconfident update makes the scores more extreme without changing the ranking, so the ROC curve and the area don't move; at Siggy's clinic, where the tuned scores were exact, calibration gets worse (top scores promise too much, bottom scores too little). Elsewhere it can move a bin either way: what changes is that the scores no longer match what happens.",
      "The area under the ROC curve is a ranking probability: a random sick cat outscores a random healthy cat, with ties counting half (Hanley & McNeil 1982). It is not the chance the test is right about a cat, and it says nothing about calibration (Van Calster et al. 2019).",
      "No medical advice: whisker wilt and its test are invented, and the numbers were built to be exact, not to mimic any real test. If the learner asks about a real test, point them to its published evaluation and a clinician; the reasoning here transfers, the numbers don't.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, teens), and some are working clinicians. Keep the math optional and the clinical framing precise.",
    ],
    steps: STEPS,
    world: `${CATS.toLocaleString("en-US")} synthetic cats per place, in ${SPREAD.length} score levels. Each level holds a fixed share of the sick cats and of the healthy cats (in fiftieths: sick ${SPREAD.map((p) => p[0]).join(", ")}; healthy ${SPREAD.map((p) => p[1]).join(", ")}, from the lowest score up), so every count is a whole cat when the share who are sick moves in steps of ${COMMON.step}% from ${COMMON.min}% to ${COMMON.max}%. The test was tuned at Siggy's clinic (${CLINIC}% sick), where each level's score is exactly the share of its cats who are sick: ${SPREAD.map((p) => score(p[0] / (p[0] + p[1]))).join(", ")}. The overconfident update doubles each level's raw score (log of sick share over healthy share) before the sigmoid. The cutoff sits between levels (0 flags every cat, ${SPREAD.length} flags none) and is printed as a number strictly between them; the test says "has it" for every level from the cutoff up. A fixed numeric threshold would behave differently under the update (at Siggy's clinic, "0.9 and up" flags 230 cats as tuned and 390 after); the slider instead keeps the cutoff between the same two levels. Every tour step starts at ${CLINIC}% with a cutoff that ${cutoffText(home.levels, START.cut)} and the scores as tuned, except "The lazy test", which starts at the cat show. At the start: sensitivity ${f(home.m.sensitivity)}, specificity ${f(home.m.specificity)}, PPV ${f(home.m.ppv)}, NPV ${f(home.m.npv)}, accuracy ${f(home.m.accuracy)}. Same cutoff at the cat show: PPV ${f(show.m.ppv)}, accuracy ${f(show.m.accuracy)}; flagging no cat there gives accuracy ${f(lazy.m.accuracy)}. Area under the ROC curve: ${area.toFixed(4)} at every place (a random sick cat outscores a random healthy one in ${(pairs(home.levels).higher * 100).toFixed(2)}% of pairs and ties in ${(pairs(home.levels).tied * 100).toFixed(2)}%; ties count half).`,
    glow: "Dots: one per cat, lined up by score (low left, high right), healthy cats stacked above the line and sick cats below it. Colours by box: caught (sick, flagged) dark purple; missed (sick, not flagged) dark orange; false alarm (healthy, flagged) light orange; cleared (healthy, not flagged) light lilac. The shaded region right of the cutoff is what the test calls \"has it\". The matrix uses the same colours. The ROC chart marks the current cutoff with an orange dot; the calibration chart draws one dot per score bin (0 to 0.1, ..., 0.9 to 1), sized by its number of cats, against the diagonal of honest scores.",
    science: [
      "Sensitivity = caught / (caught + missed); specificity = cleared / (cleared + false alarms); PPV = caught / (caught + false alarms); NPV = cleared / (cleared + missed); accuracy = (caught + cleared) / all. In machine learning, sensitivity is recall and PPV is precision (Saito & Rehmsmeier 2015).",
      "Bayes: PPV = sens × prev / [sens × prev + (1 − spec)(1 − prev)] (Altman & Bland 1994, BMJ 309:102). Accuracy = prev × sens + (1 − prev) × spec, so it leans on whichever group is bigger (Alberg et al. 2004).",
      "Natural frequencies (counts out of a fixed population) make these calculations easier for students and physicians than probabilities: Gigerenzer & Hoffrage 1995 (their term: frequency formats); Hoffrage et al. 2000.",
      "ROC curves plot sensitivity against 1 − specificity for every cutoff; developed in the 1950s for radar signal detection (Altman & Bland 1994, BMJ 309:188). The area equals the probability a random diseased case outranks a random non-diseased one, ties counted half, matching the trapezoid rule (Hanley & McNeil 1982, after Green & Swets 1966 and Bamber 1975).",
      "Calibration: of the cases given score p, a share p have the condition (Dawid 1982). Discrimination (AUC) and calibration are different; a model developed where the condition is common overestimates risk where it is rarer; overfitting makes predictions too extreme (Van Calster et al. 2019). Because each level's honest score is σ(log likelihood ratio + log prior odds), retuning for a new place is a shift of every raw score by log(new odds / old odds): a new bias.",
      "Choosing a cutoff weighs the costs of misses and false alarms, and the prevalence (Altman & Bland 1994). Youden's J = sensitivity + specificity − 1 (1950), published earlier by C. S. Peirce (1884) as his i. Maximizing J and making the fewest mistakes are the same rule only when the two groups are the same size; they can still pick the same cutoff elsewhere (here from 40% to 60%), and they part ways toward the extremes (at the cat show, fewest mistakes means flagging no cat).",
      "History: sensitivity and specificity began in early-1900s serology (Binney, Hyde & Bossuyt 2021); Yerushalmy (1947) set them out as two probabilities for judging chest X-ray readings. Finley's 1884 tornado forecasts show the accuracy trap: G. K. Gilbert pointed out that always forecasting \"no tornado\" would have scored higher (98.2%) than Finley (96.6%); that November C. S. Peirce proposed his i in Science (Murphy 1996).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.3 Generalization Issues in Model Tuning and Evaluation, p. 174; the clinical measures go beyond the book).",
      "Altman & Bland 1994, BMJ 308:1552 (doi:10.1136/bmj.308.6943.1552), 309:102 (doi:10.1136/bmj.309.6947.102), 309:188 (doi:10.1136/bmj.309.6948.188).",
      "Hanley & McNeil 1982, Radiology 143:29–36, doi:10.1148/radiology.143.1.7063747.",
      "Gigerenzer & Hoffrage 1995, Psychological Review 102:684–704, doi:10.1037/0033-295X.102.4.684; Hoffrage et al. 2000, Science 290:2261–2262, doi:10.1126/science.290.5500.2261.",
      "Alberg et al. 2004, J Gen Intern Med 19:460–465, doi:10.1111/j.1525-1497.2004.30091.x; Leeflang et al. 2013, CMAJ 185:E537–E544, doi:10.1503/cmaj.121286.",
      "Van Calster et al. 2019, BMC Medicine 17:230, doi:10.1186/s12916-019-1466-7; Dawid 1982, doi:10.1080/01621459.1982.10477856; Guo et al. 2017, PMLR 70:1321–1330.",
      "Yerushalmy 1947, Public Health Reports 62:1432–1449 (PMID 20340527); Binney, Hyde & Bossuyt 2021, Ann Intern Med 174:401–407, doi:10.7326/M20-5028; Peirce 1884, Science 4:453–454, doi:10.1126/science.ns-4.93.453.b; Youden 1950, Cancer 3:32–35.",
      "Saito & Rehmsmeier 2015, PLOS ONE 10:e0118432, doi:10.1371/journal.pone.0118432.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-5.3-facts.md",
    ],
  };
}
