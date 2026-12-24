// tests/augment.test.js · the changes, the network, the survey, and every promise the "Same Cat,
// New Angle" page makes.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: the reviews' fixes, each with a test)
// Practical: the five changes (exhaustively, on all 700 digits: nudges of up to two squares never
// lose ink and undo exactly; mirror and upside down undo themselves); the network's sizes, its
// forward pass and its blame (checked against finite differences); re-teaching sample runs and
// matching survey.json exactly; the survey's claims the page and the tour state; the challenge's
// rules in whole counts; the tour's presets (none earns any part); the AI-helper guide.
// Philosophical: the page says "it learns the changes it's shown, true or false." A test can't
// watch it learn, but it can retrain it and count.

import { describe, expect, it } from "vitest";
import { SIZE, CHANGES, nudge, mirror, upsideDown, turn, vary, teach, test, done, STEPS as LESSON_STEPS, BATCH, FILTERS } from "../src/toys/augment/changes.js";
import { frame, summarize, floorPct, recipeKey, recipeOf, PARTS, LINES, judge, newProgress, versions, swaps69, hurtMost, KEYS } from "../src/toys/augment/score.js";
import { LESSONS, TEST, N, EACH, FIRST, AVG, KEY, RUNS, TOUR, SOURCE, survey, lessonsOf, way } from "../src/toys/augment/world.js";
import { STEPS } from "../src/toys/augment/steps.js";
import { augmentGuide, GOAL, BLURB } from "../src/toys/augment/guide.js";
import { agentsMd } from "../src/lib/agents.js";
import { makeNet, look, blame, makeCoach, study, shapeOf } from "../src/widgets/pixels/cnn.js";
import { seeded } from "../src/widgets/fit/rng.js";
import data from "../src/toys/augment/digits.json";
import code from "../src/toys/augment/changes.js?raw";

const ink = (img) => img.reduce((a, b) => a + b, 0);
const same = (a, b, eps = 1e-12) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) <= eps);
const ALL = [...LESSONS, ...TEST];

describe("the digits (digits.json)", () => {
  it("200 lessons, 20 of each, by the 30 training writers; 500 test digits, 50 of each, by 13 others", () => {
    expect(LESSONS).toHaveLength(200);
    expect(TEST).toHaveLength(500);
    for (let d = 0; d < 10; d++) {
      expect(LESSONS.filter((l) => l.digit === d)).toHaveLength(20);
      expect(TEST.filter((t) => t.digit === d)).toHaveLength(50);
    }
    expect(SOURCE).toMatchObject({ test: "optdigits-orig.windep", lessonWriters: 30, testWriters: 13, lessonPool: 2880, testPool: 1797 });
    expect(EACH).toBe(50);
  });
  it("every digit is 256 squares of 0-4 quarters, framed in 2 squares of paper", () => {
    for (const [, s] of [...data.lessons, ...data.test]) expect(s).toMatch(/^[0-4]{256}$/);
    for (const { img } of ALL) {
      for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
        if (r < 2 || c < 2 || r >= 18 || c >= 18) expect(img[r * SIZE + c]).toBe(0);
      }
    }
    expect(() => frame("123")).toThrow(/256/);
  });
  it("no test digit is a copy of a lesson", () => {
    const seen = new Set(data.lessons.map(([, s]) => s));
    expect(data.test.filter(([, s]) => seen.has(s))).toHaveLength(0);
  });
});

