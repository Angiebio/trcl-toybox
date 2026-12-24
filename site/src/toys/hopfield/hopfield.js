// hopfield.js: Siggy's memory, a Hopfield network.
// This is the real code the toy runs, shown as it is.
// No libraries. A picture is a list of 100 numbers, one per
// square of a 10-by-10 grid: +1 for ink, -1 for paper.

// Store pictures (Hebb's rule). Every pair of squares gets a
// link: +1 for each picture where the two match (both ink or
// both paper), -1 for each where they differ. No square
// links to itself. Textbooks divide each link by the number
// of squares; that changes no decision, and whole numbers add
// up exactly, so a tie is really a tie. (The bench shows
// links and votes divided by 100.)
export function store(pictures, n = 100) {
  const w = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const p of pictures) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i !== j) w[i][j] += p[i] * p[j];
      }
    }
  }
  return w;
}

// The vote for square i: every other square's state times
// the link between them, added up. Positive says "be ink".
export function vote(w, s, i) {
  let total = 0;
  for (let j = 0; j < s.length; j++) total += w[i][j] * s[j];
  return total;
}

// One square listens to its vote and turns to agree with it.
// A vote of exactly 0 leaves it as it is. Returns true if
// the square changed.
export function update(w, s, i) {
  const v = vote(w, s, i);
  const next = v > 0 ? 1 : v < 0 ? -1 : s[i];
  const changed = next !== s[i];
  s[i] = next;
  return changed;
}

// The energy: low when squares agree with their links. It's
// divided by the number of squares, the textbooks' scale.
// Each change update() makes lowers it, by 2 × |vote| / 100.
export function energy(w, s) {
  let e = 0;
  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j < s.length; j++) e -= w[i][j] * s[i] * s[j];
  }
  return e / (2 * s.length);
}

// Remember: visit the squares one at a time, sweep after
// sweep, until a whole sweep changes nothing. `order(sweep)`
// gives each sweep's order. The same cue in the same order
// always settles the same way; the bench shuffles a new order
// each time you press Remember.
export function settle(w, s, order, maxSweeps = 50) {
  const flips = [];
  for (let sweep = 0; sweep < maxSweeps; sweep++) {
    let changed = 0;
    for (const i of order(sweep)) {
      if (update(w, s, i)) { changed++; flips.push(i); }
    }
    if (changed === 0) return { settled: true, sweeps: sweep + 1, flips };
  }
  return { settled: false, sweeps: maxSweeps, flips };
}
