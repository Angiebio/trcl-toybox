// listen.js · message passing, the way Toy 10.1 does it.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//
// Each cat holds a number. In one round every cat hears its
// friends' numbers (the messages) and takes the average of
// those and its own (the update). All cats do it at once,
// from the numbers they had before the round began.
//
// `friends[i]` lists cat i's friends by number.

/** One round: every cat's new number is the average of its own
 *  number and its friends' numbers. With countSelf off, a cat
 *  averages only its friends' numbers. */
export function oneRound(nums, friends, countSelf = true) {
  return nums.map((own, i) => {
    const heard = friends[i].map((j) => nums[j]);
    const all = countSelf ? [own, ...heard] : heard;
    // no friends, and not counting itself: nothing to hear,
    // so it keeps its own number
    if (all.length === 0) return own;
    return all.reduce((s, v) => s + v, 0) / all.length;
  });
}

/** Run k rounds; returns every round's numbers, round 0 first. */
export function runRounds(nums, friends, k, countSelf = true) {
  const out = [nums];
  for (let r = 0; r < k; r++) {
    out.push(oneRound(out[out.length - 1], friends, countSelf));
  }
  return out;
}

/** Whose starting numbers are in cat i's number after k rounds.
 *  Counting itself, that's every cat within k friendships. Not
 *  counting itself, a cat hears only from cats exactly one step
 *  further on each round, so it can lose touch with some. */
export function heardFrom(friends, i, k, countSelf = true) {
  let reached = new Set([i]);
  for (let r = 0; r < k; r++) {
    const next = new Set();
    for (const c of reached) {
      // the same rule as oneRound: itself (if counted), its
      // friends, or, with neither, its own number again
      if (countSelf || friends[c].length === 0) next.add(c);
      for (const f of friends[c]) next.add(f);
    }
    reached = next;
  }
  return [...reached].sort((a, b) => a - b);
}

/** The weight each cat's starting number has in cat i's number
 *  after k rounds (cat i's number is a weighted average of the
 *  starts). Start cat j alone at 1 and everyone else at 0:
 *  whatever cat i ends up with is j's weight. */
export function shares(friends, i, k, countSelf = true) {
  return friends.map((_, j) => {
    const start = friends.map((__, c) => (c === j ? 1 : 0));
    return runRounds(start, friends, k, countSelf)[k][i];
  });
}

/** Where a connected group ends up after many rounds (counting
 *  itself): the average of its starting numbers, each cat
 *  counted once for itself and once per friend. */
export function settlesAt(nums, friends, group) {
  let top = 0, bottom = 0;
  for (const c of group) {
    const weight = friends[c].length + 1;
    top += weight * nums[c];
    bottom += weight;
  }
  return top / bottom;
}