describe("the changes (changes.js)", () => {
  it("a nudge of up to 2 squares never loses ink, on every one of the 700 digits, and undoes exactly", () => {
    for (const { img } of ALL) {
      const total = ink(img);
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const n = nudge(img, dx, dy);
        expect(Math.abs(ink(n) - total)).toBeLessThan(1e-9);
        expect(same(nudge(n, -dx, -dy), img)).toBe(true);
      }
    }
  });
  it("moves ink the way the page says: dx right, dy down", () => {
    const img = new Float64Array(SIZE * SIZE); img[5 * SIZE + 5] = 1;
    expect(nudge(img, 2, 1)[6 * SIZE + 7]).toBe(1);
    expect(way(2, 1)).toBe("nudged 2 right, 1 down");
    expect(way(0, 0)).toBe("as written");
  });
  it("mirror and upside down each undo themselves; upside down is a half turn (row r, column c goes to 19 - r, 19 - c)", () => {
    for (const { img } of ALL.slice(0, 120)) {
      expect(same(mirror(mirror(img)), img)).toBe(true);
      expect(same(upsideDown(upsideDown(img)), img)).toBe(true);
      const u = upsideDown(img), m = mirror(img);
      for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
        expect(u[(SIZE - 1 - r) * SIZE + SIZE - 1 - c]).toBe(img[r * SIZE + c]);
        expect(m[r * SIZE + SIZE - 1 - c]).toBe(img[r * SIZE + c]);
      }
      expect(same(turn(img, 0), img, 1e-12)).toBe(true);
    }
  });
  it("but a turned digit, nudged two squares, can lose a little ink at the edge (the page says so)", () => {
    let lost = 0;
    for (const { img } of ALL) for (const deg of [-15, 15]) for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) {
      const t = turn(img, deg);
      if (ink(nudge(t, dx, dy)) < ink(t) - 1e-9) lost++;
    }
    expect(lost).toBeGreaterThan(0);
  });
  it("a small turn keeps a digit's ink on the card (within 2%)", () => {
    for (const { img } of ALL.slice(0, 100)) for (const deg of [-15, -7, 7, 15]) {
      expect(Math.abs(ink(turn(img, deg)) - ink(img)) / ink(img)).toBeLessThan(0.02);
    }
  });
  it("the dice: nudges of -2 to 2, each about a fifth of the time; mirror and upside down about half", () => {
    const rand = seeded(7), counts = {};
    const probe = new Float64Array(SIZE * SIZE); probe[10 * SIZE + 10] = 1;
    for (let k = 0; k < 5000; k++) {
      const out = CHANGES.sideways.roll(probe, rand);
      const at = out.indexOf(1) % SIZE - 10;
      counts[at] = (counts[at] || 0) + 1;
    }
    expect(Object.keys(counts).map(Number).sort((a, b) => a - b)).toEqual([-2, -1, 0, 1, 2]);
    for (const c of Object.values(counts)) expect(Math.abs(c / 5000 - 0.2)).toBeLessThan(0.02);
    let flipped = 0;
    for (let k = 0; k < 4000; k++) if (CHANGES.upside.roll(probe.map((_, i) => i), rand)[0] !== 0) flipped++;
    expect(Math.abs(flipped / 4000 - 0.5)).toBeLessThan(0.03);
  });
  it("vary uses only the allowed changes, in a fixed order", () => {
    const l = LESSONS[0];
    expect(vary(l.img, [], seeded(1))).toBe(l.img);
    expect(KEYS).toEqual(["turns", "mirror", "upside", "sideways", "updown"]);
    expect(recipeKey(["updown", "sideways"])).toBe("sideways+updown");
    expect(recipeOf("none")).toEqual([]);
    // nudges alone keep all ink; the strip's versions are the same every time
    for (const v of versions(l, ["sideways", "updown"])) expect(Math.abs(ink(v) - ink(l.img))).toBeLessThan(1e-9);
    expect(versions(l, ["upside"]).map((v) => ink(v))).toEqual(versions(l, ["upside"]).map((v) => ink(v)));
  });
});

