// zoomies.js · the synthetic world behind Chapter 5's curve toys (5.1, 5.2, 5.4): how lively
// Siggy is at each hour of the day.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: Siggy's real rhythm is a smooth made-up curve, RHYTHM(hour), on a 0–10 "liveliness"
// scale: a lull around midnight, a busy peak near dawn, a midday nap, a bigger peak near dusk. A
// day's checks are that curve plus a little day-to-day wobble (a bell curve with spread NOISE),
// drawn from a seeded generator, so "day 1" is the same day for everyone and the tests can count
// over hundreds of days. Every number here is SYNTHETIC. What grounds the shape: studies that
// tracked colony cats around the clock found two daily peaks, near dawn and dusk, with lulls at
// midday and midnight (Parker et al. 2019, Animal Biotelemetry; 2022, Animals), though real cats
// vary and house cats often follow their people (research/toy-5.1-5.2-5.4-facts.md F10.1–F10.4).
//
// Philosophical: a world we wrote ourselves, so we can do what no real study can: hand Siggy a
// fresh day as often as she likes, and know the true curve she's chasing. That's what lets a toy
// show bias and variance honestly instead of describing them.

import { seeded, gauss } from "../widgets/fit/rng.js";

export const DAY = [0, 24];        // hours
export const SCORE = [0, 10];      // the liveliness scale (a check can wobble a little past it)
export const WINDOW = [-1.5, 11.5]; // what the plots show: the scale, with room for a wobble past it
export const NOISE = 1;            // spread of the day-to-day wobble, in score points

const bump = (h, at, width) => Math.exp(-(((h - at) / width) ** 2) / 2);
/** Her real rhythm: the average day, which no single day's checks show exactly. */
export const RHYTHM = (h) => 2 + 5 * bump(h, 6.5, 1.9) + 5.8 * bump(h, 19, 2.3);

// What grounds the numbers, said once so every page says it the same way.
export const GROUNDING =
  "Synthetic: we made up these checks for the toy. The shape is borrowed from studies that tracked colony cats around the clock: activity peaked near dawn and dusk and dipped at midday and midnight. Real cats vary, and house cats often follow their people's schedule.";

/**
 * One day's checks at the given hours: the rhythm plus that day's wobble. Not clipped to 0–10: a
 * wobbly check can, rarely, read a little past either end, like any noisy measurement. Clipping
 * would quietly change the wobble's size and break the exact bias–variance arithmetic (GPT's
 * review of Toy 5.1 caught it), so the plots simply leave a little room past both ends.
 */
export function checks(hours, seed) {
  const rand = seeded(seed);
  return hours.map((x) => ({ x, y: RHYTHM(x) + NOISE * gauss(rand) }));
}

/** Hours spread evenly-ish across the day: n checks, the first at `first`, `gap` hours apart. */
export const evenly = (n, first, gap) => Array.from({ length: n }, (_, i) => +(first + i * gap).toFixed(2));

/** n check times at random through the day (a seeded draw), in time order. */
export function randomHours(n, seed) {
  const rand = seeded(seed);
  return Array.from({ length: n }, () => +(DAY[0] + rand() * (DAY[1] - DAY[0])).toFixed(2)).sort((a, b) => a - b);
}

/** Clock time for an hour: 6.25 → "6:15 am". */
export function clock(h) {
  const t = Math.round(h * 60) % (24 * 60), hh = Math.floor(t / 60), mm = t % 60;
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${hh < 12 ? "am" : "pm"}`;
}

/** The plot's hour marks (a short form for narrow screens). */
export const HOUR_TICKS = [
  { v: 0, label: "midnight", short: "12a" }, { v: 6, label: "6 am", short: "6a" }, { v: 12, label: "noon", short: "12p" },
  { v: 18, label: "6 pm", short: "6p" }, { v: 24, label: "midnight", short: "12a" },
];
