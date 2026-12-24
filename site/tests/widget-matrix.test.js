// tests/widget-matrix.test.js · the matrix widget's number printing and shading (grid.js).
// v0.1 · 24DEC2026 · Flame Johnson (somrec builder)
// Practical: fmtGuess never prints a guess as a whole number of paws it hasn't reached (3.96 isn't
// "4.0", the challenge's line), uses a true minus sign, and agrees with toFixed(1) everywhere else;
// shadeOf maps 1..5 paws onto 0..1, clamped.
// Philosophical: a guess of 3.96 printed as "4.0" would tell a learner she'd found a 4-paw toy and
// then refuse to tick it. The printing has to be as honest as the arithmetic.

import { describe, expect, it } from "vitest";
import { fmtGuess, shadeOf } from "../src/widgets/matrix/grid.js";

describe("fmtGuess and shadeOf", () => {
  it("prints one decimal, with a true minus sign", () => {
    expect(fmtGuess(3.14)).toBe("3.1");
    expect(fmtGuess(-0.37)).toBe("\u22120.4");
    expect(fmtGuess(0.04)).toBe("0.0");
    expect(fmtGuess(-0.04)).toBe("0.0");
    expect(fmtGuess(NaN)).toBe("");
  });
  it("never rounds a guess up onto a whole number it hasn't reached", () => {
    expect(fmtGuess(3.96)).toBe("3.96");
    expect(fmtGuess(3.999)).toBe("3.99");
    expect(fmtGuess(0.97)).toBe("0.97");
    expect(fmtGuess(4.0)).toBe("4.0");
    expect(fmtGuess(4.04)).toBe("4.0");
    // over a sweep: the printed number is never at or above a whole number the guess is below
    for (let x = 0; x <= 6; x += 0.0007) {
      const printed = Number(fmtGuess(x).replace("\u2212", "-"));
      expect(Math.floor(printed) <= Math.floor(x) + 1e-9).toBe(true);
    }
  });
  it("shades 1 paw as 0 and 5 paws as 1, clamped", () => {
    expect(shadeOf(1)).toBe(0);
    expect(shadeOf(5)).toBe(1);
    expect(shadeOf(3)).toBe(0.5);
    expect(shadeOf(-2)).toBe(0);
    expect(shadeOf(7)).toBe(1);
    expect(shadeOf(NaN)).toBe(0);
  });
});
