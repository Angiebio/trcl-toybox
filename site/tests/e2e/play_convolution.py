# tests/e2e/play_convolution.py · play Toy 9.1 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: eight steps, the last Your turn; the verdict line says not yet
#   and why, then ✓ and the next finder; a drawer filter says it doesn't count)
# v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3) (v0.2: blank/lit labels; the strip above the filter)
# Run: pnpm build, serve dist/ (python -m http.server 4421 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_convolution.py 4421
# It walks the tour (Slide builds the map; tapping and the arrow keys pick a spot; the presets
# never earn credit), builds both finders by pressing the filter's + and − buttons, draws on the
# picture with the mouse and the keyboard, checks the instructor view and the AI-helper guide,
# then draws with a finger on a phone and checks the page doesn't scroll or overflow. Exits
# non-zero on any failed check or page error.
# Philosophical: a learner's hands are the real test. If a finder can't be built by tapping + and
# −, the toy doesn't teach it, whatever the unit tests say.
import json, sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4421"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def num(s): return int(s.replace("\u2212", "-"))
def filt(pg): return [[num(pg.inner_text(f'[data-w="{i},{j}"]')) for j in range(3)] for i in range(3)]
def set_filter(pg, target):
    for i in range(3):
        for j in range(3):
            cur = num(pg.inner_text(f'[data-w="{i},{j}"]'))
            while cur != target[i][j]:
                pg.click(f'[data-{"inc" if target[i][j] > cur else "dec"}="{i},{j}"]')
                cur = num(pg.inner_text(f'[data-w="{i},{j}"]'))
    pg.wait_for_timeout(80)
def says(pg, sel, *bits, timeout=5000):
    # poll, don't sleep: the verdict is written on the next draw
    try:
        pg.wait_for_function("([s, b]) => { const e = document.querySelector(s); return e && b.every((x) => e.textContent.includes(x)); }", arg=[sel, list(bits)], timeout=timeout)
        return True
    except Exception: return False
