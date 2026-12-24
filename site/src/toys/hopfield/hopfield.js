// hopfield.js: Siggy's memory, a Hopfield network.
// This is the real code the toy runs, shown as it is.
// No libraries. A picture is a list of 100 numbers, one per
// pixel of a 10-by-10 grid: +1 for ink, -1 for paper.

// Store pictures (Hebb's rule). Every pair of pixels gets a
// weight: it goes up for each picture where the two match,
// and down where they differ. A pixel never connects to
// itself. Dividing by the number of pixels keeps it small.
export function store(pictures, n = 100) {
  const w = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const p of pictures) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i !== j) w[i][j] += (p[i] * p[j]) / n;
      }
    }
  }
  return w;
}

// The vote for pixel i: every other pixel's state times the
// weight between them, added up. Positive says "be ink".
export function vote(w, s, i) {
  let total = 0;
  for (let j = 0; j < s.length; j++) total += w[i][j] * s[j];
  return total;
}

// One pixel listens to its vote and turns to agree with it.
// A vote of exactly 0 leaves it as it is. Returns true if
// the pixel changed.
export function update(w, s, i) {
  const v = vote(w, s, i);
  const next = v > 0 ? 1 : v < 0 ? -1 : s[i];
  const changed = next !== s[i];
  s[i] = next;
  return changed;
}

// The energy: low when pixels agree with their weights.
// Each change update() makes lowers it (by 2 times the size
// of that pixel's vote), so the picture has to settle.
export function energy(w, s) {
  let e = 0;
  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j < s.length; j++) e -= 0.5 * w[i][j] * s[i] * s[j];
  }
  return e;
}

// Remember: visit the pixels one at a time in a shuffled
// order, sweep after sweep, until a whole sweep changes
// nothing. `order` gives each sweep's order (shuffled with a
// seed, so the same smudge always settles the same way).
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
