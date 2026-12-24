// tests/word2vec.test.js · the promises behind Toy 3.5, "Words Near Words".
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: mixed company never counts, even passing through a group)
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
// Philosophical: the page says "most random starts", "salmon and tuna never share a line", "the
// real pair's score goes up", "sometimes mirror-flipped". Each of those is a count or a check
// on the very runs the toy makes, so each gets a test.

import { describe, expect, it } from "vitest";
import {
  DIARY, LITTLE, GROUPS, KINDS, VOCAB, BLORP, DIARY_WORDS, SETTINGS, BLORP_LINES, JOBS,
  newSession, jobsNow, blorpNear, sameGroupCount, groupOf, kindsOf,
} from "../src/toys/word2vec/world.js";
import { STEPS, SHOW_ALL } from "../src/toys/word2vec/steps.js";
import { facts, GOAL, word2vecGuide } from "../src/toys/word2vec/guide.js";
import { words, cosine } from "../src/widgets/words/sgns.js";

const lineFor = (k) => BLORP_LINES.find((l) => l.key === k).text;
const trained = (passes = 200, seed = SETTINGS.seed) => { const s = newSession(seed); for (let p = 0; p < passes; p++) s.pass(); return s; };
const withLines = (s, keys, passes) => { s.setLines([...DIARY, ...keys.map(lineFor)]); for (let p = 0; p < passes; p++) s.pass(); return s; };
const f = facts();

describe("the diary", () => {
  it("is thirty lines using exactly the 21 grouped words (no blorp), each group seven words", () => {
    expect(DIARY).toHaveLength(30);
    const used = new Set(DIARY.flatMap((l) => words(l, LITTLE)));
    expect(used.size).toBe(21);
    for (const w of used) expect(KINDS).toContain(groupOf(VOCAB.indexOf(w)));
    for (const k of KINDS) expect(GROUPS[k].words).toHaveLength(7);
    expect(used.has("blorp")).toBe(false);
    expect(VOCAB[BLORP]).toBe("blorp");
    expect(DIARY_WORDS).toBe(21);
  });
  it("blorp's lines use only words the map has, one kind each", () => {
    for (const l of BLORP_LINES) {
      const ws = words(l.text, LITTLE);
      expect(ws).toContain("blorp");
      for (const w of ws) expect(VOCAB).toContain(w);
      expect(KINDS).toContain(l.kind);
    }
  });
});

describe("what training does (the numbers the page states)", () => {
  it("on the first random start, every word finds a same-group nearest neighbor by pass 100", () => {
    expect(f.startSame).toBeLessThan(DIARY_WORDS / 2);
    expect(f.allBy).not.toBeNull();
    expect(f.allBy).toBeLessThanOrEqual(100);
    expect(sameGroupCount(trained(200).m)).toBe(DIARY_WORDS);
  });
  it("most of the first twenty random starts sort all 21 words within 200 passes, not all", () => {
    expect(f.seeds).toBe(20);
    expect(f.full).toBeGreaterThanOrEqual(18);
    expect(f.full).toBeLessThan(20); // the page says "most", and explains the rest
  });
  it("some random starts come out mirror-flipped", () => {
    expect(f.mirrored).toBe(true);
  });
  it("salmon and tuna never share a line, yet end up side by side and pointing the same way", () => {
    expect(f.shareLine).toBe(false);
    expect(f.tunaSalmon.cos).toBeGreaterThan(0.99);
    expect(f.tunaSalmon.dist).toBeLessThan(0.5);
    expect(STEPS.find((s) => s.id === "company").say).toMatch(/never share a line/);
  });
  it("at the nudge step's preset (30 passes), most nudges raise the real pair's score, and most random scores fall", () => {
    expect(f.nudgesUp / f.nudges).toBeGreaterThanOrEqual(0.95);
    expect(f.randomsDown).toBeGreaterThan(0.7);
    expect(STEPS.find((s) => s.id === "nudge").say).toMatch(/not every one/);
  });
  it("from 'ate', meal words are about 1 alike, nap words about 0.7, play words about 0", () => {
    expect(f.ate.meal.lo).toBeGreaterThan(0.99);
    expect(f.ate.nap.lo).toBeGreaterThan(0.6);
    expect(f.ate.nap.hi).toBeLessThan(0.8);
    expect(Math.abs(f.ate.play.lo)).toBeLessThan(0.1);
    expect(Math.abs(f.ate.play.hi)).toBeLessThan(0.1);
  });
  it("at that step's preset, the closest tip to 'ate' isn't one of its three most alike (the two kinds of near differ)", () => {
    const m = trained(200).m, a = VOCAB.indexOf("ate");
    const tips = [...Array(DIARY_WORDS).keys()].filter((i) => i !== a).sort((x, y) => Math.hypot(m.word[a][0] - m.word[x][0], m.word[a][1] - m.word[x][1]) - Math.hypot(m.word[a][0] - m.word[y][0], m.word[a][1] - m.word[y][1]));
    const alike = [...Array(DIARY_WORDS).keys()].filter((i) => i !== a).sort((x, y) => cosine(m.word[a], m.word[y]) - cosine(m.word[a], m.word[x])).slice(0, 3);
    expect(alike).not.toContain(tips[0]);
  });
});

