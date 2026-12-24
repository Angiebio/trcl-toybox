// words.js · numbers said in words, for the graph widget's toys (2.5, 4.2, 4.5).
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: three toys show numbers that run from billions down to sextillionths. Decimals that long
// can't be read, and "3.5e-7" means nothing to a nursing student, so these say them the way a person
// would: "1 in 2.9 million", "about 192 thousand", "off by 1 part in 59". Every function is pure and
// tested (tests/widget-graph-words.test.js); every number they print is computed, never typed in.
//
// Philosophical: a millionth and a trillionth both look like "basically zero" until you name them.
// Naming the size is the lesson: the fading signal isn't zero, it's a millionth of a millionth.

const BIG = [[1e21, "sextillion"], [1e18, "quintillion"], [1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"], [1e3, "thousand"]];

// 2.87 → "2.87", 1.048 → "1.05", 27.31 → "27.3", 191.8 → "192": three significant digits, so a number
// just under a millionth never reads as exactly a millionth
const short = (v) => (v >= 100 ? Math.round(v).toString() : Number(v.toPrecision(3)).toString());

/** A big count in words: 1478 → "1,478"; 191751 → "about 192 thousand"; 1.07e9 → "about 1.1 billion". */
export function bigWords(n) {
  if (!Number.isFinite(n)) return "too big to count";
  if (n < 1e4) return Math.round(n).toLocaleString("en-US");
  for (const [v, w] of BIG) if (n >= v) return `about ${short(n / v)} ${w}`;
  return String(n);
}

/** "1 in N" for a small share: 3.48e-7 → "1 in 2.9 million"; 0.0061 → "1 in 164". */
export function oneIn(v) {
  const n = 1 / v;
  if (n < 1e4) return `1 in ${Math.round(n).toLocaleString("en-US")}`;
  for (const [u, w] of BIG) if (n >= u) return `1 in ${short(n / u)} ${w}`;
  return `1 in ${Math.round(n)}`;
}

/** A signal's size, always non-zero when it isn't zero: "exactly 0", "0.235", "1 in 2.9 million", "about 192 thousand". */
export function sizeWords(v) {
  if (v === 0) return "exactly 0";
  const a = Math.abs(v), sign = v < 0 ? "\u2212" : "";
  if (a >= 1000) return sign + bigWords(a);
  if (a >= 0.01) return sign + Number(a.toPrecision(3)).toString();
  return sign + oneIn(a);
}

/** A gap between two slopes, as a share of the bigger one: "no gap at all", "off by 80%", "off by 1 part in 59 (1.7%)". */
export function gapWords(g) {
  if (g === 0) return "no gap at all";
  if (g >= 0.1) return `off by ${Math.round(g * 100)}%`;
  // a percent beside "1 part in N" while the percent is still readable (0.29%, not 0.0000003%)
  const pct = g >= 1e-4 ? ` (${Number((g * 100).toPrecision(2))}%)` : "";
  return `off by ${oneIn(g).replace("1 in", "1 part in")}${pct}`;
}

/** A nudge size in words: 1e-6 → "a millionth" (the toy's slider offers 1e-1 to 1e-15). */
export const NUDGE_WORDS = {
  1: "a tenth", 2: "a hundredth", 3: "a thousandth", 4: "a ten-thousandth", 5: "a hundred-thousandth",
  6: "a millionth", 7: "a ten-millionth", 8: "a hundred-millionth", 9: "a billionth", 10: "a ten-billionth",
  11: "a hundred-billionth", 12: "a trillionth", 13: "a ten-trillionth", 14: "a hundred-trillionth", 15: "a quadrillionth",
};
/** 1e-6 → "0.000001"; a nudge written out in full, so its zeros can be counted. */
export const nudgeDecimal = (k) => `0.${"0".repeat(k - 1)}1`;
