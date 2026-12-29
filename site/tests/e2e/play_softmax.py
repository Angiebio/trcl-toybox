# tests/e2e/play_softmax.py · play toy 1.5 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.3: the challenge line is #challenge-status and
#   says the nearest miss or the find after each move; it exits non-zero if a check fails)
# v0.2 · 23DEC2026 · Flame Johnson (v0.2: the temperature slider steps through a list of values)
# Run: pnpm build, serve dist/ (python -m http.server 4402 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_softmax.py [port]
# Lines to read: the tour titles, shares unchanged after +1, the favorite unchanged by temperature,
# the doubled-scores note, "4 of 4", the box keeping the laser/mouse ratio, a finger drag on a
# score bar on a phone, and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4402"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: fails.append(what)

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


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


TEMPS = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5]  # world.js RANGES.temp.values


def settemp(pg, t):
    """The temperature slider steps through a list of values by position."""
    setv(pg, "#score-temp", TEMPS.index(float(t)))


def shares(pg):
    return [pg.inner_text(f'[data-toy-key="{k}"] [data-share]') for k in ("mouse", "feather", "laser", "yarn")]


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/softmax/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)

    titles = []
    for i in range(6):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            print("step 1 shares hidden:", shares(pg), "| pick:", pg.inner_text("#pick-name"))
            setv(pg, "#score-yarn", 4)
            print("  yarn to 4 -> pick:", pg.inner_text("#pick-name"))
        if i == 2:
            before = shares(pg)
            pg.click("#plus1"); pg.click("#plus1"); pg.wait_for_timeout(60)
            print("step 3 +1 twice:", before, "->", shares(pg), "| laser score:", pg.inner_text('[data-toy-key="laser"] [data-score]'))
        if i == 3:
            for t in ("0.3", "4"):
                settemp(pg, t)
                print(f"step 4 T={t}:", shares(pg), "| pick:", pg.inner_text("#pick-name"), "| T shown:", pg.inner_text("#t-out"))
        if i == 4:
            print("step 5 note:", pg.inner_text("#tour-note"))
            settemp(pg, "0.5")
            print("  at T=0.5:", shares(pg))
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    pg.click("#tour-back"); pg.wait_for_timeout(60)
    print("challenge start:", pg.inner_text("#tour-title"), "|", pg.inner_text("#mood-count"))

    # the four moods, by hand
    st = says(pg, "Not yet:")
    check(st.startswith("Not yet:") and "0 of 4 found" in st, f"the hunt opens with the nearest miss ({st})")
    check(st in stage_line(pg), f"the pinned stage shows the same line ({stage_line(pg)})")
    settemp(pg, "0.2"); st = says(pg, "Decisive:")
    check(st.startswith("\u2713 Decisive:") and "1 of 4 found" in st, f"a find says so and names the next ({st})")
    print("  T 0.2:", shares(pg), pg.inner_text("#mood-count"), "| face:", pg.get_attribute("#tour-face", "src"))
    settemp(pg, "5"); st = says(pg, "Dithery needs")
    check(st.startswith("Not yet: Dithery needs all \u2264 0.30; the laser dot has 0.33."), f"a near miss says the share to beat ({st})")
    print("  T 5 alone (not dithery yet: the laser still has 0.33):", shares(pg), pg.inner_text("#mood-count"))
    settemp(pg, "1")
    setv(pg, "#score-feather", 6); print("  feather 6:", shares(pg), pg.inner_text("#mood-count"))
    setv(pg, "#score-feather", 1); setv(pg, "#score-mouse", 3); print("  mouse 3 (ties laser):", shares(pg), pg.inner_text("#mood-count"), "| pick:", pg.inner_text("#pick-name"))
    setv(pg, "#score-mouse", 2); setv(pg, "#score-laser", 2); settemp(pg, "5")
    print("  laser 2, T 5:", shares(pg), pg.inner_text("#mood-count"))
    setv(pg, "#score-laser", 3); settemp(pg, "1")
    print("status:", pg.inner_text("#challenge-status"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:softmax')"))

    # the box
    print("box offered:", pg.is_visible("#put-box"), "| ratio text:", pg.inner_text("#ratio-without"), pg.inner_text("#ratio-with"))
    pg.click("#put-box"); pg.wait_for_timeout(200)
    print("box down:", pg.is_visible('[data-toy-key="box"]'), "| box share:", pg.inner_text('[data-toy-key="box"] [data-share]'), "| laser÷mouse:", pg.inner_text("#ratio-without"), pg.inner_text("#ratio-with"), "| say:", pg.inner_text("#tour-say")[:60])
    print("sum:", pg.inner_text("#sum-out"), pg.inner_text("#sum-note"))

    # keyboard on a score bar
    pg.focus("#score-yarn"); pg.keyboard.press("ArrowRight")
    print("key on yarn bar:", pg.inner_text('.bars__row[data-key="yarn"] .bars__out'))
    pg.goto(U + "/"); pg.wait_for_timeout(150)
    print("guide:", pg.request.get(U + "/softmax/agents.md").text()[:60].replace("\n", " "))
    b.close()

    # a phone: drag a score bar's thumb with a finger
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/softmax/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(300)
    row = ph.locator('.bars__row[data-key="yarn"] .bars__score')
    row.scroll_into_view_if_needed()
    box = row.bounding_box()
    y = box["y"] + box["height"] / 2
    x0 = box["x"] + box["width"] * 0.5  # yarn's score is 0: the thumb sits in the middle
    cdp = ctx.new_cdp_session(ph)
    def touch(kind, x):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [] if kind == "touchEnd" else [{"x": x, "y": y}]})
    before = ph.inner_text('.bars__row[data-key="yarn"] .bars__out')
    touch("touchStart", x0)
    for k in range(1, 9): touch("touchMove", x0 + box["width"] * 0.3 * k / 8)
    touch("touchEnd", x0 + box["width"] * 0.3)
    ph.wait_for_timeout(150)
    print("phone finger drag on yarn:", before, "->", ph.inner_text('.bars__row[data-key="yarn"] .bars__out'), "| stage yarn share:", ph.inner_text('[data-toy-key="yarn"] [data-share]') or "(shares hidden in step 1)")
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
check(not errs, "no page errors")
sys.exit(1 if fails else 0)
