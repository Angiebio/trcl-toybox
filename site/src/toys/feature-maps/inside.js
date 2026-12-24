// inside.js: looking inside the filter network of "What the
// Filters Saw", and covering parts of a digit to test it.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
// This is the real code the toy runs. The network itself is
// cnn.js (Toy 9.4 trains the same kind in your browser); its
// 4,930 learned numbers are in net-weights.json.

import { shapeOf, look } from "../../widgets/pixels/cnn.js";

export const SIZE = 20, COVER = 4;

// The numbers a trained network learned, ready for cnn.js.
export function netOf(saved) {
  return {
    ...shapeOf(saved.size, saved.filters),
    F: Float64Array.from(saved.F.flat()),
    fb: Float64Array.from(saved.fb),
    W: Float64Array.from(saved.W.flat()),
    b: Float64Array.from(saved.b),
  };
}

// One filter's map, as rows of numbers (after ReLU).
export function mapOf(net, seen, k) {
  const { map } = net, at = k * map * map;
  return Array.from({ length: map }, (_, r) =>
    Array.from(seen.maps.subarray(at + r * map, at + r * map + map)));
}

// Cover a COVER x COVER patch whose top-left square is (r, c).
// `fill` is what goes on top: 0 is paper, 1 is full ink.
export function cover(img, r, c, fill = 0, size = COVER) {
  const out = Float64Array.from(img);
  for (let i = r; i < r + size; i++) {
    for (let j = c; j < c + size; j++) out[i * SIZE + j] = fill;
  }
  return out;
}

// Slide the cover over every spot, and note the share the
// network gives `digit` with that spot covered, and its answer.
// (Zeiler & Fergus did this with a gray square on photos.)
export function sweep(net, img, digit, fill = 0, size = COVER) {
  const spots = SIZE - size + 1;
  const share = [], answer = [];
  for (let r = 0; r < spots; r++) {
    share.push([]); answer.push([]);
    for (let c = 0; c < spots; c++) {
      const seen = look(net, cover(img, r, c, fill, size));
      share[r].push(seen.shares[digit]);
      answer[r].push(seen.guess);
    }
  }
  return { share, answer, spots };
}
