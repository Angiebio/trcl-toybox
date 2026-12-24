// tests/feature-maps.test.js · the network, the cover, and every promise the "What the Filters Saw"
// page makes.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: the reviewed wording and rounding)
// Practical: the browser's forward pass against numpy's on 120 held-out digits (shares and full
// maps); the sizes and scores the page states; the untrained network's maps (zero on blank
// paper, exhaustively); filter 5's numbers and favorite spots (recomputed); the cover and the
// sweep; the challenge's rules; every tour step's claim on the digit it sets; the guide.
// Philosophical: a page about not over-reading pictures had better not over-read its own.

import { describe, expect, it } from "vitest";
import { look, shapeOf } from "../src/widgets/pixels/cnn.js";
import { SIZE, COVER, netOf, cover, sweep, mapOf } from "../src/toys/feature-maps/inside.js";
import { NET, BLANK, FACTS, SCORE, FILTERS, EXAMPLES, MISREADS, FAVORITES, examplesOf, coverTests, frame, favoriteDigits } from "../src/toys/feature-maps/world.js";
import { PARTS, earns, judge, newProgress, doneCount } from "../src/toys/feature-maps/rules.js";
import { STEPS, STAR } from "../src/toys/feature-maps/steps.js";
import { featureMapsGuide, GOAL, BLURB } from "../src/toys/feature-maps/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import heldout from "./fixtures/feature-maps-heldout.json";
import code from "../src/toys/feature-maps/inside.js?raw";

describe("the network matches the Python that trained it", () => {
  it("on 120 held-out strangers' digits: the same answers, every share to six decimals", () => {
    expect(heldout.cases).toHaveLength(120);
    for (const c of heldout.cases) {
      const y = look(NET, frame(c.s));
      expect(y.guess, `digit #${c.i}`).toBe(c.read);
      c.shares.forEach((v, d) => expect(y.shares[d], `digit #${c.i}, share ${d}`).toBeCloseTo(v, 6));
    }
  });
  it("and the full maps of five of them, square for square", () => {
    heldout.maps0.forEach((m, n) => {
      const y = look(NET, frame(heldout.cases[n].s));
      m.forEach((v, i) => expect(y.maps[i]).toBeCloseTo(v, 5));
    });
  });
  it("is six 3 x 3 filters, 18 x 18 maps, 9 x 9 pooled, 4,930 numbers", () => {
    expect(shapeOf(20, 6)).toMatchObject({ map: 18, pool: 9, flat: 486 });
    expect(NET.F.length + NET.fb.length + NET.W.length + NET.b.length).toBe(4930);
    expect(FACTS.model.parameters).toBe(4930);
    expect(FILTERS).toBe(6);
  });
});

describe("the numbers the page states (net-facts.json)", () => {
  it("trained on 3,823 digits by 30 writers; tested once on 1,797 by 13 others", () => {
    expect([FACTS.train.digits, FACTS.train.writers, FACTS.test.digits, FACTS.test.writers]).toEqual([3823, 30, 1797, 13]);
    expect(SCORE.test).toEqual({ right: FACTS.test.right, n: 1797, pct: ((100 * FACTS.test.right) / 1797).toFixed(1) });
    expect(SCORE.test.pct).toBe("96.8");
    expect(SCORE.blank.pct).toBe("12.8");
    expect(SCORE.test.right / 1797).toBeGreaterThan(0.95);
  });
  it("the same network before its lessons reads under 20% right (guessing averages 10%)", () => {
    expect(SCORE.blank.right / SCORE.blank.n).toBeLessThan(0.2);
    expect(SCORE.blank.n).toBe(1797);
  });
  it("the steps were chosen from 2,000, 4,000 or 8,000 on the training writers", () => {
    expect(FACTS.model.tried.map((t) => t.steps)).toEqual([2000, 4000, 8000]);
    expect([2000, 4000, 8000]).toContain(FACTS.model.steps);
  });
});

