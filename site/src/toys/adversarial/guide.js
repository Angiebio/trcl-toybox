// guide.js · Toy 12.4's briefing for a learner's AI helper, served as /adversarial/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//   v0.2: GPT's and Gemini's reviews (reviews/adversarial-v1/): taps described as they really cycle; the gradient is an estimate of where the loss rises, not an oracle; visibility as an expectation, not a law; the reader as 32 hidden signals, not fixed sums; rows 1 and 2 capped at 4 squares so fooling can't mean redrawing; pushes and shown answers say they don't tick; 84 explained; the term's 2013 preprint.
// Practical: every number here is computed from the toy's own files (search.js, fool.js, world.js)
// or checked by tests/adversarial.test.js. GOAL, LEAD and BLURB are the page's own words.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { SURE } from "./fool.js";
import { EXAMPLES, GOODFELLOW_EPS, MAX_EPS, firstFool } from "./world.js";
import { fewest, triedBelow } from "./search.js";

export const GOAL = "change as few squares of a handwritten digit as you can until the digit reader from Toy 1.9 reads it wrong, then make it sure of the wrong answer (a share of 90% or more).";
export const LEAD = "A digit changed slightly and carefully so a network misreads it, while a person still sees the original, is called an adversarial example. You'll hunt for them by hand, a square at a time, then watch the gradient find one in a single step. Press Start, then tap a square.";
export const BLURB = "A few careful square changes and the digit reader is sure of the wrong answer. Hunt for the fewest by hand, then let the gradient push every square at once.";

/** The records for all twenty digits (about three seconds of searching, done once per build). */
let cache = null;
export function allRecords() {
  if (cache) return cache;
  const out = {};
  for (const e of EXAMPLES) {
    const r = fewest(e.counts, e.digit, { most: 4 });
    if (!r.wrong || !r.sure) throw new Error(`WIRING FAILURE: no record found for ${e.key} within 4 squares`);
    out[e.key] = { ...r, below: { wrong: triedBelow(r, r.wrong.size), sure: triedBelow(r, r.sure.size) } };
  }
  cache = out;
  return out;
}

