// world.js · Toy 9.5's little world: the trained network, the same network before its lessons, the
// strangers' digits, and each filter's favorite spots.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: accuracies rounded, not cut: no line sits beside them)
//
// Practical: everything here comes from tools/train-feature-maps.py (net-weights.json, net-blank.json,
// net-facts.json, examples.json); tests/feature-maps.test.js checks the browser's forward pass gives
// numpy's answers on 120 held-out digits, and that every claim the page makes from these files holds.
// Digits arrive as 256 characters (0-4 quarters of ink) and are framed in 2 squares of paper, 20 x 20,
// exactly as Toy 9.4 frames its digits.
//   NET, BLANK          the trained network and its random starting point (same seed), for cnn.js look()
//   EXAMPLES, MISREADS  strangers' digits: three of each digit it reads right; some it gets wrong
//   FAVORITES[k]        filter k's eight highest map squares in the training digits, one per picture
//   coverTests(img)     for one digit: every cover spot, both fills: answers, for the challenge's checks
// Philosophical: a network opened up on a page invites stories. These are the facts the stories
// have to agree with.

import weights from "./net-weights.json";
import blankWeights from "./net-blank.json";
import facts from "./net-facts.json";
import ex from "./examples.json";
import { netOf, SIZE, COVER, cover } from "./inside.js";
import { look } from "../../widgets/pixels/cnn.js";

export const FACTS = facts;
export const NET = netOf(weights);
export const BLANK = netOf(blankWeights);
export const FILTERS = NET.filters;

export function frame(s) {
  if (s.length !== 256 || /[^0-4]/.test(s)) throw new Error("world.js: a digit is 256 squares, each 0 to 4");
  const img = new Float64Array(SIZE * SIZE);
  for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) img[(r + 2) * SIZE + c + 2] = +s[r * 16 + c] / 4;
  return img;
}

export const EXAMPLES = ex.examples.map((e, n) => ({ ...e, n, img: frame(e.s) }));
export const MISREADS = ex.misreads.map((e, n) => ({ ...e, n, img: frame(e.s) }));
export const FAVORITES = ex.favorites.map((list) => list.map((f) => ({ ...f, img: frame(f.s) })));
export const examplesOf = (d) => EXAMPLES.filter((e) => e.digit === d);

// Shares and accuracy, written the way the page writes them.
// rounded to one decimal: an accuracy here sits beside no line it could seem to cross (GPT's review)
const pct1 = (right, n) => ((1000 * right) / n / 10).toFixed(1);
export const SCORE = {
  test: { right: facts.test.right, n: facts.test.digits, pct: pct1(facts.test.right, facts.test.digits) },
  blank: { right: facts.untrained.right, n: facts.untrained.digits, pct: pct1(facts.untrained.right, facts.untrained.digits) },
  train: { right: facts.train.right, n: facts.train.digits },
};

/** Every cover spot for one digit, both fills: the answer and the share of `digit`, on one network. */
export function coverTests(img, digit, net = NET) {
  const spots = SIZE - COVER + 1, out = [];
  for (let r = 0; r < spots; r++) for (let c = 0; c < spots; c++) {
    const paper = look(net, cover(img, r, c, 0)), ink = look(net, cover(img, r, c, 1));
    out.push({ r, c, paper: paper.guess, ink: ink.guess, paperShare: paper.shares[digit], inkShare: ink.shares[digit] });
  }
  return out;
}

/** The digits filter k's favorite spots are in, in order (the tour names them). */
export const favoriteDigits = (k) => FAVORITES[k].map((f) => f.digit);

/** A grid of numbers as SVG paths for the goal card: four levels of ink, each one path. */
export function svgSquares(vals, n, top = 1) {
  return [1, 2, 3, 4].map((level) => {
    let d = "";
    Array.from(vals).forEach((v, i) => {
      if (Math.ceil((v * 4) / top - 1e-9) === level) d += `M${i % n} ${Math.floor(i / n)}h1v1h-1z`;
    });
    return { d, o: level / 4 };
  });
}
