# tests/e2e/play_feature-maps.py · play Toy 9.5 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: eight steps, the last Your turn; each cover gets an answer: still a 3,
#   paper and ink agree, then ✓ and the next part; the answer line says "reads it correctly")
# v0.1 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
# Run: pnpm build, serve dist/ (python -m http.server 4432 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_feature-maps.py 4432
# It walks the tour, earns all three parts with real taps on the digit (finding the spots from the
# bench's own answers), checks that walking the tour alone earns nothing, places and moves a cover
# with the keyboard, runs the sweep, switches to the network before its lessons, draws a digit,
# checks the AI-helper guide, the instructor view and the phone layout. Every wait polls.
# Exits non-zero on any failed check or page error.
# Philosophical: the page says a cover can hurt, help, or ask a different question. The script
# makes all three happen with a finger.
import json, sys, time
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4432"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def wait_text(pg, sel, want, timeout=3):
    t0 = time.time()
    while time.time() - t0 < timeout:
        if want in pg.inner_text(sel): return True
        pg.wait_for_timeout(60)
    return False

def tap_cover(pg, r, c):
    """Put the cover's top-left corner at (r, c): tap the square just inside it, as a learner would."""
    box = pg.locator("#digit").bounding_box(); cell = box["width"] / 20
    pg.mouse.click(box["x"] + (c + 1.5) * cell, box["y"] + (r + 1.5) * cell); pg.wait_for_timeout(80)

def says(pg, sel, *bits, timeout=5000):
    # poll, don't sleep: the verdict is written on the next draw
    try:
        pg.wait_for_function("([s, b]) => { const e = document.querySelector(s); return e && b.every((x) => e.textContent.includes(x)); }", arg=[sel, list(bits)], timeout=timeout)
        return True
    except Exception: return False