def tap_map(pg, r, c):
    box = pg.locator("#map").bounding_box()
    pg.mouse.click(box["x"] + (c + 0.5) / 14 * box["width"], box["y"] + (r + 0.5) / 14 * box["height"])
    pg.wait_for_timeout(60)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/convolution/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("tour")
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 8 and titles[-1] == "Your turn" and pg.is_hidden("#tour-next"), "eight steps, the last Your turn, then free play")

    pg.click("#reset"); pg.wait_for_timeout(150)
    check(pg.is_visible("#map-empty") and pg.inner_text("#slide") == "Slide", "step 1: the map waits for Slide")
    check(pg.is_hidden('[data-group="filter"]') and pg.is_hidden('[data-group="tests"]'), "step 1 shows only the picture, the map and Slide")
    pg.click("#slide"); pg.wait_for_timeout(1200)
    mid = pg.inner_text("#slide")
    check(mid == "Finish", f"sliding: the button offers to finish ({mid})")
    pg.wait_for_timeout(3000)
    check(pg.is_hidden("#map-empty") and pg.inner_text("#slide") == "Slide again", "the slide finishes and the map is built")
    check("14 by 14" in pg.inner_text("#announce"), f"announced: {pg.inner_text('#announce')}")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.inner_text("#spot-total") == "1", f"step 2's spot shows a 1 with the copy filter ({pg.inner_text('#spot-total')})")
    tap_map(pg, 0, 0)
    check(pg.inner_text("#spot-total") == "0" and "Every product is 0" in pg.inner_text("#spot-sum"), "tapping a blank corner shows a 0")
    pg.focus("#map"); pg.keyboard.press("ArrowDown"); pg.keyboard.press("ArrowRight")
    check(pg.inner_text("#spot-where").startswith("Row 2, column 2"), f"arrow keys move the spot: {pg.inner_text('#spot-where')}")
    check("Map row 2, column 2" in pg.inner_text("#announce"), "and announce its sum")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(filt(pg) == [[1, 1, 1]] * 3, "step 3 loads the blur filter")
    check(pg.inner_text("#filter-sum") == "Its nine numbers add up to 9.", pg.inner_text("#filter-sum"))
    pg.click('[data-dec="1,1"]'); pg.wait_for_timeout(60)
    check(pg.inner_text('[data-w="1,1"]') == "0", "the − button lowers a number")
    check(pg.inner_text("#goal-count") == "0 of 2", "no credit for a blur")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.is_visible('[data-group="tests"]'), "step 4 shows the test squares")
    vals = {k: pg.inner_text(f'[data-probe-val="{k}"]') for k in ["flat", "updown", "side"]}
    check(vals["flat"] == "0: blank" and vals["updown"].endswith(": lit") and vals["side"].endswith(": lit"), f"all edges: {vals}")
    strip = [pg.inner_text(f'[data-strip="{k}"]') for k in ["flat", "updown", "side"]]
    check(pg.is_visible(".cv1-strip") and strip == ["0", "2", "2"], f"the strip above the filter says the same: {strip}")
    check("both lines" in pg.inner_text("#verdict"), pg.inner_text("#verdict"))

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.inner_text("#tour-title") == "Up-and-down only" and filt(pg) == [[0, -1, 0], [-1, 4, -1], [0, -1, 0]], "step 5 keeps the filter you had")
    set_filter(pg, [[0, 0, 0], [-1, 2, -1], [0, 0, 0]])
    check(pg.inner_text("#goal-count") == "1 of 2", f"an up-and-down finder, built by hand: {pg.inner_text('#goal-count')}")
    check(pg.get_attribute('[data-find="updown"]', "data-found") == "true", "the tracker ticks it")
    check("sides of my head light up" in pg.inner_text("#tour-say") and "blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps and says what the map shows")
    check("up-and-down finder" in pg.inner_text("#verdict"), pg.inner_text("#verdict"))

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    set_filter(pg, [[0, -1, 0], [0, 2, 0], [0, -1, 0]])
    check(pg.inner_text("#goal-count") == "2 of 2", f"the whisker finder, on its side: {pg.inner_text('#goal-count')}")
    check("Whiskers found" in pg.inner_text("#tour-say"), "Siggy celebrates her whiskers")
    check("Both found" in pg.inner_text("#challenge-status"), pg.inner_text("#challenge-status"))
    rows = pg.eval_on_selector_all("[data-find-row][data-right='true']", "els => els.length")
    check(rows == 2 and "Your filter: 0 0 0 / \u22121 2 \u22121 / 0 0 0" in pg.inner_text('[data-find-row="updown"]'), "both rows ticked below, with the filters that did it")
    stored = json.loads(pg.evaluate("localStorage.getItem('trcl-toys:convolution')") or "{}")
    check(stored.get("solved") is True, "progress saved as solved")

    print("verdicts, from a fresh start on Your turn")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.locator("[data-dot]").last.click(); pg.wait_for_timeout(150)
    check(says(pg, ".stage-say", "Change a number to make a finder", "0 of 2 found"), f"before a try: {pg.inner_text('#challenge-status')}")
    set_filter(pg, [[1, 0, 0], [0, 1, 0], [0, 0, 0]])
    check(says(pg, ".stage-say", "Not yet: it says 2 on flat ink", "0 of 2 found") and "Not a finder yet" in pg.inner_text("#verdict"), f"wrong: {pg.inner_text('#challenge-status')} / {pg.inner_text('#verdict')}")
    pg.click('[data-dec="1,0"]')   # -1 beside the middle: still 1 on flat ink, not yet
    pg.click('[data-dec="0,0"]')   # and the corner back to 0: an up-and-down finder, one tap at a time
    check(says(pg, ".stage-say", "\u2713 An up-and-down finder!", "1 of 2 found", "Next: side-to-side"), f"partial: {pg.inner_text('#challenge-status')}")
    pg.click('[data-inc="2,2"]')
    check(says(pg, ".stage-say", "Not yet:", "1 of 2 found"), f"a step away from it says not yet: {pg.inner_text('#challenge-status')}")
    pg.click('[data-preset="edges"]')
    check(says(pg, ".stage-say", "drawer filters don't count"), f"a drawer filter says it doesn't count: {pg.inner_text('#challenge-status')}")

    print("presets never count")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.click("#tour-free"); pg.wait_for_timeout(100)
    for key in ["copy", "blur", "edges", "zero"]:
        pg.click(f'[data-preset="{key}"]'); pg.wait_for_timeout(50)
    check(pg.inner_text("#goal-count") == "0 of 2", "no drawer filter earns a tick")

    print("drawing")
    pg.click("#clear"); pg.wait_for_timeout(80)
    pg.click('[data-preset="blur"]')
    tap_map(pg, 6, 6)
    check(pg.inner_text("#spot-total") == "0", "a clear picture gives 0 everywhere")
    box = pg.locator("#pad").bounding_box()
    cell = box["width"] / 16
    pg.mouse.move(box["x"] + 7.5 * cell, box["y"] + 2.5 * cell); pg.mouse.down()
    pg.mouse.move(box["x"] + 7.5 * cell, box["y"] + 13.5 * cell, steps=12); pg.mouse.up(); pg.wait_for_timeout(120)
    tap_map(pg, 6, 6)
    check(pg.inner_text("#spot-total") == "3", f"a line drawn down column 8 gives the blur 3 at row 7, column 7 ({pg.inner_text('#spot-total')})")
    pg.click("#undo"); pg.wait_for_timeout(80)
    check(pg.inner_text("#spot-total") == "0", "undo takes it back")
    pg.focus("#pad"); pg.keyboard.press("Space")
    for _ in range(3): pg.keyboard.press("ArrowRight")
    pg.keyboard.press("Space"); pg.wait_for_timeout(120)
    check(pg.evaluate("document.querySelector('#spot-sum').textContent.length") > 0, "the keyboard pen draws")
    pg.click("#siggy"); pg.wait_for_timeout(80)

    print("instructor view")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')") and pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/convolution/agents.md")
    md = pg.inner_text("body")
    check("Sliding Filters" in md and "export function slide" in md and "each of its three rows adds up to 0" in md, "agents.md has the goal, the code and the rule")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone, finger")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/convolution/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-free"); ph.wait_for_timeout(150)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    y0 = ph.evaluate("window.scrollY")
    check(ph.eval_on_selector("#pad", "el => getComputedStyle(el).touchAction") == "none", "the picture has touch-action: none")
    cdp = ctx.new_cdp_session(ph)
    box = ph.locator("#pad").bounding_box(); cell = box["width"] / 16
    pts = [(box["x"] + 1.5 * cell, box["y"] + (1.5 + k) * cell) for k in range(4)]
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": pts[0][0], "y": pts[0][1]}]})
    for x, y in pts[1:]: cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": y}]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []}); ph.wait_for_timeout(200)
    check(ph.evaluate("window.scrollY") == y0, f"drawing with a finger doesn't scroll the page ({y0} -> {ph.evaluate('window.scrollY')})")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    st = ph.locator(".stage-col").bounding_box()
    check(st["height"] < 844 * 0.45, f"the pinned stage leaves room for the panel ({st['height']:.0f}px)")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
