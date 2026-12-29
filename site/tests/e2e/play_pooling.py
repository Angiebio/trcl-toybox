# tests/e2e/play_pooling.py · play Toy 9.3 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: eight steps, the last Your turn; every slide gets an answer: average
#   doesn't count, ✓ and the next part, a diagonal isn't one of the three, a clipped slide, a blank picture)
# v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3) (v0.2: counted captions; the clipped whole-window slide)
# Run: pnpm build, serve dist/ (python -m http.server 4421 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_pooling.py 4421
# It walks the tour (max and average, 2 and 4, the feature map), finds all three parts of the
# challenge with the slide buttons, checks that presets and blank drawings earn nothing, draws on
# the picture (the drawing becomes the new start), moves the up-close square with the keyboard,
# checks the AI-helper guide and the phone layout. Exits non-zero on any failed check or page error.
# Philosophical: the toy claims pooling forgives some slides and not others; the script makes
# both happen with a real click.
import json, sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4421"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def tap_small(pg, r, c, n):
    box = pg.locator("#small").bounding_box()
    pg.mouse.click(box["x"] + (c + 0.5) / n * box["width"], box["y"] + (r + 0.5) / n * box["height"]); pg.wait_for_timeout(60)
def says(pg, sel, *bits, timeout=5000):
    # poll, don't sleep: the verdict is written on the next draw
    try:
        pg.wait_for_function("([s, b]) => { const e = document.querySelector(s); return e && b.every((x) => e.textContent.includes(x)); }", arg=[sel, list(bits)], timeout=timeout)
        return True
    except Exception: return False
