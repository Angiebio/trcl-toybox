# tests/e2e/play_bumps.py · play Toy 6.1 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.2: right or not after each try)
# v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
# Run: pnpm build, serve dist/ (python -m http.server 4426 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_bumps.py 4426
# It walks the tour with real pointer drags (a straight line that can't, bump A onto the radiator,
# a cut trained in bump space, the width, two bumps on two warm spots, XOR with bumps), carries a
# bump by keyboard, checks that the tour's own bumps never solve a map, checks the phone layout, and
# prints "errors: []". It exits non-zero if a promise breaks.
import sys
import time
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4426"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
WIDTHS = [0.04, 0.06, 0.08, 0.1, 0.13, 0.16, 0.2, 0.25, 0.3, 0.4, 0.5]
HEATER, HEATER2, WINDOW = (0.55, 0.45), (0.27, 0.3), (0.73, 0.72)
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)

# Right or not, in words (24 Dec): #challenge-status is the sentence a player sees after every try
# (tour.js mirrors it into the pinned stage on the last step and in free play). Poll it, don't sleep.
def says(pg, *bits, ms=6000):
    try:
        pg.wait_for_function("(bits) => { const t = document.querySelector('#challenge-status').textContent; return bits.every((b) => t.includes(b)); }", arg=list(bits), timeout=ms)
    except Exception:
        pass
    return pg.inner_text("#challenge-status")
def stage_line(pg):
    s = pg.locator(".stage-say")
    return s.inner_text() if s.count() and s.is_visible() else ""


def screen(pg, fig, x, y):
    """Map coordinates (0..1) to screen pixels, through the map's own SVG transform."""
    return pg.evaluate("""([fig, x, y]) => {
        const svg = document.querySelector(fig + ' svg.plane-svg'); const m = svg.getScreenCTM();
        const p = new DOMPoint(44 + x * 348, 30 + (1 - y) * 348).matrixTransform(m); return [p.x, p.y]; }""", [fig, x, y])


def drag_bump(pg, label, to):
    h = pg.locator(f'#room .handle:has(text:text-is("{label}")) .handle-dot')
    box = h.bounding_box()
    pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
    pg.mouse.down()
    tx, ty = screen(pg, "#room", *to)
    pg.mouse.move(tx, ty, steps=8)
    pg.mouse.up()
    pg.wait_for_timeout(120)


def train(pg, secs=12):
    pg.click("#space [data-plane-play]")
    t = time.time()
    while time.time() - t < secs:
        if pg.inner_text("#space-status").startswith("The cut splits them"):
            break
        pg.wait_for_timeout(150)
    if pg.get_attribute("#space [data-plane-play]", "aria-pressed") == "true":
        pg.click("#space [data-plane-play]")
    pg.wait_for_timeout(100)


