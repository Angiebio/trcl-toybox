// batch.js: the mini-batch walk in "A Few at a Time".
// This is the real code the toy runs, shown as it is. No libraries.
import { slope } from "./hill.js";

// A random number maker you can replay: the same seed always gives
// the same numbers, so shuffle no. 3 is the same for everyone.
// (Mulberry32, a tiny well-known generator.)
export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Shuffle the cards fairly (the Fisher-Yates shuffle).
export function shuffle(n, rand) {
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// Deal the weigh-ins out a few at a time. When the deck runs out,
// shuffle and start again. (One pass through the deck: an epoch.)
export function dealer(n, size, rand) {
  let order = [];
  let next = n;
  return () => {
    if (next + size > n) {
      order = shuffle(n, rand);
      next = 0;
    }
    const hand = order.slice(next, next + size);
    next += size;
    return hand;
  };
}

// The slope from just this handful of weigh-ins. It's a guess at
// the whole litter's slope: noisy, but right on average. Then she
// steps against it with step() from hill.js, as before.
export function batchSlope(w, points, hand) {
  return slope(w, hand.map((i) => points[i]));
}
