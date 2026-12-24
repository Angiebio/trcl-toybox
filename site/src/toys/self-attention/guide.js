// guide.js · Toy 12.2's briefing for a learner's AI helper (served as /self-attention/agents.md), and
// the numbers the page states, computed from the toy's own code.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder; fact desk: research/toy-3.5-12.1-12.2-facts.md)
//
// Practical: facts() tries every setting of the dials (with and without places, with and without
// dividing), replays the √d box over 200 random draws per length, and reads the rows Siggy
// describes at each step's preset. The page throws at build time if any of it drifts.
// Philosophical: "impossible without places" is a strong word, so it rests on two legs: the swap
// argument on the page, and an exhaustive check of every dial setting here.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { MEANING, SENTENCES, DIALS, START_DIALS, JOBS, DIMS, KEYS, run, doesJob, jobsNow, spread } from "./world.js";

export const GOAL = "set the dials so each word gives at least half its attention to the word just before it, then to the word just after it (where there is one), then both at once with two heads, in \u201cSiggy chased the mouse\u201d and its flip.";
export const DRAWS = 200;

const grid = (r) => { const o = []; for (let v = r.min; v <= r.max + 1e-9; v += r.step) o.push(+v.toFixed(2)); return o; };

export function facts() {
  const settings = [];
  for (const meaning of grid(DIALS.meaning)) for (const place of grid(DIALS.place)) for (const turn of grid(DIALS.turn)) settings.push({ meaning, place, turn });
  const count = {};
  for (const places of [false, true]) for (const scaled of [false, true]) {
    let back = 0, ahead = 0;
    for (const d of settings) { if (doesJob(d, -1, { places, scaled })) back++; if (doesJob(d, 1, { places, scaled })) ahead++; }
    count[`${places ? "places" : "noPlaces"}${scaled ? "Scaled" : "Raw"}`] = { back, ahead };
  }
  // the rows Siggy describes at the presets
  const pre = (key, dials, places) => run(key, { dials: [dials], places, scaled: true }).heads[0].rows.map((r) => r.shares);
  const content = pre("a", START_DIALS, false);
  const flipped = pre("b", START_DIALS, false);
  const selfPlaces = pre("a", { meaning: 0, place: 4, turn: 0 }, true);
  // √d: medians over many draws
  const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  const sq = {};
  for (const d of DIMS) for (const scaled of [false, true]) {
    const runs = Array.from({ length: DRAWS }, (_, n) => spread(d, n + 1, scaled));
    sq[`${d}${scaled ? "s" : "r"}`] = { top: med(runs.map((r) => r.shares[r.top])), rms: med(runs.map((r) => r.rms)), slope: med(runs.map((r) => r.slope)) };
  }
  return { settings: settings.length, count, content, flipped, selfPlaces, sq, startJobs: [...jobsNow({ dials: [START_DIALS], places: false, scaled: true }), ...jobsNow({ dials: [START_DIALS, START_DIALS], places: true, scaled: true })] };
}

