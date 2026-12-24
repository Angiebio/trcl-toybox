// widgets/graphnet/format.js · numbers as the graph toys print them.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder; v0.2: decimals() for weights, big() past a trillion)
//
// Practical: inside a member there's room for four characters, so small() keeps a value short
// without ever printing a non-zero value as 0 ("<.01" instead). num() is the panels' two decimals,
// with the same rule. percents() turns shares that add up to 1 into whole percents that add up to
// exactly 100 (largest remainder), and marks a share too small to show as "a trace" rather than 0.
// big() names huge numbers the way a person says them ("2.3 million").
//
// Philosophical: the batch-1 reviewers caught a 0.99 that should have been 1.00 and a 0.00 that
// wasn't zero. A number on screen is a small promise; these keep it.

const minus = (v) => (v < 0 ? "\u2212" : "");

/** At most four characters: 100, 25.0, 4.60, 0.46, <.01 (never "0" unless it is 0). */
export function small(v) {
  if (v === 0) return "0";
  const a = Math.abs(v), m = minus(v);
  if (a < 0.01) return `${m}<.01`;
  if (a >= 99.95) return `${m}${Math.round(a)}`;
  if (a >= 9.995) return `${m}${a.toFixed(1)}`;   // 9.995 would round up to a five-character 10.00
  return `${m}${a.toFixed(2)}`;
}

/** Two decimals; a non-zero value under 0.005 prints with two significant figures instead. */
export function num(v, d = 2) {
  if (v === 0) return (0).toFixed(d);
  const a = Math.abs(v);
  if (a < 0.5 * 10 ** -d) return `${minus(v)}${a.toPrecision(2)}`;
  return `${minus(v)}${a.toFixed(d)}`;
}

/** Shares (adding up to 1) as whole percents adding up to exactly 100. A positive share that
 *  rounds to 0 prints "a trace", so it can't pass for nothing. */
export function percents(shares) {
  const total = shares.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 1) > 1e-9) throw new Error(`format.js: shares must add up to 1 (got ${total})`);
  const raw = shares.map((s) => s * 100);
  const units = raw.map((r) => Math.floor(r + 1e-9));
  const left = 100 - units.reduce((a, b) => a + b, 0);
  // the biggest leftovers first; ties go to the earlier member, so the same shares always print the same
  const order = raw.map((r, i) => [r - units[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; k < left; k++) units[order[k][1]]++;
  return units.map((u, i) => (u === 0 && shares[i] > 0 ? "a trace" : `${u}%`));
}

/** Weights (adding up to 1) to two decimals, adding up to exactly 1.00 (largest remainder). A
 *  positive weight that rounds to 0.00 prints "a trace", so it can't pass for nothing. */
export function decimals(weights, d = 2) {
  const scale = 10 ** d, total = weights.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 1) > 1e-9) throw new Error(`format.js: weights must add up to 1 (got ${total})`);
  const raw = weights.map((w) => w * scale);
  const units = raw.map((r) => Math.floor(r + 1e-9));
  const left = scale - units.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => [r - units[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; k < left; k++) units[order[k][1]]++;
  return units.map((u, i) => (u === 0 && weights[i] > 0 ? "a trace" : (u / scale).toFixed(d)));
}

const SUP = "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079";
/** Big numbers in words: 4,189 · 56.7 thousand · 2.3 million · 4.1 billion · 3.20 × 10¹⁸. */
export function big(v) {
  const a = Math.abs(v), m = minus(v);
  if (!Number.isFinite(a)) return "too big to hold";
  if (a >= 1e15) {
    const e = Math.floor(Math.log10(a)), mant = a / 10 ** e;
    return `${m}${mant.toFixed(2)} \u00d7 10${String(e).split("").map((c) => SUP[Number(c)]).join("")}`;
  }
  for (const [n, word] of [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"]]) if (a >= n) return `${m}${(a / n).toPrecision(3)} ${word}`;
  if (a >= 1e4) return `${m}${(a / 1e3).toPrecision(3)} thousand`;
  if (a >= 1000) return `${m}${Math.round(a).toLocaleString("en-US")}`;
  return num(v);
}
