// widgets/graphnet/graph.js · the shape of a friendship web: who is joined to whom, how many
// friendships apart two members are, which groups can hear each other at all.
// v0.1 · 24DEC2026 · Flame Johnson (graph builder)
//
// Practical: pure functions on a graph given as a member count n and a list of friendships
// [[a, b], ...] (undirected, no repeats, no self-friendships). Both chapter-10 toys use it:
//   friendsOf(n, edges)        each member's friends, in a stable order
//   hops(friends, from)        friendships away from one member (Infinity if out of reach)
//   farthest(friends, from)    the largest of those: rounds needed to reach everyone
//   groups(friends)            which separate friend group each member is in (0, 1, ...)
//   bridges(n, edges)          friendships whose loss splits a group in two
//   toggle(edges, a, b)        join two members, or cut them apart if they were joined
//   sameEdges(x, y)            the same friendships, in any order?
// Philosophical: breadth-first search is the friendship web read in rings: first your friends,
// then theirs. Message passing walks the same rings, one round each, so this file is the ruler
// the toys hold their claims against.

/** A friendship's name that doesn't care which end you start from. */
export const edgeKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);

/** Each member's friends, sorted, so the same web always reads the same way. */
export function friendsOf(n, edges) {
  const f = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    if (a === b || a < 0 || b < 0 || a >= n || b >= n) throw new Error(`graph.js: bad friendship ${a}-${b}`);
    f[a].push(b);
    f[b].push(a);
  }
  return f.map((list) => list.sort((x, y) => x - y));
}

/** Friendships away from `from` (breadth-first: first the friends, then theirs, ...). */
export function hops(friends, from) {
  const d = friends.map(() => Infinity);
  d[from] = 0;
  const queue = [from];
  for (let q = 0; q < queue.length; q++) {
    const u = queue[q];
    for (const v of friends[u]) if (d[v] === Infinity) { d[v] = d[u] + 1; queue.push(v); }
  }
  return d;
}

/** The farthest member from `from` (Infinity if someone can't be reached at all). */
export const farthest = (friends, from) => Math.max(...hops(friends, from));

/** Which separate group each member belongs to: members in different groups share no path. */
export function groups(friends) {
  const g = friends.map(() => -1);
  let next = 0;
  for (let s = 0; s < friends.length; s++) {
    if (g[s] >= 0) continue;
    hops(friends, s).forEach((d, i) => { if (d < Infinity) g[i] = next; });
    next++;
  }
  return g;
}
export const groupCount = (friends) => new Set(groups(friends)).size;

/** Friendships whose loss splits a group: tried one at a time, all of them (small webs only). */
export function bridges(n, edges) {
  const before = groupCount(friendsOf(n, edges));
  return edges.filter((e) => groupCount(friendsOf(n, edges.filter((x) => x !== e))) > before);
}

/** Join a and b, or cut them apart if they were already friends. Returns a new list. */
export function toggle(edges, a, b) {
  if (a === b) return edges;
  const k = edgeKey(a, b);
  return edges.some(([x, y]) => edgeKey(x, y) === k)
    ? edges.filter(([x, y]) => edgeKey(x, y) !== k)
    : [...edges, a < b ? [a, b] : [b, a]];
}

/** The two lists hold the same friendships. */
export function sameEdges(x, y) {
  const kx = new Set(x.map(([a, b]) => edgeKey(a, b)));
  return kx.size === y.length && y.every(([a, b]) => kx.has(edgeKey(a, b)));
}

/** How the learner's web differs from the original: friendships added and cut. */
export function changes(original, now) {
  const o = new Set(original.map(([a, b]) => edgeKey(a, b)));
  const m = new Set(now.map(([a, b]) => edgeKey(a, b)));
  return { added: [...m].filter((k) => !o.has(k)), cut: [...o].filter((k) => !m.has(k)) };
}