describe("the tour's words, at their presets", () => {
  it("step 4's note: the nap spoke sits between the other two (so it points fairly close to both)", () => {
    const m = trained(200).m;
    const ang = (g) => { const [x, y] = GROUPS[g].words.reduce(([a, b], w) => { const v = m.word[VOCAB.indexOf(w)], l = Math.hypot(v[0], v[1]); return [a + v[0] / l, b + v[1] / l]; }, [0, 0]); return Math.atan2(y, x); };
    const gap = (a, b) => { let d = Math.abs(a - b) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d; };
    const [meal, play, nap] = ["meal", "play", "nap"].map(ang);
    expect(gap(meal, nap) + gap(nap, play)).toBeCloseTo(gap(meal, play), 6); // nap is between
    expect(STEPS.find((s) => s.id === "near").note).toMatch(/between the other two/);
  });
  it("the diary keeps the three kinds of line apart: every training pair stays inside a group (the page says so)", () => {
    const s = newSession(1);
    for (const [a, b] of s.corpus.pairs) expect(groupOf(a)).toBe(groupOf(b));
    expect(STEPS[0].say).toMatch(/never share a line/);
  });
});

describe("the tour", () => {
  it("has five to eight steps, each with a try-it, using only known parts of the bench", () => {
    expect(STEPS.length).toBeGreaterThanOrEqual(5);
    expect(STEPS.length).toBeLessThanOrEqual(8);
    for (const s of STEPS) {
      expect(s.task, s.id).toBeTruthy();
      for (const g of s.show) expect(SHOW_ALL).toContain(g);
      expect(typeof s.set.passes).toBe("number");
    }
    expect(STEPS.at(-1).id).toBe("blorp");
  });
  it("no preset hands over a job: blorp has no lines and sits at the middle at every step", () => {
    for (const st of STEPS) {
      const s = trained(st.set.passes);
      expect(s.m.word[BLORP]).toEqual([0, 0]);
      expect(blorpNear(s.m)).toEqual([]);
      expect(jobsNow(s.m, [])).toEqual([]);
    }
  });
  it("the words a step picks exist", () => {
    for (const st of STEPS) if (st.set.pick) expect(VOCAB).toContain(st.set.pick);
  });
});

