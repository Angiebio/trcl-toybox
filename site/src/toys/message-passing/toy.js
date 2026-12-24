// toy.js · the bench for "Who Knows Whom": message passing on twelve cats, one round at a time.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: right or not, in words. An audit found a wrong try got only
//   "(it took 7 rounds)" in small mono, to compare with the target by hand, and a find's words lived
//   in a card scrolled out of sight and cleared on the next round. #challenge-status now says, after
//   every move, which job the bench is trying, whether it counts, and what's missing.)
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//   v0.2 (reviews/message-passing-v1/, GPT and Gemini): weights, not shares; rings follow the active
//   rule (a cat that doesn't count itself can lose touch); the spread prints three decimals so round
//   25's 0.0985 can't read as 0.10; the friendship switch lives under the map; "average", not "sum".
//
// Practical: one state object, one render(). The numbers are never stored round by round; render
// replays every round from the starting numbers with listen.js (the code the page shows), so what
// you see is always exactly that code's answer. The map is the graphnet widget's view: the fill is
// a cat's number, the ring is "within reach after this many rounds" (of the news cat, or of the cat
// whose panel is open: whose starting numbers are in its number, under the rule in use), the tag
// counts friendships away. A job counts only from the learner's own
// moves, in the tour's last step or in free play, and stays ticked.
//
// Philosophical: every ring on the map is a breadth-first search and every fill is an average, and
// the panel will show you either one by hand. Nothing glows that the arithmetic didn't light.

import { createGraphView } from "../../widgets/graphnet/view.js";
import { friendsOf, toggle, changes, groups, farthest, sameEdges } from "../../widgets/graphnet/graph.js";
import { small, num, decimals } from "../../widgets/graphnet/format.js";
import { createTour } from "../../lib/tour.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { heardFrom, shares, settlesAt } from "./listen.js";
import { CATS, N, FRIENDS, NEWS, TOP, SIZE, R, HIT, JOBS, RADIUS, MATCH_ROUNDS, SETTLED, SIGGY, opinions, newsFrom, jobsNow, replay, away, settled } from "./world.js";

const KEY = "trcl-toys:message-passing";
const MAX_ROUND = 999;
const SIGGY_FAR = farthest(friendsOf(N, FRIENDS), 0);   // her news's trip on the original web (7)
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const name = (i) => CATS[i].name;
/** "Mochi, Pepper and Biscuit" */
const list = (names) => (names.length <= 1 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);
const h = (tag, attrs = {}, text) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

const state = {
  edges: FRIENDS.map((e) => [...e]),
  mode: "news", source: 0, set: 1, custom: null,
  round: 0, countSelf: true, hops: false,
  picked: 0, editing: false, selected: -1, lastEdit: "",
  found: new Set(), event: null,
};

// ---------- derived ----------
const startNums = () => (state.mode === "news" ? newsFrom(state.source) : state.custom || opinions(state.set));
const friends = () => friendsOf(N, state.edges);
const history = () => replay(startNums(), state.edges, state.round, state.countSelf);
/** The cat the rings and tags are measured from: the news cat, or the cat whose panel is open. */
const focus = () => (state.mode === "news" ? state.source : state.picked);
const show = () => (tour.mode === "free" ? SHOW_ALL : tour.step.show);
/** Who wears the ring: with the news, every cat that has heard (it reached them at some round);
 *  with opinions, the cats whose starting numbers are in the picked cat's number now, under the
 *  rule in use (a cat that doesn't count itself can drop out and come back). */
const ringed = (fr, d) => (state.mode === "news"
  ? d.map((x) => x <= state.round)
  : shares(fr, state.picked, state.round, state.countSelf).map((w) => w > 0));
const shown = (g) => show().includes(g);

// ---------- the map ----------
const view = createGraphView(need("#mp-map"), {
  nodes: CATS, size: SIZE, shape: "cat", r: R, hit: HIT,
  ariaLabel: "The cats' friendship map. Use the arrow keys to move between cats and Enter to pick one.",
  onPick,
  describe: (i) => {
    const nums = history()[state.round], d = away(state.edges, focus())[i];
    const bits = [`${name(i)}: number ${num(nums[i])}`, `${friends()[i].length} friends`];
    if (state.mode === "news") bits.push(d <= state.round ? "has heard" : "hasn't heard yet");
    if (state.hops && shown("hops")) bits.push(d === Infinity ? `can't be reached from ${name(focus())}` : `${d} friendships from ${name(focus())}`);
    return bits.join(", ");
  },
});

