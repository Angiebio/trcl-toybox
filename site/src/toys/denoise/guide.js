// guide.js · Toy 5.8's briefing for a learner's AI helper, served as /denoise/agents.md.
// v0.1.1 · 24DEC2026 · Flame Johnson (v0.1.1: American spelling, "honor")
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: the goal and the tour come from the page's own files; every number comes from
// cleaner-facts.json (written by tools/train-denoise.py from the weights the browser runs).

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { FACTS, CLOSER } from "./world.js";

// Until registry.js lists this toy's minutes, the guide says them itself (the registry wins once it does).
const MINUTES = 12;
const pct = (right, all) => (Math.round((1000 * right) / all) / 10).toFixed(1);

export function denoiseGuide(code) {
  const entry = TOYS.find((t) => t.slug === "denoise");
  const toy = { ...entry, minutes: entry.minutes ?? MINUTES };
  const F = FACTS, m = F.smudges.mix, r = F.smudges.rubout;
  return {
    toy,
    code,
    goal: `Smudge a handwritten digit and see if the cleaner can get it back. The cleaner is a denoising autoencoder (256 squares, 16 by 16, squeezed into ${F.model.hidden} hidden units and rebuilt through the same links) trained on smudged digits to give back the clean ones. The cleaner only draws; a separate classifier, Toy 1.9's digit reader, guesses which digit each picture shows, and it can be wrong. The cleaner never saw digit labels. The challenge: rescue a digit (the reader misreads your smudged picture but reads the cleaned one right), tip it into another digit (the reader reads the cleaned picture as a different digit than the stranger wrote), and make a doodle more digit-like by the toy's ruler (on an empty pad, the cleaned picture is at least ${CLOSER} squares closer to one of 1,000 real training digits than the drawing; whether the drawing \"isn't a digit\" is on the learner's honor).`,
    tutoring: [
      "Ask before telling. \"What do you think it will do with a stroke right across the middle?\" works better than an explanation.",
      "Hints if stuck: in the challenge step a stranger's 2 is on the pad: rubbing out its bottom stroke is a rescue (the reader loses the 2, the cleaner puts the base back). For tipping, press the 5 button once (the first 5) and draw a line down its right side.",
      `The honest numbers (13 writers who gave the cleaner no lessons; an earlier prototype was checked once on these digits during development): with a mix of smudges on ${F.test.digits.toLocaleString("en-US")} digits, the reader read ${pct(m.readSmudged, m.digits)}% of smudged digits right and ${pct(m.readCleaned, m.digits)}% of cleaned ones. With rub-outs, more squares differ from the original after cleaning (${r.offSmudged.toFixed(1)} to ${r.offCleaned.toFixed(1)}) though far more are read right (${pct(r.readSmudged, r.digits)}% to ${pct(r.readCleaned, r.digits)}%): it redraws a tidy digit rather than restoring the original.`,
      "The twin (\"never shown a smudge\") is the same network trained to copy; on the mixed-smudge test its pictures were about as readable as the smudged ones. Which marks survive is worth checking on the bench.",
      "Use their words: smudge, squeeze, rebuild, cleaner, twin; the textbook words are corruption, encoder, decoder, denoising autoencoder, ordinary autoencoder, data manifold.",
    ],
    steps: STEPS,
    world: `Pictures are 16 by 16 squares of gray (0 paper to 1 ink). Strangers' digits: two of each digit by the 13 writers the cleaner never saw (UCI optdigits test set, shrunk from 32 by 32). Tools: Pen, Eraser, Specks (15% of squares set to paper or ink), Rub out (two eraser strokes), Scribble (two pen strokes), Undo, Original (the stranger's digit unsmudged), Empty pad, Clean again (put the cleaned picture back on the pad). Panels: strangers' digits, the 64 hidden units' links (lit when on), what it changed (cleaned minus yours), which cleaner, and the closest of 1,000 real training digits to the cleaned picture. Under the pictures: what Toy 1.9's digit reader reads for yours and the cleaned one, and squares wrong from the original or distance to the closest real digit.`,
    glow: "A hidden-unit tile glows when that unit is on (its total above zero) for the current picture. In the difference map, orange is ink the cleaner added and lilac ink it took away.",
    science: [
      `h = ReLU(W x̃ + b1), y = σ(Wᵀ h + b2), W of ${F.model.hidden} × 256 (tied weights), ${F.model.parameters.toLocaleString("en-US")} numbers, trained by cross-entropy between y and the clean digit x, with x̃ a fresh smudge of x every round (${F.model.epochs} rounds, Adam). Hidden size chosen on a validation slice of the training writers (32, 64, 128 tried).`,
      `Held-out (1,797 digits, 13 writers): the unsmudged digits are read right ${pct(m.readClean, m.digits)}% of the time; the cleaner changes about ${F.test.cleanOff.toFixed(0)} squares of an unsmudged digit on average.`,
      "Vincent et al. (2008) used masking noise (a fixed number of inputs set to 0) and the manifold picture: corrupted points lie farther from where data live, and the DAE learns to project them back (an idealized picture; the cleaner stores no digits and does no lookup). Alain & Bengio (2014): for an idealized denoiser with tiny Gaussian noise and squared error, r(x) − x points locally toward higher data density; far from the training data there are no promises. This cleaner uses other noises and cross-entropy, so the toy measures instead: six doodles each end 10+ squares closer to a real digit.",
      "History: LeCun (1987) and Gallinari, LeCun, Thiria & Fogelman-Soulié (1987) trained backprop networks to fix corrupted binary patterns as an associative memory, like Hopfield networks; Vincent et al. (2008) named the denoising autoencoder and used denoising to learn features.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.10.2 de-noising autoencoders; §3.4 autoencoders).",
      "Vincent, Larochelle, Bengio & Manzagol 2008, ICML, doi:10.1145/1390156.1390294; Vincent et al. 2010, JMLR 11:3371–3408.",
      "Alain & Bengio 2014, JMLR 15:3743–3773.",
      "UCI Optical Recognition of Handwritten Digits, doi:10.24432/C50P49 (CC BY 4.0).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-7.1-7.2-5.8-facts.md",
    ],
  };
}
