// tests/dying-relu.test.js · Toy 4.4, "Dying ReLUs": every promise the page and its guide make.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/dying-relu-gemini/): step 2 after one press (blame clearly not zero), the purr
//   graph's floor, and the knock-out warnings' conditions.
// Philosophical: "exactly zero" and "can come back" pull in opposite directions, and the page says
// both. So both get tested: the dead helper's blame is 0 to the last bit, and there are real,
// checkable ways back (a lap on the ramp, a leak, and a unit whose inputs keep moving).

import { describe, expect, it } from "vitest";
import { shape, slope, run, blame, step, onRamp } from "../src/toys/dying-relu/purr.js";
import { LAPS, START, CHALLENGE, RATE, KILL, TRAIN, WARMTH, DEAD, lap, truePurr, train, wakeZone, leakOf, SHAPES, PURR_FLOOR } from "../src/toys/dying-relu/world.js";
import { STEPS, SAID, PRESETS, FIT_STEPS } from "../src/toys/dying-relu/steps.js";

const ouch = (p, laps = LAPS, leak = 0) => blame(p, laps, leak).ouch;
// the blame the slow way: nudge one number up and down and watch the ouch
function nudge(p, k, laps, leak, h = 1e-6) {
  const up = { ...p, [k]: p[k] + h }, dn = { ...p, [k]: p[k] - h };
  return (ouch(up, laps, leak) - ouch(dn, laps, leak)) / (2 * h);
}

describe("purr.js, the code the page shows", () => {
  it("ReLU is max(0, z); leaky lets leak × z through below zero; slopes 1 above zero, leak below", () => {
    expect(shape(0)(-2)).toBe(-0); expect(shape(0)(1.5)).toBe(1.5);
    expect(shape(0.1)(-2)).toBeCloseTo(-0.2, 12); expect(slope(0.1)(-2)).toBe(0.1); expect(slope(0)(3)).toBe(1);
  });
  it("blame matches a nudge for every number, for ReLU and both leaks (away from the corner)", () => {
    const ps = [START, CHALLENGE, { w: -0.7, b: 0.4, v: 1.3, c: -0.2 }, { w: 2.1, b: -0.95, v: 0.6, c: 0.3 }];
    for (const s of SHAPES) for (const p of ps) {
      const g = blame(p, LAPS, s.leak).g;
      for (const k of ["w", "b", "v", "c"]) expect(g[k]).toBeCloseTo(nudge(p, k, LAPS, s.leak), 6);
    }
  });
  it("a small step lowers the ouch", () => {
    for (const p of [START, CHALLENGE, PRESETS.trained]) expect(ouch(step(p, LAPS, 0, 0.1))).toBeLessThanOrEqual(ouch(p));
  });
  it("the five practice laps follow Siggy's real purr, 2 × (warmth − 0.4) above 0.4 and 0 below", () => {
    expect(LAPS.map((l) => l.warmth)).toEqual([0.1, 0.3, 0.5, 0.7, 0.9]);
    expect(LAPS.map((l) => +l.purr.toFixed(10))).toEqual([0, 0, 0.2, 0.6, 1]);
    expect(truePurr(1.3)).toBeCloseTo(1.8, 12);
  });
});

