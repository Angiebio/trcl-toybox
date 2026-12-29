// teach.test.js · the instructor page's promises: every toy it links is live, every toy has a
// question, every session fits the class, and every misconception is in the source it cites.
// v0.1 · 29DEC2026 · Flame Johnson
// Philosophical: a misconceptions list is itself a claim about the world. This test makes each one
// point to the page in our own records where a fact-checker found it, word for word.
import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { TOYS, CHAPTERS } from "../src/toys/registry.js";
import { PATHS, QUESTIONS, MISCONCEPTIONS, SESSION_MINUTES, sourceName } from "../src/lib/teach.js";

const live = new Map(TOYS.filter((t) => t.status === "live").map((t) => [t.slug, t]));
const root = new URL("../../", import.meta.url);
const sourcePath = (src) => new URL(src === "BUILDING-A-TOY.md" ? src : `research/${src}`, root);

describe("teach: suggested sessions", () => {
  it("links only live toys, in a class-sized session", () => {
    for (const p of PATHS) {
      for (const slug of [...p.toys, ...p.more]) expect(live.has(slug), `${p.id}: ${slug}`).toBe(true);
      expect(p.toys.length).toBeGreaterThanOrEqual(2);
      expect(p.toys.length).toBeLessThanOrEqual(5);
      const play = p.toys.reduce((s, slug) => s + live.get(slug).minutes, 0);
      // at least ten minutes left for opening and talk
      expect(play, p.id).toBeLessThanOrEqual(SESSION_MINUTES - 10);
    }
  });
  it("has unique ids and no toy twice in one session", () => {
    expect(new Set(PATHS.map((p) => p.id)).size).toBe(PATHS.length);
    for (const p of PATHS) expect(new Set([...p.toys, ...p.more]).size).toBe(p.toys.length + p.more.length);
  });
});

describe("teach: discussion questions", () => {
  it("gives every live toy at least one question, and no question to a toy that doesn't exist", () => {
    for (const slug of live.keys()) expect(QUESTIONS[slug]?.length, slug).toBeGreaterThanOrEqual(1);
    for (const slug of Object.keys(QUESTIONS)) expect(live.has(slug), slug).toBe(true);
  });
  it("keeps to one or two questions a toy, each ending in a question mark", () => {
    for (const [slug, qs] of Object.entries(QUESTIONS)) {
      expect(qs.length, slug).toBeLessThanOrEqual(2);
      for (const q of qs) expect(q.trim().endsWith("?"), `${slug}: ${q}`).toBe(true);
    }
  });
});

describe("teach: misconceptions", () => {
  it("covers every chapter", () => {
    for (const c of CHAPTERS) expect(MISCONCEPTIONS[c.n]?.length, `chapter ${c.n}`).toBeGreaterThanOrEqual(3);
  });
  it("finds every one, word for word, in the source it cites", () => {
    for (const [ch, list] of Object.entries(MISCONCEPTIONS)) {
      for (const m of list) {
        const path = sourcePath(m.src);
        expect(existsSync(path), `${ch}: ${m.src}`).toBe(true);
        const text = readFileSync(path, "utf8");
        expect(text.includes(m.find), `chapter ${ch}: "${m.find}" not in ${m.src}`).toBe(true);
        expect(m.wrong.length).toBeGreaterThan(0);
        expect(m.right.length).toBeGreaterThan(0);
      }
    }
  });
  it("names its sources in plain words", () => {
    expect(sourceName("toy-01-facts.md")).toBe("Toy 1.1 fact packet");
    expect(sourceName("toy-11-facts.md")).toBe("Chapter 11 fact packet");
    expect(sourceName("toy-5.3-facts.md")).toBe("Toy 5.3 fact packet");
    expect(sourceName("toy-1.4-1.5-1.6-facts.md")).toBe("Toys 1.4, 1.5, 1.6 fact packet");
  });
});
