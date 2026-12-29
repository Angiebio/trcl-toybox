# tests/e2e/play_denoise.py · play Toy 5.8 end to end in Chromium: smudge, clean, rescue, fool, doodle.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: the verdict line says "Not yet" after a try that earns
#   nothing and "✓ A rescue!" after one that does, in #challenge-status and the stage's line)
# v0.1 · 24DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4422 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_denoise.py 4422
# It walks the tour, smudges with the mouse and the buttons, switches to the twin, draws a heart,
# meets the challenge with the strokes the tour hints at, checks a phone with a finger, and exits
# non-zero on any failed check or page error.
# Philosophical: the hints on the page are promises. This script follows them by hand.
import re, sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4422"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def cell(box, c, r): return box["x"] + (c + 0.5) / 16 * box["width"], box["y"] + (r + 0.5) / 16 * box["height"]
def stroke(pg, pts):
    box = pg.locator("#pad").bounding_box()
    pg.mouse.move(*cell(box, *pts[0])); pg.mouse.down()
    for q in pts[1:]: pg.mouse.move(*cell(box, *q), steps=8)
    pg.mouse.up(); pg.wait_for_timeout(150)
def says(pg, sel, *bits, timeout=4000):
    # poll, don't sleep: the verdict is written after the stroke's judge, a frame or two later
    try:
        pg.wait_for_function("([s, b]) => { const e = document.querySelector(s); return e && b.every((x) => e.textContent.includes(x)); }", arg=[sel, list(bits)], timeout=timeout)
        return True
    except Exception: return False