describe("the tour's words match the tour's numbers", () => {
  it("step 1–2: one press of Train at 0.5 fits the laps closely, with exactly the two cold laps on the flat side", () => {
    const p = PRESETS.trained;
    expect(FIT_STEPS).toBe(TRAIN);
    expect(ouch(p)).toBeLessThan(0.001);
    // "my guess for them is just my own mood, which training has brought to about 0"
    expect(Math.abs(p.c)).toBeLessThan(0.01);
    // and the blame step 2 asks about is clearly not zero (it prints with four decimals, not "just over 0")
    const g = blame(p, LAPS, 0).g;
    expect(Math.abs(g.w)).toBeGreaterThan(0.001);
    expect(Math.abs(g.b)).toBeGreaterThan(0.001);
    expect(run(p, LAPS, 0).map((r) => r.total > 0)).toEqual([false, false, true, true, true]);
    expect(SAID.fitRamp).toBe(3);
  });
  it("step 3: one step at 6 (twelve times the usual 0.5) puts every lap on the flat side", () => {
    expect(KILL / RATE.start).toBe(12);
    expect(onRamp(START, LAPS)).toBe(5);
    expect(onRamp(DEAD, LAPS)).toBe(0);
  });
  it("step 4: the dead helper's blame on its pull, its mood and Siggy's pull is exactly 0, and stays 0", () => {
    let p = DEAD;
    for (let t = 0; t < 300; t++) {
      const g = blame(p, LAPS, 0).g;
      expect([g.w, g.b, g.v]).toEqual([0, 0, 0]);
      p = step(p, LAPS, 0, RATE.start);
    }
    expect([p.w, p.b, p.v]).toEqual([DEAD.w, DEAD.b, DEAD.v]);
  });
  it("step 4: only Siggy's own mood learns, to the average purr (0.36), and the ouch stops falling there", () => {
    const p = PRESETS.settled;
    expect(p.c.toFixed(2)).toBe(SAID.mean);
    expect(SAID.mean).toBe("0.36");
    const avg = LAPS.reduce((s, l) => s + l.purr, 0) / 5;
    const half = LAPS.reduce((s, l) => s + 0.5 * (l.purr - avg) ** 2, 0) / 5;
    expect(ouch(p)).toBeCloseTo(half, 8);
    expect(ouch(train(p, LAPS, 0, RATE.start, 1000))).toBeCloseTo(half, 8);
  });
  it("step 5: the wake zone starts at warmth 1.16, and a lap warmer than that wakes the helper within two steps", () => {
    expect(SAID.wake).toBe("1.16");
    for (const x of [1.2, 1.3, 1.4, 1.5, 1.6]) {
      const L = [...LAPS, lap(x)];
      expect(DEAD.w * x + DEAD.b).toBeGreaterThan(0);
      let p = PRESETS.settled, t = 0;
      while (onRamp(p, LAPS) === 0 && t < 2) { p = step(p, L, 0, RATE.start); t++; }
      expect(onRamp(p, LAPS), `lap ${x}`).toBeGreaterThan(0);
      expect(ouch(train(p, L, 0, RATE.start, 1000), L)).toBeLessThan(1e-6);
    }
  });
  it("step 5: a lap outside the band (its total below zero) changes nothing for the helper", () => {
    for (const x of [0.95, 1.05, 1.15]) {
      const L = [...LAPS, lap(x)];
      const p = train(PRESETS.settled, L, 0, RATE.start, 300);
      expect([p.w, p.b, p.v]).toEqual([PRESETS.settled.w, PRESETS.settled.b, PRESETS.settled.v]);
    }
  });
  it("step 6: a leak of 0.1 gets a lap back in 51 steps, 0.01 in 492, and both then fit the laps", () => {
    expect([SAID.leak1, SAID.leak01]).toEqual([51, 492]);
    for (const leak of [0.1, 0.01]) {
      const p = train(PRESETS.settled, LAPS, leak, RATE.start, 2000);
      expect(onRamp(p, LAPS)).toBe(3);
      expect(ouch(p, LAPS, leak)).toBeLessThan(1e-3);
    }
  });
});

describe("the challenge", () => {
  const rates = (a, b) => Array.from({ length: Math.round((b - a) * 10) + 1 }, (_, k) => +(a + k / 10).toFixed(1));
  it("the challenge's helper starts alive (no preset knocks it out for you)", () => {
    expect(onRamp(CHALLENGE, LAPS)).toBe(4);
    for (const st of STEPS) expect(onRamp(PRESETS[st.set.from], LAPS) > 0 || st.id !== "challenge").toBe(true);
  });
  it("one step at any learning rate from 6.0 to 10 knocks the challenge's helper out, and 5.9 doesn't", () => {
    expect(onRamp(step(CHALLENGE, LAPS, 0, 5.9), LAPS)).toBeGreaterThan(0);
    for (const r of rates(6, 10)) expect(onRamp(step(CHALLENGE, LAPS, 0, r), LAPS), `rate ${r}`).toBe(0);
  });
  it("up to 9.1, any lap in the orange band (its start, middle or end) wakes the helper within one Train press", () => {
    for (const r of rates(6, 9.1)) {
      const d = step(CHALLENGE, LAPS, 0, r), wz = wakeZone(d);
      expect(wz.empty, `rate ${r}`).toBe(false);
      for (const x of [Math.ceil((wz.from + 0.005) * 100) / 100, Math.round(((wz.from + wz.to) / 2) * 100) / 100, wz.to]) {
        const L = [...LAPS, lap(x)];
        let p = d, t = 0;
        while (onRamp(p, LAPS) === 0 && t < TRAIN) { p = step(p, L, 0, RATE.start); t++; }
        expect(onRamp(p, LAPS), `rate ${r}, lap ${x}`).toBeGreaterThan(0);
      }
    }
  });
  it("at 9.2 the band is a sliver and Siggy's pull from the helper has turned negative: a lap inside it can fail (the hint says so)", () => {
    const d = step(CHALLENGE, LAPS, 0, 9.2);
    expect(d.v).toBeLessThan(0);
    const L = [...LAPS, lap(1.59)];
    expect(d.w * 1.59 + d.b).toBeGreaterThan(0);
    expect(onRamp(train(d, L, 0, RATE.start, 2000), LAPS)).toBe(0);
  });
  it("from 9.3 up, no lap on the graph would land on the ramp (the toy says so)", () => {
    for (const r of rates(9.3, 10)) expect(wakeZone(step(CHALLENGE, LAPS, 0, r)).empty, `rate ${r}`).toBe(true);
  });
  it("from every knock-out rate up to 10, a leak of 0.1 brings a practice lap back within four Train presses", () => {
    for (const r of rates(6, 10)) {
      let p = step(CHALLENGE, LAPS, 0, r), t = 0;
      while (onRamp(p, LAPS) === 0 && t < 4 * TRAIN) { p = step(p, LAPS, 0.1, RATE.start); t++; }
      expect(onRamp(p, LAPS), `rate ${r}`).toBeGreaterThan(0);
    }
  });
  it("the wake zone is where a lap's total is above zero, for either sign of the pull", () => {
    expect(wakeZone({ w: 2, b: -1 })).toEqual({ from: 0.5, to: WARMTH.max, empty: false });
    expect(wakeZone({ w: -2, b: 1 })).toEqual({ from: 0, to: 0.5, empty: false });
    expect(wakeZone({ w: -1, b: -0.2 }).empty).toBe(true);
    expect(wakeZone({ w: 0, b: 0.3 }).empty).toBe(false);
    expect(leakOf("leaky01")).toBe(0.01);
    expect(() => leakOf("softplus")).toThrow(/softplus/);
  });
});

