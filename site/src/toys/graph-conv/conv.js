// conv.js · one round of graph convolution, three ways, as Toy 10.2 runs it.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//
// Each member holds one number, its score. In a round, each
// member's new score is its own score times a weight, plus
// each friend's score times a weight. The three ways differ
// in how each friend's score is scaled (fixed by friend
// counts, never learned; the two dials are yours):
//   "sum"   own × self, plus each friend × friend
//   "mean"  own × self, plus each friend × friend ÷ (its
//           number of friends): GraphSAGE's mean, whose two
//           weights keep a member and its friends apart
//   "gcn"   Kipf & Welling: a member counts itself as one
//           more friend, and every message is divided by
//           √((friends + 1) × (sender's friends + 1)); one
//           weight (the friend dial) multiplies it all.
// `friends[i]` lists member i's friends by number.

/** How much member i's new score takes from its own score and
 *  from each friend's: { own, from: [[friend, weight], ...] } */
export function weightsFor(i, friends, opts) {
  const { how = "sum", self = 1, friend = 1 } = opts;
  const mine = friends[i], d = mine.length;
  if (how === "gcn") {
    const di = d + 1;
    return {
      own: friend / di,
      from: mine.map((j) => {
        const dj = friends[j].length + 1;
        return [j, friend / Math.sqrt(di * dj)];
      }),
    };
  }
  const each = how === "mean" ? (d ? friend / d : 0) : friend;
  return { own: self, from: mine.map((j) => [j, each]) };
}

/** One round for everyone at once, from the old scores. */
export function oneLayer(h, friends, opts) {
  return h.map((own, i) => {
    const w = weightsFor(i, friends, opts);
    let s = w.own * own;
    for (const [j, c] of w.from) s += c * h[j];
    return s;
  });
}

/** k rounds; every round's scores, round 0 first. */
export function runLayers(h0, friends, k, opts) {
  const out = [h0];
  for (let r = 0; r < k; r++) {
    out.push(oneLayer(out[out.length - 1], friends, opts));
  }
  return out;
}

/** A score's guess: + is one side, − the other. A score that
 *  is 0, or tiny next to the biggest score (`tie` times it),
 *  is no guess at all. */
export function guessOf(v, biggest, tie = 1e-9) {
  if (v === 0 || Math.abs(v) <= tie * biggest) return null;
  return v > 0 ? "hi" : "off";
}