describe("the challenge: three jobs for blorp", () => {
  it("each job can be done: two lines of a kind and ten passes put blorp among that group", () => {
    const two = { meal: ["ate", "licked"], play: ["chased", "batted"], nap: ["napped", "slept"] };
    for (const k of KINDS) {
      const s = withLines(trained(200), two[k], 10);
      expect(jobsNow(s.m, two[k]), k).toEqual([k]);
    }
  });
  it("one line is enough, given a few more passes", () => {
    for (const [k, line] of [["meal", "ate"], ["play", "chased"], ["nap", "napped"]]) {
      const s = withLines(trained(200), [line], 30);
      expect(jobsNow(s.m, [line]), k).toEqual([k]);
    }
  });
  it("a job needs the company and the place to agree: lines alone don't count until training moves blorp", () => {
    const s = trained(200);
    s.setLines([...DIARY, lineFor("ate")]);
    expect(jobsNow(s.m, ["ate"])).toEqual([]); // still at the middle
    s.pass();
    // and a blorp sitting among meal words counts as a meal word only if it has a meal line
    const t = withLines(trained(200), ["ate", "licked"], 20);
    expect(jobsNow(t.m, ["ate"])).toEqual(["meal"]);
    expect(jobsNow(t.m, ["chased"])).toEqual([]);
  });
  it("change blorp's company and it moves: meal lines, then play lines instead", () => {
    const s = withLines(trained(200), ["ate", "licked"], 20);
    expect(jobsNow(s.m, ["ate", "licked"])).toEqual(["meal"]);
    withLines(s, ["chased", "batted"], 60);
    expect(jobsNow(s.m, ["chased", "batted"])).toEqual(["play"]);
  });
  it("works on other random starts too", () => {
    let ok = 0;
    for (let seed = 1; seed <= 10; seed++) {
      const s = withLines(trained(200, seed), ["napped", "slept"], 30);
      if (jobsNow(s.m, ["napped", "slept"]).includes("nap")) ok++;
    }
    expect(ok).toBeGreaterThanOrEqual(8);
  });
  it("mixed company never counts, not even while blorp drifts through a group mid-run (the audit's case)", () => {
    // play + nap lines: before v0.2, both groups ticked as blorp passed through them and it came
    // to rest between groups. Now no frame of the run counts, wherever blorp happens to be.
    for (const mix of [["chased", "napped"], ["ate", "slept"], ["batted", "licked", "curled"]]) {
      expect(kindsOf(mix).length).toBeGreaterThan(1);
      const s = trained(200);
      s.setLines([...DIARY, ...mix.map(lineFor)]);
      for (let p = 0; p < 200; p++) { s.pass(); expect(jobsNow(s.m, mix), `${mix} pass ${p}`).toEqual([]); }
    }
    // and a blorp sitting among meals doesn't count as a meal find once it has any other kind of line
    const t = withLines(trained(200), ["ate", "licked"], 20);
    expect(jobsNow(t.m, ["ate", "licked"])).toEqual(["meal"]);
    expect(jobsNow(t.m, ["ate", "licked", "chased"])).toEqual([]);
  });
  it("the page and the guide state the rule as judged: every line of that kind", () => {
    for (const j of JOBS) expect(j.want).toMatch(/every line it has is a/);
    expect(JSON.stringify(word2vecGuide(""))).toMatch(/every blorp line to be of that kind/);
  });
  it("three jobs, one per kind", () => {
    expect(JOBS.map((j) => j.key)).toEqual(KINDS);
  });
});

describe("the guide for AI helpers", () => {
  it("states the page's goal and only the page's controls", () => {
    const g = word2vecGuide("// code");
    expect(g.goal.startsWith(GOAL[0].toUpperCase() + GOAL.slice(1))).toBe(true);
    const text = JSON.stringify(g);
    for (const word of ["blorp", "Play", "nudge", "random start"]) expect(text).toContain(word);
    expect(g.steps).toBe(STEPS);
    expect(text).toContain(`all 21 do by pass ${f.allBy}`);
  });
  it("keeps the history straight: negative sampling is the second 2013 paper's", () => {
    const sci = word2vecGuide("").science.join(" ");
    expect(sci).toMatch(/Negative sampling came in a second paper/);
    expect(sci).toMatch(/doesn't mention negative sampling/);
  });
});
