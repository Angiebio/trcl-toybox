// format.js · Toy 4.7's way of saying very big numbers to people who don't use scientific notation
// every day: words up to trillions, then "about 3 × 10²²", and bytes in kilo-, mega-, giga-...
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: a number nobody can picture teaches nothing, so the dial also counts in drives.

const SUP = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
const sup = (n) => String(n).split("").map((c) => SUP[c]).join("");
const sig = (x) => String(+x.toPrecision(3));

/** 2 → "2"; 10000 → "10,000"; 1e6 → "1 million"; 1.75e11 → "175 billion"; 3.06e22 → "about 3.06 × 10²²". */
export function big(n) {
  if (n < 1e6) return Math.round(n).toLocaleString("en-US");
  for (const [v, w] of [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"]]) if (n >= v && n < v * 1000) return `${sig(n / v)} ${w}`;
  const e = Math.floor(Math.log10(n)), m = n / 10 ** e;
  return `about ${m === 1 ? "" : `${sig(m)} × `}10${sup(e)}`;
}

/** Bytes in the decimal units drive makers use: 16 → "16 bytes"; 4e12 → "4 TB". */
export function bytes(b) {
  const units = [[1e21, "ZB"], [1e18, "EB"], [1e15, "PB"], [1e12, "TB"], [1e9, "GB"], [1e6, "MB"], [1e3, "KB"]];
  for (const [v, u] of units) if (b >= v) return `${sig(b / v)} ${u}`;
  return `${b} bytes`;
}