describe("the untrained network: maps that follow the ink anyway", () => {
  it("its filter biases start at exactly 0", () => {
    expect(Array.from(BLANK.fb)).toEqual([0, 0, 0, 0, 0, 0]);
  });
  it("so its maps are exactly 0 wherever the filter sits on blank paper, on every digit on the bench", () => {
    for (const e of [...EXAMPLES, ...MISREADS]) {
      const y = look(BLANK, e.img);
      for (let k = 0; k < 6; k++) for (let r = 0; r < 18; r++) for (let c = 0; c < 18; c++) {
        let ink = 0;
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) ink += e.img[(r + i) * SIZE + c + j];
        if (ink === 0) expect(y.maps[(k * 18 + r) * 18 + c]).toBe(0);
      }
    }
  });
});

describe("filter 5 and the favorite spots", () => {
  it(`filter ${STAR + 1} is ink above, paper below`, () => {
    const w = Array.from(NET.F.subarray(STAR * 9, STAR * 9 + 9));
    expect(w[0] + w[1] + w[2]).toBeGreaterThan(1);
    expect(w[6] + w[7] + w[8]).toBeLessThan(-1);
  });
  it("each favorite spot is that filter's real map value on that training digit, and the brightest square of it", () => {
    FAVORITES.forEach((list, k) => {
      expect(list).toHaveLength(8);
      for (const f of list) {
        const m = mapOf(NET, look(NET, f.img), k);
        expect(m[f.r][f.c]).toBeCloseTo(f.value, 3);
        expect(Math.max(...m.flat())).toBeCloseTo(f.value, 3);
      }
    });
  });
  it(`filter ${STAR + 1}'s favorite spots are in at least four different digits`, () => {
    expect(new Set(favoriteDigits(STAR)).size).toBeGreaterThanOrEqual(4);
  });
});

describe("the cover and the sweep (inside.js)", () => {
  it("a cover sets exactly 16 squares to its fill and leaves the rest alone", () => {
    const img = EXAMPLES[0].img;
    for (const fill of [0, 1]) {
      const c = cover(img, 5, 7, fill);
      let changed = 0;
      for (let i = 0; i < SIZE * SIZE; i++) {
        const inside = Math.floor(i / SIZE) >= 5 && Math.floor(i / SIZE) < 9 && i % SIZE >= 7 && i % SIZE < 11;
        if (inside) expect(c[i]).toBe(fill); else expect(c[i]).toBe(img[i]);
        if (c[i] !== img[i]) changed++;
      }
      expect(changed).toBeLessThanOrEqual(COVER * COVER);
    }
  });
  it("the sweep tries all 17 x 17 spots and reports each one's share and answer", () => {
    const e = EXAMPLES[5], s = sweep(NET, e.img, e.digit);
    expect(s.spots).toBe(17);
    const y = look(NET, cover(e.img, 3, 9, 0));
    expect(s.share[3][9]).toBe(y.shares[e.digit]);
    expect(s.answer[3][9]).toBe(y.guess);
  });
  it("netOf builds the same network from the saved numbers", () => {
    const again = netOf({ size: 20, filters: 6, F: [Array.from(NET.F)], fb: Array.from(NET.fb), W: [Array.from(NET.W)], b: Array.from(NET.b) });
    expect(look(again, EXAMPLES[3].img).shares).toEqual(look(NET, EXAMPLES[3].img).shares);
  });
});

describe("the strangers' digits on the bench", () => {
  it("30 it reads right (three of each digit) and 6 it reads wrong", () => {
    expect(EXAMPLES).toHaveLength(30);
    for (let d = 0; d < 10; d++) expect(examplesOf(d)).toHaveLength(3);
    for (const e of EXAMPLES) expect(look(NET, e.img).guess).toBe(e.digit);
    expect(MISREADS).toHaveLength(6);
    for (const m of MISREADS) expect(look(NET, m.img).guess).not.toBe(m.digit);
  });
  it("every misread has a cover that fixes it; some digits change their answer under no single paper cover, most do", () => {
    for (const m of MISREADS) expect(coverTests(m.img, m.digit).some((t) => t.paper === m.digit || t.ink === m.digit)).toBe(true);
    const robust = EXAMPLES.filter((e) => coverTests(e.img, e.digit).every((t) => t.paper === e.digit)).length;
    expect(robust).toBeGreaterThan(0);
    expect(robust).toBeLessThan(EXAMPLES.length - 10);
  });
});