def slide(pg, d):
    pg.click(f'[data-slide="{d}"]'); pg.wait_for_timeout(80)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/pooling/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("tour")
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 8 and titles[-1] == "Your turn" and pg.is_hidden("#tour-next"), "eight steps, the last Your turn, then free play")

    pg.click("#reset"); pg.wait_for_timeout(150)
    check(pg.inner_text("#small-cap") == "8 × 8" and pg.inner_text("#small-count") == " = 64" and pg.is_hidden(".cv3-slide"), "step 1: 8 × 8 = 64, no slide buttons yet")
    check(pg.inner_text("#win-result").startswith("Max keeps the biggest: 1"), pg.inner_text("#win-result"))
    tap_small(pg, 0, 0, 8)
    check(pg.inner_text("#win-where").startswith("Square 1, 1") and "Max keeps the biggest: 0" in pg.inner_text("#win-result"), "tapping a blank corner shows its window")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    tap_small(pg, 1, 2, 8)
    check(pg.inner_text("#win-result").startswith("Average:") and pg.is_checked('input[name="kind"][value="average"]'), pg.inner_text("#win-result"))
    pg.check('input[name="kind"][value="max"]', force=True); pg.wait_for_timeout(60)
    check(pg.inner_text("#win-result").startswith("Max keeps"), "switching back to max")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.inner_text("#small-cap") == "4 × 4" and pg.inner_text("#small-count") == " = 16", "step 3: 4-by-4 windows make a 4 × 4 map")
    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.is_checked('input[name="picture"][value="edges"]') and "Max keeps the biggest: 0.5" in pg.inner_text("#win-result"), f"step 4: Siggy's edges, a real feature map ({pg.inner_text('#win-result')})")

    print("the challenge")
    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.is_visible(".cv3-slide") and "Not slid yet" in pg.inner_text("#wiggle-read"), "step 5: the dot, and the slide buttons")
    slide(pg, "1,0")
    check(pg.inner_text("#wiggle-verdict").startswith("Forgiven") and pg.inner_text("#goal-count") == "1 of 3", f"right one square: {pg.inner_text('#wiggle-verdict')}")
    check("Forgiven!" in pg.inner_text("#tour-say") and "blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps")
    pg.click("#home"); pg.wait_for_timeout(60)
    slide(pg, "-1,0")
    check(pg.inner_text("#wiggle-verdict").startswith("Noticed") and pg.inner_text("#goal-count") == "2 of 3", f"left one square: {pg.inner_text('#wiggle-verdict')}")
    check("2 of the small map's 64 squares changed" in pg.inner_text("#wiggle-read"), pg.inner_text("#wiggle-read"))
    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.inner_text("#slid") == "Slid: not slid", "step 6 starts from the start")
    check(pg.is_visible("#win"), "the window's numbers stay on screen in the wiggle test")
    slide(pg, "0,1"); slide(pg, "0,1")
    check("moved over by exactly one square" in pg.inner_text("#wiggle-verdict") and pg.inner_text("#goal-count") == "3 of 3", pg.inner_text("#wiggle-verdict"))
    check("All three found" in pg.inner_text("#challenge-status"), pg.inner_text("#challenge-status"))
    stored = json.loads(pg.evaluate("localStorage.getItem('trcl-toys:pooling')") or "{}")
    check(stored.get("solved") is True, "progress saved as solved")
    rows = pg.eval_on_selector_all("[data-part-row][data-right='true']", "els => els.length")
    check(rows == 3, f"all three rows ticked below ({rows})")

    print("presets and blank drawings earn nothing")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    for _ in range(8): pg.click("#tour-next"); pg.wait_for_timeout(50)
    check(pg.inner_text("#goal-count") == "0 of 3", "walking the whole tour earns nothing by itself")
    pg.check('input[name="picture"][value="draw"]', force=True); pg.wait_for_timeout(60)
    slide(pg, "1,0")
    check(pg.inner_text("#goal-count") == "0 of 3", "sliding a blank picture earns nothing")
    check(says(pg, ".stage-say", "There's no ink to slide"), f"and says why: {pg.inner_text('#challenge-status')}")
    pg.check('input[name="picture"][value="siggy"]', force=True); pg.wait_for_timeout(60)
    slide(pg, "1,0"); slide(pg, "1,0")
    check("fell off the edge" in pg.inner_text("#wiggle-verdict") and pg.get_attribute('[data-part="over"]', "data-found") == "false", f"Siggy two squares right: moved, clipped, not counted as a whole window ({pg.inner_text('#wiggle-verdict')[:60]})")
    check(says(pg, ".stage-say", "ink fell off the edge"), f"the stage line says why: {pg.inner_text('#challenge-status')}")
    pg.click("#home"); pg.wait_for_timeout(60)

    print("verdicts, from a fresh start on Your turn")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.locator("[data-dot]").last.click(); pg.wait_for_timeout(150)
    check(pg.inner_text("#tour-title") == "Your turn", "the last dot is Your turn")
    pg.check('input[name="kind"][value="average"]', force=True); pg.wait_for_timeout(60)
    slide(pg, "1,0")
    check(says(pg, ".stage-say", "Average pooling doesn't count") and pg.inner_text("#goal-count") == "0 of 3", f"wrong: {pg.inner_text('#challenge-status')}")
    pg.check('input[name="kind"][value="max"]', force=True); pg.click("#home"); pg.wait_for_timeout(60)
    slide(pg, "1,0")
    check(says(pg, ".stage-say", "\u2713 A slide it forgives!", "1 of 3 found", "Next: a one-square slide it notices"), f"partial: {pg.inner_text('#challenge-status')}")
    slide(pg, "0,1")
    check(says(pg, ".stage-say", "Not one of the three: back to start") and "Not one of the three" in pg.inner_text("#tour-say") and pg.inner_text("#slid") == "Slid: 1 right and 1 down", f"a diagonal gets words, in the line and the card: {pg.inner_text('#challenge-status')}")
    pg.click("#home"); pg.wait_for_timeout(60)

    print("drawing")
    pg.check('input[name="picture"][value="draw"]', force=True); pg.wait_for_timeout(60)
    box = pg.locator("#pad").bounding_box(); cell = box["width"] / 16
    pg.mouse.move(box["x"] + 4.5 * cell, box["y"] + 4.5 * cell); pg.mouse.down()
    pg.mouse.move(box["x"] + 4.5 * cell, box["y"] + 9.5 * cell, steps=8); pg.mouse.up(); pg.wait_for_timeout(120)
    check(pg.inner_text("#slid") == "Slid: not slid", "drawing makes the drawing the new start")
    slide(pg, "1,0")
    check(pg.inner_text("#wiggle-verdict").startswith("Forgiven"), f"a line down column 5 slid right stays in its windows: {pg.inner_text('#wiggle-verdict')}")
    pg.focus("#small"); pg.keyboard.press("ArrowRight"); pg.keyboard.press("ArrowDown")
    check("Square 2, 2" in pg.inner_text("#announce") or pg.inner_text("#win-where").startswith("Square"), "the arrow keys move the up-close square")

    print("instructor view")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')") and pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/pooling/agents.md")
    md = pg.inner_text("body")
    check("Pool It Down" in md and "export function pool" in md and "8 of 16 times (50%)" in md, "agents.md has the goal, the code and the honest numbers")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/pooling/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-free"); ph.wait_for_timeout(150)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    check(ph.eval_on_selector("#pad", "el => getComputedStyle(el).touchAction") == "none", "the picture has touch-action: none")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    st = ph.locator(".stage-col").bounding_box()
    check(st["height"] < 844 * 0.45, f"the pinned stage leaves room for the panel ({st['height']:.0f}px)")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
