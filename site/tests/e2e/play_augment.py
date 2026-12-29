# tests/e2e/play_augment.py · play Toy 9.4 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: eight steps, the last Your turn; each Teach gets an answer: the line
#   it missed and by how much, then ✓ and the next part; the tour's recipe says it doesn't count)
# v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: the up-and-down part, earned by hand)
# Run: pnpm build, serve dist/ (python -m http.server 4432 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_augment.py 4432
# It waits for the plain reader to be taught in the browser and checks its numbers against the
# survey's run 1, walks the tour, earns all three parts of the challenge with the learner's own
# recipes (sideways; both nudges; upside down added), checks that walking the tour alone earns
# nothing, taps and arrow-keys the grid, starts a new run, checks the AI-helper guide, the
# instructor view and the phone layout (no sideways scroll, a pinned stage that leaves room).
# Every wait polls for the result instead of pausing a fixed time: teaching takes a second or two.
# Exits non-zero on any failed check or page error.
# Philosophical: the page says a recipe teaches what it shows, true or false. The script makes
# both happen with real clicks, and reads the grid the learner reads.
import json, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4432"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
SURVEY = json.loads((Path(__file__).resolve().parents[2] / "src/toys/augment/survey.json").read_text(encoding="utf-8"))
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def wait_for(pg, js, what, timeout=30):
    t0 = time.time()
    while time.time() - t0 < timeout:
        if pg.evaluate(js): return True
        pg.wait_for_timeout(100)
    check(False, f"timed out waiting for {what}")
    return False

def taught(pg, key):
    return wait_for(pg, f"() => {{ const a = window.__augment; return a && !a.state.busy && a.results.get('{key}') && a.results.get('{key}').net; }}", f"{key} to be taught")

def says(pg, sel, *bits, timeout=5000):
    # poll, don't sleep: the verdict is written on the next draw
    try:
        pg.wait_for_function("([s, b]) => { const e = document.querySelector(s); return e && b.every((x) => e.textContent.includes(x)); }", arg=[sel, list(bits)], timeout=timeout)
        return True
    except Exception: return False
def toggle(pg, key):
    pg.click(f'label.ag-toggle:has(input[value="{key}"])'); pg.wait_for_timeout(60)

