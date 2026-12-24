// guide.js · Toy 3.5's briefing for a learner's AI helper (served as /word2vec/agents.md), and the
// numbers the page states, computed by training exactly as the toy does.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the job rule as the toy now judges it: one kind of company, at rest)
// v0.1 · 24DEC2026 · Flame Johnson (attention builder; fact desk: research/toy-3.5-12.1-12.2-facts.md)
//
// Practical: facts() replays the seed-1 run and twenty random starts, so every number on the page
// and in this guide is one the toy reaches. The page throws at build time if they drift
// (word2vec.astro); tests/word2vec.test.js checks them again.
// Philosophical: "most random starts" is a count, so we count them.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { DIARY, GROUPS, KINDS, VOCAB, DIARY_WORDS, SETTINGS, JOBS, BLORP_LINES, newSession, sameGroupCount } from "./world.js";
import { cosine } from "../../widgets/words/sgns.js";

export const GOAL = "train a map of the words in Siggy's diary, then move a made-up word, \u201cblorp\u201d, into each of its three groups just by changing the company it keeps.";
export const SEEDS = 20;
export const NUDGES = 200; // single nudges sampled at the nudge step's preset

const ix = (w) => VOCAB.indexOf(w);
const groupCos = (m, w, g) => GROUPS[g].words.filter((x) => x !== w).map((x) => cosine(m.word[ix(w)], m.word[ix(x)]));

/** Every number the page and the guide state. */
export function facts() {
  const s = newSession(SETTINGS.seed);
  let allBy = null;
  const by = {};
  for (let p = 0; p <= 200; p++) {
    const n = sameGroupCount(s.m);
    if (p % 10 === 0) by[p] = n;
    if (allBy === null && n === DIARY_WORDS) allBy = p;
    if (p < 200) s.pass();
  }
  const m = s.m;
  const tunaSalmon = { cos: cosine(m.word[ix("tuna")], m.word[ix("salmon")]), dist: Math.hypot(m.word[ix("tuna")][0] - m.word[ix("salmon")][0], m.word[ix("tuna")][1] - m.word[ix("salmon")][1]) };
  const shareLine = DIARY.some((l) => /\btuna\b/.test(l) && /\bsalmon\b/.test(l));
  const ate = Object.fromEntries(KINDS.map((g) => { const c = groupCos(m, "ate", g); return [g, { lo: Math.min(...c), hi: Math.max(...c) }]; }));
  let full = 0, flips = new Set();
  for (let seed = 1; seed <= SEEDS; seed++) {
    const t = newSession(seed);
    for (let p = 0; p < 200; p++) t.pass();
    if (sameGroupCount(t.m) === DIARY_WORDS) full++;
    const a = (g) => GROUPS[g].words.reduce(([x, y], w) => { const v = t.m.word[ix(w)], l = Math.hypot(v[0], v[1]); return [x + v[0] / l, y + v[1] / l]; }, [0, 0]);
    const [p, q, r] = KINDS.map(a), cross = (u, v) => u[0] * v[1] - u[1] * v[0];
    flips.add(Math.sign(cross(p, q) + cross(q, r) + cross(r, p)));
  }
  // the nudge step's preset: 30 passes, then single nudges
  const u = newSession(SETTINGS.seed);
  for (let p = 0; p < 30; p++) u.pass();
  let up = 0, down = 0, randoms = 0;
  for (let i = 0; i < NUDGES; i++) {
    const r = u.nudgeOnce();
    if (r.after.real > r.before.real) up++;
    r.randoms.forEach((_, j) => { randoms++; if (r.after.randoms[j] < r.before.randoms[j]) down++; });
  }
  return { allBy, by, startSame: by[0], tunaSalmon, shareLine, ate, full, seeds: SEEDS, mirrored: flips.size === 2,
    nudges: NUDGES, nudgesUp: up, randomsDown: down / randoms };
}

