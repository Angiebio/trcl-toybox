// tests/blame.test.js · the promises behind Toy 2.1, "Pass the Blame".
// v0.1 · 23DEC2026 · Flame Johnson
// Philosophical: Siggy quotes numbers ("my S passes on times 0.12", "the clue gets more blame"),
// and the missions promise they can be done and that the tour never does them for you. Each of
// those is a test.

import { describe, expect, it } from "vitest";
import { feel, roads } from "../src/widgets/graph/graph.js";
import { ENDS, GRAPHS, LOOK, MISSIONS, RANGES, RELAY, ROADS, START, meets, work } from "../src/toys/blame/relay.js";
import { STEPS } from "../src/toys/blame/steps.js";

const onGrid = (v, { min, max, step }) => v >= min - 1e-9 && v <= max + 1e-9 && Math.abs((v - min) / step - Math.round((v - min) / step)) < 1e-9;

describe("the two relays", () => {
  it("every step has a look, wide and on phones, and every graph has its end", () => {
    for (const [g, graph] of Object.entries(GRAPHS)) {
      for (const n of graph) {
        const lk = LOOK[g][n.id];
        expect(lk, `${g}.${n.id}`).toBeTruthy();
        expect(lk.at).toHaveLength(2);
        expect(lk.atN).toHaveLength(2);
      }
      expect(graph.map((n) => n.id)).toContain(ENDS[g]);
    }
  });
  it("the vacuum relay is Toy 1.1's neuron, cut small: the ouch is (σ(w·x + b) − y)²", () => {
    const { x, w, b, y } = START.relay;
    const a = 1 / (1 + Math.exp(-(w * x + b)));
    expect(work("relay", START.relay).value.L).toBeCloseTo((a - y) ** 2, 12);
    expect(x).toBe(0.6); // the robot vacuum's wiggle in Toy 1.1
  });
  it("starts on a real mistake: she pounced (answer above 0.5) when she should have stayed put", () => {
    const v = work("relay", START.relay).value;
    expect(v.a).toBeGreaterThan(0.5);
    expect(START.relay.y).toBe(0);
  });
});

describe("what Siggy says on the tour", () => {
  const w = work("relay", START.relay);
  it("step 3: her S passes on about 0.12, and dragging her mood up shrinks it", () => {
    expect(w.local.a[0]).toBeCloseTo(0.12, 2);
    const up = work("relay", { ...START.relay, b: 2 }).local.a[0];
    expect(up).toBeLessThan(w.local.a[0]);
  });
  it("step 3: the × passes on 'times the clue' to the pull, and the ouch passes on twice the miss", () => {
    expect(w.local.m[0]).toBe(START.relay.x);
    expect(w.local.L[0]).toBeCloseTo(2 * (w.value.a - START.relay.y), 12);
  });
  it("step 4: a +0.001 nudge matches the multiplied slopes closely; +0.1 drifts", () => {
    const product = roads(RELAY, w, "w", "L")[0].product;
    expect(product).toBeCloseTo(w.blame.w, 12);
    const small = feel(RELAY, START.relay, "w", 0.001, "L").perNudge, big = feel(RELAY, START.relay, "w", 0.1, "L").perNudge;
    expect(Math.abs(small - product) / product).toBeLessThan(0.002);
    expect(Math.abs(big - product) / product).toBeGreaterThan(0.01);
  });
  it("step 2: nudging the pull moves the steps after it and none of the others", () => {
    const { moved } = feel(RELAY, START.relay, "w", 0.1, "L");
    for (const id of ["x", "b", "y"]) expect(moved[id]).toBe(0);
    for (const id of ["m", "z", "a", "L"]) expect(moved[id]).not.toBe(0);
  });
  it("step 5: the clue carries more blame than the pull (because its road ends 'times the pull', 3)", () => {
    expect(w.blame.x).toBeGreaterThan(w.blame.w);
    expect(w.blame.x / w.blame.w).toBeCloseTo(START.relay.w / START.relay.x, 9);
  });
  it("step 6: the squeak's two roads add, and the second road grows more negative as the squeak gets louder", () => {
    const at = (s) => roads(ROADS, work("roads", { s }), "s", "u");
    expect(at(0.6)).toHaveLength(2);
    expect(at(0.6).reduce((t, r) => t + r.product, 0)).toBeCloseTo(0.8, 12);
    expect(at(1.4)[1].product).toBeLessThan(at(0.6)[1].product);
  });
  it("the science section's claim: the roads cancel where the urge is biggest (s = 1)", () => {
    let best = 0, bestS = 0;
    for (let k = 0; k <= 40; k++) { const s = k * 0.05; const u = work("roads", { s }).value.u; if (u > best) { best = u; bestS = s; } }
    expect(bestS).toBeCloseTo(1, 9);
    expect(work("roads", { s: 1 }).blame.s).toBe(0);
  });
});

