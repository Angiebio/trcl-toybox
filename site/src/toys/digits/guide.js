// guide.js · Toy 1.9's briefing for a learner's AI helper, served as /digits/agents.md.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: a digit is always picked; shares and calibration said as the page says them)
// Practical: every number here is read from reader-facts.json (written by tools/train-digits.py
// from the weights the browser runs) and checked by tests/digits.test.js, so the guide can't
// drift from the toy.
// Philosophical: a helper that knows the reader's real accuracy, its real blind spots and where
// the data came from can be honest with a learner whose drawing was misread.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { FACTS, MISTAKES_GOAL, MIN_INK, pct } from "./world.js";
import { PEN } from "./eye.js";

export function digitsGuide(code) {
  const entry = TOYS.find((t) => t.slug === "digits");
  // The registry has no play time for this toy yet; the guide's header needs one.
  const toy = { ...entry, minutes: entry.minutes ?? 12 };
  const F = FACTS;
  const top = F.mistakes.slice(0, 3).map((m) => `${m.drawn} read as ${m.read} (${m.n})`).join(", ");
  return {
    toy,
    code,
    goal: "Draw each digit, 0 to 9, on a 32-by-32 drawing pad so that a tiny neural network (\"the reader\") reads it as the digit the learner picked. A tracker under the pad counts \"n of 10\". A bonus challenge asks them to catch the reader out: pin three drawings of a digit that the reader reads as a different one.",
    tutoring: [
      "Ask before telling. \"What do you think the reader sees when you draw that small?\" works better than an answer.",
      "When a digit won't read right, point them at the 8-by-8 \"what it sees\" grid and the shares, not at a recipe. Good nudges: draw bigger, fill the box top to bottom, keep \"Size and center\" on, close or open loops, try the digit the way they'd write it on a form.",
      "The reader learned from 30 people's handwriting on paper forms (a dataset made at Boğaziçi University, Istanbul; files dated 1995; who the writers were isn't stated). A learner's finger-drawn digits are unlike those, so some misreadings are the reader's limit, not the learner's mistake. Say so kindly.",
      `The shares are softmax outputs: positive, adding to 100%, so they have the form of probabilities (the reader's estimates). Whether they can be trusted as chances is calibration, which has to be measured; it was measured on the strangers' digits, not on drawings. There's no \"none of these\" answer, so a drawing of a cat still gets all 100% shared out among the digits. Toy 1.1's line fits: a score, not a promise.`,
      "Ten ticks after many retries measures how well the learner adapted to the reader; to measure the reader on their handwriting, suggest drawing each digit once and counting first guesses.",
      "Strangers' example digits (the buttons) don't earn ticks: a tick needs the learner's own drawing. Don't suggest loading an example to finish the challenge.",
      "Use their words. The toy says squares, shares, hidden neurons, pulls; the textbook words are input features, softmax outputs, hidden units, weights. Bring in the textbook words when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `The pad is 32 by 32 squares with a fat pen (radius ${PEN.radius} squares). What the reader gets: the ink in each 4-by-4 block of the picture it counts from, an 8-by-8 grid of whole numbers 0 to 16, divided by 16 to make its 64 inputs. With sizing on, the picture counted is a tidied copy (shown in Fig. 1 beside its counts); with sizing off, or with a stranger's example on the pad, it's the pad itself, and the pad then shows its 4-by-4 blocks as darker lines. With \"Size and center\" on (the default), the drawing is first redrawn with the same pen at one standard height, stretched to fill a box 32 tall and up to 20 wide (sideways stretch capped at twice the vertical), centered in 32 by 32, and its strokes thinned or thickened to the training data's range of ink, a small version of what NIST's form software did to the training digits. Off, the drawing goes in as it sits.

The reader: 64 inputs (counts divided by 16) -> 32 hidden ReLU neurons -> 10 scores -> softmax shares. ${F.model.parameters.toLocaleString("en-US")} learned numbers. Trained on ${F.train.digits.toLocaleString("en-US")} digits by ${F.train.writers} writers (UCI optdigits.tra), with its settings chosen from those alone; tested on ${F.test.digits.toLocaleString("en-US")} digits by other writers it never saw (optdigits.tes, the same file scikit-learn ships as load_digits): ${F.test.right.toLocaleString("en-US")} right, ${pct(F.test.right, F.test.digits)}%. A copy trained on part of the training writers read ${pct(F.writerCheck.sameWriters.right, F.writerCheck.sameWriters.digits)}% of those same writers' other digits but ${pct(F.writerCheck.newWriters.right, F.writerCheck.newWriters.digits)}% of strangers'. A straight-line reader (softmax regression, no hidden layer) read ${pct(F.straightLine.right, F.straightLine.digits)}% of strangers' digits.

Its most common mistakes on strangers' digits: ${top}. One hidden neuron is dead (it can never light up for any drawing).

A digit is always picked under the pad (the first one without a tick, until the learner taps another). A reading counts toward the challenge when a stroke ends or the sizing switch is flipped, the pad holds the learner's own strokes with no example underneath, it has at least ${MIN_INK} squares' worth of ink, and the reader's top share is the picked digit. Mistakes are pinned with a button in the challenge and free play (own drawing, top guess different from the picked digit); the bonus goal is ${MISTAKES_GOAL}.`,
    glow: "The pad shows the drawing; the dashed green box on it is what gets stretched when sizing is on. The small 8-by-8 grid beside the pad and Fig. 1 show the 64 counts (darker = more ink; Fig. 1 writes the numbers). Fig. 2 shows the sized 32-by-32 drawing the counts come from. The bars are the ten shares. In Fig. 3, each of 32 tiles shows one hidden neuron's 64 weights as an 8-by-8 picture (orange: ink there pulls the neuron up; lilac: holds it back), and a tile glows when that neuron's total is above zero.",
    science: [
      "h = max(0, W x + b); s = V h + c; shares = softmax(s). W is 32x64, V is 10x32.",
      `Held-out accuracy on new writers: ${pct(F.test.right, F.test.digits)}% (${F.test.right}/${F.test.digits}). When its top share was 90% or more (${F.sure.n} digits) it was right ${pct(F.sure.right, F.sure.n)}% of the time; that says nothing about drawings unlike the forms.`,
      "Data: UCI \"Optical Recognition of Handwritten Digits\" (Alpaydin & Kaynak 1998, doi:10.24432/C50P49, CC BY 4.0): 5,620 digits, 32x32 bitmaps counted in 4x4 blocks to 8x8 integers 0..16. The documentation says 43 writers (30 train, 13 test); the authors' paper says 44 (30 and 14). Who they were isn't stated.",
      "This is not MNIST. MNIST (Aggarwal 2nd ed. §1.7.1): 60,000 + 10,000 digits, scaled into 20x20 inside 28x28 gray frames, made at AT&T Bell Labs in 1994 by LeCun, Cortes and Burges from NIST digits by Census Bureau field workers and Bethesda high-school students.",
      "NIST's normalizer (NISTIR 5469): ink box stretched to exactly 20x32, aspect not preserved, centered in 32x32; strokes eroded or dilated; slant removed by shearing. The toy's sizing does a version of the first three, caps sideways stretch at twice the vertical, and doesn't shear.",
      "Softmax shares are estimated class probabilities in form; calibration (does 90% mean right 90% of the time?) has to be measured. With no \"none of these\" class, non-digits still get high shares (Hendrycks & Gimpel 2017 found a 91% average top share on noise for an MNIST network).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.7.1 MNIST, §1.3.2 softmax, §1.4 multilayer networks, §5.3 generalization).",
      "Alpaydin & Kaynak, Optical Recognition of Handwritten Digits [dataset], UCI 1998, doi:10.24432/C50P49; Cascading classifiers, Kybernetika 34(4):369-374, 1998, hdl:10338.dmlcz/135217.",
      "Garris et al., NIST Form-Based Handprint Recognition System, NISTIR 5469, 1994, doi:10.6028/NIST.IR.5469.",
      "LeCun, Bottou, Bengio & Haffner 1998, doi:10.1109/5.726791; Bottou et al., ICPR 1994, doi:10.1109/ICPR.1994.576879.",
      "Wilkinson et al., The First Census OCR System Conference, NISTIR 4912, 1992, doi:10.6028/NIST.IR.4912.",
      "Yadav & Bottou, Cold Case: The Lost MNIST Digits, NeurIPS 2019, arXiv:1905.10498. Hendrycks & Gimpel, ICLR 2017, arXiv:1610.02136.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.9-facts.md ; the training script: https://github.com/Angiebio/trcl-toybox/blob/main/tools/train-digits.py",
    ],
  };
}
