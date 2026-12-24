// rewards.js: what you pay Siggy for. The real code the toy runs.
// v0.2 · 24DEC2026 · Flame Johnson. No libraries.
//
// What you want: Siggy walks to the bowl and eats (the trip ends).
// What she learns from: only the numbers below. She's a Q-learner
// (grid.js): she does whatever the numbers pay best, in the long run.

export const PRIZE = 10; // points for eating the treats

// How many moves each square is from the bowl, around the walls.
export function distances(world) {
  const d = Array(world.cells.length).fill(Infinity);
  const goal = world.cells.indexOf("B");
  d[goal] = 0;
  const queue = [goal];
  while (queue.length) {
    const s = queue.shift();
    for (const n of neighbors(world, s)) {
      if (d[n] === Infinity) { d[n] = d[s] + 1; queue.push(n); }
    }
  }
  return d;
}

function neighbors(world, s) {
  const x = s % world.w, y = Math.floor(s / world.w), out = [];
  for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= world.w || ny >= world.h) continue;
    const n = ny * world.w + nx;
    if (world.cells[n] !== "#") out.push(n);
  }
  return out;
}

// The rules you can pick. Each pays the prize for eating, plus a
// hint of size h on some moves. s is where she was, s2 where she is.
//   eat:    nothing but the prize
//   closer: h for every move that takes her closer to the bowl
//   near:   h for every move that ends right next to the bowl
//   fair:   Ng, Harada and Russell's rule (1999): give each square
//           a height, higher nearer the bowl (the bowl itself is 0),
//           and pay gamma × new height − old height. A step closer
//           pays, a step back costs about as much. A loop can still
//           earn a trickle, but every route to the bowl earns the
//           same total hint, so a detour only delays the prize.
export function makeRules(world, kind, h, gamma) {
  const d = distances(world);
  const height = (s) => -h * d[s];
  const ate = (s2) => world.cells[s2] === "B";
  const hint = {
    eat: () => 0,
    closer: (s, s2) => (d[s2] < d[s] ? h : 0),
    near: (s, s2) => (d[s2] === 1 ? h : 0),
    fair: (s, s2) => gamma * height(s2) - height(s),
  }[kind];
  if (!hint) throw new Error(`rewards.js: no rule called ${kind}`);
  return {
    reward: (w, s, s2) => (ate(s2) ? PRIZE : 0) + hint(s, s2),
    ends: (w, s2) => ate(s2),
    hint,
  };
}
