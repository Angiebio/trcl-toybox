// widgets/som/colors.js · words and numbers for colors, so a color map never speaks in color alone.
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
//
// Practical: a color is [r, g, b], each 0 to 1. Every color gets a name: the nearest of 27 named
// colors at the corners, edge middles and center of the red-green-blue cube (each channel 0, 128
// or 255), so the nearest name is just each channel rounded to its nearest third. Each name has a
// three-letter code for a small square. rgb255 gives the numbers people know from color pickers;
// inkOn picks black or white text that reads on a given color (WCAG relative luminance).
//
//   nameOf(c)  → "salmon"         codeOf(c) → "sal"        rgb255(c) → [255, 128, 128]
//   say(c)     → "salmon (red 255, green 128, blue 128)"   css(c) → "rgb(255 128 128)"
//
// Philosophical: plenty of people see some of these colors as the same. A name and three numbers
// per square let anyone follow the sorting, by eye, by ear or by reading.

const NAMES = [
  // green 0
  ["black", "blk"], ["maroon", "mar"], ["red", "red"],
  ["navy", "nav"], ["purple", "pur"], ["rose", "ros"],
  ["blue", "blu"], ["violet", "vio"], ["magenta", "mag"],
  // green 128
  ["green", "grn"], ["olive", "olv"], ["orange", "org"],
  ["teal", "tea"], ["gray", "gry"], ["salmon", "sal"],
  ["sky blue", "sky"], ["periwinkle", "per"], ["pink", "pnk"],
  // green 255
  ["lime", "lim"], ["chartreuse", "cht"], ["yellow", "yel"],
  ["spring green", "spr"], ["mint", "mnt"], ["pale yellow", "pyl"],
  ["cyan", "cyn"], ["pale cyan", "pcy"], ["white", "wht"],
];
// index = green level × 9 + blue level × 3 + red level, each level 0, 1 or 2
const level = (v) => Math.max(0, Math.min(2, Math.round(v * 2)));
const slot = ([r, g, b]) => level(g) * 9 + level(b) * 3 + level(r);

/** The 27 named colors, each with its [r, g, b] (0 to 1). */
export const NAMED = NAMES.map(([name, code], i) => {
  const lv = [i % 3, Math.floor(i / 9), Math.floor(i / 3) % 3];
  return { name, code, rgb: lv.map((l) => [0, 128 / 255, 1][l]) };
});

export const nameOf = (c) => NAMES[slot(c)][0];
export const codeOf = (c) => NAMES[slot(c)][1];
export const rgb255 = (c) => c.map((v) => Math.max(0, Math.min(255, Math.round(v * 255))));
export const css = (c) => { const [r, g, b] = rgb255(c); return `rgb(${r} ${g} ${b})`; };
export function say(c) {
  const [r, g, b] = rgb255(c);
  return `${nameOf(c)} (red ${r}, green ${g}, blue ${b})`;
}

/** WCAG relative luminance of a color (0 black, 1 white). */
export function luminance(c) {
  const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = c.map((v) => lin(Math.max(0, Math.min(1, v))));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Black or white text, whichever reads better on color c. */
export function inkOn(c) {
  const L = luminance(c);
  // contrast with black (L + 0.05) / 0.05 against white 1.05 / (L + 0.05)
  return (L + 0.05) / 0.05 >= 1.05 / (L + 0.05) ? "#000" : "#fff";
}
export function contrast(c, ink) {
  const L = luminance(c), Li = ink === "#fff" ? 1 : 0;
  return (Math.max(L, Li) + 0.05) / (Math.min(L, Li) + 0.05);
}
