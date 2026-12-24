// world.js · Toy 6.1's world: three maps of spots Siggy likes or doesn't, the bumps she places on
// them, and the second map ("bump space") where every spot is re-plotted by its closeness to them.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: map coordinates run 0 to 1 both ways. "circle": the lab floor, cozy spots close to the
// old radiator, chilly ones in a ring around them. "two": cozy spots by the radiator and by the
// sunny window, chilly ones everywhere else, one of them exactly halfway between the two warm spots.
// "fun": Toy 1.8's XOR map, borrowed as it is. Points are laid out by rule (no randomness), so the
// tests can prove what the page says: no line splits the circle, no single bump splits the two
// spots. Presets put the bumps where they don't help yet; the learner moves them.
//
// Philosophical: a radiator is a bump you can feel with your paws. Warmth fades with distance, the
// same way in every direction, and that's all a radial basis function is.

import { toBumpSpace } from "../../widgets/plane/rbf.js";
import { POINTS as XOR_POINTS } from "../xor/world.js";

const r3 = (v) => Math.round(v * 1000) / 1000;
const ring = (centre, n, radii, start, c) => Array.from({ length: n }, (_, k) => {
  const a = ((start + (360 * k) / n) * Math.PI) / 180, r = radii[k % radii.length];
  return { x: [r3(centre[0] + r * Math.cos(a)), r3(centre[1] + r * Math.sin(a))], c };
});

/** Where the warmth comes from (the landmarks drawn on the map). */
export const HEATER = [0.55, 0.45];
export const HEATER2 = [0.27, 0.3], WINDOW = [0.73, 0.72];

/** The cozy circle: 8 cozy spots near the radiator, 14 chilly ones in a ring around them. */
const CIRCLE = [
  ...ring(HEATER, 8, [0.06, 0.13], 20, 1),
  ...ring(HEATER, 14, [0.29, 0.37], 5, 0),
];
/** Two cozy spots: 5 by the radiator, 5 by the window, and 12 chilly spots, one exactly halfway between the two warm spots. */
const TWO = [
  { x: [...HEATER2], c: 1 }, ...ring(HEATER2, 4, [0.08], 30, 1),
  { x: [...WINDOW], c: 1 }, ...ring(WINDOW, 4, [0.08], 30, 1),
  ...[[0.08, 0.1], [0.5, 0.06], [0.92, 0.1], [0.94, 0.45], [0.9, 0.93], [0.45, 0.94], [0.08, 0.92], [0.06, 0.55],
    [(HEATER2[0] + WINDOW[0]) / 2, (HEATER2[1] + WINDOW[1]) / 2], [0.3, 0.62], [0.66, 0.36], [0.22, 0.78]].map(([x, y]) => ({ x: [r3(x), r3(y)], c: 0 })),
];

export const MAPS = {
  circle: {
    key: "circle", name: "Cozy circle", points: CIRCLE, bumps: 1,
    axes: { x: { label: "across the floor", low: "door", high: "wall" }, y: { label: "up the floor", low: "front", high: "back" } },
    names: ["chilly", "cozy"],
    marks: [{ at: HEATER, href: "/art/thing-heater.webp", size: 64, cls: "landmark" }],
    start: [[0.22, 0.78], null],
  },
  two: {
    key: "two", name: "Two cozy spots", points: TWO, bumps: 2,
    axes: { x: { label: "across the floor", low: "door", high: "wall" }, y: { label: "up the floor", low: "front", high: "back" } },
    names: ["chilly", "cozy"],
    marks: [{ at: HEATER2, href: "/art/thing-heater.webp", size: 52, cls: "landmark" }, { at: WINDOW, href: "/art/thing-window.webp", size: 56, cls: "landmark" }],
    start: [[0.2, 0.75], [0.8, 0.25]],
  },
  fun: {
    key: "fun", name: "Fun (Toy 1.8)", points: XOR_POINTS.map((p) => ({ x: [...p.x], c: p.c, ...(p.key ? { key: p.key } : {}) })), bumps: 2,
    axes: { x: { label: "how much it wiggles", low: "still", high: "wiggly" }, y: { label: "how much noise it makes", low: "quiet", high: "noisy" } },
    names: ["not fun", "fun"],
    marks: [],
    start: [[0.5, 0.5], [0.5, 0.15]],
  },
};
export const MAP_KEYS = ["circle", "two", "fun"];

/** The width slider's stops, in map units (the map is 1 wide). */
export const WIDTHS = [0.04, 0.06, 0.08, 0.1, 0.13, 0.16, 0.2, 0.25, 0.3, 0.4, 0.5];
export const START_WIDTH = 4; // 0.13
/**
 * The bump-space cut every map starts from (and Reset returns to): cozy only when closeness to A is
 * above 0.99. v0.2: it was 0.95, which already split the cozy circle with A on the radiator at width
 * 0.5, so "too wide" looked fastest in step 4 (both reviews caught it).
 */
export const LINE_START = { w: [1, 0], b: -0.99 };
export const LINE_RATE = 0.5;

/** The bump-space axes (Fig. 2). */
export const BUMP_AXES = {
  x: { label: "closeness to bump A", low: "far", high: "on it" },
  y: { label: "closeness to bump B", low: "", high: "on it" },  // no "far" here: the x axis says it, and two would pile up at the corner
};

/** Every spot re-plotted in bump space: [closeness to A, closeness to B], same kind. */
export const toSpace = (points, bumps, width) => points.map((p) => ({ x: toBumpSpace(p.x, bumps, width), c: p.c, ...(p.key ? { key: p.key } : {}) }));

/** Bumps for a map: its starting places, keeping only as many as asked for. */
export const startBumps = (map, count) => MAPS[map].start.map((b, k) => (k < count && b ? [...b] : k < count ? [0.5, 0.5] : null));

export const CHALLENGE = [
  { key: "circle", name: "One bump, one circle", short: "circle", map: "circle", bumps: 1, says: "On the cozy circle, with one bump, get every spot on its own side." },
  { key: "two", name: "Two warm spots", short: "two spots", map: "two", bumps: 2, says: "On the two cozy spots, with two bumps, get every spot on its own side." },
  { key: "fun", name: "Bumps beat XOR", short: "XOR", map: "fun", bumps: 2, says: "On Toy 1.8's fun map, with two bumps, get every thing on its own side." },
];