function onPick(i) {
  if (state.editing && shown("edit")) {
    if (state.selected < 0 || state.selected === i) {
      state.selected = state.selected === i ? -1 : i;
      state.picked = i;
      state.lastEdit = state.selected < 0 ? "" : `${name(i)} picked: now tap another cat.`;
    } else {
      const a = state.selected, was = friends()[a].includes(i);
      state.edges = toggle(state.edges, a, i);
      state.lastEdit = was ? `${name(a)} and ${name(i)} are no longer friends.` : `${name(a)} and ${name(i)} are friends now.`;
      need("#announce").textContent = `${state.lastEdit} The rounds start over.`;
      state.selected = -1;
      state.picked = i;
      state.round = 0;
    }
    learnerMoved();
    return;
  }
  state.picked = i;
  tour.draw();
}

// ---------- jobs ----------
const hunting = () => tour.mode === "free" || tour.step.id === "jobs";
function learnerMoved() {
  const nums = history()[state.round];
  const now = jobsNow({ edges: state.edges, mode: state.mode, source: state.source, round: state.round, nums, countSelf: state.countSelf });
  if (!now.includes(state.event)) state.event = null;
  if (hunting()) {
    for (const j of now) {
      if (state.found.has(j)) continue;
      state.found.add(j);
      state.event = j;
      need("#announce").textContent = `Job done: ${JOBS.find((x) => x.key === j).name}. ${state.found.size} of ${JOBS.length}.`;
      tour.save({ found: [...state.found] });
    }
  }
  tour.draw();
}

function rounds(n) {
  const before = history()[state.round], fr = friends();
  state.round = Math.min(MAX_ROUND, state.round + n);
  // little dots along every friendship that carried a number (decoration; the numbers already moved)
  const msgs = [];
  fr.forEach((fs, a) => fs.forEach((b) => { if (before[a] !== 0) msgs.push([a, b]); }));
  view.pulse(msgs);
  const nums = history()[state.round];
  if (state.mode === "news") {
    const d = away(state.edges, state.source), heard = d.filter((x) => x <= state.round).length;
    need("#announce").textContent = `Round ${state.round}: ${heard} of ${N} cats have heard.`;
  } else {
    need("#announce").textContent = `Round ${state.round}: spread ${num(Math.max(...nums) - Math.min(...nums))}.`;
  }
  learnerMoved();
}

