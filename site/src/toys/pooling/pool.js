// pool.js: shrink a map by boiling each window down to
// one number, and slide a map over. This is the real
// code the toy runs.

// map: rows of numbers, each from 0 to 1.
// size: the window's width (2 or 4 here). The window
// jumps a whole window each time, so windows don't overlap.
// kind: "max" keeps the biggest number in each window;
// "average" keeps the average of all of them.
export function pool(map, size, kind) {
  const rows = Math.floor(map.length / size);
  const cols = Math.floor(map[0].length / size);
  const out = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const patch = [];
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          patch.push(map[r * size + i][c * size + j]);
        }
      }
      const total = patch.reduce((a, b) => a + b, 0);
      row.push(kind === "max"
        ? Math.max(...patch)
        : total / patch.length);
    }
    out.push(row);
  }
  return out;
}

// Slide a whole map dx squares right and dy squares down
// (negative numbers go left and up). Whatever slides off
// the edge is lost, and paper (0) slides in.
export function slideMap(map, dx, dy) {
  return map.map((row, r) => row.map((_, c) => {
    const rr = r - dy, cc = c - dx;
    const inside = rr >= 0 && cc >= 0 &&
      rr < map.length && cc < row.length;
    return inside ? map[rr][cc] : 0;
  }));
}