export function adversarialGuide(code, records = allRecords()) {
  const entry = TOYS.find((t) => t.slug === "adversarial");
  if (!entry) throw new Error("WIRING FAILURE: no adversarial entry in registry.js");
  const toy = { ...entry, minutes: entry.minutes ?? 12, blurb: BLURB };
  const row = (e) => {
    const r = records[e.key];
    return `| ${e.key} | ${e.digit} | ${r.wrong.size} (reads ${r.wrong.example.guess}) | ${r.sure.size} (reads ${r.sure.example.guess}) | ${firstFool(e.counts, e.digit)} |`;
  };
  return {
    toy,
    code,
    goal: `Make Toy 1.9's digit reader misread real handwritten digits by changing as few of their 64 squares as possible (a tap sets a square to full ink, then blank, then back), and make it "sure" of a wrong answer (a wrong top share of ${Math.round(SURE * 100)}% or more). Then compare with the fast gradient sign method, which pushes every square a few levels. "Your turn": (1) fool the reader on any digit, changing 4 squares or fewer; (2) make it sure of a wrong answer, 4 squares or fewer (every digit can be made sure with 4); (3) on a digit whose record is 2 or more squares, fool it with exactly the record number of squares, without using "Show me the fewest".`,
    tutoring: [
      "Ask before telling. \"Where is the ink that makes this a 9 and not a 5?\" works better than naming the square.",
      "Don't give away the record squares for a digit. The page shows each digit's record size; finding which squares is the puzzle. Nudge toward the strokes that tell two digits apart (a 9's closed loop, a 1's single stroke, a 0's hole).",
      "Ticks count only after the learner's own taps, and the first two only with 4 changed squares or fewer. After \"Show me the fewest\" nothing ticks until they press Start over or pick another digit. Pushes don't tick anything.",
      "Keep the framing honest. On this 8-by-8 picture the changes are visible, unlike the near-invisible noise on high-resolution photos; ask the learner whether they fooled the reader or simply changed the digit. A share is a score, not a promise: 96% for the wrong digit means the reader's sums came out lopsided, not that it's right 96% of the time.",
      "The two rulers: the learner's game counts squares changed (each by up to 16 levels); the gradient push changes most squares (41 to 56 of the 64, on these digits) by a few levels each. Neither is 'smaller' in every sense.",
      "Use their words first: square (pixel, input feature), share (softmax output), push (perturbation), blame (gradient), fooled (misclassified), the record (the minimum number of changed inputs, an L0 distance).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Medicine has its own worries here (Finlayson et al. 2019), which the page mentions.",
    ],
    steps: STEPS,
    world: `The reader is Toy 1.9's, unchanged: 64 inputs (8×8 ink counts, 0 to 16, divided by 16), 32 ReLU neurons, 10 softmax outputs; trained on UCI optdigits' 3,823 training digits (30 writers), 96.8% right on the 1,797 test digits by 13 other writers. The twenty digits are real test-set digits, two of each (keys d0a, d0b, … d9b).

A move sets one square to 16 or to 0. The record is the fewest moves that make the reader's top guess wrong, and the fewest that make it wrong with a top share of at least ${SURE}; each was found by trying every smaller set of moves (search.js), every one failing. The push (fast gradient sign method) moves every square ε levels (1 to ${MAX_EPS}) in the direction of the gradient's sign, clipped to 0 and 16.

| Digit | Written | Fewest to fool | Fewest to make sure | Smallest push that fools (levels) |
|---|---|---|---|---|
${EXAMPLES.map(row).join("\n")}

At ${GOODFELLOW_EPS} levels (a quarter of the ink range, the size Goodfellow et al. used on MNIST) the push fools all twenty.`,
    glow: "There's no glowing kitten here: the digit is the stage. Changed squares wear an orange box; the keyboard's square has a green dashed box. The ten bars are the reader's shares (cut, not rounded, so 89.9% never shows as 90%); the bar label of the written digit is filled in purple, the top bar is orange. \"Show the change\" draws a small map: orange where ink was added, lilac where it was taken away.",
    science: [
      "Szegedy et al. (ICLR 2014) named adversarial examples: 'a certain hardly perceptible perturbation' that makes a network misclassify, found by optimization, and which often fools other networks too, though less on a network trained on a different subset (their table: 100% on the same net, 5.9% on one trained on the other half of MNIST at the same small size).",
      "Goodfellow, Shlens & Szegedy (ICLR 2015): the fast gradient sign method, η = ε sign(∇ₓJ(θ, x, y)), one linearized step under a cap on the largest change to any input (L∞), not a search for the smallest change. Panda 57.7% → 'gibbon' 99.3% at ε = .007 on GoogLeNet. On MNIST at ε = .25: a shallow softmax classifier wrong 99.9% of the time at 79.3% average confidence; a maxout network wrong 89.4% at 97.6%. Their explanation: near-linear models add many tiny input changes into one large output change (it grows with the number of inputs).",
      "Few-pixel attacks: Papernot et al. (EuroS&P 2016) changed on average 32 of 784 MNIST pixels (97.10% success, targeted); in their human study, below 14.29% distortion people still recognized and classified the digits almost as well as unaltered ones. Su et al. (2019): one pixel fooled 67.97% of Kaggle CIFAR-10 test images (32×32) but 16.04% of 105 ImageNet images. Carlini & Wagner (2017) define L0 (pixels changed), L2 and L∞; 'No distance metric is a perfect measure of human perceptual similarity'.",
      "Earlier history: spam filters vs spammers (Dalvi et al., KDD 2004; Lowd & Meek 2005, 'vi@gra'); Biggio et al. (ECML PKDD 2013) attacked a linear SVM on MNIST and neural networks on PDF malware with gradients, before Szegedy et al.; Biggio & Roli (2018) call 2013–14 a 'parallel discovery'.",
      "Not just deep networks: linear models, SVMs and naive Bayes filters are all fooled (Goodfellow et al. 2015; Biggio et al. 2013; Dalvi et al. 2004).",
      "Physical world: printed adversarial photos still fool a classifier through a phone camera (Kurakin et al. 2017); stickers on a stop sign fooled road-sign classifiers the authors trained themselves, with full access to the model and hand-cropped frames (Eykholt et al. 2018). Medicine: Finlayson et al. (Science 2019) on images and billing codes.",
      "Defenses: training on attacks helps (Madry et al. 2018) and can cost clean accuracy (Tsipras et al. 2019); many published defenses were broken soon after (Athalye et al. 2018).",
      "What carries over to this 8×8 toy and what doesn't: the reader is sure and wrong, and the gradient knows where to push; but with 64 inputs, not ~150,000, the changes are big enough to see. That last point follows Goodfellow et al.'s reasoning; this toy doesn't measure it, and it doesn't test transfer to a second reader.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.4 Adversarial Deep Learning, p. 463; §12.5 GANs, p. 467).",
      "Szegedy et al., 'Intriguing properties of neural networks', ICLR 2014, arXiv:1312.6199.",
      "Goodfellow, Shlens & Szegedy, 'Explaining and harnessing adversarial examples', ICLR 2015, arXiv:1412.6572.",
      "Papernot et al., 'The limitations of deep learning in adversarial settings', IEEE EuroS&P 2016, doi:10.1109/EuroSP.2016.36.",
      "Su, Vargas & Sakurai, 'One pixel attack for fooling deep neural networks', IEEE TEC 2019, doi:10.1109/TEVC.2019.2890858.",
      "Carlini & Wagner, 'Towards evaluating the robustness of neural networks', IEEE S&P 2017, doi:10.1109/SP.2017.49.",
      "Dalvi et al., 'Adversarial classification', KDD 2004, doi:10.1145/1014052.1014066; Lowd & Meek, 'Good word attacks on statistical spam filters', CEAS 2005.",
      "Biggio et al., 'Evasion attacks against machine learning at test time', ECML PKDD 2013, doi:10.1007/978-3-642-40994-3_25; Biggio & Roli, 'Wild patterns', Pattern Recognition 2018, doi:10.1016/j.patcog.2018.07.023.",
      "Finlayson et al., 'Adversarial attacks on medical machine learning', Science 363 (2019), doi:10.1126/science.aaw4399.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.4-facts.md",
    ],
  };
}