def tick(pg, key):
    return pg.get_attribute(f'#room [data-tick="{key}"]', "data-done")


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/bumps/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(500)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            check("14 of 22" in pg.inner_text("#st-more"), f"step 1: the best any straight line can do is 14 of 22 ({pg.inner_text('#st-more')})")
            check(pg.locator("#room .knob").count() == 2, "step 1: one straight line with two knobs")
            k = pg.locator("#room .knob .knob-dot").first.bounding_box()
            pg.mouse.move(k["x"] + 9, k["y"] + 9); pg.mouse.down()
            tx, ty = screen(pg, "#room", 0.05, 0.05); pg.mouse.move(tx, ty, steps=6); pg.mouse.up(); pg.wait_for_timeout(100)
            check(pg.inner_text("#st-mistakes") != "Every spot on its own side", "dragging the line still leaves spots on the wrong side")
        if i == 1:
            pg.select_option("#space [data-plane-speed]", "fast")
            check(pg.is_visible("#space [data-plane-play]"), "Fig. 2 has its training bar")
            check(pg.locator("#room .handle").count() == 1, "step 2: one bump, A")
            check(pg.is_visible("#space"), "and bump space (Fig. 2) appears")
            st = says(pg, "on the wrong side")
            check(st.startswith("Not yet:") and "on the wrong side. Move a bump or train the cut." in st, f"the preset bump: not yet, and what to move ({st})")
            drag_bump(pg, "A", HEATER)
            check("There!" in pg.inner_text("#tour-say"), "dragging A onto the radiator: Siggy sees the spots slide")
            check("22 of 22" in pg.inner_text("#st-more"), f"with A on the radiator a straight cut in Fig. 2 could get all 22 ({pg.inner_text('#st-more')})")
        if i == 2:
            train(pg)
            check(pg.inner_text("#st-mistakes") == "Every spot on its own side", "training the cut in Fig. 2 splits every spot in the room")
            check(pg.locator("#room path.edge.curve").count() == 1, "the room's border is drawn as a curve (a circle)")
            check(tick(pg, "circle") == "true", "'one bump, one circle' ticks")
            st = says(pg, "One bump, one circle!")
            check(st.startswith("\u2713 One bump, one circle!") and "Next: two cozy spots" in st, f"the circle says so and names the next border ({st})")
        if i == 3:
            pg.eval_on_selector("#width", f"(el)=>{{el.value='{WIDTHS.index(0.04)}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}"); pg.wait_for_timeout(100)
            pg.click("#space [data-plane-reset]"); pg.wait_for_timeout(60)
            pg.click("#space [data-plane-play]"); pg.wait_for_timeout(2500); pg.click("#space [data-plane-play]"); pg.wait_for_timeout(80)
            check(not pg.inner_text("#space-status").startswith("The cut splits them"), f"at width 0.04 the cut is still working after a few seconds ({pg.inner_text('#space-status')})")
            pg.eval_on_selector("#width", f"(el)=>{{el.value='{WIDTHS.index(0.13)}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}"); pg.wait_for_timeout(100)
            pg.click("#space [data-plane-reset]"); pg.wait_for_timeout(60)
            train(pg, 5)
            check(pg.inner_text("#space-status").startswith("The cut splits them"), "at width 0.13 it learns in moments")
        if i == 4:
            check(pg.locator("#room .handle").count() == 2 and pg.inner_text("#st-mistakes") != "Every spot on its own side", "step 5: two bumps, not solved by the preset")
            drag_bump(pg, "A", HEATER2); drag_bump(pg, "B", WINDOW)
            train(pg)
            check(tick(pg, "two") == "true", "two bumps on two warm spots: 'two warm spots' ticks")
        if i == 5:
            check("fun" in pg.inner_text("#kind-note"), "step 6: the fun map relabels the kinds")
            check(pg.text_content('#room [data-axis="x-title"]').startswith("how much it wiggles"), "and the axes")
            drag_bump(pg, "A", (0.84, 0.18)); drag_bump(pg, "B", (0.17, 0.82))
            train(pg)
            check(tick(pg, "fun") == "true", "XOR with two bumps: 'bumps beat XOR' ticks")
        pg.click("#tour-next")
        pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")
    check(pg.inner_text("#tracker-count") == "3 of 3", "all three borders")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:bumps')")
    check('"solved":true' in stored, "progress saved as solved")

    # from a clean slate: the challenge's own bumps don't solve anything, even after training
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
    for _ in range(6):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.select_option("#space [data-plane-speed]", "fast")
    train(pg, 3)
    check(pg.inner_text("#tracker-count") == "0 of 3", "training from the challenge's preset bumps earns nothing")
    # a bump carried by keyboard: the cursor starts mid-map; walk it to bump A (0.22, 0.78), pick it up, carry it
    svg = pg.locator("#room svg.plane-svg"); svg.focus()
    for key in ["ArrowLeft"] * 6 + ["ArrowUp"] * 6:
        pg.keyboard.press(key)
    before = pg.inner_text("#bump-where")
    pg.keyboard.press("g")
    for key in ["ArrowRight"] * 6 + ["ArrowDown"] * 6:
        pg.keyboard.press(key)
    pg.keyboard.press("g"); pg.wait_for_timeout(100)
    after = pg.inner_text("#bump-where")
    print("   keyboard carry:", before, "->", after)
    check(before != after and "0.52 across" in after, "G picks up bump A, the arrows carry it, G puts it down")

    # phone: the room map stays pinned, nothing scrolls sideways
    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/bumps/"); ph.wait_for_timeout(300)
    ph.evaluate("document.querySelector('#tour-next').scrollIntoView({block:'center'})"); ph.wait_for_timeout(200)
    top = ph.evaluate("document.querySelector('#room svg.plane-svg').getBoundingClientRect().top")
    check(-5 <= top < 120, f"phone: the room map stays pinned (top {top:.0f}px)")
    sw = ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check(sw <= 0, f"phone: no sideways scroll ({sw}px)")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
