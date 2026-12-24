// guide.js · Toy 7.2's briefing for a learner's AI helper, served as /rbm/agents.md.
// v0.1 · 24DEC2026 · Flame Johnson
// Practical: the goal and the tour come from the page's own files; every number comes from
// claims.js or world.js, worked out from the toy's code with fixed seeds, the same as the page.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HIDDEN, TURNS, LOOKS, COUNTS, NEW_MIN, COPY_MAX, GOAL, BATCH, RATE } from "./world.js";
import { dreamTally, unstudied, allDigits, parameters } from "./claims.js";

// Until registry.js lists this toy's minutes, the guide says them itself (the registry wins once it does).
const MINUTES = 15;

export function rbmGuide(code) {
  const entry = TOYS.find((t) => t.slug === "rbm");
  const toy = { ...entry, minutes: entry.minutes ?? MINUTES };
  const t3 = dreamTally(7, 3), t30 = dreamTally(7, 30), pre = unstudied(7, 30), all = allDigits();
  return {
    toy,
    code,
    goal: `Teach Siggy (a cartoon black kitten) some handwritten digits, then catch her dreaming new ones. Her dreaming machine is a small restricted Boltzmann machine: 256 picture squares (16 by 16, ink or paper) and ${HIDDEN} hidden units. The learner picks a digit and a pile of real handwritten examples (${COUNTS.join(", ")} lessons), presses Study (contrastive divergence, CD-1), then Dream. The challenge: catch ${GOAL} different dreams of one digit that nobody wrote: each new (${NEW_MIN} or more squares different from every lesson), each ${NEW_MIN} or more squares different from the others caught, and each read as that digit by Toy 1.9's digit reader.`,
    tutoring: [
      "Ask before telling. \"Do you think she'll dream something new from just 3 lessons?\" works better than the answer.",
      `The big finding is theirs to make. Before studying, every dream is one blurry average (for 30 sevens: ${pre.new} of ${pre.dreams} dreams "new", but ${pre.different} different picture). With 3 lessons her dreams are copies (${t3.copy} of ${t3.dreams} for the 7s). With 30, none were copies and one study's 20 dreams held ${t30.firstDifferent} different new 7s.`,
      `If a slot doesn't fill: was the pile studied after it was chosen? Is the dream new, read as the digit, and 8+ squares from the dreams already caught? A pile of 30 or 100 works for every digit (between ${all.minDifferentMany} and ${Math.max(...all.many.map((t) => t.firstDifferent))} different new dreams in 20); 3 lessons never gives more than ${all.maxDifferentFew}.`,
      "Randomness is seeded: a dream number replays the same dream on the same machine (Dream it again). Study again uses a new study number, so a new machine.",
      "Use their words: picture squares, hidden units, links, dream and compare, dreaming; the textbook words are visible units, hidden units, weights, contrastive divergence, Gibbs sampling.",
      "\"Dreaming\" is the toy's metaphor for running the machine with no picture to look at; links to real sleep are speculative.",
    ],
    steps: STEPS,
    world: `Lessons: real 16 by 16 black-and-white handwritten digits by the 30 training writers of the UCI Optical Recognition of Handwritten Digits set, the first 100 of each digit. A Study is ${LOOKS} looks in all (rounds through the shuffled pile, ${BATCH} lessons at a time, learning rate ${RATE}), whatever the pile size. A dream is ${TURNS} turns of alternating sampling from static; the last picture is rounded at 0.5 and judged: within ${COPY_MAX} squares of a lesson is a copy, ${NEW_MIN} or more from every lesson is new, in between is nearly a copy.

Controls: Study (Study again), Dream, Dream it again; Lessons (digit 0 to 9, pile of ${COUNTS.join(" / ")}); tap a lesson in the pile to see its hidden units and to use it in Dream and compare (Show me one); the tiles of each hidden unit's links; the gallery of the last eight dreams.`,
    glow: "The dream canvas shows each square's chance of ink (darker is likelier); dreams are judged with chances over a half counted as ink, and the gallery shows them that way, labelled with their pile size. Hidden-unit lights glow with each unit's chance of switching on for the picked lesson. Tiles use one fixed colour scale (full colour at a link of ±0.6), so the unstudied machine's tiny links look nearly blank. The three slots under the pictures hold the caught dreams of the current digit.",
    science: [
      `The machine: v (256 squares, 0/1) and h (${HIDDEN} units, 0/1), links W, biases b and c, energy E(v,h) = −Σ b_i v_i − Σ c_j h_j − Σ v_i W_ij h_j, probability ∝ e^−E (the Boltzmann distribution). P(h_j = 1 | v) = σ(c_j + Σ_i v_i W_ij); P(v_i = 1 | h) = σ(b_i + Σ_j h_j W_ij). ${parameters().toLocaleString("en-US")} numbers.`,
      "CD-1: Δw_ij = rate × Σ over the batch of (v_i p_j on the lesson − v′_i p′_j one quick step later), where p are hidden on-chances and v′ the redrawn ink chances; biases likewise. The hidden units are sampled (dice) to drive the redraw; everything else uses chances (Hinton's practical guide). The same rate (0.01) per picture looked at, whatever the pile size.",
      "Caveats in the sources' words: CD works well \"even though it is only crudely approximating\" the likelihood gradient (Hinton 2010); biased but \"typically very small\" (Carreira-Perpiñán & Hinton 2005); CD-1 \"is not the gradient of any function\" (Sutskever & Tieleman 2010); reconstruction error: \"Use it but don't trust it\" (Hinton 2010).",
      "History: Smolensky (1986) named the two-layer machine \"harmonium\"; Freund & Haussler (1992) studied it; Hinton (2002) called it a restricted Boltzmann machine and gave CD. RBMs helped start deep learning around 2006; that pretraining has since been replaced by other methods.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§7.3 Boltzmann machine, §7.4 RBMs, §7.4.2 contrastive divergence).",
      "Smolensky 1986, PDP vol. 1 ch. 6, pp. 194–281.",
      "Hinton 2002, Neural Computation 14(8):1771–1800, doi:10.1162/089976602760128018; Hinton 2010, UTML TR 2010-003.",
      "Carreira-Perpiñán & Hinton 2005, PMLR R5:33–40; Sutskever & Tieleman 2010, PMLR 9:789–795.",
      "UCI Optical Recognition of Handwritten Digits, doi:10.24432/C50P49 (CC BY 4.0).",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-7.1-7.2-5.8-facts.md",
    ],
  };
}
