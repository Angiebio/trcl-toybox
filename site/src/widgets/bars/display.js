// widgets/bars/display.js · printing shares so the printed ones still add up to exactly 1.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: rounding each share on its own can print 0.33 + 0.33 + 0.33 = 0.99 beside a promise
// that shares add up to 1 (GPT's review of Toy 1.5). Largest-remainder rounding fixes that: round
// every share down, then hand the leftover hundredths to the shares that lost the most. The
// printed values always total exactly 1, and each is within one hundredth of the true share.
// Philosophical: the page makes a promise ("they add up to 1") and the numbers on screen are the
// learner's evidence. If the evidence can't keep the promise, change how we print, not the promise.

/** Round shares (which add up to 1) to `digits` decimals so the rounded ones add up to exactly 1. */
export function roundShares(values, digits = 2) {
  const scale = 10 ** digits;
  const total = values.reduce((a, b) => a + b, 0);
  if (Math.abs(total - 1) > 1e-9) throw new Error(`display.js: shares must add up to 1 (got ${total})`);
  const raw = values.map((v) => v * scale);
  const units = raw.map((r) => Math.floor(r + 1e-9));
  const left = scale - units.reduce((a, b) => a + b, 0);
  // the biggest leftovers first; ties go to the earlier item, so the same input always prints the same
  const order = raw.map((r, i) => [r - units[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; k < left; k++) units[order[k][1]]++;
  return units.map((u) => u / scale);
}
