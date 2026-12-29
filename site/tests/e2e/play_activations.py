# tests/e2e/play_activations.py · play toy 1.4 end to end in Chromium, the way a learner would.
# v0.2 · 29DEC2026 · Flame Johnson (polish) (v0.2: the first argument is a port or a base URL, like play_pounce)
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4402 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_activations.py [port]
# It drags the marker with a real mouse and a real (emulated) finger, walks every tour step, does
# the whole hunt, and prints what a learner would see. Lines to read: the tour titles, "flat here",
# "7 of 7", the straight line appearing, the phone drag moving the total, and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4402"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def drag_to(pg, z, lo=-6, hi=6):
    """Drag the plot's marker to total z with the mouse: press on the rail, slide, let go."""
    box = pg.locator("#plot").bounding_box()
    # the plot's drawing area in viewBox units: x from 34 to 348 of 360
    x = box["x"] + box["width"] * (34 + (z - lo) / (hi - lo) * 314) / 360
    y = box["y"] + box["height"] * 0.85
    pg.mouse.move(box["x"] + box["width"] / 2, y)
    pg.mouse.down()
    pg.mouse.move(x, y, steps=6)
    pg.mouse.up()
    pg.wait_for_timeout(60)


def pick(pg, key):
    pg.check(f'input[name="act"][value="{key}"]', force=True)
    pg.wait_for_timeout(40)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/activations/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 3:  # the flat step: drag the sigmoid out to 5 with the mouse
            drag_to(pg, 5)
            print("step 4 drag to 5:", pg.inner_text("#r-z"), "|", pg.inner_text("#r-flat"), "| found so far:", pg.inner_text("#found-count"))
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    print("after last Next:", pg.inner_text("#tour-step"))
    pg.click("#tour-back"); pg.wait_for_timeout(60)  # back to the hunt step
    print("hunt start:", pg.inner_text("#tour-title"), "|", pg.inner_text("#found-count"), "| shading on:", pg.is_checked("#shade"))

    # the wrong "never" first: Siggy is puzzled
    pg.click("#never"); pg.wait_for_timeout(60)
    print("never on sigmoid:", pg.get_attribute("#tour-face", "src"), "|", pg.inner_text("#tour-say")[:70])

    # the hunt, by hand
    for key, z in [("sigmoid", 5), ("tanh", -4), ("hardtanh", 2), ("relu", -2), ("step", 3), ("sign", -3)]:
        pick(pg, key); drag_to(pg, z)
        print(f"  {key:9} at {pg.inner_text('#r-z'):>6}: {pg.inner_text('#r-flat')} | {pg.inner_text('#found-count')}")
    pick(pg, "leaky"); drag_to(pg, -5)
    print("  leaky at -5:", pg.inner_text("#r-slope"), "|", pg.inner_text("#r-flat"))
    pg.click("#never"); pg.wait_for_timeout(80)
    print("never on leaky:", pg.inner_text("#found-count"), "| face:", pg.get_attribute("#tour-face", "src"))
    print("status:", pg.inner_text("#hunt-status"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:activations')"))
    print("straight line offered:", pg.is_visible('label:has(input[value="line"])'), "| surprise shown:", pg.is_visible(".cv-surprise"))
    pg.click('.cv-surprise [data-load-act="line"]'); pg.wait_for_timeout(200)
    print("line on bench:", pg.inner_text("#r-name"), "|", pg.inner_text("#spec-flat"))

    # keyboard: the plot is a slider
    pick(pg, "sigmoid"); pg.focus("#plot"); pg.keyboard.press("Home"); pg.keyboard.press("ArrowRight")
    print("keys Home, Right:", pg.inner_text("#r-z"), "| aria:", pg.get_attribute("#plot", "aria-valuetext"))
    # instructor view: arrow keys on the focused plot move the marker, not the tour
    pg.click("#instructor-toggle"); pg.wait_for_timeout(80)
    step_before = pg.inner_text("#tour-step")
    pg.focus("#plot"); pg.keyboard.press("ArrowRight")
    print("instructor, arrow on plot:", pg.inner_text("#r-z"), "| tour unchanged:", pg.inner_text("#tour-step") == step_before)
    pg.click("#instructor-toggle")

    # specimen label and compare view
    pg.check("#compare", force=True); pg.wait_for_timeout(60)
    print("faint curves drawn:", pg.locator("#plot .curves__faint path").count())

    pg.goto(U + "/"); pg.wait_for_timeout(200)
    print("home badge (toy is still 'planned' in the registry until Flame flips it):", pg.locator('[data-solved-slug="activations"]').count())
    print("guide:", pg.request.get(U + "/activations/agents.md").text()[:60].replace("\n", " "))
    b.close()

    # a phone: drag with a finger (touch events through Chromium's touch emulation)
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/activations/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(300)
    ph.locator("#play").scroll_into_view_if_needed()
    box = ph.locator("#plot").bounding_box()
    y = box["y"] + box["height"] * 0.85
    x0, x1 = box["x"] + box["width"] * 0.5, box["x"] + box["width"] * 0.8
    cdp = ctx.new_cdp_session(ph)
    def touch(kind, x):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [] if kind == "touchEnd" else [{"x": x, "y": y}]})
    before = ph.inner_text("#r-z")
    touch("touchStart", x0)
    for k in range(1, 9): touch("touchMove", x0 + (x1 - x0) * k / 8)
    touch("touchEnd", x1)
    ph.wait_for_timeout(150)
    print("phone finger drag:", before, "->", ph.inner_text("#r-z"))
    tap_x = box["x"] + box["width"] * 0.3
    touch("touchStart", tap_x); touch("touchEnd", tap_x); ph.wait_for_timeout(150)
    print("phone tap:", ph.inner_text("#r-z"))
    ov = ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    print("phone overflow:", ov)
    b.close()
    print("errors:", errs)