def teach(pg, key):
    pg.click("#teach")
    taught(pg, key)
    pg.wait_for_timeout(150)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/augment/"); pg.evaluate("localStorage.clear()"); pg.reload()

    print("the plain reader, taught in the browser")
    taught(pg, "none|1")
    live = pg.evaluate("() => { const y = window.__augment.results.get('none|1').y; return { right: y.right, center: y.center }; }")
    check(live["right"] == SURVEY["first"]["right"], f"the browser's plain reader matches the survey's run 1, square for square (as written: {live['center']} of 500)")
    check(f"{live['center']} of 500 right" in pg.inner_text("#tour-say"), "step 1 states that count")
    cells = pg.eval_on_selector_all("#grid-plain span", "els => els.map(e => e.textContent)")
    check(len(cells) == 25 and cells[12] == str(live["center"] * 100 // 500), f"the grid's middle square shows {cells[12] if cells else '?'}%")
    check(pg.is_hidden("#box-yours"), "step 1 shows only the plain grid")
    check("Plain lessons read it as" in pg.inner_text("#close-plain") and "✗" in pg.inner_text("#close-plain"), f"up close: a digit the plain reader gets wrong ({pg.inner_text('#close-plain')})")

    print("tour")
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 8 and titles[-1] == "Your turn" and pg.is_hidden("#tour-next"), "eight steps, the last Your turn, then free play")
    check(pg.inner_text("#goal-count") == "0 of 3", "walking the tour earns nothing by itself")

    print("the challenge, with the learner's own recipes")
    pg.click("#reset"); pg.wait_for_timeout(150)
    pg.click("#tour-next"); pg.wait_for_timeout(100); pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.inner_text("#tour-title") == "Nudged lessons" and pg.is_visible("#box-yours"), "step 3 shows the second grid")
    toggle(pg, "sideways")
    check(pg.is_visible("#stale-yours") and pg.inner_text("#stale-yours").startswith("Press Teach"), "a new recipe waits for Teach")
    teach(pg, "sideways|1")
    check(pg.inner_text("#goal-count") == "0 of 3", "the tour's sideways recipe earns no part (the challenge asks for up and down)")
    check(says(pg, "#challenge-status", "Not yet: outer ring", "% (needs 80), as written", "% (needs 90)"), f"wrong: {pg.inner_text('#challenge-status')}")
    check("left or right" in pg.inner_text("#tour-say") and "up or down" in pg.inner_text("#tour-say"), f"Siggy reads the result: {pg.inner_text('#tour-say')[:90]}")
    pg.click("#tour-next"); pg.wait_for_timeout(120)
    toggle(pg, "updown")
    teach(pg, "sideways+updown|1")
    check(pg.get_attribute('[data-part="proof"]', "data-found") == "true", f"both nudges: Nudge-proof ({pg.inner_text('#sum-yours')})")
    check(says(pg, "#challenge-status", "\u2713 Nudge-proof!", "1 of 3 found", "Next: Only what it's shown"), f"partial: {pg.inner_text('#challenge-status')}")
    toggle(pg, "sideways")
    teach(pg, "updown|1")
    check(pg.get_attribute('[data-part="only"]', "data-found") == "true", "up and down only: Only what it's shown")
    check("up or down" in pg.inner_text("#tour-say") and "blep" in (pg.get_attribute("#tour-face", "src") or ""), f"Siggy reacts: {pg.inner_text('#tour-say')[:90]}")
    toggle(pg, "sideways")
    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.inner_text("#tour-title") == "Same digit, upside down?" and pg.get_attribute('[data-digit="6"]', "aria-pressed") == "true", "step 5 shows a 6's versions")
    check(len(pg.query_selector_all("#strip figure")) == 9, "one lesson and eight versions")
    toggle(pg, "upside")
    teach(pg, "upside+sideways+updown|1")
    check(pg.get_attribute('[data-part="six"]', "data-found") == "true", f"upside down: Six or nine? ({pg.inner_text('#mix')[:70]})")
    check(pg.inner_text("#goal-count") == "3 of 3" and "All three found" in pg.inner_text("#challenge-status"), "all three found")
    stored = json.loads(pg.evaluate("localStorage.getItem('trcl-toys:augment')") or "{}")
    check(stored.get("solved") is True, "progress saved as solved")
    rows = pg.eval_on_selector_all("[data-part-row][data-right='true']", "els => els.length")
    check(rows == 3, f"all three rows ticked below ({rows})")
    drops = pg.eval_on_selector_all("#digits-body td[data-drop='true']", "els => els.length")
    check(drops >= 1, f"the digit-by-digit table marks a drop ({drops})")

    print("going back to a recipe is instant; the grid answers taps and arrow keys")
    pg.click("#tour-free"); pg.wait_for_timeout(120)
    toggle(pg, "upside")
    check(pg.is_hidden("#stale-yours") and pg.is_disabled("#teach"), "a recipe taught before shows at once, no Teach needed")
    pg.click("#grid-yours span[data-dx='-2'][data-dy='0']"); pg.wait_for_timeout(100)
    check("nudged 2 left" in pg.inner_text("#close-where") and pg.get_attribute("#grid-yours span[data-dx='-2'][data-dy='0']", "data-picked") == "true", f"tapping a square: {pg.inner_text('#close-where')}")
    pg.focus("#grid-yours"); pg.keyboard.press("ArrowUp"); pg.wait_for_timeout(100)
    check("nudged 2 left, 1 up" in pg.inner_text("#announce"), f"arrow keys move the square: {pg.inner_text('#announce')[:60]}")
    pg.click("#probe-next"); pg.wait_for_timeout(80)
    check("Test digit no." in pg.inner_text("#close-where"), "another test digit up close")

    print("a new run")
    pg.click("#new-run")
    taught(pg, "sideways+updown|2")
    check(pg.inner_text("#run") == "Run 2" and pg.inner_text("#run-plain") == "run 2", "run 2, both readers taught afresh")
    check(pg.evaluate("() => !!window.__augment.results.get('none|2').net"), "the plain reader for run 2 too")

    print("presets earn nothing")
    pg.evaluate("localStorage.clear()"); pg.reload(); taught(pg, "none|1")
    for _ in range(8): pg.click("#tour-next"); pg.wait_for_timeout(60)
    check(pg.inner_text("#goal-count") == "0 of 3", "a fresh walk through the tour: 0 of 3")
    check(pg.is_disabled("#teach"), "with no changes, there's nothing new to teach (the plain reader is the recipe)")
    check(says(pg, ".stage-say", "The tour's recipe doesn't count"), f"the tour's recipe says it doesn't count: {pg.inner_text('#challenge-status')}")

    print("instructor view and the guide")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')") and pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/augment/agents.md")
    md = pg.inner_text("body")
    check("Same Cat, New Angle" in md and "export function nudge" in md and "Six or nine?" in md and "halfway round (upside down)" in md, "agents.md has the goal, the code, the parts and the label rule")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/augment/"); ph.evaluate("localStorage.clear()"); ph.reload()
    wait_for(ph, "() => window.__augment && window.__augment.results.get('none|1').net", "the phone's plain reader")
    ph.click("#tour-free"); ph.wait_for_timeout(150)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    st = ph.locator(".stage-col").bounding_box()
    check(st["height"] < 844 * 0.45, f"the pinned stage leaves room for the panel ({st['height']:.0f}px)")
    ph.tap('label.ag-toggle:has(input[value="mirror"])'); ph.tap("#teach")
    wait_for(ph, "() => { const a = window.__augment; return !a.state.busy && a.results.get('mirror|1') && a.results.get('mirror|1').net; }", "mirror on the phone")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "still no sideways scroll with both grids")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