export function word2vecGuide(code) {
  const entry = TOYS.find((t) => t.slug === "word2vec");
  if (!entry) throw new Error("WIRING FAILURE: no word2vec entry in registry.js");
  const toy = { minutes: 12, ...entry }; // the registry's minutes win once it has them
  const f = facts();
  return {
    toy,
    code,
    goal: `${GOAL[0].toUpperCase()}${GOAL.slice(1)} The map is word2vec's skip-gram with negative sampling, trained in the browser on ${DIARY.length} short diary lines, with two numbers per word so the vectors can be drawn directly. The challenge: give blorp lines (\u201cI ate the blorp\u201d, \u201cI chased the blorp\u201d, \u201cI napped in the blorp\u201d and so on), train, and make it ${JOBS.map((j) => j.name.toLowerCase()).join(", then ")}.`,
    tutoring: [
      "Ask before telling: \"which words keep blorp company now? which words keep tuna company?\"",
      "Don't hand over a recipe for the jobs unless they ask outright. Each job needs blorp's three nearest neighbors (by cosine, among the 21 diary words) to all come from one group, and every blorp line to be of that kind: one kind of company at a time, so its lines have to be cleared between groups. It's judged where blorp comes to rest (the end of a run, a pause, one pass or one nudge), never as it drifts through a group mid-run, and a change of lines alone counts only after training has moved blorp. Blorp is parked at the very middle with no direction (our choice: real word2vec has no vector at all for an unseen word), so nothing counts until a training pass has moved it. Jobs count only in the tour's last step or free play, from the learner's own lines.",
      "Keep the word \"meaning\" careful. The map learns only which words keep the same company in 30 lines. It doesn't know tuna is food. Real word2vec learns from billions of words, and picks up whatever the text holds, stereotypes included (Bolukbasi et al. 2016; Caliskan et al. 2017, who measured GloVe vectors).",
      "Similarity here is the cosine of the angle between two arrows from the middle, as word2vec's own tools use; tip distance is shown too, and isn't the same thing. Within a group every cosine prints about 1.000; between groups it's lower.",
      "The directions on the map mean nothing by themselves: the training only compares arrows by dot products, so a turned or mirrored map scores the same. A new random start usually gives the same groups pointing new ways.",
      "The diary was written so the three kinds of line never mix (all 84 training pairs stay inside a group); that's why the map sorts them so cleanly. Neighbors are counted after the little words are removed, either way round, so word order inside the window is invisible.",
      "Every word has two arrows: the solid one drawn on the map (the input vector) and a hollow company arrow (the context, or output, vector), shown during the nudge step. The score for a pair is sigmoid(word · company): how much the pair looks like a diary pair rather than a random draw, not the chance the words co-occur. A score, not a promise. One nudge is one gradient step on the real pair and its random words together, so it usually raises the real pair's score and lowers the random ones', but not every time.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional.",
    ],
    steps: STEPS,
    world: `Siggy's diary (${DIARY.length} lines, written for this toy): ${DIARY.map((l) => `"${l}"`).join(", ")}. Little words left out: I, the, a, and, in, on, up. That leaves 21 words: meals (${GROUPS.meal.words.join(", ")}), play (${GROUPS.play.words.join(", ")}) and naps (${GROUPS.nap.words.join(", ")}). The groups, colors and shapes are for the picture only; the model is never told them. Blorp's possible lines: ${BLORP_LINES.map((l) => `"${l.text}" (${l.kind})`).join(", ")}; up to six at once. Training: window ${SETTINGS.window} (words up to two places apart are neighbors), ${SETTINGS.k} random words per real pair drawn by count to the power 3/4, a fixed step of ${SETTINGS.rate}, random starts within ${SETTINGS.spread} of the middle, company arrows starting at zero. Play runs 200 passes. On the first random start (seed 1), ${f.startSame} of 21 words start with a nearest neighbor from their own group; all 21 do by pass ${f.allBy}. Of the first ${f.seeds} random starts, ${f.full} have all 21 by pass 200. At the nudge step's preset (30 passes), ${f.nudgesUp} of ${f.nudges} sampled nudges raised the real pair's score and ${Math.round(f.randomsDown * 100)}% of random pairs' scores went down.`,
    glow: "Each word is a shape at the tip of its arrow from the middle (orange circles for meals, purple squares for play, green triangles for naps, a gold diamond for blorp). The picked word and its three nearest neighbors get arrows drawn from the middle. Faint trails show where words have been. In the nudge step, the green ring is the real neighbor's company arrow, orange rings are the random words', and the green arrow is the move, drawn 40 times longer.",
    science: [
      "Skip-gram (Mikolov, Chen, Corrado & Dean 2013a, arXiv:1301.3781, with CBOW) predicts the words around each word. Negative sampling came in a second paper (Mikolov, Sutskever, Chen, Corrado & Dean 2013b, NIPS 26), as a simplified variant of noise contrastive estimation; that paper also added subsampling of frequent words and phrases, and won the NeurIPS 2023 Test of Time Award. 2013a used a hierarchical softmax and doesn't mention negative sampling.",
      "The objective for one real pair: log σ(v'_c · v_w) + Σ over k random words of log σ(−v'_n · v_w). The 2013b paper found k = 5–20 useful for small datasets and drew random words by count^(3/4).",
      "Levy & Goldberg (2014) showed SGNS implicitly factorizes a word–context matrix of PMI shifted by log k, assuming plain unigram noise and enough dimensions for exact reconstruction; this toy (2D, count^(3/4), skipped collisions) only approximates that. Aggarwal §3.6.3 is titled \"Word2vec (SGNS) is Logistic Matrix Factorization\".",
      "Each nudge updates each company vector as it is visited and the word vector once at the end, as the original word2vec C code does; up to k draws, skipping one that hits the true context.",
      "Rotating (or reflecting) every word and company vector leaves every dot product, so the loss, unchanged: axes carry no fixed meaning (cf. Hamilton, Leskovec & Jurafsky 2016, who align separate runs by orthogonal Procrustes).",
      "Real vectors are big: Google's released word2vec vectors are 300-dimensional for 3 million words and phrases, trained on about 100 billion words of Google News. Pictures of them are 2D projections; this toy trains 2D vectors directly so nothing is projected.",
      "The idea is older than the code: Harris (1954) wrote that \"difference of meaning correlates with difference of distribution\"; Firth (1957, p. 11): \"You shall know a word by the company it keeps!\"",
      "On a tiny corpus, nearest neighbors are unstable and depend on the random seed (Antoniak & Mimno 2018).",
      "\"King − man + woman ≈ queen\" (Mikolov, Yih & Zweig 2013, with RNN language-model vectors) is \"close to\", and the usual analogy code excludes the input words; allowed, the answer is often \"king\" (Nissim, van Noord & van der Goot 2020).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.6 Text Embedding with Word2vec; §3.6.2 skip-gram; §3.6.3 SGNS as logistic matrix factorization).",
      "Mikolov, Chen, Corrado & Dean 2013a, arXiv:1301.3781; Mikolov, Sutskever, Chen, Corrado & Dean 2013b, NIPS 26, arXiv:1310.4546.",
      "Levy & Goldberg 2014, NIPS 27, https://papers.nips.cc/paper_files/paper/2014/file/b78666971ceae55a8e87efb7cbfd9ad4-Paper.pdf",
      "Harris 1954, Word 10(2–3):146–162, doi:10.1080/00437956.1954.11659520; Firth 1957, A Synopsis of Linguistic Theory 1930–1955, Studies in Linguistic Analysis, p. 11.",
      "Antoniak & Mimno 2018, TACL 6:107–119, https://aclanthology.org/Q18-1008/; Hamilton, Leskovec & Jurafsky 2016, ACL, https://aclanthology.org/P16-1141/",
      "Bolukbasi et al. 2016, NIPS 29; Caliskan, Bryson & Narayanan 2017, Science 356:183–186, doi:10.1126/science.aal4230; Nissim, van Noord & van der Goot 2020, Computational Linguistics 46(2):487–497, doi:10.1162/coli_a_00379.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-3.5-12.1-12.2-facts.md",
    ],
  };
}