describe("why the rate goes back to 0.5 after a giant step", () => {
  it("rescuing at the giant rate runs away: the numbers pass a million within 30 steps", () => {
    let p = step(CHALLENGE, LAPS, 0, 6.5), t = 0;
    while (t < 30 && [p.w, p.b, p.v, p.c].every((v) => Number.isFinite(v) && Math.abs(v) < 1e6)) { p = step(p, LAPS, 0.1, 6.5); t++; }
    expect(t).toBeLessThan(30);
  });
  it("while dead, at rate 0.5 each step closes half the gap between Siggy's mood and the average purr", () => {
    let p = DEAD;
    for (let i = 0; i < 5; i++) {
      const q = step(p, LAPS, 0, 0.5);
      expect(q.c - 0.36).toBeCloseTo(0.5 * (p.c - 0.36), 12);
      p = q;
    }
  });
});

describe("a dead unit woken from upstream (the page's two-layer example)", () => {
  // x → unit A = relu(a·x + α) → unit B = relu(u·A + β) → y = vA·A + vB·B + c.
  // B starts dead (its total is below zero for every example). A keeps learning through its own
  // road to y, its answers grow, and B's totals cross zero: B wakes without ever getting blame.
  it("B gets exactly zero blame while dead, yet comes back because A's answers move", () => {
    const X = [0.2, 0.4, 0.6, 0.8, 1.0], Y = X.map((x) => 3 * x);
    let n = { a: 1, al: 0, u: 1, be: -1.05, vA: 0.5, vB: 1, c: 0 };
    const fwd = (n, x) => { const zA = n.a * x + n.al, A = Math.max(0, zA), zB = n.u * A + n.be, B = Math.max(0, zB); return { zA, A, zB, B, y: n.vA * A + n.vB * B + n.c }; };
    const deadB = (n) => X.every((x) => fwd(n, x).zB <= 0);
    expect(deadB(n)).toBe(true);
    let woke = null;
    for (let t = 1; t <= 2000 && woke === null; t++) {
      const g = { a: 0, al: 0, u: 0, be: 0, vA: 0, vB: 0, c: 0 };
      X.forEach((x, k) => {
        const r = fwd(n, x), m = (r.y - Y[k]) / X.length;
        const dB = m * n.vB * (r.zB > 0 ? 1 : 0);
        const dA = (m * n.vA + dB * n.u) * (r.zA > 0 ? 1 : 0);
        g.c += m; g.vA += m * r.A; g.vB += m * r.B; g.u += dB * r.A; g.be += dB; g.a += dA * x; g.al += dA;
      });
      if (deadB(n)) expect([g.u, g.be, g.vB]).toEqual([0, 0, 0]);
      for (const k in n) n[k] -= 0.05 * g[k];
      if (!deadB(n)) woke = t;
    }
    expect(woke).not.toBe(null);
  });
});

describe("Gemini's review, answered (24 Dec)", () => {
  const rates = Array.from({ length: 100 }, (_, k) => (k + 1) / 10);
  it("the purr graph's floor sits below every guess one step can make, from any tour helper at any rate", () => {
    for (const [name, p0] of Object.entries(PRESETS)) {
      expect(p0.c, name).toBeGreaterThan(PURR_FLOOR);
      for (const r of rates) {
        const p = step(p0, LAPS, 0, r);
        for (let k = 0; k <= 160; k++) expect(run(p, [{ warmth: k / 100 }], 0)[0].purr, `${name} rate ${r}`).toBeGreaterThan(PURR_FLOOR);
      }
    }
    // the old floor (−0.3) hid the tour's knocked-out guess, her mood alone
    expect(DEAD.c).toBeLessThan(-0.3);
  });
  it("the knock-out warnings: from 9.2 Siggy's pull has flipped, from 9.3 the band has left the graph, below 9.2 neither", () => {
    for (const r of rates.filter((x) => x >= 6)) {
      const d = step(CHALLENGE, LAPS, 0, r);
      expect(d.v <= 0, `rate ${r}`).toBe(r >= 9.2 - 1e-9);
      expect(wakeZone(d).empty, `rate ${r}`).toBe(r >= 9.3 - 1e-9);
    }
  });
  it("a dead helper's blame on Siggy's pull is 0 because its answer is 0, and on its own numbers because the slope is 0", () => {
    const rows = run(DEAD, LAPS, 0);
    expect(rows.every((r) => r.answer === 0)).toBe(true);
    expect(rows.every((r) => r.total <= 0)).toBe(true);
  });
});
