// guide.js · Toy 9.4's briefing for a learner's AI helper, served as /augment/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: GPT's review; see the page's header)
// Practical: built from the toy's own files (steps, world, score, changes.js); every number is
// the survey's (world.js AVG, 20 runs by the bench's own code), checked by tests/augment.test.js.
// Philosophical: the helper's most useful question here is "would a person still give this copy
// the same answer?" Everything true about augmentation follows from asking it.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { AVG, RUNS, N, EACH, SOURCE, TOUR, LINES } from "./world.js";
import { PARTS } from "./score.js";
import { CHANGES, STEPS as LESSON_STEPS, BATCH, FILTERS } from "./changes.js";

export const GOAL = "help a little reader that learned from centered digits read off-center ones: choose which changes its lessons get, press Teach, and find out which changes teach it wrong answers.";

// The registry's blurb promises "learns the cat, not the pose"; the page says this instead.
export const BLURB = "Teach a small network on nudged, turned and flipped copies of its lessons. It learns to ignore the changes you show it, and learns wrong answers from changes that turn one digit into another.";

export function augmentGuide(code) {
  const entry = TOYS.find((t) => t.slug === "augment");
  const toy = { ...entry, minutes: entry.minutes ?? 12, blurb: BLURB };
  const A = AVG;
  return {
    toy,
    code,
    goal: `The page's goal: "${GOAL}" The challenge has three parts ("n of 3"): ${PARTS.map((p) => `${p.name} (${p.needs})`).join("; ")}. Each is checked on the learner's own recipe's reader, on the run on show; tour presets never earn credit.`,
    tutoring: [
      "Ask before telling. \"Before you press Teach, which squares of the grid do you think will light up?\" works better than the answer.",
      `The problem: every lesson was centered and stretched to the same height by a computer program (NIST's normalizer) before anyone used it. So the plain reader reads digits as written well (run 1: ${TOUR.centerRight} of ${N}, ${TOUR.center}%) and nudged ones badly (one square: ${TOUR.ring1}% on average; two squares: ${TOUR.ring2}%).`,
      "Why a filter network still minds nudges: filters slide (a nudged picture gives a nudged map) and 2-by-2 max pooling forgives some small wiggles, but the scoring layer at the end has separate weights for every pooled square and every digit, so a digit landing somewhere new meets different weights. (On the page, “the reader” means the whole network.) Don't say convolutional networks are shift-invariant; say they're partly tolerant.",
      `The three parts: nudges both ways make it nudge-proof (over ${RUNS} runs, two-square nudges ${A.plain.ring2}% → ${A.both.ring2}%, as written ${A.plain.center}% → ${A.both.center}%); the tour shows that sideways nudges alone help much more sideways than up and down (two squares left or right ${A.side.side2}%, up or down ${A.side.updown2}%, against ${A.plain.side2}% and ${A.plain.updown2}% with no changes), and the challenge asks for the same the other way round, with up-and-down nudges only (up or down ${A.ud.updown2}%, left or right ${A.ud.side2}%); upside down mixes up sixes and nines (${A.upside.minSwaps} to ${A.upside.maxSwaps} times a run; label-safe recipes at most once). Let them find each.`,
      "The rule to land: a change is only fair if the right answer stays the same. A nudge or a small turn leaves a 6 a 6. Turning it halfway round (upside down) makes it look like a 9; that's a 180° rotation, not a mirror. A mirror turns b into d, and a mirrored 3 or 5 is a backwards shape people don't write; teaching on those made ordinary 3s and 5s harder for this reader.",
      `Don't overclaim. Copies aren't new handwriting: they carry an idea about which changes don't matter, true or false. A reader's share for its answer is a score, not a promise. Nudging a digit as written by up to two squares never loses ink; a turned digit nudged can lose a little. Small turns didn't reliably help here (as written ${A.turns.center}% vs ${A.plain.center}%, better in ${A.turns.better} of ${RUNS} runs). Every result moves a few points from run to run; encourage pressing New run before concluding anything.`,
      "The lesson strip shows versions the reader might be shown under the current recipe, each still labeled with the lesson's digit. Asking \"does each one still look like its label?\" is the whole skill.",
      "Use their words first: lessons, changes, nudge, upside down, mirror, Teach, run. The textbook words: data augmentation, label-preserving transformation, translation, 180° rotation, horizontal flip, (partial) translation invariance, held-out test set.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `Data: UCI Optical Recognition of Handwritten Digits (Alpaydin & Kaynak 1998, doi:10.24432/C50P49, CC BY 4.0), 32x32 scans made into 16x16 gray squares (share of ink per 2x2 patch) with 2 squares of paper all round (20x20). Lessons: 20 of each digit (200) from ${SOURCE.lessonPool} digits by 30 writers. Test: 50 of each digit (${N}) from ${SOURCE.testPool} digits by ${SOURCE.testWriters} other writers. Network (cnn.js): ${FILTERS} filters 3x3 → ReLU → 2x2 max pooling (9x9 each) → a fully connected scoring layer → softmax; 3,290 numbers. The page calls the whole network “the reader”. Teach trains it from scratch in the browser: ${LESSON_STEPS} steps of ${BATCH} lessons, Adam with the step size shrinking from 0.01 to 0.0005, L2 0.0001, about a second on a laptop. Changes (each lesson gets fresh dice every time it comes up): ${Object.values(CHANGES).map((c) => c.name).join(", ")}: turns up to 15 degrees either way; mirror and upside down half the time each; nudges of -2 to 2 squares. The two grids: each of 25 squares is the share of the ${N} test digits read right after a nudge of (dx, dy), dx and dy from -2 to 2 (center: as written). The plain grid is the reader taught with no changes on the same run. Digit by digit: right out of ${EACH} for each digit, as written, plain vs yours; orange marks a drop of 5 or more. Up close: one test digit at the chosen nudge and what each reader called it. Runs are seeded (run n is the same for everyone); New run moves to the next.`,
    glow: "No kitten glow on this page. The grids use five color bands (90%+, 80–89, 60–79, 40–59, under 40); the green box marks digits as written; an orange outline marks the square shown up close. A meter under the grids shows which reader is studying and how far along it is.",
    science: [
      `The survey (${RUNS} runs of each recipe, tools/survey-augment.mjs, same ${N} test digits): no changes, as written ${A.plain.center}%, two-square nudges ${A.plain.ring2}%; nudges both ways ${A.both.center}% and ${A.both.ring2}%; plus small turns ${A.bothTurns.center}% and ${A.bothTurns.ring2}%; sideways only ${A.side.center}% (left/right two squares ${A.side.side2}%, up/down ${A.side.updown2}%); small turns only ${A.turns.center}% and ${A.turns.ring2}%; mirror ${A.mirror.center}%; upside down ${A.upside.center}% (sixes and nines mixed up ${A.upside.swaps} a run on average); all five ${A.all.center}%.`,
      "Goodfellow, Bengio & Courville (2016, §7.4): translating training images \"a few pixels in each direction can often greatly improve generalization, even if the model has already been designed to be partially translation invariant\"; and OCR must tell \"b\" from \"d\" and \"6\" from \"9\", \"so horizontal flips and 180° rotations are not appropriate\".",
      "Shorten & Khoshgoftaar (2019): an augmentation's \"safety\" is \"its likelihood of preserving the label post-transformation\"; flips are safe for cat vs dog, \"not safe for digit recognition tasks such as 6 versus 9\". AlexNet (Krizhevsky et al. 2012, §4.1): crops and mirror images increase the training set \"by a factor of 2048, though the resulting training examples are, of course, highly interdependent.\" Simard et al. (2003): distortions \"provide additional and relevant a-priori knowledge\".",
      "LeCun et al. (1998): convolutional networks give \"some degree of shift, scale, and distortion invariance\", \"a partial answer\". Azulay & Weiss (2019): augmentation doesn't give invariance because networks learn it \"only for images that are very similar to typical images from the training set\". Chen, Dobriban & Lee (2020): when the invariance is only approximate, augmentation \"may not always be beneficial\".",
      "History: Yaeger, Lyon & Webb (NIPS 9, 1996) warped handwriting at random during training for Apple's Newton recognizer (\"stroke warping\") and \"examined a number of such samples by eye\"; LeCun et al. (1998) added 540,000 distorted digits to MNIST's 60,000 (test error 0.95% → 0.8%). Augmentation wasn't invented by any one of these.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§9.3.4 data augmentation; §9.4.1 AlexNet).",
      "Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §7.4, deeplearningbook.org.",
      "Shorten & Khoshgoftaar 2019, J. Big Data 6:60, doi:10.1186/s40537-019-0197-0; Krizhevsky, Sutskever & Hinton 2012, NeurIPS; Simard, Steinkraus & Platt 2003, ICDAR, doi:10.1109/ICDAR.2003.1227801.",
      "LeCun et al. 1998, Proc. IEEE 86:2278-2324, doi:10.1109/5.726791; Azulay & Weiss 2019, JMLR 20(184); Chen, Dobriban & Lee 2020, JMLR 21(245); Cubuk et al. 2019, CVPR, doi:10.1109/CVPR.2019.00020.",
      "Yaeger, Lyon & Webb 1996, NIPS 9; Alpaydin & Kaynak 1998, UCI, doi:10.24432/C50P49.",
      "The fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-9.4-9.5-facts.md",
    ],
  };
}

export { LINES };
