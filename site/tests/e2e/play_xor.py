# tests/e2e/play_xor.py · play Toy 1.8 end to end in Chromium, the way a learner would.
# v0.1 · 23DEC2026 · Flame Johnson (plane builder)
# Run: pnpm build, serve dist/ (python -m http.server 4401 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_xor.py [base-url]
# It drags one line to its best (9 of 12), trains the bent network to a solution, takes the bend
# out and checks the border is still straight, then tries New start and three helpers. Lines to
# read: the tour titles, the three ticks, "straight", "All three", and "errors: []".
import re, sys
from playwright.sync_api import sync_playwright

U = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4401"
BOX = {"left": 44, "top": 30, "size": 348}
fails = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: fails.append(what)

def screen(pg, x, y):
    pg.evaluate("""() => { const s = document.querySelector('.plane-svg').getBoundingClientRect();
      if (s.top < 0 || s.bottom > innerHeight) document.querySelector('.plane-svg').scrollIntoView({ block: 'center' }); }""")
    sx, sy = BOX["left"] + x * BOX["size"], BOX["top"] + (1 - y) * BOX["size"]
    return pg.evaluate("""([sx, sy]) => { const s = document.querySelector('.plane-svg');
      const p = new DOMPoint(sx, sy).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", [sx, sy])

def drag(pg, a, b):
    ax, ay = screen(pg, *a); bx, by = screen(pg, *b)
    pg.mouse.move(ax, ay); pg.mouse.down()
    for k in range(1, 11): pg.mouse.move(ax + (bx - ax) * k / 10, ay + (by - ay) * k / 10); pg.wait_for_timeout(15)
    pg.mouse.up(); pg.wait_for_timeout(80)

def knob(pg, i):
    t = pg.get_attribute(f'[data-knob="{i}"]', "transform")
    sx, sy = [float(v) for v in t.replace("translate(", "").replace(")", "").split()]
    return ((sx - BOX["left"]) / BOX["size"], 1 - (sy - BOX["top"]) / BOX["size"])

def play_until(pg, cond_js, ms):
    pg.select_option("[data-plane-speed]", "fast"); pg.click("[data-plane-play]")
    try: pg.wait_for_function(cond_js, timeout=ms)
    except Exception: pass
    if pg.inner_text("[data-plane-play]") == "Pause": pg.click("[data-plane-play]")
    pg.wait_for_timeout(100)

def straightness(pg):
    """Largest distance (SVG units) of the border's points from the line through its two ends."""
    d = pg.get_attribute(".edge", "d") or ""
    nums = [float(v) for v in re.findall(r"-?\d+\.?\d*", d)]
    pts = list(zip(nums[0::2], nums[1::2]))
    if len(pts) < 3: return 0.0
    (x0, y0) = min(pts); (x1, y1) = max(pts)
    L = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5 or 1
    return max(abs((x1 - x0) * (y0 - y) - (x0 - x) * (y1 - y0)) / L for x, y in pts)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/xor/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    pg.click("#reset"); pg.wait_for_timeout(100)

    # step 2: one line, dragged to its best
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    print("one line starts:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#best-line"))
    drag(pg, knob(pg, 0), (0.9, 0.55))
    drag(pg, knob(pg, 1), (0.55, 0.9))
    if not pg.inner_text("#st-mistakes").startswith("3 "): pg.click("[data-plane-flip]"); pg.wait_for_timeout(80)
    print("after dragging:", pg.inner_text("#st-mistakes"), "| card:", pg.inner_text("#tour-say")[:70])
    check(pg.inner_text("#st-mistakes").startswith("3 mistakes"), "one line at its best: 9 of 12")
    check(pg.get_attribute('[data-tick="bestline"]', "data-done") == "true", "tick 1 (one line)")

    # step 3: the perceptron never settles on XOR
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    play_until(pg, "false", 1200)
    print("perceptron on XOR:", pg.inner_text("#st-mistakes"))
    check(pg.inner_text("#st-mistakes") != "No mistakes", "one line never gets them all")

    # step 4: helpers with a bend
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".hint").count() == 2, "two dashed helper lines (h1, h2)")
    check(pg.locator("[data-knob]").count() == 0, "no knobs on the network")
    play_until(pg, "document.querySelector('#st-more').textContent.startsWith('solved')", 8000)
    print("bent:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"), "| card:", pg.inner_text("#tour-say")[:50])
    check(pg.inner_text("#st-mistakes") == "No mistakes", "the bent network solves XOR")
    check(pg.get_attribute('[data-tick="bend"]', "data-done") == "true", "tick 2 (bend it)")
    bent = straightness(pg)
    print("border bend (max distance from straight, SVG units):", round(bent, 1))
    check(bent > 20, "the solved border is curved")

    # step 6: take the bend out
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(100)
    print("step 6:", pg.inner_text("#tour-title"))
    play_until(pg, "+document.querySelector('#n-steps').textContent >= 300", 6000)
    flat = straightness(pg)
    print("no bend:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"), "| loss", pg.inner_text("#n-loss"), "| straight within", round(flat, 2))
    check(flat < 1.0, "with no bend the border is straight")
    check(pg.get_attribute('[data-tick="flat"]', "data-done") == "true", "tick 3 (no bend)")
    print("status:", pg.inner_text("#challenge-status"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:xor')"))
    check(pg.inner_text("#challenge-status").startswith("All three"), "all three done")

    # free play: New start and three helpers
    pg.click("#tour-free"); pg.wait_for_timeout(80)
    pg.check('input[name="brain"][value="bend"]', force=True); pg.wait_for_timeout(80)
    pg.click("#new-start"); pg.wait_for_timeout(80)
    check("no. 8" in pg.inner_text("#n-start"), "New start moves to start no. 8")
    pg.check('input[name="hidden"][value="3"]', force=True); pg.wait_for_timeout(80)
    # (a helper's own line can lie off the map, so count the network, not the drawn lines)
    check("3 hidden units" in pg.inner_text("#n-start") and 1 <= pg.locator(".hint").count() <= 3, "three helpers")

    r = pg.request.get(U + "/xor/agents.md")
    check(r.ok and "The XOR Heartbreak" in r.text(), "agents.md serves the guide")
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()
sys.exit(1 if fails else 0)
