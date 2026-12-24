// widgets/words/session.js · one training run of the word map: its corpus, its arrows, its passes.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: the toy, the page's build-time numbers and the tests all train through this, so a
// number printed on the page is a number the toy really reaches.
//
//   const s = createSession({ lines, little, window: 2, vocab, seed: 1, spread: 2, k: 5, rate: 0.05,
//                             atMiddle: ["blorp"], trail: 60 });
//   s.pass()            one pass over every pair (sgns.js pass)
//   s.nudgeOnce()       one real pair and k random words, with the scores before and after:
//                       { w, c, randoms, move, before: { real, randoms: [] }, after: {...} }
//   s.setLines(lines)   new lines, same arrows (a learner's new diary lines join the old ones)
//   s.restart(seed)     a fresh random start (pass count back to 0)
//   s.m, s.corpus, s.passes, s.seed, s.trails (each word's last `trail` spots, one per pass)
//
// Words named in `atMiddle` start at exactly the middle, an arrow of length zero: a word nobody
// has used yet has no direction, so it has no neighbours until its company moves it.
//
// Philosophical: the same seed gives the same run, nudge for nudge. A toy that says "most random
// starts end up like this" has to be able to replay every one of them.

import { seeded } from "../fit/rng.js";
import { start, noiseTable, pass, nudge, draw, dot, sigmoid } from "./sgns.js";
import { makeCorpus } from "./corpus.js";

export function createSession(opts) {
  const o = { window: 2, k: 5, rate: 0.05, spread: 2, seed: 1, atMiddle: [], trail: 0, ...opts };
  for (const key of ["lines", "little", "vocab"]) if (!o[key]) throw new Error(`words: createSession needs ${key}`);
  const s = { seed: o.seed, passes: 0, lines: [...o.lines] };
  let rand, table;

  const build = () => {
    s.corpus = makeCorpus(s.lines, { little: o.little, window: o.window, vocab: o.vocab });
    if (s.corpus.vocab.length !== o.vocab.length) {
      const extra = s.corpus.vocab.slice(o.vocab.length);
      throw new Error(`words: a line uses words the map doesn't have: ${extra.join(", ")}`);
    }
    table = noiseTable(s.corpus.counts);
  };
  const record = () => {
    if (!o.trail) return;
    s.m.word.forEach((v, i) => { const t = s.trails[i]; t.push([v[0], v[1]]); if (t.length > o.trail) t.shift(); });
  };
  s.restart = (seed = s.seed) => {
    s.seed = seed;
    rand = seeded(seed);
    build();
    s.m = start(o.vocab.length, rand, o.spread);
    for (const w of o.atMiddle) {
      const i = o.vocab.indexOf(w);
      if (i < 0) throw new Error(`words: "${w}" isn't in the vocabulary`);
      s.m.word[i] = [0, 0];
    }
    s.passes = 0;
    s.trails = o.vocab.map(() => []);
    record();
    return s;
  };
  s.setLines = (lines) => { s.lines = [...lines]; build(); return s; };
  s.pass = () => {
    if (!s.corpus.pairs.length) return s;
    pass(s.m, s.corpus.pairs, { k: o.k, rate: o.rate, table, rand });
    s.passes++;
    record();
    return s;
  };
  s.nudgeOnce = () => {
    const P = s.corpus.pairs;
    if (!P.length) return null;
    const [w, c] = P[Math.floor(rand() * P.length)];
    const randoms = [];
    for (let n = 0; n < o.k; n++) { const r = draw(table, rand); if (r !== c) randoms.push(r); }
    const score = (x) => sigmoid(dot(s.m.word[w], s.m.ctx[x]));
    const before = { real: score(c), randoms: randoms.map(score) };
    const move = nudge(s.m, w, c, randoms, o.rate);
    const after = { real: score(c), randoms: randoms.map(score) };
    return { w, c, randoms, move, before, after };
  };
  s.settings = { window: o.window, k: o.k, rate: o.rate, spread: o.spread };
  return s.restart(o.seed);
}
