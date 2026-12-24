// tools/karate-layout.mjs · where Toy 10.2 draws each member of Zachary's karate club.
// v0.1 · 24DEC2026 · Flame Johnson (graph builder)
//
// Practical: a seeded spring layout (Fruchterman and Reingold, 1991: friends pull together, everyone
// pushes apart), then a pass that pushes any two members closer than MIN apart, then a fit to the
// box. Same seed, same picture. It prints the coordinates as a JS array to paste into
// site/src/toys/graph-conv/world.js (LAYOUT), where tests/graph-conv.test.js checks the spacing.
//
//   node tools/karate-layout.mjs [seed]
//
// Philosophical: a layout is not data. The positions mean nothing (only the lines do), so the
// page says so, and this script exists so nobody has to wonder where they came from.

import { KARATE, N } from "../site/src/toys/graph-conv/world.js";
import { seeded } from "../site/src/widgets/rl/rng.js";

const SEED = Number(process.argv[2] || 7);
const W = 380, H = 330, PAD = 22, MIN = 36;
const rand = seeded(SEED);
let p = Array.from({ length: N }, () => [PAD + rand() * (W - 2 * PAD), PAD + rand() * (H - 2 * PAD)]);
const k = Math.sqrt(((W - 2 * PAD) * (H - 2 * PAD)) / N) * 0.62;   // the ideal distance between friends
const G = 0.9;                                                        // a gentle pull to the middle, so nobody gets pinned to a wall

for (let it = 0, t = W / 8; it < 900; it++, t *= 0.994) {
  const d = p.map(() => [0, 0]);
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], r = Math.max(0.01, Math.hypot(dx, dy)), f = (k * k) / r;
    d[i][0] += (dx / r) * f; d[i][1] += (dy / r) * f; d[j][0] -= (dx / r) * f; d[j][1] -= (dy / r) * f;
  }
  for (const [a, b] of KARATE) {
    const dx = p[a][0] - p[b][0], dy = p[a][1] - p[b][1], r = Math.max(0.01, Math.hypot(dx, dy)), f = (r * r) / k;
    d[a][0] -= (dx / r) * f; d[a][1] -= (dy / r) * f; d[b][0] += (dx / r) * f; d[b][1] += (dy / r) * f;
  }
  for (let i = 0; i < N; i++) { d[i][0] -= G * (p[i][0] - W / 2); d[i][1] -= G * (p[i][1] - H / 2); }
  p = p.map(([x, y], i) => {
    const m = Math.max(0.01, Math.hypot(...d[i])), s = Math.min(m, t) / m;
    return [Math.min(W - PAD, Math.max(PAD, x + d[i][0] * s)), Math.min(H - PAD, Math.max(PAD, y + d[i][1] * s))];
  });
}
// Mr. Hi on the left and John A. on the right, as most drawings of the club put them (a mirror
// image is the same layout: positions mean nothing)
if (p[0][0] > p[33][0]) p = p.map(([x, y]) => [W - x, y]);
// fit to the box, then push apart anyone closer than MIN
const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
p = p.map(([x, y]) => [PAD + ((x - x0) / (x1 - x0)) * (W - 2 * PAD), PAD + ((y - y0) / (y1 - y0)) * (H - 2 * PAD)]);
// one hand nudge before the push-apart pass, so "John A." has room for his name to the right of
// member 34: member 30 moves right (member numbers here are Zachary's, 1 to 34)
const NUDGE = { 30: [9, 3] };
for (const [m, [dx, dy]] of Object.entries(NUDGE)) p[m - 1] = [Math.min(W - PAD, p[m - 1][0] + dx), p[m - 1][1] + dy];
for (let it = 0; it < 400; it++) {
  let moved = false;
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const dx = p[i][0] - p[j][0], dy = p[i][1] - p[j][1], r = Math.hypot(dx, dy);
    if (r >= MIN) continue;
    moved = true;
    const push = (MIN - r) / 2 + 0.2, ux = r ? dx / r : 1, uy = r ? dy / r : 0;
    p[i] = [Math.min(W - PAD, Math.max(PAD, p[i][0] + ux * push)), Math.min(H - PAD, Math.max(PAD, p[i][1] + uy * push))];
    p[j] = [Math.min(W - PAD, Math.max(PAD, p[j][0] - ux * push)), Math.min(H - PAD, Math.max(PAD, p[j][1] - uy * push))];
  }
  if (!moved) break;
}
let min = Infinity;
for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) min = Math.min(min, Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]));
console.log(`// seed ${SEED}, box ${W} x ${H}, closest pair ${min.toFixed(1)} apart`);
console.log(`export const LAYOUT = [${p.map(([x, y]) => `[${Math.round(x)}, ${Math.round(y)}]`).join(", ")}];`);