def spots(pg):
    return pg.evaluate("() => window.__featureMaps.spots()")

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/feature-maps/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("first look")
    check(pg.inner_text("#answer") == "3" and "reads it correctly" in pg.inner_text("#answer-note"), f"step 1: a stranger's 3, read right ({pg.inner_text('#answer-note')})")
    check(len(pg.query_selector_all("[data-map]")) == 6, "six maps")
    check("96." in pg.inner_text("#tour-say") and "1,797" in pg.inner_text("#tour-say"), "step 1 states the strangers' score")
    check(">99%" in pg.inner_text("#answer-note") or "%" in pg.inner_text("#answer-note"), "the share is shown, never as a bare 100%")
    check("100%" not in pg.inner_text("#answer-note"), "no 100% on screen")

    print("tour")
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 8 and titles[-1] == "Your turn" and pg.is_hidden("#tour-next"), "eight steps, the last Your turn, then free play")
    check(pg.inner_text("#goal-count") == "0 of 3", "walking the tour earns nothing by itself")

    print("the challenge, with the learner's own covers")
    pg.click("#reset"); pg.wait_for_timeout(120)
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    check(pg.get_attribute('[data-filter="4"]', "aria-pressed") == "true" and pg.is_visible("#weights"), "step 2: filter 5 up close")
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    check(len(pg.query_selector_all("#favorites figure")) == 8, "step 3: eight favorite spots")
    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.inner_text("#tour-title") == "Cover it up" and pg.inner_text("#answer") == "9", "step 4: a 9")
    flip = next(t for t in spots(pg) if t["paper"] != 9)
    tap_cover(pg, flip["r"], flip["c"])
    check(pg.get_attribute('[data-part="mind"]', "data-found") == "true", f"a cover at {flip['r']},{flip['c']} changes its mind (reads {pg.inner_text('#answer')})")
    check("Changed its mind" in pg.inner_text("#tour-say") and "blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps")
    check(says(pg, "#challenge-status", "\u2713 Change its mind", "of 3 found"), f"the line names the find: {pg.inner_text('#challenge-status')}")
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.is_visible("#sweep") and wait_text(pg, "#sweep-note", "of the 289 spots"), f"step 5: the sweep ({pg.inner_text('#sweep-note')[-50:]})")
    pg.click("#pick-misread"); pg.wait_for_timeout(100)
    m = pg.evaluate("() => { const s = window.__featureMaps.state; return window.__featureMaps.MISREADS[s.misread % 6].digit; }")
    check("reads it wrong" in pg.inner_text("#answer-note"), f"a misread: {pg.inner_text('#answer-note')}")
    fix = next(t for t in spots(pg) if t["paper"] == m or t["ink"] == m)
    if fix["paper"] != m: pg.check('input[name="fill"][value="ink"]', force=True); pg.wait_for_timeout(60)
    tap_cover(pg, fix["r"], fix["c"])
    check(pg.get_attribute('[data-part="fix"]', "data-found") == "true", f"a cover fixes the misread (reads {pg.inner_text('#answer')}, really a {m})")
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.inner_text("#answer") == "8" and pg.is_checked('input[name="fill"][value="ink"]'), "step 6: an 8, ink cover")
    diff = next(t for t in spots(pg) if t["paper"] != t["ink"])
    tap_cover(pg, diff["r"], diff["c"])
    check(pg.get_attribute('[data-part="fill"]', "data-found") == "true", f"paper and ink disagree at {diff['r']},{diff['c']}: {pg.inner_text('#cover-read')[-60:]}")
    check(pg.inner_text("#goal-count") == "3 of 3" and "All three found" in pg.inner_text("#challenge-status"), "all three found")
    stored = json.loads(pg.evaluate("localStorage.getItem('trcl-toys:feature-maps')") or "{}")
    check(stored.get("solved") is True, "progress saved as solved")

    print("before its lessons, the keyboard, a drawing")
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.is_checked('input[name="net"][value="blank"]') and "12." in pg.inner_text("#net-note") and pg.inner_text("#maps-cap") == "before its lessons", f"step 7: the untrained network ({pg.inner_text('#net-note')[:60]})")
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    pg.focus("#digit"); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    check("Covered with" in pg.inner_text("#cover-read"), "Enter puts a cover down")
    before = pg.inner_text("#cover-read")
    pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(80)
    check(pg.inner_text("#cover-read") != before, "an arrow key moves it")
    pg.keyboard.press("Escape"); pg.wait_for_timeout(80)
    check(pg.inner_text("#cover-read").startswith("No cover yet"), "Escape lifts it")
    pg.click("#pick-draw"); pg.wait_for_timeout(100)
    check(pg.is_visible("#pad") and pg.inner_text("#answer") == "–", "draw mode: a blank pad, no answer yet")
    box = pg.locator("#pad").bounding_box(); cell = box["width"] / 32
    pg.mouse.move(box["x"] + 16 * cell, box["y"] + 4 * cell); pg.mouse.down()
    pg.mouse.move(box["x"] + 16 * cell, box["y"] + 28 * cell, steps=10); pg.mouse.up(); pg.wait_for_timeout(200)
    check(pg.inner_text("#answer") != "–" and "your drawing" in pg.inner_text("#digit-cap"), f"a drawn line is read: {pg.inner_text('#answer')}")
    pg.check('input[name="net"][value="trained"]', force=True); pg.wait_for_timeout(60)

    print("presets earn nothing")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    for _ in range(8): pg.click("#tour-next"); pg.wait_for_timeout(60)
    check(pg.inner_text("#goal-count") == "0 of 3", "a fresh walk through the tour: 0 of 3")

    print("verdicts, from a fresh start on Your turn")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.locator("[data-dot]").last.click(); pg.wait_for_timeout(150)
    check(pg.is_checked('input[name="net"][value="trained"]') and says(pg, ".stage-say", "Tap the digit to put a cover on it", "0 of 3 found"), f"Your turn, trained, before a cover: {pg.inner_text('#challenge-status')}")
    d = int(pg.inner_text("#answer"))
    same = next(t for t in spots(pg) if t["paper"] == d and t["ink"] == d)
    tap_cover(pg, same["r"], same["c"])
    check(says(pg, ".stage-say", f"Still a {d}, with paper or ink: that spot didn't change its mind", "0 of 3 found"), f"wrong: {pg.inner_text('#challenge-status')}")
    flip = next(t for t in spots(pg) if t["paper"] != d)
    tap_cover(pg, flip["r"], flip["c"])
    check(says(pg, ".stage-say", "\u2713 Change its mind", "of 3 found", "Next:"), f"partial: {pg.inner_text('#challenge-status')}")

    print("instructor view and the guide")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')") and pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/feature-maps/agents.md")
    md = pg.inner_text("body")
    check("What the Filters Saw" in md and "export function cover" in md and "Paper or ink?" in md and "not a concept" in md, "agents.md has the goal, the code, the parts and the cautions")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/feature-maps/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-free"); ph.wait_for_timeout(150)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    st = ph.locator(".stage-col").bounding_box()
    check(st["height"] < 844 * 0.45, f"the pinned stage leaves room for the panel ({st['height']:.0f}px)")
    check(ph.eval_on_selector("#pad", "el => getComputedStyle(el).touchAction") == "none", "the pad has touch-action: none")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
