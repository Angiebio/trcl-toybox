// perceptron.js: Rosenblatt's perceptron, the code behind
// "Siggy's Perceptron" and "Why Bias?". No libraries.
//
// A point is { x: [wiggle, size], c } where c is 1 for a toy
// and 0 for not a toy. Siggy's line is { w: [w1, w2], b, bias },
// and `bias` says whether her mood is allowed to change.

// Her score for a point: each feature times its pull, plus her
// mood (the bias). Above zero means "toy".
export function score(line, x) {
  const raw = line.w[0] * x[0] + line.w[1] * x[1] + line.b;
  // Computers add decimals with tiny errors. Rounding them away
  // keeps a point that sits exactly on the line on the line.
  return Math.round(raw * 1e9) / 1e9;
}

// The right answer as a sign: +1 for a toy, -1 for not.
export const sign = (point) => (point.c === 1 ? 1 : -1);

// Wrong means on the wrong side, or right on the line.
export const isWrong = (line, point) =>
  sign(point) * score(line, point.x) <= 0;

// Rosenblatt's rule. Look at one point. If she got it right,
// change nothing. If she got it wrong, nudge each pull by
// (rate x right answer x feature), so the line moves toward
// putting that point on its own side.
export function learn(line, point, rate = 1) {
  if (!isWrong(line, point)) return false; // right: no change
  const y = sign(point);
  line.w[0] += rate * y * point.x[0];
  line.w[1] += rate * y * point.x[1];
  if (line.bias) line.b += rate * y; // the mood learns too
  return true; // wrong: the line flinched
}

// One pass: show her every point once, in order. Returns how
// many she got wrong along the way (each one a nudge).
export function pass(line, points, rate = 1) {
  let nudges = 0;
  for (const p of points) if (learn(line, p, rate)) nudges++;
  return nudges;
}

// How many points are on the wrong side right now.
export const mistakes = (line, points) =>
  points.filter((p) => isWrong(line, p)).length;
