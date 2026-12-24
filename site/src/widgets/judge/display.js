// widgets/judge/display.js · how the judge widget prints its numbers.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: between(), for a cutoff's number)
//
// Practical: three printers, each tested (tests/judge.test.js).
//   pct(n, d)   a share as a percent: whole when exact ("78%"), else one decimal ("25.5%"); never
//               a "0%" for a share above zero ("<0.1%") or a "100%" for one below it (">99.9%");
//               "no cats" when there's nothing to share (a test that flags no cat has no PPV).
//   score(s)    a test score: two decimals in the middle, three near 0 and 1, so two different
//               scores never print the same and a tiny score never reads as 0.00.
//   count(n)    a whole number of cats with a thousands comma ("1,000").
//   between(lo, hi)  a cutoff's number, strictly between the two score groups it separates.
// Philosophical: the page's promise is natural frequencies, whole cats out of 1,000. A percent is
// only ever a second way to say a count that's on screen beside it, so it must never disagree
// with that count, not even in the last digit.

export const count = (n) => n.toLocaleString("en-US");

export function pct(n, d) {
  if (!d) return "no cats";
  const v = (100 * n) / d;
  if (Number.isInteger(v)) return `${v}%`;
  const r = Math.round(v * 10) / 10;
  if (r === 0) return "<0.1%";
  if (r === 100) return ">99.9%";
  return `${r.toFixed(1)}%`;
}

// A cutoff sits between two score groups, so it's printed as a number strictly between them
// (GPT's review: "flags scores of 0.67 and up" excluded the cats scoring exactly 2/3). The
// fewest digits that land strictly between, from two up.
export function between(lo, hi) {
  if (!(lo < hi)) throw new Error(`display.js: no number between ${lo} and ${hi}`);
  const mid = (lo + hi) / 2;
  for (let d = 2; d <= 6; d++) {
    const t = mid.toFixed(d);
    if (Number(t) > lo && Number(t) < hi) return t;
  }
  throw new Error(`display.js: ${lo} and ${hi} are too close to print apart`);
}

export function score(s) {
  if (s < 0 || s > 1) throw new Error(`display.js: a score runs from 0 to 1 (got ${s})`);
  return s < 0.1 || s > 0.9 ? s.toFixed(3) : s.toFixed(2);
}
