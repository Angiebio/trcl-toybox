// rules.js · Toy 9.5's challenge: three things to find with a cover, each checked on the trained
// network, for covers the learner placed.
// v0.1 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
//
// Practical: judge(progress, t) takes what the bench knows about the cover on show:
//   { digit (the true digit, or null for a drawing), plain (the answer uncovered), paper and ink
//     (the answers with the cover filled each way), fill (which one is on show), net, own }
// and ticks any part earned now. Nothing counts on the untrained network, for a drawing's
// unknown digit (parts 1 and 2), or for a cover a tour step placed (none does).
// Philosophical: each part is one of the honest surprises of an occlusion test: covering can
// hurt, covering can help, and what you cover with changes the answer.

export const PARTS = [
  { key: "mind", name: "Change its mind",
    needs: "on a digit it reads right, put a cover that changes its answer" },
  { key: "fix", name: "Fix a misread",
    needs: "on a digit it reads wrong, put a cover that makes it right" },
  { key: "fill", name: "Paper or ink?",
    needs: "put a cover where a paper cover and an ink cover give different answers" },
];

export const newProgress = () => Object.fromEntries(PARTS.map((p) => [p.key, false]));
export const doneCount = (p) => PARTS.filter((x) => p[x.key]).length;

export function earns(t) {
  if (!t || !t.own || t.net !== "trained" || !t.covered) return [];
  const now = t.fill === "ink" ? t.ink : t.paper;
  const out = [];
  if (t.digit !== null && t.plain === t.digit && now !== t.digit) out.push("mind");
  if (t.digit !== null && t.plain !== t.digit && now === t.digit) out.push("fix");
  if (t.paper !== t.ink) out.push("fill");
  return out;
}

export function judge(progress, t) {
  const fresh = earns(t).filter((k) => !progress[k]);
  for (const k of fresh) progress[k] = true;
  return fresh;
}
