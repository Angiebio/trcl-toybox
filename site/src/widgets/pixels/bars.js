// widgets/pixels/bars.js · a model's scores for each class, as a row of labelled bars.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: createBars(el, { labels, name }) builds an ordered list inside `el`, one row per
// class: its label, a bar, and the value written out. update(values, { top, target }) sets each
// bar (values 0..1, e.g. softmax shares), marks the biggest (`top`, worked out if not given) and
// the one the learner is aiming for (`target`). The written values are real text, so a screen
// reader hears every share, not just a picture of bars.
//   const bars = createBars(el, { labels: ["0", …, "9"], name: "share" });
//   bars.update(shares, { target: 7 });
// Shared by every toy that shows class scores (digits, adversarial pixels, the next-word toy).
//
// Philosophical: ten bars that always add to 100% are a good honest picture of a classifier: it
// has to put all its weight somewhere, even when none of the answers fit.

const pct = (x) => (x >= 0.995 ? ">99%" : x > 0 && x < 0.005 ? "<1%" : `${Math.round(x * 100)}%`);

export function createBars(el, { labels, name = "score", format = pct } = {}) {
  if (!el) throw new Error("bars.js: no element to build the bars in");
  if (!labels?.length) throw new Error("bars.js: bars need labels");
  el.textContent = "";
  const list = document.createElement("ol");
  list.className = "px-bars";
  const rows = labels.map((label, k) => {
    const li = document.createElement("li");
    li.dataset.k = String(k);
    li.innerHTML = `<span class="px-bars__lab"></span><span class="px-bars__track" aria-hidden="true"><i></i></span><span class="px-bars__val"></span><span class="sr px-bars__top"></span>`;
    li.querySelector(".px-bars__lab").textContent = label;
    list.append(li);
    return { li, bar: li.querySelector("i"), val: li.querySelector(".px-bars__val"), note: li.querySelector(".px-bars__top") };
  });
  el.append(list);

  function update(values, { top, target } = {}) {
    if (values.length !== labels.length) throw new Error(`bars.js: ${values.length} values for ${labels.length} bars`);
    const best = top ?? values.indexOf(Math.max(...values));
    rows.forEach(({ li, bar, val, note }, k) => {
      const x = Math.max(0, Math.min(1, values[k]));
      bar.style.width = `${(x * 100).toFixed(1)}%`;
      val.textContent = format(x);
      note.textContent = k === best ? ` (the top ${name})` : "";
      li.dataset.top = String(k === best);
      li.dataset.target = String(k === target);
    });
  }
  function clear() {
    rows.forEach(({ li, bar, val, note }) => {
      bar.style.width = "0%"; val.textContent = "–"; note.textContent = ""; li.dataset.top = "false";
    });
  }
  return { update, clear, el: list };
}
