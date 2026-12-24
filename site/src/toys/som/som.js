// som.js · a self-organizing map that sorts colors: the code Toy 12.6
// runs, as the page shows it.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2: squares start with the crayons' green (reviews/som-v1/).
//
// Practical: the map is SIDE × SIDE squares. Each square holds a color
// as [red, green, blue], each from 0 to 1. The squares never move;
// their colors do. Training shows the map one crayon at a time. The
// square whose color is closest (the best match) changes its color a
// share of the way toward the crayon; its neighbors on the grid each
// change a smaller share of their own way, smaller the farther they
// are. Early on the pull is strong and reaches far; later it's gentle
// and reaches mostly next door (Kohonen's two phases: ordering, then
// fine-tuning).
//
// Philosophical: nobody tells the map where any color goes. The order
// comes from one small rule, applied thousands of times: be a little
// more like the crayon you matched, and bring your neighbors along.

export const SIDE = 10;
export const N = SIDE * SIDE;
export const FINE = 2000;   // steps of fine-tuning at the end
// the pull at the start, at the end of ordering, and at the very end
export const PULL = [0.5, 0.05, 0.01];
const row = (i) => Math.floor(i / SIDE);
const col = (i) => i % SIDE;

/** The messy start: red and blue at random, green as given (the
 *  crayons' green, so a square differs from them only where they
 *  differ from each other). */
export function randomMap(rand, green) {
  return Array.from({ length: N }, () => [rand(), green, rand()]);
}

/** How far apart two colors are, squared (in red, green and blue). */
export function gap2(a, b) {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
}

/** The best-matching square for color x, and the runner-up. */
export function bestTwo(map, x) {
  let best = -1, second = -1, d1 = Infinity, d2 = Infinity;
  for (let i = 0; i < N; i++) {
    const d = gap2(map[i], x);
    if (d < d1) { second = best; d2 = d1; best = i; d1 = d; }
    else if (d < d2) { second = i; d2 = d; }
  }
  return { best, second, gap: Math.sqrt(d1) };
}

/** Reach and pull at step t: wide and strong, then narrow and gentle.
 *  dials.start: the reach at step 0, in squares (1 or more).
 *  dials.order: how many steps the ordering phase lasts. */
export function schedule(t, { start, order }) {
  if (t < order) {
    const f = t / order;   // 0 → 1 across the ordering phase
    return { reach: start + (1 - start) * f,
             pull: PULL[0] + (PULL[1] - PULL[0]) * f };
  }
  const f = Math.min(1, (t - order) / FINE);
  return { reach: 1, pull: PULL[1] + (PULL[2] - PULL[1]) * f };
}

/** How much of the pull reaches square i from the best match:
 *  1 at the best match, about 0.61 at `reach` squares away. */
export function nearness(i, best, reach) {
  const dr = row(i) - row(best), dc = col(i) - col(best);
  return Math.exp(-(dr * dr + dc * dc) / (2 * reach * reach));
}

/** One step: the best match and its neighbors move toward x. */
export function step(map, x, reach, pull) {
  const { best } = bestTwo(map, x);
  for (let i = 0; i < N; i++) {
    const k = pull * nearness(i, best, reach);
    for (let c = 0; c < 3; c++) map[i][c] += k * (x[c] - map[i][c]);
  }
  return best;
}

/** Train: every step draws one crayon from the box at random. */
export function train(map, box, dials, rand) {
  for (let t = 0; t < dials.order + FINE; t++) {
    const { reach, pull } = schedule(t, dials);
    step(map, box[Math.floor(rand() * box.length)], reach, pull);
  }
  return map;
}

/** Do squares i and j touch (side by side or corner to corner)? */
export function touch(i, j) {
  const dr = Math.abs(row(i) - row(j)), dc = Math.abs(col(i) - col(j));
  return Math.max(dr, dc) === 1;
}

/** The twisted crayons: their best square and runner-up don't touch. */
export function twisted(map, box) {
  const out = [];
  box.forEach((x, k) => {
    const { best, second } = bestTwo(map, x);
    if (!touch(best, second)) out.push(k);
  });
  return out;
}
