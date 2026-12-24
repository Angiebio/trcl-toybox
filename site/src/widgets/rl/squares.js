// widgets/rl/squares.js · a litter drawn as squares: one square per kitten, colored by the jar she
// favors, solid when it's a habit, pale while she's still deciding, slashed when the habit is for a
// worse jar. Plain SVG, no library.
// v0.1 · 24DEC2026 · Flame Johnson (policy builder)
//
// Practical: drawSquares(svg, cells, { best, names, cols })
//   cells   one number per kitten, in kitten order (no. 1 first): favorite jar + 4 if it's a habit
//           (litter.js makes these)
//   best    the best jar's index; names: each jar's name for the square's tooltip
// The squares sit in rows of `cols` (20: two hundred kittens make a 20 × 10 block, read like a
// page, kitten no. 1 top left). Each square carries a <title> ("Kitten no. 53: a habit for the
// heart jar") and the svg's own label counts all three kinds, so the picture has words too.
// Colors come from each jar's label (rl-policy.css), the slash and the paleness from shape, so a
// reader who can't tell the colors apart still sees which kittens went wrong.
//
// Philosophical: a table says "9 of 200". Squares let you see the nine, scattered among the
// lucky ones, and know that any of them could have been your kitten.

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent.append(e);
  return e;
};

/** How many of each kind: { good, wrong, deciding }. */
export function tally(cells, best) {
  const t = { good: 0, wrong: 0, deciding: 0 };
  for (const c of cells) {
    if (c < 4) t.deciding += 1; else if (c - 4 === best) t.good += 1; else t.wrong += 1;
  }
  return t;
}

export function drawSquares(svg, cells, { best, names, cols = 20, size = 10, gap = 2, label = "" }) {
  const rows = Math.ceil(cells.length / cols);
  const W = cols * (size + gap) - gap, H = rows * (size + gap) - gap;
  svg.setAttribute("viewBox", `-1 -1 ${W + 2} ${H + 2}`);
  svg.replaceChildren();
  cells.forEach((c, k) => {
    const fav = c % 4, habit = c >= 4, x = (k % cols) * (size + gap), y = Math.floor(k / cols) * (size + gap);
    const g = el("g", { class: `pg-sq pg-sq--${fav} ${habit ? "is-habit" : "is-deciding"}${habit && fav !== best ? " is-wrong" : ""}` }, svg);
    el("title", {}, g).textContent = `Kitten no. ${k + 1}: ${habit ? `a habit for ${names[fav]}` : `still deciding, leaning toward ${names[fav]}`}`;
    el("rect", { x, y, width: size, height: size }, g);
    if (habit && fav !== best) el("path", { d: `M${x + 1.5} ${y + size - 1.5}L${x + size - 1.5} ${y + 1.5}`, class: "pg-sq__slash" }, g);
  });
  const t = tally(cells, best);
  svg.setAttribute("aria-label", `${label}${label ? ": " : ""}${cells.length} kittens. ${t.good} with a habit for ${names[best]}, ${t.wrong} with a habit for a worse jar, ${t.deciding} still deciding.`);
  return t;
}