def done(pg, item): return pg.get_attribute(f'.mm-chip[data-item="{item}"]', "data-done") == "true"
HEART = [[8, 5], [6, 3], [4, 3], [3, 5], [4, 8], [8, 12], [12, 8], [13, 5], [12, 3], [10, 3], [8, 5]]

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/denoise/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("tour")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 7 and pg.is_hidden("#tour-next"), "seven steps, then free play")

    pg.click("#reset"); pg.wait_for_timeout(150)
    check("A stranger's 3" in pg.inner_text("#status2") and "yours 0" in pg.inner_text("#status2"), f"step 1 puts a stranger's 3 down: {pg.inner_text('#status2')}")
    stroke(pg, [[2, 8], [14, 8]])
    check(not "yours 0," in pg.inner_text("#status2"), f"a pen stroke smudges it: {pg.inner_text('#status2')}")
    pg.click('[data-smudge="specks"]'); pg.wait_for_timeout(100)
    m = re.search(r"yours (\d+), cleaned (\d+)", pg.inner_text("#status2"))
    check(m and int(m.group(2)) < int(m.group(1)), f"specks and a stroke: the cleaned one is closer to the original ({pg.inner_text('#status2')})")
    check(pg.inner_text("#goal-count") == "0 of 3", "no tick for a smudge the reader still reads right")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    pg.click('[data-example="9"]'); pg.wait_for_timeout(100)
    check("A stranger's 9" in pg.inner_text("#status2"), "a stranger's 9 from the buttons")
    pg.click('[data-example="9"]'); pg.wait_for_timeout(100)
    check("A stranger's 9" in pg.inner_text("#status2"), "pressing it again gives the other 9")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check("hidden units are lit" in pg.inner_text("#lit"), f"the tiles light up: {pg.inner_text('#lit')}")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    st = pg.inner_text("#status2")
    check("A stranger's 7" in st and "yours 0" in st and not "cleaned 0." in st, f"step 4: an unsmudged 7 is still redrawn: {st}")
    check("It added ink to" in pg.inner_text("#diff-cap"), "the difference map counts the changes")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    pg.click('[data-smudge="specks"]'); pg.wait_for_timeout(100)
    pg.check('input[name="cleaner"][value="plain"]', force=True); pg.wait_for_timeout(900)
    check("The twin's copy" in pg.inner_text("#status") and "the twin" in pg.inner_text("#plain-cap"), f"the twin loads and cleans: {pg.inner_text('#plain-cap')}")
    pg.check('input[name="cleaner"][value="dae"]', force=True); pg.wait_for_timeout(100)

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check("Draw something" in pg.inner_text("#status"), "step 6 empties the pad")
    stroke(pg, HEART)
    check(done(pg, "doodle"), f"a heart turned digit: {pg.inner_text('#status2')}")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.inner_text("#tour-title") == "Your turn", "the challenge step")
    check(says(pg, "#challenge-status", "2 of 3 found. Next: a rescue"), f"before a try, the line names the next part: {pg.inner_text('#challenge-status')}")
    pg.click("#original")
    check(says(pg, "#challenge-status", "Not yet: both pictures still read as 2", "Smudge more"), f"a try that earns nothing says not yet, and why: {pg.inner_text('#challenge-status')}")
    check(says(pg, ".stage-say", "Not yet:") and pg.is_visible(".stage-say"), "the stage's line shows the verdict too")
    pg.check('input[name="tool"][value="eraser"]', force=True)
    stroke(pg, [[2, 13.5], [14, 13.5]])
    check(done(pg, "rescued"), f"the hint: rubbing out a 2's bottom stroke is a rescue: {pg.inner_text('#status')}")
    pg.check('input[name="tool"][value="pen"]', force=True)
    pg.click('[data-example="5"]'); pg.wait_for_timeout(100)
    stroke(pg, [[12, 2], [12, 14]])
    check(done(pg, "fooled"), f"a line down a 5's right side tips it into another digit: {pg.inner_text('#status')}")
    check(pg.inner_text("#goal-count") == "3 of 3" and "All three" in pg.inner_text("#challenge-status"), f"all three found: {pg.inner_text('#goal-count')}")
    pg.click("#again"); pg.wait_for_timeout(120)
    check(pg.inner_text("#status").startswith("Yours:"), "Clean again puts the cleaned picture back on the pad")

    print("verdicts, from a fresh start on Your turn")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.locator("[data-dot]").last.click(); pg.wait_for_timeout(150)
    check(pg.inner_text("#tour-title") == "Your turn", "the last dot is the challenge")
    pg.click("#original")
    check(says(pg, ".stage-say", "Not yet: both pictures still read as 2", "0 of 3 found"), f"wrong: {pg.inner_text('#challenge-status')}")
    pg.check('input[name="tool"][value="eraser"]', force=True)
    stroke(pg, [[2, 13.5], [14, 13.5]])
    check(says(pg, ".stage-say", "\u2713 A rescue!", "1 of 3 found", "Next: tip it"), f"partial: {pg.inner_text('#challenge-status')}")
    stroke(pg, [[2, 12.5], [14, 12.5]])
    check(says(pg, "#challenge-status", "A rescue again: you have that one") or says(pg, "#challenge-status", "\u2713 Tipped into another digit!") or says(pg, "#challenge-status", "Not yet"), f"another try still gets an answer: {pg.inner_text('#challenge-status')}")
    pg.check('input[name="tool"][value="pen"]', force=True)

    print("keyboard")
    pg.click("#blank"); pg.focus("#pad")
    pg.keyboard.press("Space")
    for _ in range(6): pg.keyboard.press("ArrowDown")
    pg.keyboard.press("Space"); pg.wait_for_timeout(120)
    check("Closest real digit" in pg.inner_text("#status2"), f"a keyboard stroke draws: {pg.inner_text('#status2')}")
    check("reader reads" in pg.inner_text("#announce"), f"announced: {pg.inner_text('#announce')[:60]}")

    print("instructor view")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/denoise/agents.md")
    md = pg.inner_text("body")
    check("Clean Up the Picture" in md and "export function clean" in md and "undefined" not in md, "agents.md has the goal and the code, and no undefined")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone, finger")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/denoise/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    y0 = ph.evaluate("window.scrollY")
    cdp = ctx.new_cdp_session(ph)
    box = ph.locator("#pad").bounding_box()
    pts = [cell(box, 2 + k, 8) for k in range(13)]
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": pts[0][0], "y": pts[0][1]}]})
    for x, y in pts[1:]: cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": y}]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    ph.wait_for_timeout(200)
    check(ph.evaluate("window.scrollY") == y0, f"drawing with a finger doesn't scroll the page ({y0} -> {ph.evaluate('window.scrollY')})")
    check(not "yours 0," in ph.inner_text("#status2"), f"a finger smudges the 3: {ph.inner_text('#status2')}")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    check(ph.eval_on_selector(".stage-col", "e => e.getBoundingClientRect().height") < 844 * 0.5, "the pinned pictures take under half the phone's height")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
