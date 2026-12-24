// size.js: how big the map comes out, and the slide that
// makes it. This is the real code the toy runs.

// n: the picture's width. k: the window's width.
// p: rings of pretend paper (padding) around the edge.
// s: how many squares the window moves each time (stride).

// The window's left edge can start at 0, s, 2s, ... as
// long as the whole window still fits inside the picture
// and its padding. Count those starting spots.
export function startSpots(n, k, p, s) {
  const spots = [];
  for (let x = 0; x + k <= n + 2 * p; x += s) spots.push(x);
  return spots;
}

// The same count in one line: the room the window has to
// move, in whole steps (round down), plus the first spot.
export function mapSize(n, k, p, s) {
  return Math.floor((n + 2 * p - k) / s) + 1;
}

// The slide, with a filter of all 1s, so each spot simply
// counts the ink under the window. picture: n rows of n
// numbers, 0 (paper) or 1 (ink). Squares in the padding
// are pretend paper: always 0.
export function slide(picture, k, p, s) {
  const n = picture.length;
  const ink = (r, c) =>
    r < 0 || c < 0 || r >= n || c >= n ? 0 : picture[r][c];
  const spots = startSpots(n, k, p, s);
  return spots.map((y) => spots.map((x) => {
    let total = 0;
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < k; j++) {
        total += ink(y + i - p, x + j - p);
      }
    }
    return total;
  }));
}
