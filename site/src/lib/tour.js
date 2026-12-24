// lib/tour.js · the guided tour every toy shares: steps as data, a card Siggy talks from, free play.
// v0.1 · 23DEC2026 · Flame Johnson (lifted out of Toy 1's toy.js so every toy behaves the same)
//
// Practical: a toy gives the tour its steps, a storage key, `apply(step)` (set the toy's state for
// that step's presets) and `render()` (draw the toy). The tour owns the card (#tour-*), the dots,
// Back/Next/Skip, the reset link, the arrow keys in instructor view, the phone-friendly scroll,
// and remembering where the learner was. The toy can override what the card says with `card()`.
//
// Markup it expects (TourCard.astro writes it): .tour, #tour-step, #tour-title, #tour-face,
// #tour-say, #tour-task, #tour-note, #tour-back, #tour-next, #tour-free, [data-dot], #reset,
// and .stage-col (the pinned stage on phones).
//
// Philosophical: learners meet a dozen toys; the tour should feel like the same friend each time.
// The toys differ in what they teach, never in how you move through them.

const $ = (sel, root = document) => root.querySelector(sel);
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`tour.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function createTour({ steps, storageKey, apply, render, card }) {
  if (!Array.isArray(steps) || !steps.length) throw new Error("tour.js: no steps");
  for (const fn of [apply, render]) if (typeof fn !== "function") throw new Error("tour.js: apply and render are required");
  const t = { mode: "tour", step: 0 };

  // Progress lives on this device only. Storage can be off in private browsing; losing the
  // bookmark is fine, so a storage error must not break the toy.
  const load = () => { try { return JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch { return {}; } };
  const save = (extra = {}) => {
    try { localStorage.setItem(storageKey, JSON.stringify({ ...load(), step: t.step, mode: t.mode, ...extra })); } catch { /* see load */ }
  };

  // On a phone the stage is pinned to the top, and a new step's words can land under it.
  function reveal() {
    if (!matchMedia("(max-width: 960px)").matches) return;
    const tour = need(".tour"), stage = $(".stage-col");
    if (!stage) return;
    if (tour.getBoundingClientRect().top < stage.getBoundingClientRect().bottom) {
      tour.style.scrollMarginTop = `${stage.offsetHeight + 8}px`;
      tour.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
    }
  }

  function paint() {
    const s = steps[t.step];
    const base = t.mode === "free"
      ? { kicker: "Free play · Siggy says", title: "Everything's on the bench", say: "All the controls are yours.", task: "", note: "", face: "happy" }
      : { kicker: `Step ${t.step + 1} of ${steps.length} · Siggy says`, title: s.title, say: s.say, task: s.task || "", note: s.note || "", face: s.face || "happy" };
    const c = { ...base, ...(card ? card({ mode: t.mode, step: s, index: t.step }) || {} : {}) };
    need("#tour-step").textContent = c.kicker;
    need("#tour-title").textContent = c.title;
    need("#tour-say").textContent = c.say;
    need("#tour-task").textContent = c.task;
    need("#tour-note").textContent = c.note;
    need("#tour-note").hidden = !c.note;
    need("#tour-face").src = `/art/siggy-face-${c.face}.webp`;
    need("#tour-back").disabled = t.mode === "tour" && t.step === 0;
    need("#tour-back").textContent = t.mode === "free" ? "Back to the tour" : "Back";
    need("#tour-next").hidden = t.mode === "free";
    need("#tour-next").textContent = t.step === steps.length - 1 ? "Free play" : "Next";
    // On the last step Next already says "Free play", so the skip link would only repeat it.
    need("#tour-free").hidden = t.mode === "free" || t.step === steps.length - 1;
    document.querySelectorAll("[data-dot]").forEach((d, i) => { d.dataset.on = String(t.mode === "tour" && i === t.step); });
    const bench = $("[data-bench]");
    if (bench) bench.dataset.mode = t.mode;
  }

  function draw(opts) { render(opts); paint(); }

  function goto(i, { user = false } = {}) {
    t.mode = "tour";
    t.step = Math.max(0, Math.min(steps.length - 1, i));
    apply(steps[t.step]);
    save();
    draw();
    if (user) reveal();
  }
  function free({ user = false } = {}) {
    t.mode = "free";
    save();
    draw();
    if (user) reveal();
  }
  const user = { user: true };
  const next = () => (t.mode === "free" ? null : t.step === steps.length - 1 ? free(user) : goto(t.step + 1, user));
  const back = () => (t.mode === "free" ? goto(steps.length - 1, user) : goto(t.step - 1, user));

  need("#tour-next").addEventListener("click", next);
  need("#tour-back").addEventListener("click", back);
  need("#tour-free").addEventListener("click", () => free(user));
  document.querySelectorAll("[data-dot]").forEach((d, i) => d.addEventListener("click", () => goto(i, user)));
  // "Start the tour again" sits below the bench; on a wide screen, bring the toy back into view
  // (the landscape builder's catch, 23 Dec). Phones already pin the stage, so they're left alone.
  $("#reset")?.addEventListener("click", () => {
    goto(0, user);
    const bench = $("[data-bench]");
    if (bench && !matchMedia("(max-width: 960px)").matches && bench.getBoundingClientRect().top < 0)
      bench.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
  });
  document.addEventListener("keydown", (e) => {
    if (!document.documentElement.classList.contains("instructor") || e.target.matches("input, button, select, textarea")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); back(); }
  });

  return {
    get mode() { return t.mode; },
    get step() { return steps[t.step]; },
    get index() { return t.step; },
    goto, free, draw, load, save,
    /** Start where the learner left off. */
    start() {
      const saved = load();
      if (saved.mode === "free") { goto(steps.length - 1); free(); }
      else goto(Number.isInteger(saved.step) ? saved.step : 0);
      const bench = $("[data-bench]");
      if (bench) bench.dataset.ready = "true";
    },
    /** Leave the tour for free play without moving the page (a toy's own buttons use this). */
    leave() { if (t.mode === "tour") { t.mode = "free"; save(); } },
  };
}

// Instructor view: the same page, big, for a projector. Shared by every toy (Base.astro calls it).
export function wireInstructorView() {
  const btn = $("#instructor-toggle");
  if (!btn) return;
  const root = document.documentElement;
  const set = (on) => {
    root.classList.toggle("instructor", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "Reading view" : "Instructor view";
    // ?view=instructor lets a teacher bookmark the big view. Some embedded frames refuse history
    // changes; the view still works without the bookmark, so that's not an error.
    const u = new URL(location.href);
    if (on) u.searchParams.set("view", "instructor"); else u.searchParams.delete("view");
    try { history.replaceState(null, "", u); } catch { /* bookmark unavailable here */ }
  };
  btn.addEventListener("click", () => set(!root.classList.contains("instructor")));
  set(new URL(location.href).searchParams.get("view") === "instructor");
}
