// tests/widget-som.test.js · the som widget's words for colors (colors.js).
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
// Practical: every color gets the name of the nearest of 27 named colors; the crayon box's four
// corners have the names the page uses; the label ink on a square always reads at 4.5:1 or better
// (checked over a sweep of colors, and it follows from the luminance arithmetic too).
// Philosophical: "not color alone" is a promise to some of the people using this map. The names
// have to be right and the letters have to be legible, or the promise is empty.

import { describe, expect, it } from "vitest";
import { NAMED, nameOf, codeOf, rgb255, css, say, luminance, inkOn, contrast } from "../src/widgets/som/colors.js";

describe("colors.js", () => {
  it("has 27 named colors with distinct names and three-letter codes, each named as itself", () => {
    expect(NAMED).toHaveLength(27);
    expect(new Set(NAMED.map((c) => c.name)).size).toBe(27);
    expect(new Set(NAMED.map((c) => c.code)).size).toBe(27);
    for (const c of NAMED) {
      expect(c.code).toHaveLength(3);
      expect(nameOf(c.rgb)).toBe(c.name);
      expect(codeOf(c.rgb)).toBe(c.code);
    }
  });
  it("names each color for the nearest named color (checked the slow way over a grid of colors)", () => {
    const d2 = (a, b) => a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0);
    for (let r = 0; r <= 255; r += 17) for (let g = 0; g <= 255; g += 17) for (let b = 0; b <= 255; b += 17) {
      const c = [r / 255, g / 255, b / 255];
      const ds = NAMED.map((n) => d2(n.rgb, c));
      const min = Math.min(...ds);
      // ties sit exactly halfway between two levels; either name is nearest there
      expect(ds[NAMED.findIndex((n) => n.name === nameOf(c))]).toBeCloseTo(min, 12);
    }
  });
  it("names the crayon box's corners green, orange, sky blue and pink, and its middle gray", () => {
    const g = 128 / 255;
    expect(nameOf([0, g, 0])).toBe("green");
    expect(nameOf([1, g, 0])).toBe("orange");
    expect(nameOf([0, g, 1])).toBe("sky blue");
    expect(nameOf([1, g, 1])).toBe("pink");
    expect(nameOf([0.5, g, 0.5])).toBe("gray");
  });
  it("prints numbers out of 255, clamped", () => {
    expect(rgb255([1, 0.5, 0])).toEqual([255, 128, 0]);
    expect(rgb255([1.2, -0.1, 0.25])).toEqual([255, 0, 64]);
    expect(css([1, 0.5, 0])).toBe("rgb(255 128 0)");
    expect(say([1, 128 / 255, 0])).toBe("orange (red 255, green 128, blue 0)");
  });
  it("label ink reads at 4.5:1 or better on every color", () => {
    expect(luminance([0, 0, 0])).toBe(0);
    expect(luminance([1, 1, 1])).toBeCloseTo(1, 12);
    let worst = Infinity;
    for (let r = 0; r <= 255; r += 5) for (let g = 0; g <= 255; g += 5) for (let b = 0; b <= 255; b += 5) {
      const c = [r / 255, g / 255, b / 255];
      worst = Math.min(worst, contrast(c, inkOn(c)));
    }
    expect(worst).toBeGreaterThanOrEqual(4.5);
    // the worst case in principle: black and white tie where (L + 0.05)² = 0.0525, giving about 4.58
    expect(Math.sqrt(0.0525) / 0.05).toBeGreaterThan(4.5);
  });
});