export function selfAttentionGuide(code) {
  const entry = TOYS.find((t) => t.slug === "self-attention");
  if (!entry) throw new Error("WIRING FAILURE: no self-attention entry in registry.js");
  const toy = { minutes: 15, ...entry }; // the registry's minutes win once it has them
  const f = facts();
  return {
    toy,
    code,
    goal: `${GOAL[0].toUpperCase()}${GOAL.slice(1)} Each head has three dials (meaning, place, turn); places (clock hands) can be switched on; scores are divided by √4 = 2 unless switched off. Jobs: ${JOBS.map((j) => `${j.name} (${j.want})`).join("; ")}.`,
    tutoring: [
      "Ask before telling: \"what would a word need to know to find the word before it? does its meaning tell it that?\"",
      `Don't hand over dial settings unless they ask outright. Without places no setting can do either job: the flipped sentence has the same words, so "chased" has the same row in both, and it can't give 0.50 to "Siggy" (before it in one sentence) and to "mouse" (before it in the other). We also tried all ${f.settings} dial settings: none works without places. With places, ${f.count.placesScaled.back} settings look back and ${f.count.placesScaled.ahead} look ahead (dividing on); the turn has to point the right way and the place dial has to be high enough.`,
      "Jobs are judged on both sentences at once, on the shares as printed (two decimals, rounded to total exactly 1.00), for every word that has a word before (or after) it. They count only in the tour's last step or free play, and stay ticked.",
      "Keep the claims modest: the meanings are hand-made, the recipes are three dials rather than learned matrices, the heads have no output mixing (no W_O), and there's one layer. Real transformers learn all of these from data, with far more numbers.",
      "On √d: Vaswani et al. wrote that they \"suspect\" large dot products push softmax into regions with extremely small gradients, and gave a variance argument assuming independent components with mean 0 and variance 1. It's a stated reason plus a back-of-envelope argument, not a proof. Dividing by √d is the same as using a softmax temperature of √d (Toy 1.5).",
      "Without positional information, (unmasked) self-attention is permutation-equivariant: reorder the words and each word's output is the same, just reordered (Yun et al. 2020; Lee et al. 2019). Causal (left-to-right) models can recover some order without explicit positions (Haviv et al. 2022).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.",
    ],
    steps: STEPS,
    world: `Sentences: "${SENTENCES[0].words.join(" ")}" and its flip "${SENTENCES[1].words.join(" ")}". Meanings (two hand-made numbers each): ${Object.entries(MEANING).map(([w, v]) => `${w} (${v.join(", ")})`).join(", ")}. Each word's four numbers are its meaning and, when places are on, its clock hand: word 1 at 12 o'clock, 2 at 2, 3 at 4, 4 at 6 (a tick is 60°; the hand is (sin, cos) of 60° × position). Query recipe per head: meaning × the meaning part, and place × the clock hand turned by "turn" ticks; keys are the four numbers; values are the meaning. Dials: meaning ${DIALS.meaning.min} to ${DIALS.meaning.max} in ${DIALS.meaning.step}s, place ${DIALS.place.min} to ${DIALS.place.max} in ${DIALS.place.step}s, turn ${DIALS.turn.min} to ${DIALS.turn.max}. Every step starts with places off, dividing on, both heads at meaning 1, place 0, turn 0, and no step's preset does a job. The √d box opens at d = 32. The √d box draws one query and ${KEYS} keys of d random numbers (mean 0, spread 1) for d in ${DIMS.join(", ")}, starting on draw no. 26 (a typical one at d = 512; New random draw shows the spread); over ${DRAWS} draws at d = 512, the median top share is ${f.sq["512r"].top.toFixed(3)} without dividing and ${f.sq["512s"].top.toFixed(2)} with it; the median typical score size is ${f.sq["512r"].rms.toFixed(1)} (√512 ≈ 22.6) without dividing and ${f.sq["512s"].rms.toFixed(2)} with.`,
    glow: "Each grid is one head: a row per looking word, a column per word looked at, shaded by share (the share printed in each cell). The sentence chips show the picked word's row for head 1. Clock faces under the words show their places when places are on. The √d box shows six random scores as bars from zero and their shares.",
    science: [
      "Attention(Q, K, V) = softmax(QKᵀ/√d_k) V (Vaswani et al. 2017, §3.2.1). Self-attention: queries, keys and values all come from the same words, through learned matrices W_Q, W_K, W_V.",
      "Why √d_k: \"We suspect that for large values of d_k, the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients.\" Footnote 4: with independent components of mean 0 and variance 1, q · k has mean 0 and variance d_k. They also note additive attention outperformed unscaled dot-product attention for larger d_k (Britz et al. 2017).",
      "Positions: \"Since our model contains no recurrence and no convolution, in order for the model to make use of the order of the sequence, we must inject some information about the relative or absolute position of the tokens.\" Sinusoidal encodings at many frequencies were added to the embeddings; learned positions gave \"nearly identical results\". This toy's clock hand is a single sine/cosine pair, kept in its own two numbers.",
      "Multi-head: \"Multi-head attention allows the model to jointly attend to information from different representation subspaces at different positions.\" The base transformer used 8 heads of 64 numbers each, outputs concatenated and projected by W_O; in their ablation one head was 0.9 BLEU worse than the best setting, and too many heads also hurt.",
      "Scale: transformer base about 65 million parameters (6 layers, d_model 512); BERT-base 12 layers, hidden size 768, 12 heads, 110M parameters; GPT-3 175 billion parameters, 96 layers, d_model 12,288, 96 heads of 128. This toy: 4 numbers per word, 2 heads, 1 layer.",
      "Attention weights as explanations are debated (Jain & Wallace 2019; Wiegreffe & Pinter 2019, both on RNN models). Vaswani et al. wrote that self-attention \"could yield more interpretable models\".",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.2.5 Transformer Networks; §12.2.5.2 The Self-Attention Module; §12.2.5.3 Incorporating Positional Information; §12.2.5.5 Multihead Attention).",
      "Vaswani et al., Attention Is All You Need, NIPS 30 (2017), https://papers.nips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf (arXiv:1706.03762).",
      "Yun, Bhojanapalli, Rawat, Reddi & Kumar, Are Transformers universal approximators of sequence-to-sequence functions?, ICLR 2020, arXiv:1912.10077; Lee et al., Set Transformer, ICML 2019, arXiv:1810.00825; Haviv et al., Transformer Language Models without Positional Encodings Still Learn Positional Information, Findings of EMNLP 2022, arXiv:2203.16634.",
      "Devlin, Chang, Lee & Toutanova, BERT, NAACL 2019, https://aclanthology.org/N19-1423/; Brown et al., Language Models are Few-Shot Learners, arXiv:2005.14165.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.5-12.1-12.2-facts.md",
    ],
  };
}