describe("the network (widgets/pixels/cnn.js)", () => {
  const net = makeNet({ size: SIZE, filters: FILTERS, rand: seeded(3) });
  it("is 4 filters of 3 x 3, 18 x 18 maps, 9 x 9 after pooling, a reader of 324 numbers per digit: 3,290 numbers", () => {
    expect(shapeOf(20, 4)).toEqual({ size: 20, filters: 4, map: 18, pool: 9, flat: 324 });
    expect(net.F.length + net.fb.length + net.W.length + net.b.length).toBe(3290);
  });
  it("looks: maps are never negative, pooling keeps each window's biggest, shares add up to 1", () => {
    const r = look(net, LESSONS[3].img);
    for (const v of r.maps) expect(v).toBeGreaterThanOrEqual(0);
    const { map, pool } = net;
    for (let k = 0; k < FILTERS; k++) for (let i = 0; i < pool; i++) for (let j = 0; j < pool; j++) {
      const w = [0, 1].flatMap((a) => [0, 1].map((b) => r.maps[(k * map + 2 * i + a) * map + 2 * j + b]));
      expect(r.pooled[(k * pool + i) * pool + j]).toBe(Math.max(...w));
    }
    expect(r.shares.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    expect(r.guess).toBe(r.shares.indexOf(Math.max(...r.shares)));
    expect(() => look(net, [1, 2])).toThrow(/400/);
  });
  it("its blame is the true slope of the ouch (cross-entropy), checked by tiny nudges", () => {
    const img = LESSONS[57].img, digit = LESSONS[57].digit;
    // A new network's filter biases are exactly 0, so on blank paper every square sits exactly on
    // ReLU's corner, where the slope isn't defined (a tiny nudge up and down averages the two
    // sides). Check the slopes at a point off the corner, as any gradient check must.
    net.fb.set([0.05, -0.03, 0.02, -0.04]);
    const ouch = () => -Math.log(look(net, img).shares[digit]);
    const g = { F: new Float64Array(net.F.length), fb: new Float64Array(4), W: new Float64Array(net.W.length), b: new Float64Array(10) };
    blame(net, img, digit, g);
    const h = 1e-6;
    for (const [key, idxs] of [["F", [0, 5, 13, 22, 35]], ["fb", [0, 3]], ["W", [0, 400, 1777, 3000]], ["b", [2, 7]]]) {
      for (const i of idxs) {
        const keep = net[key][i];
        net[key][i] = keep + h; const up = ouch();
        net[key][i] = keep - h; const down = ouch();
        net[key][i] = keep;
        expect(g[key][i], `${key}[${i}]`).toBeCloseTo((up - down) / (2 * h), 5);
      }
    }
  });
  it("studying lowers the ouch on what it studied", () => {
    const n2 = makeNet({ size: SIZE, filters: 4, rand: seeded(5) }), coach = makeCoach(n2);
    const batch = LESSONS.slice(0, 40);
    const ouch = () => batch.reduce((s, l) => s - Math.log(look(n2, l.img).shares[l.digit]), 0);
    const before = ouch();
    for (let k = 0; k < 30; k++) study(n2, coach, batch.map((l) => l.img), batch.map((l) => l.digit));
    expect(ouch()).toBeLessThan(before * 0.5);
  });
});

describe("re-teaching sample runs gives exactly the survey's numbers", () => {
  const compact = (y) => ({ center: y.center, ring1: y.ring1, ring2: y.ring2, side2: y.side2, updown2: y.updown2, worst: y.worst.right, swaps: swaps69(y), perDigit: y.perDigit });
  const check = (key, run) => {
    const y = summarize(done(test(done(teach(LESSONS, recipeOf(key), run)), TEST)));
    const row = survey.recipes[key][run - 1];
    expect(row.run).toBe(run);
    expect(compact(y)).toEqual({ center: row.center, ring1: row.ring1, ring2: row.ring2, side2: row.side2, updown2: row.updown2, worst: row.worst, swaps: row.swaps, perDigit: row.perDigit });
    return y;
  };
  it("plain lessons, run 1: square for square, the grid the page shows first", () => {
    const y = check("none", 1);
    expect(y.right).toEqual(survey.first.right);
  }, 60000);
  it("sideways nudges, run 1, and upside down, run 2", () => {
    check(KEY.side, 1);
    check(KEY.upside, 2);
  }, 60000);
  it("teaching takes the steps the page states, in slices the page can show", () => {
    const walk = teach(LESSONS, [], 1, 120);
    const steps = [];
    let r = walk.next();
    while (!r.done) { steps.push(r.value.step); r = walk.next(); }
    expect(steps).toEqual([50, 100, 120]);
    expect([LESSON_STEPS, BATCH]).toEqual([1200, 20]);
  });
});

describe("the survey's claims (what the page and the tour say)", () => {
  const A = AVG;
  it(`covers every recipe the page names, ${RUNS} runs each, on the strangers' ${N} digits`, () => {
    expect(RUNS).toBe(20);
    for (const key of Object.values(KEY)) expect(survey.recipes[key]).toHaveLength(20);
    expect(survey.digits).toMatchObject({ test: "optdigits-orig.windep", testWriters: 13, tested: 500 });
  });
  it("plain lessons read digits as written well and two-square nudges badly", () => {
    expect(A.plain.raw.center).toBeGreaterThan(0.9);
    expect(A.plain.raw.ring2).toBeLessThan(0.4);
  });
  it("each part is earned by the recipe meant for it, and never by a recipe that isn't", () => {
    expect(A.ud.parts.only).toBeGreaterThanOrEqual(19);
    expect(A.side.parts.only).toBe(0);  // the tour's sideways recipe doesn't earn the up-and-down part
    expect(A.upside.parts.six).toBe(20);
    expect(A.both.parts.proof).toBeGreaterThanOrEqual(15);
    expect(A.bothTurns.parts.proof).toBeGreaterThanOrEqual(15);
    for (const x of [A.plain, A.side, A.ud, A.both, A.bothTurns, A.turns]) expect(x.maxSwaps).toBeLessThanOrEqual(1);
    expect(A.mirror.maxSwaps).toBeLessThan(LINES.swaps);
    for (const x of [A.plain, A.turns, A.mirror, A.upside]) { expect(x.parts.proof).toBe(0); expect(x.parts.only).toBe(0); }
    expect(A.plain.parts.six + A.side.parts.six + A.both.parts.six + A.turns.parts.six).toBe(0);
  });
  it("on run 1, the recipes the tour suggests earn their parts (both nudges; upside down added to them), and up-and-down nudges earn the part the tour leaves to the learner", () => {
    expect(survey.recipes[KEY.side][0].parts).toEqual([]);
    expect(survey.recipes[KEY.ud][0].parts).toContain("only");
    expect(survey.recipes[KEY.both][0].parts).toContain("proof");
    expect(survey.recipes["upside+sideways+updown"][0].parts).toContain("six");
  });
  it("the runs that miss the nudge-proof line fall short by less than a point (ring or middle)", () => {
    const misses = survey.recipes[KEY.both].filter((r) => !r.parts.includes("proof"));
    for (const r of misses) {
      expect(r.ring2 / (16 * N)).toBeGreaterThan(LINES.ring2 - 0.01);
      expect(r.center / N).toBeGreaterThan(LINES.center - 0.01);
    }
  });
  it("mirror, upside down and all five make digits as written worse in every run; all five most", () => {
    for (const x of [A.mirror, A.upside, A.all]) expect(x.worse).toBe(20);
    expect(A.all.raw.center).toBeLessThan(Math.min(A.mirror.raw.center, A.upside.raw.center) - 0.1);
  });
  it("nudges and small turns leave digits as written within a point; small turns do nothing for nudges", () => {
    for (const x of [A.side, A.both, A.turns]) expect(Math.abs(x.raw.center - A.plain.raw.center)).toBeLessThan(0.01);
    expect(Math.abs(A.turns.raw.ring2 - A.plain.raw.ring2)).toBeLessThan(0.03);
  });
  it("sideways nudges help sideways and do nothing for up and down (Siggy, step 4); both ways lift the ring", () => {
    expect(A.side.raw.side2).toBeGreaterThan(0.85);
    expect(A.side.raw.updown2).toBeLessThan(0.45);
    expect(A.side.raw.updown2).toBeLessThanOrEqual(A.plain.raw.updown2 + 0.02);
    expect(A.both.raw.ring2).toBeGreaterThan(0.8);
  });
});

describe("the challenge's rules (score.js)", () => {
  it("count in whole digits, and percents are cut, never rounded up across a line", () => {
    expect(floorPct(399, 500)).toBe("79");
    expect(floorPct(400, 500)).toBe("80");
    expect(floorPct(6399, 8000, 1)).toBe("79.9");
    expect(floorPct(29, 100)).toBe("29");
  });
  it("credit needs the learner's own recipe", () => {
    const y = summarize({ right: survey.first.right, mixups: survey.first.mixups, n: N });
    const p = newProgress();
    const fake = { ...y, ring2: y.ring2Of, updown2: y.pairOf, side2: 0, mixupsOf: () => 9 };
    expect(judge(p, { yours: fake, plain: y, own: false })).toEqual([]);
    expect(judge(p, { yours: fake, plain: y, own: true }).sort()).toEqual(["only", "proof", "six"]);
  });
  it("the lines are the ones the page states", () => {
    expect(LINES).toEqual({ ring2: 0.8, center: 0.9, swaps: 4, shown: 0.8, other: 0.5 });
    expect(PARTS[1].needs).toMatch(/up and down at least 80%.*left and right stay under 50%/);
    expect(PARTS.map((p) => p.name)).toEqual(["Nudge-proof", "Only what it's shown", "Six or nine?"]);
    expect(PARTS[0].needs).toMatch(/80%.*90%/);
    expect(PARTS[2].needs).toMatch(/at least 4 times/);
  });
  it("hurtMost names the digit a recipe hurt most", () => {
    const plain = { perDigit: [50, 50, 50, 50, 50, 50, 50, 50, 50, 50], each: Array(10).fill(50) };
    const yours = { perDigit: [50, 49, 50, 50, 50, 50, 41, 50, 50, 44], each: Array(10).fill(50) };
    expect(hurtMost(yours, plain)).toEqual({ digit: 6, drop: 9, plain: 50, now: 41, of: 50 });
  });
});

describe("the tour and the guide", () => {
  it("eight steps, the last Your turn; only steps 1 and 2 set a recipe, and it's none (which earns nothing on any run)", () => {
    expect(STEPS).toHaveLength(8);
    expect(STEPS.at(-1)).toMatchObject({ id: "challenge", title: "Your turn" });
    STEPS.forEach((s, i) => {
      if (i < 2) expect(s.set.recipe).toEqual([]);
      else expect(s.set.recipe).toBeUndefined();
    });
    for (const r of survey.recipes.none) expect(r.parts).toEqual([]);
  });
  it("step 1's numbers are run 1's, as the grid shows them", () => {
    expect(STEPS[0].say).toContain(`${FIRST.center} of 500 right, ${floorPct(FIRST.center, 500)}%`);
    expect(STEPS[0].say).toContain(`One square over, it gets ${TOUR.ring1}%`);
    expect(STEPS[0].say).toContain(`Two squares over, ${TOUR.ring2}%`);
    expect(STEPS[0].task).toContain(`${way(FIRST.worst.dx, FIRST.worst.dy)}, ${TOUR.worst.pct}%`);
    expect(STEPS[0].set.cell).toEqual([FIRST.worst.dx, FIRST.worst.dy]);
  });
  it("step 6 says the survey's costs, and only digits that exist", () => {
    expect(STEPS[5].say).toMatch(/Mirror cost \d+\.\d percentage points/);
    expect(lessonsOf(6)).toHaveLength(20);
  });
  it("the helper's guide has the page's goal, the parts, the label rule, the code, and no controls the page lacks", () => {
    const md = agentsMd(augmentGuide(code));
    expect(md).toContain(GOAL);
    expect(md).toContain(BLURB);
    for (const p of PARTS) expect(md).toContain(p.name);
    expect(md).toContain("180° rotation");
    expect(md).toContain("export function nudge");
    expect(md).not.toMatch(/slider|draw a digit/i);
    expect(md).not.toMatch(/learns the cat, not the pose/);
  });
});
