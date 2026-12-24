// widgets/rl/clock.js · the rl widget's play bar: Step, Play/Pause and Fast-forward, for any world
// where an agent acts one move at a time.
// v0.1 · 24DEC2026 · Flame Johnson (rl builder)
//
// Practical: createClock({ tick, rate, fastRate, onChange }) drives a toy's world:
//   tick(n)       do n moves (or tries) now; return false to stop playing (a run is over)
//   rate          moves per second while playing (a kitten's pace, so a person can follow)
//   fastRate      moves per second while fast-forwarding
//   onChange()    the clock started, stopped or changed speed (repaint the bar and the world)
// clock.step() · clock.play() · clock.fast() · clock.pause() · clock.playing · clock.speed
// Moves happen in whole numbers per animation frame, owed time carried over, so a slow
// machine does the same moves, just in fewer, bigger frames. With prefers-reduced-motion
// the clock still plays (a learner may want to watch the numbers change) but the toy is told
// so it can draw jumps instead of glides; see `calm`.
//
// Philosophical: the learner holds the clock. Trial and error is slow by nature; Step lets
// someone see a single trial, and Fast-forward lets them see what a thousand of them add up to.

export const calm = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export function createClock({ tick, rate = 4, fastRate = 400, onChange = () => {} }) {
  if (typeof tick !== "function") throw new Error("clock.js: tick is required");
  const S = { playing: false, speed: "play", raf: 0, last: 0, owed: 0 };
  const perSecond = () => (S.speed === "fast" ? fastRate : rate);

  function frame(t) {
    if (!S.playing) return;
    const dt = Math.min(0.25, (t - S.last) / 1000);
    S.last = t;
    S.owed += dt * perSecond();
    const n = Math.floor(S.owed);
    S.owed -= n;
    if (n > 0 && tick(n) === false) { stop(); return; }
    S.raf = requestAnimationFrame(frame);
  }
  function start(speed) {
    if (S.playing && S.speed === speed) { stop(); return; }
    S.speed = speed;
    if (!S.playing) {
      S.playing = true;
      S.last = performance.now();
      S.owed = 1; // the first move comes at once, so Play never feels dead
      S.raf = requestAnimationFrame(frame);
    }
    onChange();
  }
  function stop() {
    if (!S.playing) return;
    S.playing = false;
    cancelAnimationFrame(S.raf);
    onChange();
  }
  return {
    step() { stop(); tick(1); },
    play: () => start("play"),
    fast: () => start("fast"),
    pause: stop,
    get playing() { return S.playing; },
    get speed() { return S.speed; },
  };
}

/** Wire a PlayBar's buttons ([data-rl-step], [data-rl-play], [data-rl-fast]) to a clock. */
export function wireBar(root, clock) {
  const b = {
    step: root.querySelector("[data-rl-step]"),
    play: root.querySelector("[data-rl-play]"),
    fast: root.querySelector("[data-rl-fast]"),
  };
  if (!b.step || !b.play || !b.fast) throw new Error("clock.js: the play bar is missing a button");
  const fastWords = b.fast.innerHTML; // may hold a short phone label beside the long one
  const fastName = (b.fast.querySelector(".rl-long") || b.fast).textContent.trim();
  b.step.addEventListener("click", () => clock.step());
  b.play.addEventListener("click", () => clock.play());
  b.fast.addEventListener("click", () => clock.fast());
  return function sync() {
    const on = (k) => clock.playing && clock.speed === k;
    b.play.textContent = on("play") ? "Pause" : "Play";
    b.play.setAttribute("aria-pressed", String(on("play")));
    if (on("fast")) b.fast.textContent = "Pause"; else b.fast.innerHTML = fastWords;
    b.fast.setAttribute("aria-label", on("fast") ? "Pause" : fastName);
    b.fast.setAttribute("aria-pressed", String(on("fast")));
  };
}