describe("the missions", () => {
  // a setting a learner can actually reach with the sliders, for each mission
  const reach = {
    flip: { relay: { ...START.relay, y: 1 }, roads: START.roads },
    silent: { relay: { ...START.relay, x: 0 }, roads: START.roads },
    numb: { relay: { x: 1, w: 6, b: 0, y: 0 }, roads: START.roads },
    cancel: { relay: START.relay, roads: { s: 1 } },
  };
  it("each can be met with slider values a learner can set", () => {
    for (const m of MISSIONS) {
      const st = reach[m.key];
      expect(meets(st)[m.key], m.key).toBe(true);
      for (const [k, v] of Object.entries(st.relay)) if (RANGES[k]) expect(onGrid(v, RANGES[k]), `${m.key}.${k}`).toBe(true);
      expect(onGrid(st.roads.s, RANGES.s)).toBe(true);
    }
  });
  it("'a pull with no blame' needs the clue at zero: no other reachable setting zeroes it", () => {
    for (let wi = -12; wi <= 12; wi++) for (let bi = -8; bi <= 8; bi++) for (const y of [0, 1]) for (let xi = 1; xi <= 20; xi++) {
      const b = work("relay", { x: xi / 20, w: wi / 2, b: bi / 2, y }).blame.w;
      expect(b).not.toBe(0);
    }
  });
  it("no tour step's preset meets any mission (the tour never does them for you)", () => {
    let st = { relay: START.relay, roads: START.roads };
    for (const step of STEPS) {
      st = { relay: step.set?.relay || st.relay, roads: step.set?.roads || st.roads };
      const m = meets(st);
      for (const k of Object.keys(m)) expect(m[k], `${step.id}: ${k}`).toBe(false);
    }
  });
  it("every preset is on the sliders' grid and picks a real step", () => {
    for (const step of STEPS) {
      const set = step.set || {};
      for (const [k, v] of Object.entries(set.relay || {})) if (RANGES[k]) expect(onGrid(v, RANGES[k])).toBe(true);
      if (set.roads) expect(onGrid(set.roads.s, RANGES.s)).toBe(true);
      const g = set.graph || "relay";
      if (set.picked) expect(GRAPHS[g].map((n) => n.id)).toContain(set.picked);
    }
  });
});

// v0.2 · the claims added after the outside reviews (reviews/blame-v1/)
import { SAID } from "../src/toys/blame/steps.js";
import { fmtSigned } from "../src/widgets/graph/view.js";

describe("what the tour says now", () => {
  it("step 4: multiplying the slopes as shown lands on the blame as shown", () => {
    const shown = SAID.road.map(Number).reduce((p, x) => p * x, 1);
    expect(shown.toFixed(3)).toBe(SAID.bw);
    expect(SAID.bw).toBe(work("relay", START.relay).blame.w.toFixed(3));
  });
  it("step 4: a +0.001 nudge moves the ouch about 0.000125, which divided by 0.001 is the blame", () => {
    const f = feel(RELAY, START.relay, "w", 0.001, "L");
    expect(f.moved.L.toFixed(6)).toBe("0.000125");
    expect((f.moved.L / 0.001).toFixed(3)).toBe(SAID.bw);
  });
  it("step 3: into clue × pull, the pull's arrow passes on the clue and the clue's arrow the pull", () => {
    const w = work("relay", START.relay);
    expect(w.local.m).toEqual([START.relay.x, START.relay.w]); // [∂m/∂w, ∂m/∂x]
    expect(SAID.x).toBe("0.60");
    expect(SAID.w).toBe("3.00");
  });
  it("step 5: of her own settings, her mood moves the ouch more than her pull (its road ends ×1, the pull's ×0.6)", () => {
    const b = work("relay", START.relay).blame;
    expect(b.b).toBeGreaterThan(b.w);
    expect(b.w / b.b).toBeCloseTo(START.relay.x, 12);
  });
  it("step 6: fear is 0.60² = 0.36 and its arrow passes on ×1.20", () => {
    const r = work("roads", START.roads);
    expect(r.value.f.toFixed(2)).toBe("0.36");
    expect(r.local.f[0].toFixed(2)).toBe("1.20");
  });
  it("More to try: at s = 1 both a louder and a quieter squeak lower the urge (a top, not just flat)", () => {
    const u = (s) => work("roads", { s }).value.u;
    expect(u(1.05)).toBeLessThan(u(1));
    expect(u(0.95)).toBeLessThan(u(1));
  });
  it("mission 3 can't be won with mission 2's trick (clue at 0, a big mood)", () => {
    expect(meets({ relay: { x: 0, w: 3, b: 3, y: 0 }, roads: START.roads }).numb).toBe(false);
    expect(meets({ relay: { x: 0.5, w: 6, b: 4, y: 0 }, roads: START.roads }).numb).toBe(true); // the flat end
  });
  it("mission 1 needs a toy in the grass: with the vacuum (should 0), no reachable setting makes the pull's blame negative", () => {
    for (let wi = -12; wi <= 12; wi++) for (let bi = -8; bi <= 8; bi++) for (let xi = 0; xi <= 20; xi++) {
      expect(work("relay", { x: xi / 20, w: wi / 2, b: bi / 2, y: 0 }).blame.w).toBeGreaterThanOrEqual(0);
    }
  });
  it("a tiny blame never prints as an exact zero", () => {
    expect(fmtSigned(0.0000908)).toBe("+0.000091");
    expect(fmtSigned(-0.0004)).toBe("\u22120.00040");
    expect(fmtSigned(0)).toBe("0.000");
    expect(fmtSigned(0.125354)).toBe("+0.125");
  });
});
