# tests/e2e/play_loss.py · play toy 1.6 end to end in Chromium, the way a learner would.
# v0.2 · 29DEC2026 · Flame Johnson (polish) (v0.2: the first argument is a port or a base URL, like play_pounce)
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4402 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_loss.py [port]
# Lines to read: the tour titles, the meters at each beat, "off the dial", the curves mirroring for
# the dog, "5 of 5", a finger drag on a phone, and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4402"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def drag_to(pg, lean, lo=-4, hi=4):
    box = pg.locator("#plot").bounding_box()
    x = box["x"] + box["width"] * (34 + (lean - lo) / (hi - lo) * 314) / 360
    y = box["y"] + box["height"] * 0.7
    pg.mouse.move(box["x"] + box["width"] / 2, y)
    pg.mouse.down(); pg.mouse.move(x, y, steps=6); pg.mouse.up()
    pg.wait_for_timeout(60)


def meters(pg):
    out = []
    for k in ("squared", "hinge", "log", "share"):
        el = pg.locator(f'[data-meter="{k}"]')
        if el.is_visible():
            out.append(f"{k} {el.locator('[data-val]').inner_text()}{' (off the dial)' if el.get_attribute('data-over') == 'true' else ''}")
    return ", ".join(out)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/loss/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        print(f"step {i + 1}:", pg.inner_text("#truth-name"), "| lean", pg.inner_text("#r-lean"), "| how right", pg.inner_text("#r-m"), "|", meters(pg))
        if i == 1:
            pg.check('input[name="truth"][value="mouse"]', force=True); pg.wait_for_timeout(60)
            print("   flipped to the mouse:", pg.inner_text("#r-m"), "|", meters(pg))
        if i == 2:
            drag_to(pg, 3); print("   right by 3:", meters(pg), "| slope", pg.inner_text("#r-slope"))
        if i == 3:
            drag_to(pg, 1); print("   right by 1:", meters(pg), "| slope", pg.inner_text("#r-slope"))
        if i == 4:
            drag_to(pg, 2.5); print("   lean 2.5:", meters(pg), "| slope", pg.inner_text("#r-slope"), "| found so far:", pg.inner_text("#reading-count"))
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    pg.click("#tour-back"); pg.wait_for_timeout(60)
    print("challenge start:", pg.inner_text("#tour-title"), "|", pg.inner_text("#reading-count"), "|", meters(pg))

    # the five readings, by hand: three with the mouse, two with the dog
    for lean in (0, 0.5, 1.5):
        drag_to(pg, lean)
        print(f"  mouse, lean {pg.inner_text('#r-lean')}: {meters(pg)} | {pg.inner_text('#reading-count')} | say: {pg.inner_text('#tour-say')[:50]}")
    pg.check('input[name="truth"][value="dog"]', force=True); pg.wait_for_timeout(60)
    for lean in (-2.5, 3.2):
        drag_to(pg, lean)
        print(f"  dog, lean {pg.inner_text('#r-lean')}: how right {pg.inner_text('#r-m')} | {meters(pg)} | {pg.inner_text('#reading-count')}")
    print("status:", pg.inner_text("#reading-status"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:loss')"))
    print("face:", pg.get_attribute("#tour-face", "src"))

    # free play: the legend toggles a curve; keyboard moves the lean
    # on the tour's last step Next says "Free play" and the skip link is hidden (tour.js)
    pg.click("#tour-free" if pg.is_visible("#tour-free") else "#tour-next"); pg.wait_for_timeout(60)
    pg.check('[data-show-loss="share"]', force=True); pg.wait_for_timeout(60)
    print("share curve on:", pg.locator('#plot path[data-key="share"]').count(), "|", meters(pg))
    pg.focus("#plot"); pg.keyboard.press("End")
    print("End key:", pg.inner_text("#r-lean"), "| aria:", pg.get_attribute("#plot", "aria-valuetext")[:80])
    print("guide:", pg.request.get(U + "/loss/agents.md").text()[:50].replace("\n", " "))
    b.close()

    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/loss/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(300)
    ph.locator("#play").scroll_into_view_if_needed()
    box = ph.locator("#plot").bounding_box()
    y = box["y"] + box["height"] * 0.7
    x0, x1 = box["x"] + box["width"] * 0.4, box["x"] + box["width"] * 0.75
    cdp = ctx.new_cdp_session(ph)
    def touch(kind, x):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [] if kind == "touchEnd" else [{"x": x, "y": y}]})
    before = ph.inner_text("#r-lean")
    touch("touchStart", x0)
    for k in range(1, 9): touch("touchMove", x0 + (x1 - x0) * k / 8)
    touch("touchEnd", x1); ph.wait_for_timeout(150)
    print("phone finger drag:", before, "->", ph.inner_text("#r-lean"), "|", meters(ph))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
