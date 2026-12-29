# tests/e2e/play_newton.py · play Toy 4.7 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson
#   v0.3 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (reviews/newton-gemini/): Fig. 2 names a pass and says the slice arches down from the paw
#   print; GD waits beside Siggy before a walk; Shift + Down from the paw print puts the start exactly
#   on the middle line, where even saddle-free lands on the pass; a tap near the line lets GD escape.
# Run: pnpm build, serve dist/ (python -m http.server 4412 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_newton.py 4412
# It prints what a learner would see at each beat: the tour titles, one leap, the stop on the pass,
# the overshoot, the dial, each field note as it ticks, "4 of 4", the blep face, and "errors: []".
# It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4412"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
WIN = {"dip": (-2, 2, -2, 2), "soft": (-3, 3, -3, 3), "bowl": (300, 900, -200, 400)}


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def said(pg, text, sel="#challenge-status", timeout=8000):
    """Poll until `sel` contains `text` (the verdict line, 24DEC2026). Returns True or False."""
    try:
        pg.wait_for_function("([s, t]) => (document.querySelector(s)?.textContent || '').includes(t)", arg=[sel, text], timeout=timeout)
        return True
    except Exception:
        return False


def walk(pg):
    """Press Walk and wait until both walkers are done."""
    pg.click("#walk-btn")
    pg.wait_for_function("() => /again/.test(document.querySelector('#walk-btn').textContent)", timeout=60000)
    pg.wait_for_timeout(120)
    return pg.inner_text("#r-newton"), pg.inner_text("#r-gd")


def tap(pg, hill, x, y):
    x0, x1, y0, y1 = WIN[hill]
    box = pg.query_selector("#map .ls__plot").bounding_box()
    pg.mouse.click(box["x"] + box["width"] * (x - x0) / (x1 - x0), box["y"] + box["height"] * (1 - (y - y0) / (y1 - y0)))
    pg.wait_for_timeout(150)


