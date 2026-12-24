// widgets/rl/jars.js · draws the treat jars and Siggy's belief about each (Jars.astro's live parts).
// v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: UCB1 scores printed under the jars)
//
// Practical: const jars = createJars(root, { names, onPick });
//   jars.draw({ beliefs, rates, lids, doubt, last, pickable, guess, bonus })
//     beliefs   bandit.js beliefs ({ tries, treats, t })
//     rates     the true chances (drawn only when lids is true)
//     doubt     true: draw the benefit-of-the-doubt bonus above each bar (UCB1)
//     last      { j, treat, n } the dip just made (n counts dips, so the same jar twice still pops)
//     pickable  true: the jars are buttons the learner may press (onPick(j) is called)
//     guess, bonus  functions (b, j) => number, from bandit.js, so the bars draw what the code says
// A bonus that reaches past the top of the bar is cut at the top and marked with a caret, and
// the jar's label says the full number. With prefers-reduced-motion the pop appears without
// bouncing and the jar doesn't wiggle.
//
// Philosophical: the jars are the world and the bars are her mind. A learner should always be
// able to tell which is which, and to read either one without colour.

import { calm } from "./clock.js";

const pct = (v) => `${Math.round(v * 100)}%`;

export function createJars(root, { names, onPick = () => {} }) {
  if (!root) throw new Error("jars.js: no jars on the page");
  const cols = [...root.querySelectorAll("[data-jar]")];
  if (cols.length !== names.length) throw new Error("jars.js: one name per jar, please");
  const part = (c, sel) => {
    const e = c.querySelector(sel);
    if (!e) throw new Error(`jars.js: a jar is missing ${sel}`);
    return e;
  };
  const J = cols.map((c) => ({
    col: c, btn: part(c, "[data-pick]"), fill: part(c, "[data-fill]"), doubt: part(c, "[data-doubt]"),
    tru: part(c, "[data-true]"), truLabel: part(c, "[data-true-label]"), guess: part(c, "[data-guess]"),
    count: part(c, "[data-count]"), pop: part(c, "[data-pop]"),
  }));
  let pickable = false, lastN = -1;
  J.forEach((x, j) => x.btn.addEventListener("click", () => { if (pickable) onPick(j); }));

  function draw({ beliefs, rates, lids = false, doubt = false, last = null, pickable: p = false, guess, bonus }) {
    pickable = p;
    J.forEach((x, j) => {
      const tries = beliefs.tries[j], treats = beliefs.treats[j];
      const g = tries ? guess(beliefs, j) : 0;
      x.fill.style.height = pct(g);
      const showDoubt = doubt && tries > 0 && beliefs.t > 0;
      const b = showDoubt ? bonus(beliefs, j) : 0;
      x.doubt.hidden = !showDoubt;
      x.doubt.style.bottom = pct(g);
      x.doubt.style.height = pct(Math.max(0, Math.min(1, g + b) - g));
      x.doubt.classList.toggle("is-over", g + b > 1);
      x.tru.hidden = !lids;
      x.tru.style.bottom = pct(rates[j]);
      x.truLabel.textContent = `really ${pct(rates[j])}`;
      x.guess.textContent = tries ? g.toFixed(2) : "?";
      // under UCB1 the score (guess + bonus) is printed: it can pass 100%, where the bar can't follow
      x.count.innerHTML = !tries ? "not tried" : showDoubt
        ? `${treats} of ${tries}<br><span class="rl-score">score ${(g + b).toFixed(2)}</span>` : `${treats} of ${tries}`;
      x.btn.disabled = !p;
      x.btn.setAttribute("aria-disabled", String(!p));
      const said = tries ? `${treats} treats in ${tries} dips, her guess ${g.toFixed(2)}` : "not tried yet";
      const extra = showDoubt ? `, bonus ${b.toFixed(2)}` : "";
      const truth = lids ? `, really ${pct(rates[j])}` : "";
      x.btn.setAttribute("aria-label", `${names[j]}: ${said}${extra}${truth}${p ? ". Dip in" : ""}`);
      x.col.dataset.last = String(last && last.j === j);
    });
    if (last && last.n !== lastN) {
      lastN = last.n;
      const x = J[last.j];
      x.pop.textContent = "";
      x.pop.dataset.treat = String(Boolean(last.treat));
      if (last.treat) {
        const img = document.createElement("img");
        img.src = "/art/thing-treat.webp"; img.width = 240; img.height = 240; img.alt = "";
        x.pop.append(img);
      } else x.pop.textContent = "empty";
      x.pop.classList.remove("is-on");
      if (!calm()) void x.pop.offsetWidth; // restart the little bounce
      x.pop.classList.add("is-on");
      x.col.classList.toggle("is-calm", calm());
    }
    if (!last) J.forEach((x) => { x.pop.classList.remove("is-on"); x.pop.textContent = ""; });
  }
  return { draw };
}