// ---------- render ----------
function render() {
  const sh = show();
  $$("[data-group]").forEach((g) => { g.hidden = !sh.includes(g.dataset.group); });
  const fr = friends(), all = history(), nums = all[state.round], prev = state.round > 0 ? all[state.round - 1] : null;
  const f = focus(), d = away(state.edges, f);
  const top = state.mode === "news" ? NEWS : TOP;
  const showHops = state.hops && sh.includes("hops");
  // the learner's changes stay visible: new friendships green and dashed, cut ones faint
  const ch = changes(FRIENDS, state.edges), edgeCls = {};
  for (const k of ch.added) edgeCls[k] = "is-new";
  for (const k of ch.cut) edgeCls[k] = "is-cut";
  view.draw({
    edges: [...state.edges, ...ch.cut.map((k) => k.split("-").map(Number))],
    edgeCls,
    text: nums.map(small),
    level: nums.map((v) => v / top),
    ring: ringed(fr, d),
    badge: showHops ? d.map((x) => (x === Infinity ? "\u2013" : String(x))) : [],
    cls: CATS.map((_, i) => (state.mode === "news" && i === state.source ? "is-source" : "")),
    picked: state.picked,
    selected: state.editing ? state.selected : -1,
  });

  // the stage's readout
  need("#mp-round").textContent = String(state.round);
  const heardN = d.filter((x) => x <= state.round).length;
  const far = farthest(fr, f);
  let read;
  if (state.mode === "news") {
    read = heardN === N ? `everyone has heard (it took ${far} rounds)` : `${heardN} of ${N} have heard`;
    if (far === Infinity) read += ` · ${d.filter((x) => x === Infinity).length} can't hear at all`;
  } else {
    const hi = Math.max(...nums), lo = Math.min(...nums);
    read = `spread ${num(hi - lo, 3)} (highest ${num(hi)}, lowest ${num(lo)})`;
  }
  need("#mp-read").textContent = read;
  need("#mp-ring-key").textContent = state.mode === "news" ? `has heard ${name(state.source)}'s news` : `inside ${name(state.picked)}'s number`;
  need("#mp-tag-key").hidden = !showHops;
  need("#mp-src-key").hidden = state.mode !== "news";
  need("#mp-tag-from").textContent = name(f);

  // the start panel
  $$('input[name="mp-mode"]').forEach((r) => { r.checked = r.value === state.mode; });
  need("#mp-news-from").textContent = name(state.source);
  need("#mp-news-line").hidden = state.mode !== "news";
  need("#mp-opinion-line").hidden = state.mode !== "opinions";
  need("#mp-set").textContent = state.custom ? `${state.set} (changed by you)` : String(state.set);
  need("#hops").checked = state.hops;

  // the cat panel
  const i = state.picked, fi = fr[i];
  need("#mp-cat").textContent = name(i);
  need("#mp-cat-friends").textContent = fi.length ? `${fi.length} friend${fi.length > 1 ? "s" : ""}: ${list(fi.map(name))}` : "no friends right now";
  need("#mp-cat-num").textContent = `${num(nums[i])} after round ${state.round}`;
  const sum = need("#mp-sum");
  if (prev) {
    const terms = state.countSelf ? [prev[i], ...fi.map((j) => prev[j])] : fi.map((j) => prev[j]);
    const exact = terms.every((t) => Number.isInteger(t));
    sum.textContent = terms.length === 0
      ? `No friends and not counting itself: ${name(i)} keeps its number, ${num(nums[i])}.`
      : exact
        ? `(${terms.map((t) => String(t)).join(" + ")}) \u00f7 ${terms.length} = ${num(nums[i])}`
        : `the average of ${list(terms.map((t) => num(t)))} is ${num(nums[i])} (each shown to 2 decimals; the toy keeps every digit)`;
    need("#mp-sum-k").textContent = `Round ${state.round}, ${state.countSelf ? "its own number first, then its friends'" : "its friends' numbers only"}:`;
  } else {
    sum.textContent = "Press One round to see how its average is worked out.";
    need("#mp-sum-k").textContent = "Its last round:";
  }
  const reach = heardFrom(fr, i, state.round, state.countSelf);
  const who = reach.length === N ? "everyone" : !state.countSelf ? `the cats an exact number of steps away (not counting itself changes who's in)` : `everyone within ${state.round} friendship${state.round > 1 ? "s" : ""}`;
  need("#mp-reach").textContent = state.round === 0
    ? `Round 0: ${name(i)}'s number is only its own starting number.`
    : `${name(i)}'s number is now a weighted average of the starting numbers of ${reach.length} cat${reach.length > 1 ? "s" : ""}: ${who}. A weight says how much ${name(i)}'s number would rise if that cat's start went up by 1.`;
  const s = shares(fr, i, state.round, state.countSelf), p = decimals(s);
  const di = away(state.edges, i);
  const rows = s.map((v, j) => ({ j, v })).filter((r) => r.v > 0).sort((a, b) => b.v - a.v || a.j - b.j);
  need("#mp-shares").replaceChildren(...rows.map(({ j }) => {
    const tr = h("tr");
    tr.append(h("th", { scope: "row" }, j === i ? `${name(j)} (itself)` : name(j)), h("td", {}, String(di[j])), h("td", {}, p[j]));
    return tr;
  }));
  const outside = N - rows.length;
  need("#mp-shares-rest").textContent = outside ? `The other ${outside}: weight 0, not heard from (yet).` : "";
  need("#mp-start-here").textContent = `Start the news at ${name(i)}`;
  need("#mp-start-here").disabled = state.mode === "news" && state.source === i;
  const startSlider = need("#mp-start");
  startSlider.value = String(startNums()[i]);
  startSlider.setAttribute("aria-valuetext", `${name(i)} starts at ${startNums()[i]}`);
  need('[data-out="mp-start"]').textContent = String(startNums()[i]);
  need("#mp-start-name").textContent = name(i);
  need("#mp-start-row").hidden = state.mode !== "opinions";

  // over-smoothing
  drawSpread(all);
  const g = groups(fr), parts = [...new Set(g)].map((k) => CATS.map((_, c) => c).filter((c) => g[c] === k));
  const ends = parts.map((cats) => settlesAt(startNums(), fr, cats));
  const plain = startNums().reduce((a, b) => a + b, 0) / N;
  need("#mp-settle").textContent = !state.countSelf
    ? "With cats not counting their own numbers, a group whose friendships could be split into two sides with no friends inside a side (like two cats who only have each other) can swap numbers forever instead of settling."
    : parts.length === 1
      ? `Everyone is heading for ${num(ends[0])}: the average of the starting numbers with each cat counted once for itself and once per friend. (The plain average is ${num(plain)}.)`
      : `The cats are in ${parts.length} separate groups, and each settles on its own number: ${list(ends.map((e, k) => `${num(e)} (${parts[k].length === 1 ? name(parts[k][0]) + " alone" : `${parts[k].length} cats`})`))}.`;

  // friendships
  need("#editing").checked = state.editing;
  need("#count-self").checked = state.countSelf;
  const { added, cut } = changes(FRIENDS, state.edges);
  const pretty = (k) => k.split("-").map((x) => name(Number(x))).join("\u2013");
  need("#mp-changes").textContent = added.length || cut.length
    ? `Your changes: ${[added.length ? `new: ${list(added.map(pretty))}` : "", cut.length ? `cut: ${list(cut.map(pretty))}` : ""].filter(Boolean).join("; ")}.`
    : "The friendships are as they were.";
  need("#mp-last-edit").textContent = state.editing ? (state.lastEdit || "Tap a cat, then another: friends get cut apart, strangers become friends.") : "";
  need("#mp-reset-friends").disabled = sameEdges(state.edges, FRIENDS);
  need("#mp-words").replaceChildren(...CATS.map((c, k) => h("li", {}, `${c.name}: ${fr[k].length ? list(fr[k].map(name)) : "no friends"}`)));

  // jobs
  const now = jobsNow({ edges: state.edges, mode: state.mode, source: state.source, round: state.round, nums, countSelf: state.countSelf });
  for (const j of JOBS) {
    const got = state.found.has(j.key);
    const b = need(`[data-job-key="${j.key}"]`);
    b.dataset.found = String(got);
    b.dataset.now = String(now.includes(j.key));
    b.setAttribute("aria-label", `${j.name}: ${got ? "done" : "not yet"}`);
    const row = $(`[data-job-row="${j.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "done" : "not yet");
      $("[data-now]", row).textContent = now.includes(j.key) ? "the bench does this right now" : "";
    }
  }
  const solved = state.found.size === JOBS.length;
  need("#mp-job-count").textContent = `${state.found.size} of ${JOBS.length}`;
  need("#challenge-status").textContent = solved
    ? `All three. The middle of the web spreads news fastest, one new friendship can cut my news's trip from ${SIGGY_FAR} rounds to ${MATCH_ROUNDS}, and a group with no way across settles on its own number.`
    : verdict({ fr, nums, heardN, far, now });
  need("[data-bench]").dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

// The challenge's verdict after every move (the stage's challenge line shows it too). The bench's
// friendships say which job is being tried: none changed is a gossip try, one added a matchmaker
// try, one cut a two-camps try. Each sentence is the same check jobsNow() makes, said in words.
const NEXT = { gossip: "the fastest gossip", match: "one new friendship for my news", camps: "one cut, two camps" };
const pair = (k) => k.split("-").map((x) => name(Number(x))).join("\u2013");
function verdict({ fr, nums, heardN, far, now }) {
  const n = state.found.size, done = `${n} of ${JOBS.length} done.`;
  if (!hunting()) return `${done} Jobs count from the tour's last step on, or in free play.`;
  const todo = JOBS.filter((j) => !state.found.has(j.key)).map((j) => j.key);
  const next = todo.length ? ` Next: ${NEXT[todo[0]]}.` : "";
  if (state.event) return `\u2713 ${JOBS.find((j) => j.key === state.event).name}! ${done}${next}`;
  // the bench does a job it already has: say so, and point at the next one
  const again = now.find((k) => state.found.has(k));
  if (again) return `\u2713 ${JOBS.find((j) => j.key === again).name} again (already ticked). ${done}${next}`;
  const { added, cut } = changes(FRIENDS, state.edges);
  const news = state.mode === "news", src = name(state.source), r = state.round;
  const waiting = `${heardN} of ${N} ${heardN === 1 ? "has" : "have"} heard after round ${r}. Press One round.`;
  if (!added.length && !cut.length) {
    if (!news) return `Not yet: on this web every cat ends up agreeing. Two camps needs one friendship cut first. ${done}`;
    if (r === 0) return `Ready: news from ${src}. Press One round, or tap a cat and Start the news here.`;
    if (heardN < N) return `News from ${src}: ${waiting}`;
    return `Not yet: news from ${src} took ${far} rounds; the fastest takes ${RADIUS}. Try a cat nearer the middle.`;
  }
  if (added.length === 1 && !cut.length) {
    const via = `With ${pair(added[0])}`;
    if (!news || state.source !== SIGGY) return `${via}: Matchmaker counts my news. Tap me, then Start the news here.`;
    if (heardN === N) return `Not yet: ${via}, my news took ${far} rounds. Matchmaker needs ${MATCH_ROUNDS} or fewer: try another pair.`;
    if (r >= MATCH_ROUNDS) return `Not yet: ${via}, ${N - heardN} still haven't heard after round ${r}. Matchmaker needs ${MATCH_ROUNDS}: try another pair.`;
    return `${via}: ${waiting}`;
  }
  if (cut.length === 1 && !added.length) {
    const without = `Without ${pair(cut[0])}`;
    if (new Set(groups(fr)).size < 2) return `Not yet: ${without}, there's still a way around, so it's one group. Cut another friendship.`;
    if (!state.countSelf) return `Not yet: two groups, but Two camps needs each cat counting its own number: switch that back on.`;
    const s = settled(nums, fr), widest = Math.max(...s.parts.map((p) => p.hi - p.lo));
    if (!s.calm) return `Two groups, still settling (one spreads ${num(widest, 3)}; needs under ${SETTLED}). Press 50 rounds.`;
    return `Not yet: both groups settled on the same number. Press New opinions, or change a cat's start.`;
  }
  return `Not yet: each job changes one friendship, and you've changed ${added.length + cut.length}. Press Put them back, then change one.`;
}

/** The spread (highest minus lowest) round by round, drawn small. */
function drawSpread(all) {
  const svg = need("#mp-spread"), W = 300, H = 90, P = 6;
  const sp = all.map((v) => Math.max(...v) - Math.min(...v));
  const top = Math.max(sp[0], 1e-9), n = Math.max(10, all.length - 1);
  const pts = sp.map((v, k) => `${(P + (k / n) * (W - 2 * P)).toFixed(1)},${(H - P - (v / top) * (H - 2 * P)).toFixed(1)}`).join(" ");
  svg.innerHTML = `<line x1="${P}" y1="${H - P}" x2="${W - P}" y2="${H - P}" class="axis"/><line x1="${P}" y1="${P}" x2="${P}" y2="${H - P}" class="axis"/><polyline points="${pts}" class="curve"/>`;
  need("#mp-spread-k").textContent = `Spread by round, from ${num(sp[0])} at round 0 to ${num(sp[sp.length - 1])} at round ${all.length - 1}`;
}

// ---------- what Siggy says beyond the step's words ----------
function card({ mode, step }) {
  const said = {
    gossip: `Fastest gossip! News from ${name(state.source)} reached every cat in ${RADIUS} rounds. Cats in the middle of the web are the best gossips.`,
    match: `Matchmaker! One new friendship, and my news gets everywhere in ${MATCH_ROUNDS} rounds or fewer.`,
    camps: "Two camps! With no friendship between them, the groups settle on different numbers and can never agree.",
  };
  if (state.event && said[state.event]) {
    const done = state.found.size === JOBS.length;
    return { face: "amazed", say: `${said[state.event]} ${done ? "That's all three!" : `${state.found.size} of ${JOBS.length}.`}` };
  }
  if (mode === "free") {
    const done = state.found.size === JOBS.length;
    return { face: done ? "blep" : "happy", say: done ? "Every job done. Try the More to try list: can one new friendship get my news everywhere in 3 rounds?" : "Everything's on the bench. Three jobs are waiting under the map." };
  }
  const all = history(), nums = all[state.round], fr = friends(), d = away(state.edges, focus());
  if (step.id === "news" && state.round >= 1) {
    if (state.round === 1) {
      const heard = d.map((x, i) => [x, i]).filter(([x]) => x === 1).map(([, i]) => i);
      return { note: `After round 1: ${list(heard.map(name))} have heard (my friends, and nobody else). My own number fell to (100 + 0 + 0 + 0) \u00f7 4 = ${num(nums[0], 1)}, because I averaged in my three friends' zeros. Mochi has only two friends, so Mochi got (0 + 100 + 0) \u00f7 3 = ${num(nums[1], 1)}. The orange ring marks every cat that has heard, even when its fill is too thin to see.` };
    }
    return { note: `Round ${state.round}: ${d.filter((x) => x <= state.round).length} of ${N} have heard.` };
  }
  if (step.id === "hops") {
    const pip = CATS.findIndex((c) => c.name === "Pip");
    if (d[pip] <= state.round) return { note: `Pip heard in round ${d[pip]}: Pip is ${d[pip]} friendships from me. Pip's number is tiny, ${num(nums[pip], 3)}, but it isn't 0.` };
    if (state.round > 0) return { note: `Round ${state.round}: ${d.filter((x) => x <= state.round).length} of ${N} have heard. Who's next?` };
  }
  if (step.id === "talk" && state.round >= 1) {
    return { note: `${name(state.picked)}'s new number is the average of its own and its ${fr[state.picked].length} friends' numbers from the round before: ${$("#mp-sum").textContent}` };
  }
  if (step.id === "reach" && state.round >= 1) {
    const s = shares(fr, state.picked, state.round, state.countSelf), p = decimals(s);
    const top3 = s.map((v, j) => [v, j]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 3);
    const me = state.picked === 0;   // Siggy talks about her own number in the first person
    const start = startNums(), first = top3[0][1];
    return { note: `After ${state.round} round${state.round > 1 ? "s" : ""}, ${me ? "my" : `${name(state.picked)}'s`} number is a weighted average of ${s.filter((v) => v > 0).length} starting opinions. The biggest weights: ${list(top3.map(([, j]) => `${j === state.picked ? (me ? "my own" : "its own") : `${name(j)}'s`} ${p[j]}`))}. Raise ${first === state.picked ? (me ? "my own start" : "its own start") : `${name(first)}'s start`} by 1 and ${me ? "my" : "its"} number rises by ${p[first]}.${me && state.round === 3 && first !== 0 ? ` (In what it adds right now, weight times start, mine is ${num(s[0] * start[0], 4)} and ${name(first)}'s ${num(s[first] * start[first], 4)}: my guess wasn't so silly.)` : ""}` };
  }
  if (step.id === "smooth" && state.round >= 1) {
    const sp = all.map((v) => Math.max(...v) - Math.min(...v));
    const k = sp.findIndex((v) => v < 0.1);
    return { note: k > 0 ? `Every cat came within 0.1 of every other in round ${k}. Now the spread is ${num(sp[state.round], 3)}.` : `Round ${state.round}: the spread is ${num(sp[state.round])}. Keep going.` };
  }
  if (step.id === "edit" && state.lastEdit) {
    return { note: `${state.lastEdit} My news now needs ${farthest(fr, 0) === Infinity ? "forever: someone can't be reached" : `${farthest(fr, 0)} rounds to reach everyone`}.` };
  }
  return {};
}

function apply(step) {
  const s = step.set || {};
  state.edges = FRIENDS.map((e) => [...e]);
  state.mode = s.mode || "news";
  state.source = s.source ?? 0;
  state.set = s.set ?? 1;
  state.custom = null;
  state.round = 0;
  state.countSelf = s.countSelf !== false;
  state.hops = !!s.hops;
  state.picked = s.picked ?? 0;
  state.editing = false;
  state.selected = -1;
  state.lastEdit = "";
  state.event = null;
}

// ---------- wiring ----------
need("#mp-one").addEventListener("click", () => rounds(1));
need("#mp-ten").addEventListener("click", () => rounds(10));
need("#mp-fifty").addEventListener("click", () => rounds(50));
need("#mp-restart").addEventListener("click", () => { state.round = 0; learnerMoved(); });
$$('input[name="mp-mode"]').forEach((r) => r.addEventListener("change", () => { state.mode = r.value; state.round = 0; learnerMoved(); }));
need("#mp-new-set").addEventListener("click", () => { state.set++; state.custom = null; state.round = 0; learnerMoved(); });
need("#mp-start-here").addEventListener("click", () => { state.mode = "news"; state.source = state.picked; state.round = 0; learnerMoved(); });
need("#mp-start").addEventListener("input", (e) => {
  const c = [...startNums()];
  c[state.picked] = Number(e.target.value);
  state.custom = c;
  state.round = 0;
  learnerMoved();
});
need("#hops").addEventListener("change", (e) => { state.hops = e.target.checked; tour.draw(); });
need("#editing").addEventListener("change", (e) => { state.editing = e.target.checked; state.selected = -1; state.lastEdit = ""; tour.draw(); });
need("#count-self").addEventListener("change", (e) => { state.countSelf = e.target.checked; state.round = 0; learnerMoved(); });
need("#mp-reset-friends").addEventListener("click", () => { state.edges = FRIENDS.map((x) => [...x]); state.selected = -1; state.lastEdit = "Friendships put back as they were."; state.round = 0; learnerMoved(); });

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (JOBS.some((j) => j.key === k)) state.found.add(k);
tour.start();