def note(pg, key):
    return pg.eval_on_selector(f'.note[data-note="{key}"]', "e => e.dataset.done")


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/newton/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(400)
    check("curves" in pg.inner_text(".goal-line"), "the goal line names the curve")

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    pg.click("#reset"); pg.wait_for_timeout(600)
    face = pg.query_selector("#map .ls__walker").bounding_box()
    tok = pg.query_selector("#map .ls__token").bounding_box()
    gap = ((face["x"] + face["width"] / 2 - tok["x"] - tok["width"] / 2) ** 2 + (face["y"] + face["height"] / 2 - tok["y"] - tok["height"] / 2) ** 2) ** 0.5
    check(gap >= face["width"] / 2 + tok["width"] / 2 - 2, f"before a walk, GD's token sits beside Siggy, not on her face ({gap:.0f}px apart)")
    pg.click("#step-btn"); pg.wait_for_timeout(300)
    n, g = pg.inner_text("#r-newton"), pg.inner_text("#r-gd")
    print("  step 1, one Step on the kittens' bowl: Siggy", n, "· GD", g)
    check("cushion in 1" in n, "Newton is home in one leap")
    check("walking" in g, "GD is still walking")

    pg.click("[data-dot]:nth-child(4)"); pg.wait_for_timeout(150)
    n, g = walk(pg)
    print("  the double dip from the paw print: Siggy", n, "· GD", g)
    check("pass" in n, "Newton stops on the pass")
    check("cushion" in g, "GD reaches a dip")
    gr = pg.inner_text("#guess-read")
    print("  Fig. 2:", gr)
    check("pass" in gr and "arches down" in gr, "Fig. 2 says her sketch is a pass that arches down along her first leap")
    check(pg.inner_text("#notes-count").startswith("0"), "a tour preset earns no field note")

    # the challenge, from starts the learner taps
    pg.click("[data-dot]:nth-child(7)"); pg.wait_for_timeout(150)
    # the verdict line: a walk from the tour's start doesn't count, and the page says so
    check(said(pg, "Tap the map to choose my start"), "the challenge opens saying to tap a start (the tour's doesn't count)")
    walk(pg)
    check(said(pg, "walks from the tour's start don't count") and said(pg, "don't count", ".stage-say"), "a walk from the paw print: it doesn't count, said in the stage")
    check(pg.get_attribute("#walk-status", "data-verdict") == "short", "an uncounted 'Siggy's home!' isn't painted green")
    tap(pg, "bowl", 380, 300)
    n, g = walk(pg)
    print("  kittens' bowl from a tapped start:", n, "· GD", g)
    check(note(pg, "leap") == "true", "One leap ticks")
    check(said(pg, "\u2713 Field note: One leap!") and said(pg, "Still to find:"), "a new note is named, and what's still to find")
    pg.click('.hill-acts input[value="dip"]'); pg.wait_for_timeout(150)
    tap(pg, "dip", 1.0, 0.25)
    n, g = walk(pg)
    print("  double dip from a tapped start:", n, "· GD", g)
    check(note(pg, "wrong") == "true", "Wrong way ticks")
    pg.click('.hill-acts input[value="soft"]'); pg.wait_for_timeout(150)
    tap(pg, "soft", 0.6, 0.4); walk(pg)
    check(said(pg, "Not yet: Newton reached the cushion") and said(pg, "tap a start farther out"), "a soft-valley start too near the middle: 'Not yet', and where to tap")
    tap(pg, "soft", 2.2, -0.5)
    n, g = walk(pg)
    print("  soft valley from a tapped start:", n, "· GD", g)
    check(note(pg, "over") == "true", "Overshoot ticks")
    pg.eval_on_selector("#size", "(el)=>{el.value='3';el.dispatchEvent(new Event('input',{bubbles:true}))}")
    pg.wait_for_timeout(150)
    print("  the dial at", pg.inner_text("#size-out"), ":", pg.inner_text("#c-curve"), "·", pg.inner_text("#c-drives"))
    check(note(pg, "big") == "true", "Too big ticks")
    check(pg.inner_text("#notes-count") == "4 of 4", "4 of 4 field notes")
    check("blep" in pg.get_attribute("#tour-face", "src"), "Siggy bleps at four notes")
    check(pg.is_visible("#found"), "What we found opens")

    # the middle line (More to try): Shift + Down from the paw print puts the start exactly on it
    pg.click('.hill-acts input[value="dip"]'); pg.wait_for_timeout(150)  # a new hill starts at its paw print
    if pg.is_enabled("#paw-btn"):
        pg.click("#paw-btn"); pg.wait_for_timeout(100)
    pg.focus("#map"); pg.keyboard.press("Shift+ArrowDown"); pg.wait_for_timeout(150)
    pg.check("#flip"); pg.wait_for_timeout(150)
    n, g = walk(pg)
    print("  saddle-free, exactly on the middle line:", n, "· GD", g)
    check("pass" in n, "exactly on the middle line, even saddle-free Newton lands on the pass")
    check("cushion" not in g, "and GD doesn't find a dip there either")
    pg.uncheck("#flip"); pg.wait_for_timeout(150)
    tap(pg, "dip", 1.2, 0.0)
    n, g = walk(pg)
    print("  a tap on (or a hair off) the middle line:", n, "· GD", g)
    check("pass" in n, "Newton takes the pass from a tap near the line")

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append(str(e)))
    m.goto(U + "/newton/"); m.wait_for_timeout(400)
    for w in (360, 390, 768, 1440, 1920):
        m.set_viewport_size({"width": w, "height": 900}); m.wait_for_timeout(150)
        ov = m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(ov <= 0, f"no sideways scroll at {w}px ({ov})")
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

if fails:
    print(f"{len(fails)} FAILED"); sys.exit(1)
print("all good")
