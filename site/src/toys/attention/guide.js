// guide.js · Toy 12.1's briefing for a learner's AI helper, served as /attention/agents.md, and the
// numbers the page states.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder; fact desk: research/toy-3.5-12.1-12.2-facts.md)
// Practical: everything here is read from the toy's own files or computed by attention.js, and
// checked by tests/attention.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { WORDS, ENDINGS, RANGE, START_QUERY, TARGETS, look, shown, hits } from "./world.js";

export const GOAL = "aim an arrow so the word \u201cit\u201d pays attention to the mouse in one sentence, to Siggy in another, and to both in a third.";

/** How many query settings (on the slider grid) meet each target: the page and the tests use these. */
export function facts() {
  const g = [];
  for (let v = Math.round(RANGE.min / RANGE.step); v <= Math.round(RANGE.max / RANGE.step); v++) g.push(+(v * RANGE.step).toFixed(1));
  const count = {};
  for (const t of TARGETS) { let n = 0; for (const x of g) for (const y of g) if (hits(t.key, [x, y])) n++; count[t.key] = n; }
  const start = Object.fromEntries(ENDINGS.map((e) => [e.key, hits(e.key, START_QUERY)]));
  const s0 = look("squeaked", START_QUERY);
  return { settings: g.length ** 2, count, start, startShares: shown(s0.shares), startTop: s0.words[s0.shares.indexOf(Math.max(...s0.shares))] };
}

export function attentionGuide(code) {
  const entry = TOYS.find((t) => t.slug === "attention");
  if (!entry) throw new Error("WIRING FAILURE: no attention entry in registry.js");
  const toy = { minutes: 10, ...entry }; // the registry's minutes win once it has them
  const f = facts();
  return {
    toy,
    code,
    goal: `${GOAL[0].toUpperCase()}${GOAL.slice(1)} The sentence is "Siggy chased the mouse because it …" with three endings: "squeaked", "was hungry" and "was fast". The learner drags (or uses two sliders to set) the query of the word "it"; every word has a fixed key and value. Targets: ${TARGETS.map((t) => `${t.name} (${t.want})`).join("; ")}.`,
    tutoring: [
      "Ask before telling: \"which key is your query pointing closest to? what happens to the scores if you make the query longer?\"",
      `Don't hand over a query for a target unless they ask outright. Many settings work for squeaked (${f.count.squeaked} of ${f.settings} slider settings) and hungry (${f.count.hungry}); the split for fast is narrow (${f.count.fast}), because Siggy's and the mouse's keys are mirror images, so the query has to point almost straight between them and be the right length.`,
      "Targets are judged on the shares as printed: two decimals, largest-remainder rounded so they add up to exactly 1.00. A target counts only in the tour's last step or free play, from the learner's own aiming, and stays ticked. Each ending keeps its own query.",
      "Keep the claims modest. The keys, values and queries here are hand-made; in a real network they're computed from the words by learned weights (Toy 12.2). Attention weights show where a layer mixed information from; whether they explain a model's decision is debated (Jain & Wallace 2019; Wiegreffe & Pinter 2019).",
      "History: Bahdanau, Cho and Bengio (arXiv Sept 2014, ICLR 2015) introduced attention to neural machine translation. Their score was a small learned network (additive attention), not the plain dot product used here; Luong, Pham and Manning (2015) compared dot, general and concat scores. Don't say attention was invented in 2017.",
      "Shares come from Toy 1.5's softmax. Doubling the query doubles every score (positive ones rise, negative ones fall), which is exactly halving the softmax temperature. Direction and length both matter: keys have different lengths. Equal shares can print 0.01 apart because printed shares are rounded to total exactly 1.00.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.",
    ],
    steps: STEPS,
    world: `Words and their (key; value), hand-made on a 0.1 grid: ${Object.entries(WORDS).map(([w, v]) => `${w} (${v.key.join(", ")}; ${v.value.join(", ")})`).join(", ")}. The looking word is "it". Its query runs from ${RANGE.min} to ${RANGE.max} each way in steps of ${RANGE.step}, and starts at (${START_QUERY.join(", ")}) in every ending, which in "squeaked" gives shares ${f.startShares.map((v) => v.toFixed(2)).join(", ")} (most to "${f.startTop}"), meeting no target. Scores are dot products (no dividing); shares are softmax at temperature 1; the mix is the share-weighted average of the values.`,
    glow: "The sentence shows a bar under every word, as tall as \"it\"'s share of attention for that word, with the share printed. The compass shows every key as a thin arrow and the query as a thick orange one. The mix shows every value as a point, spokes as thick as the shares, and a star where the mix lands.",
    science: [
      "score_i = q · k_i (a dot product); share_i = softmax(score)_i; mix = Σ share_i v_i. Shares are positive and add to 1, so the mix is a weighted average of the values and always lands inside their outline.",
      "Bahdanau, Cho & Bengio (2014/2015): \"we conjecture that the use of a fixed-length vector is a bottleneck\" in encoder–decoder translation; they let the decoder \"(soft-)search\" the source sentence. Their weights were a softmax of scores from a feedforward \"alignment model\", v_aᵀ tanh(W_a s + U_a h); the context vector was the weighted sum. The paper says this \"implements a mechanism of attention in the decoder\".",
      "Luong, Pham & Manning (EMNLP 2015) compared three score functions, dot, general and concat. Vaswani et al. (2017) used dot products divided by √d_k (Toy 12.2) and called Bahdanau's version additive attention.",
      "Earlier or parallel ways of focusing: Graves 2013 (a learned soft window for handwriting, which Bahdanau et al. credit), Mnih et al. 2014 (recurrent visual attention, which samples glimpses rather than averaging softly), Graves, Wayne & Danihelka 2014 (Neural Turing Machines, which compare a key vector with memory using cosine similarity and a softmax). Attention didn't begin in 2014; it came to machine translation then.",
      "One layer of self-attention gives the same word the same query whenever its input numbers are the same. Different queries for \"it\" in different sentences come from earlier layers mixing context into its numbers (and a left-to-right model can't see an ending it hasn't read). In this toy the learner supplies that context by hand.",
      "Attention as explanation: Jain & Wallace (2019) found attention weights often uncorrelated with gradient-based importance and alternative weightings giving the same predictions; Wiegreffe & Pinter (2019) argued that depends on what counts as an explanation. Both studied RNN models.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.2 Attention Mechanisms; §12.2.4 Attention Mechanisms for Machine Translation).",
      "Bahdanau, Cho & Bengio, Neural Machine Translation by Jointly Learning to Align and Translate, arXiv:1409.0473 (2014), ICLR 2015.",
      "Luong, Pham & Manning, Effective Approaches to Attention-based Neural Machine Translation, EMNLP 2015, https://aclanthology.org/D15-1166/",
      "Vaswani et al., Attention Is All You Need, NIPS 30 (2017), arXiv:1706.03762.",
      "Jain & Wallace, Attention is not Explanation, NAACL 2019, https://aclanthology.org/N19-1357/; Wiegreffe & Pinter, Attention is not not Explanation, EMNLP 2019, https://aclanthology.org/D19-1002/",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.5-12.1-12.2-facts.md",
    ],
  };
}
