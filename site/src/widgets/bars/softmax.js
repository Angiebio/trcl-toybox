// softmax.js: turning scores into shares that add up to 1.
// This is the real code the toy runs, shown as it is. No libraries.

// Scores can be any numbers, even negative. Softmax turns them
// into shares: every share is above 0, and together they make 1.
// (On a computer, a gap of hundreds between two scores can round
// a tiny share all the way to 0. This toy's sliders can't.)
export function softmax(scores, temperature = 1) {
  if (!(temperature > 0)) {
    throw new Error("The temperature has to be above zero");
  }
  // Divide by the temperature first. A low temperature stretches
  // the gaps between scores; a high one squashes them together.
  const scaled = scores.map((s) => s / temperature);

  // Only the gaps between scores matter, so we can take the top
  // score away from all of them. The shares come out the same,
  // and e to a big number can't overflow.
  const top = Math.max(...scaled);
  const powers = scaled.map((s) => Math.exp(s - top));

  // Share out: each power divided by the total of all of them.
  const total = powers.reduce((sum, p) => sum + p, 0);
  return powers.map((p) => p / total);
}

// Which one is the favorite? Every index tied for the top score
// (usually just one).
export function favorites(values) {
  const top = Math.max(...values);
  const out = [];
  values.forEach((v, i) => { if (v === top) out.push(i); });
  return out;
}