describe("the challenge's rules (rules.js)", () => {
  const base = { own: true, net: "trained", covered: true, digit: 3, plain: 3, paper: 3, ink: 3, fill: "paper" };
  it("each part, in its own words", () => {
    expect(earns({ ...base, paper: 8 })).toEqual(["mind", "fill"]);
    expect(earns({ ...base, plain: 5, paper: 3, ink: 5 })).toEqual(["fix", "fill"]);
    expect(earns({ ...base, plain: 5, paper: 5, ink: 3, fill: "ink" })).toEqual(["fix", "fill"]);
    expect(earns(base)).toEqual([]);
  });
  it("nothing counts without the learner's own cover, on the untrained network, or (parts 1-2) for a drawing", () => {
    expect(earns({ ...base, paper: 8, own: false })).toEqual([]);
    expect(earns({ ...base, paper: 8, net: "blank" })).toEqual([]);
    expect(earns({ ...base, paper: 8, covered: false })).toEqual([]);
    expect(earns({ ...base, digit: null, paper: 8 })).toEqual(["fill"]);
  });
  it("judge ticks each part once", () => {
    const p = newProgress();
    expect(judge(p, { ...base, paper: 8 })).toEqual(["mind", "fill"]);
    expect(judge(p, { ...base, paper: 8 })).toEqual([]);
    expect(doneCount(p)).toBe(2);
    expect(PARTS.map((x) => x.name)).toEqual(["Change its mind", "Fix a misread", "Paper or ink?"]);
  });
});

describe("the tour and the guide", () => {
  const at = (d) => examplesOf(d[0])[d[1]];
  it("eight steps, the last Your turn on the trained network; no step places a cover", () => {
    expect(STEPS).toHaveLength(8);
    expect(STEPS.at(-1)).toMatchObject({ id: "challenge", title: "Your turn" });
    expect(STEPS.at(-1).set.net).toBe("trained");
    for (const s of STEPS) expect(Object.keys(s.set)).not.toContain("at");
  });
  it("each step's claim holds for the digit it sets", () => {
    const step = (id) => STEPS.find((s) => s.id === id);
    expect(at(step("maps").set.digit).digit).toBe(3);
    const nine = at(step("cover").set.digit);
    expect(coverTests(nine.img, nine.digit).filter((t) => t.paper !== nine.digit).length).toBeGreaterThanOrEqual(10);
    const eight = at(step("fill").set.digit);
    expect(eight.digit).toBe(8);
    expect(coverTests(eight.img, 8).filter((t) => t.paper !== t.ink).length).toBeGreaterThanOrEqual(10);
    expect(step("blank").set.net).toBe("blank");
  });
  it("the words carry the files' numbers", () => {
    expect(STEPS[0].say).toContain(`${SCORE.test.pct}% of 1,797`);
    expect(STEPS[2].say).toContain(`at the bottom of a ${favoriteDigits(STAR)[0]}`);
    expect(STEPS[2].say).not.toMatch(/\ba a\b/);
    expect(STEPS[6].say).toContain(`${SCORE.blank.pct}%`);
  });
  it("the helper's guide has the goal, the parts, the code and the cautions, and no controls the page lacks", () => {
    const md = agentsMd(featureMapsGuide(code));
    expect(md).toContain(GOAL);
    expect(md).toContain(BLURB);
    for (const p of PARTS) expect(md).toContain(p.name);
    expect(md).toContain("export function cover");
    expect(md).toMatch(/not a concept/);
    expect(md).not.toMatch(/slider/i);
  });
});
