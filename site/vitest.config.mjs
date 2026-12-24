// vitest.config.mjs · how the toy box's tests run
// v0.1 · 24DEC2026 · Flame Johnson
//
// Practical: many of our tests are exhaustive checks on purpose (every dial setting, every batch,
// every set of square changes), because "can't" on a page needs a count behind it. Alone they take
// a second or two; with seven builders sharing the machine on 24 Dec, three of them crossed vitest's
// 5-second default and failed on time, never on a number. A minute is the ceiling instead.
// Philosophical: a test that fails because the room was busy teaches us to ignore red. The limit is
// there to catch a hang, not to race the clock.
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    testTimeout: 60_000,
  },
});
