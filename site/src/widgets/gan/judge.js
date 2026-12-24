// judge.js: how the toy decides what a forger's fakes cover.
// This is the exact rule behind every "both humps" on the page.
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)

import { fake } from "./gan.js";

// 400 random numbers, evenly spread from -1 to 1, so a forger
// is always judged on the same fakes (no luck in the judging).
export const ZS = Array.from({ length: 400 },
  (_, i) => -1 + (i + 0.5) / 200);

// The forger's 400 fakes, as nap lengths.
export const fakesOf = (gan, toNap) => ZS.map((z) => toNap(fake(gan, z)));

// What share of the naps fall in each hump's zone ([lo, hi] in
// minutes, ends included).
export function shares(naps, zones) {
  const inZone = ([lo, hi]) =>
    naps.filter((x) => x >= lo && x <= hi).length / naps.length;
  return { catnap: inZone(zones.catnap), long: inZone(zones.long) };
}

// A hump counts as covered when at least a fifth of the fakes
// land in its zone. (Siggy's real naps: about half in each.)
export const ENOUGH = 0.2;
export function verdict(s, enough = ENOUGH) {
  const c = s.catnap >= enough, l = s.long >= enough;
  return c && l ? "both" : c ? "catnap" : l ? "long" : "neither";
}

// A hop: the fakes cover one hump only, then later the other
// one only, with no "both" in between ("neither" checks, while
// the crowd is on its way, don't break a hop).
export function hopCounter() {
  const h = { hops: 0, last: null, at: [] };
  h.see = (v, round) => {
    if (v === "both") h.last = null;
    if (v !== "catnap" && v !== "long") return;
    if (h.last && h.last !== v) { h.hops++; h.at.push(round); }
    h.last = v;
  };
  return h;
}
