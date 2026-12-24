// leash.js: the leash in "Cliffs and Valleys".
// This is the real code the toy runs, shown as it is. No libraries.

// Steepness: how steep the ground is under her paws, the size of
// the slope. (In the textbooks: the length, or norm, of the
// gradient.)
export const steepness = (g) => Math.hypot(g[0], g[1]);

// The leash (gradient clipping by norm, the rule Pascanu, Mikolov
// and Bengio wrote down in 2013): if the slope is steeper than
// the leash, shrink it to the leash's length. Same direction,
// just shorter. If it's gentler, leave it alone.
export function leash(g, max) {
  const s = steepness(g);
  if (s <= max) return g;
  return [(g[0] * max) / s, (g[1] * max) / s];
}

// One step, as in Toy 2.3: straight downhill, learning rate times
// the slope, but the slope goes through the leash first. So no
// step can ever be longer than learning rate × leash.
export function step(w, g, rate, max = Infinity) {
  const s = leash(g, max);
  return [w[0] - rate * s[0], w[1] - rate * s[1]];
}

// The same step, packed for the map's walker. When the leash cuts,
// it keeps a note of how steep the ground really was.
export function leashed({ rate, max = Infinity }) {
  return {
    name: "leashed",
    init: () => ({}),
    next(w, g, state) {
      const cut = steepness(g) > max ? steepness(g) : null;
      return { w: step(w, g, rate, max), state, size: rate, note: cut };
    },
  };
}
