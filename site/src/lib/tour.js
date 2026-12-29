// lib/tour.js · the guided tour every toy shares: steps as data, a card Siggy talks from, free play.
// v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the challenge line also shows on any step whose id is
//   "challenge", wherever it sits. Toy 8.1's challenge is step 6 of 7 and kept its own copy of the line;
//   now the tour covers it and the copy is gone, so the line can't appear twice.)
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: the challenge line. An audit of all 62 toys found each toy's
//   best "not yet" sentence sitting in #challenge-status, 1000px below the pinned stage on a phone; now
//   it's mirrored into a line inside the stage on the challenge step and in free play.)
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: a win you can't miss. Angie's 14-year-old played Toy 1.1 and
//   "can't tell when I've won": the only signs were small ticks and Siggy's face. Now the first time a
//   toy saves { solved: true }, a banner says so plainly, wherever the player has scrolled.)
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

  // The challenge line: whatever the toy writes in #challenge-status, shown inside the stage too, so a
  // player sees "2 of 5 right" or "Not yet: ..." where they're looking, not a scroll away. Hidden on
  // the tour's teaching steps; shown on the challenge step (id "challenge", usually the last step, Your
  // turn; not always: a toy may teach one more thing after it), on the last step and in free play. It's aria-hidden
  // because #challenge-status already speaks for itself (aria-live), and saying it twice is noise.
  const status = document.getElementById("challenge-status");
  const stageCol = $(".stage-col");
  let line = null;
  if (status && stageCol) {
    line = document.createElement("p");
    line.className = "stage-say";
    line.setAttribute("aria-hidden", "true");
    line.hidden = true;
    line.innerHTML = '<b class="stage-say__k">Your turn:</b> <span class="stage-say__t"></span>';
    stageCol.appendChild(line);
    new MutationObserver(() => syncLine()).observe(status, { childList: true, characterData: true, subtree: true });
  }
  function syncLine() {
    if (!line) return;
    const text = (status.textContent || "").trim();
    const onTurn = t.mode === "free" || t.step === steps.length - 1 || steps[t.step]?.id === "challenge";
    line.hidden = !text || !onTurn;
    const span = line.querySelector(".stage-say__t");
    if (span.textContent !== text) span.textContent = text;
  }

  // Progress lives on this device only. Storage can be off in private browsing; losing the
  // bookmark is fine, so a storage error must not break the toy.
  const load = () => { try { return JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch { return {}; } };
  const save = (extra = {}) => {
    const wasSolved = Boolean(load().solved);
    try { localStorage.setItem(storageKey, JSON.stringify({ ...load(), step: t.step, mode: t.mode, ...extra })); } catch { /* see load */ }
    // Every toy marks its challenge solved through here, so this is the one place a win is noticed.
    // Only the moment it turns from unsolved to solved: a reload of a solved toy stays quiet.
    if (extra.solved && !wasSolved) celebrate();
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
    syncLine();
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

// ---- the win banner (v0.2) ----
// Practical: a fixed card at the bottom of the screen, so it shows on a phone whatever is pinned or
// scrolled. It quotes the toy's own win line (#challenge-status, read a beat later so the toy has
// written it), offers the next toy (the chapter nav's link), and stays until the player closes it.
// It's announced politely to screen readers and never steals focus from what the player is doing.
// Philosophical: the toy knew the player had won; the player didn't. A win nobody can see isn't a win.
function celebrate() {
  requestAnimationFrame(() => setTimeout(() => {
    document.getElementById("win-banner")?.remove();
    const said = (document.getElementById("challenge-status")?.textContent || "").trim();
    const next = document.querySelector(".chapter-nav .pn.next");
    const nextTitle = next?.querySelector("b")?.textContent?.trim() || "";
    const isNext = next && !/back to all toys/i.test(nextTitle);
    const box = document.createElement("aside");
    box.id = "win-banner";
    box.className = "win-banner label";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    box.innerHTML = `
      <img src="/art/siggy-face-blep.webp" width="72" height="72" alt="" class="win-face" />
      <div class="win-words">
        <p class="win-k">Challenge solved</p>
        <p class="win-h">You did it!</p>
        <p class="win-said"></p>
        <p class="win-acts">
          ${next ? `<a class="btn orange win-next" href="${next.getAttribute("href")}"></a>` : ""}
          <button type="button" class="btn win-close">Keep playing</button>
        </p>
      </div>`;
    box.querySelector(".win-said").textContent = said || "Every part of the challenge is done.";
    const a = box.querySelector(".win-next");
    if (a) a.textContent = isNext ? `Next toy: ${nextTitle} \u2192` : "Back to all toys";
    // It closes on "Keep playing", on Escape, or on the player's next tap anywhere else: they saw it
    // the moment they won, and when they reach for the toy again it gets out of the way (a banner
    // left sitting over a corner's controls would be its own frustration).
    const esc = (e) => { if (e.key === "Escape") close(); };
    const away = (e) => { if (!box.contains(e.target)) close(); };
    const close = () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", away, true);
      if (reducedMotion()) { box.remove(); return; }
      box.classList.add("gone"); box.style.pointerEvents = "none";
      setTimeout(() => box.remove(), 250);
    };
    box.querySelector(".win-close").addEventListener("click", close);
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", away, true);
    document.body.appendChild(box);
  }, 120));
}
