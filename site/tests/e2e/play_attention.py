# tests/e2e/play_attention.py · play Toy 12.1 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the live verdict after a wrong aim and a partial find)
# v0.1 · 24DEC2026 · Flame Johnson (attention builder)
# Run: pnpm build, serve dist/ (python -m http.server 4425 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_attention.py 4425
# Lines to read: the tour titles; the mouse's share growing as the query turns toward it; a worked
# dot product; the doubled-query note; the mix; all three endings ("3 of 3"); a finger drag on the
# compass on a phone; and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4425"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def status_has(pg, text, timeout=5000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds text."""
    pg.wait_for_function("t => document.querySelector('#challenge-status').textContent.includes(t)", arg=text, timeout=timeout)
    return pg.inner_text("#challenge-status")


def aim(pg, x, y):
    setv(pg, "#qx", x); setv(pg, "#qy", y)


def shares(pg):
    return pg.inner_text("#sentence").replace("\n", " ")


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/attention/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)

    titles = []
    for i in range(6):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            print("step 1 start:", shares(pg))
            # drag on the compass toward the mouse's key, as a learner would
            pg.locator("#compass svg").scroll_into_view_if_needed(); pg.wait_for_timeout(100)
            box = pg.locator("#compass svg").bounding_box()
            cx, cy = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
            pg.mouse.move(cx + box["width"] * 0.05, cy + box["height"] * 0.05); pg.mouse.down()
            for k in range(1, 9):
                pg.mouse.move(cx + box["width"] * 0.025 * k, cy - box["height"] * 0.05 * k); pg.wait_for_timeout(15)
            pg.mouse.up(); pg.wait_for_timeout(80)
            print("  dragged toward the mouse:", shares(pg))
        if i == 1:
            pg.click("[data-word-i='3']"); pg.wait_for_timeout(60)
            print("step 2 work:", pg.inner_text("#score-work"))
            aim(pg, -1, -1.7)
            print("  opposite the mouse:", pg.inner_text("#score-work"))
        if i == 2:
            aim(pg, 0.6, 1.0)
            print("step 3 mouse biggest:", shares(pg), "| sum:", pg.inner_text("#share-sum"), pg.inner_text("#share-note"))
        if i == 3:
            aim(pg, 0.6, 1.0); print("step 4 short:", shares(pg), "| note:", pg.inner_text("#tour-note"))
            aim(pg, 1.2, 2.0); print("  twice as long:", shares(pg))
        if i == 4:
            aim(pg, 1.2, 2.0); print("step 5 mix (mouse):", pg.inner_text("#mix-read"))
            aim(pg, -1.2, 2.0); print("  mix (Siggy):", pg.inner_text("#mix-read"))
        if i == 5:
            print("step 6 tracker:", pg.inner_text("#target-count"))
            # a wrong aim: the mouse is top but short of 0.70, so it says how far and to lengthen
            aim(pg, 0.6, 1.0)
            print("  wrong:", status_has(pg, "Not yet: mouse 0.56, needs 0.70 (0.14 to go)."), "| stage line:", pg.inner_text(".stage-say"))
            assert "to go). Make the arrow longer." in pg.inner_text("#challenge-status")
            aim(pg, -1.0, 1.0)
            print("  wrong, other way:", status_has(pg, "Aim closer to the mouse"))
            aim(pg, 1.2, 2.0)
            print("  partial:", status_has(pg, "\u2713 Squeaked: the mouse gets"))
            assert "1 of 3 done. Next: pick Hungry or Fast." in pg.inner_text("#challenge-status")
            print("  squeaked:", pg.inner_text("#target-count"), "| say:", pg.inner_text("#tour-say")[:60])
            pg.check('input[name="ending"][value="hungry"]'); pg.wait_for_timeout(60)
            print("  hungry starts fresh:", pg.input_value("#qx"), pg.input_value("#qy"))
            aim(pg, -1.2, 2.0)
            print("  hungry:", pg.inner_text("#target-count"))
            pg.check('input[name="ending"][value="fast"]'); pg.wait_for_timeout(60)
            aim(pg, 1.2, 2.0)
            print("  fast, wrong:", status_has(pg, "Each needs 0.40 to 0.50"))
            aim(pg, 0, 2.0)
            print("  fast:", shares(pg), "|", pg.inner_text("#target-count"), "| say:", pg.inner_text("#tour-say")[:70])
            pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
            print("status:", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
            assert pg.is_visible("#win-banner")
            pg.check('input[name="ending"][value="squeaked"]'); pg.wait_for_timeout(60)
            print("  back to squeaked keeps its aim:", pg.input_value("#qx"), pg.input_value("#qy"))
        pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    print("free play:", pg.inner_text("#tour-title"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:attention')"))
    pg.focus("#qx"); pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(50)
    print("keyboard on the query:", pg.inner_text('[data-out="qx"]'))
    print("guide:", pg.request.get(U + "/attention/agents.md").text()[:60].replace("\n", " "))
    b.close()

    # a phone: drag the query with a finger
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/attention/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(300)
    svg = ph.locator("#compass svg"); svg.scroll_into_view_if_needed(); box = svg.bounding_box()
    cdp = ctx.new_cdp_session(ph)
    def touch(kind, x, y):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [] if kind == "touchEnd" else [{"x": x, "y": y}]})
    cx, cy = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    touch("touchStart", cx, cy)
    for k in range(1, 9): touch("touchMove", cx - box["width"] * 0.02 * k, cy - box["height"] * 0.045 * k)
    touch("touchEnd", cx, cy); ph.wait_for_timeout(150)
    print("phone finger drag:", ph.inner_text('[data-out="qx"]'), ph.inner_text('[data-out="qy"]'), "|", ph.inner_text("#sentence").replace("\n", " "))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
