# tests/e2e/play_perceptron.py · play Toy 1.2 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.3: the challenge line says right or not after
#   each try, and the stage mirrors it on the last step)
# v0.2 · 23DEC2026 · Flame Johnson (plane builder) (v0.2: 31 nudges from the new start; the squeeze
#   halves the street; step 1's map is locked)
# Run: pnpm build, serve dist/ (python -m http.server 4401 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_perceptron.py [port or base-url]
# It taps and drags on the map with the mouse (pointer events), so the widget's real input path
# runs. Lines to read: the tour titles, the nudge after a Step, "settled", the three ticks, the
# never-settling line, "All three", and "errors: []". It exits non-zero if a check fails.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4401"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
BOX = {"left": 44, "top": 30, "size": 348}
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

def screen(pg, x, y):
    # Playwright scrolls buttons into view before clicking them, which can push the map off screen
    pg.evaluate("""() => { const s = document.querySelector('.plane-svg').getBoundingClientRect();
      if (s.top < 0 || s.bottom > innerHeight) document.querySelector('.plane-svg').scrollIntoView({ block: 'center' }); }""")
    """Map point (data coords) to a screen point, through the SVG's own transform."""
    sx, sy = BOX["left"] + x * BOX["size"], BOX["top"] + (1 - y) * BOX["size"]
    return pg.evaluate("""([sx, sy]) => { const s = document.querySelector('.plane-svg');
      const p = new DOMPoint(sx, sy).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", [sx, sy])

def tap(pg, x, y):
    px, py = screen(pg, x, y); pg.mouse.click(px, py); pg.wait_for_timeout(60)

def drag(pg, a, b):
    ax, ay = screen(pg, *a); bx, by = screen(pg, *b)
    pg.mouse.move(ax, ay); pg.mouse.down()
    for k in range(1, 9): pg.mouse.move(ax + (bx - ax) * k / 8, ay + (by - ay) * k / 8); pg.wait_for_timeout(15)
    pg.mouse.up(); pg.wait_for_timeout(80)

def play_until(pg, cond_js, ms=15000):
    pg.select_option("[data-plane-speed]", "fast")
    pg.click("[data-plane-play]")
    try: pg.wait_for_function(cond_js, timeout=ms)
    except Exception: pass
    if pg.inner_text("[data-plane-play]") == "Pause": pg.click("[data-plane-play]")
    pg.wait_for_timeout(100)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/perceptron/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    # step 1 shows only the points; the line arrives in step 2
    pg.click("#reset"); pg.wait_for_timeout(100)
    check(pg.locator('[data-layer="boundary"] line').count() == 0, "step 1: no line yet")
    check(pg.is_hidden('[data-group="train"]'), "step 1: training bar hidden")
    n0 = pg.locator('[data-layer="points"] .pt-g').count()
    tap(pg, 0.5, 0.5)
    check(pg.locator('[data-layer="points"] .pt-g').count() == n0, "step 1: the map is locked (a tap adds nothing)")
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    m0 = pg.inner_text("#st-mistakes"); print("step 2:", m0)
    check(m0.startswith("9 mistakes"), "her first guess makes 9 mistakes")
    st = says(pg, "Not yet: 9 mistakes now")
    check(st.startswith("Not yet: 9 mistakes now") and "0 of 3 done" in st, f"a wrong first guess says so, with what to do ({st})")

    # step 3: Step until a nudge
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    for _ in range(3): pg.click("[data-plane-step]"); pg.wait_for_timeout(300)
    print("after 3 Steps:", pg.inner_text("#last-nudge"), "| nudges:", pg.inner_text("#n-nudges"), "| face src:", pg.get_attribute('.siggy-marker', 'href'))
    check(int(pg.inner_text("#n-nudges")) >= 1, "a Step can nudge the line")
    check(pg.locator(".siggy-marker").count() == 1, "Siggy's face marks the point being judged")

    # step 5: Play to settle
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("step 5:", pg.inner_text("#tour-title"))
    play_until(pg, "document.querySelector('#st-more').textContent.includes('settled')")
    print("settled:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"))
    check(pg.inner_text("#st-mistakes") == "No mistakes", "she settles with no mistakes")
    check(pg.get_attribute('[data-tick="zero"]', "data-done") == "true", "tick 1 (settle)")
    check("31 nudges" in pg.inner_text("#st-more"), "settling takes the 31 nudges the page promises")
    check(pg.locator('[data-layer="boundary"] line').count() == 1, "the line is on the map when she settles")
    st = says(pg, "Settled!")
    check(st.startswith("\u2713 Settled!") and "1 of 3 done" in st and "Next: squeeze" in st, f"a part done says so and names the next ({st})")

    # the challenge: squeeze, then break
    pg.click("#tour-free"); pg.wait_for_timeout(80)
    pg.click('#tour-back'); pg.wait_for_timeout(80)  # back to the challenge step (fresh points)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    st = says(pg, "the street is 0.27 wide")
    check(st.startswith("Not yet: the street is 0.27 wide (0.14 or less)"), f"the challenge opens with the street to beat ({st})")
    check(st in stage_line(pg) and stage_line(pg).startswith("Your turn:"), f"the pinned stage shows the same line ({stage_line(pg)})")
    pg.check('input[name="brush"][value="1"]', force=True)
    tap(pg, 0.56, 0.22)                    # a new toy near the purple squares...
    st = says(pg, "0.19 wide")
    check(st.startswith("Not yet: the street is 0.19 wide"), f"a squeeze that falls short says by how much ({st})")
    drag(pg, (0.56, 0.22), (0.50, 0.28))   # ...dragged closer: the street halves (tests: 0.11 wide, 40 nudges)
    print("squeeze read-out:", pg.inner_text("#settle-line"))
    st = says(pg, "narrow enough")
    check("0.11 wide: narrow enough" in st, f"narrow enough, now train ({st})")
    pg.click("[data-plane-reset]")
    play_until(pg, "document.querySelector('#st-more').textContent.includes('settled')")
    print("squeezed:", pg.inner_text("#st-more"))
    check(pg.get_attribute('[data-tick="squeeze"]', "data-done") == "true", "tick 2 (squeeze)")
    st = says(pg, "Squeezed")
    check(st.startswith("\u2713 Squeezed: 40 nudges (31 before).") and "2 of 3 done" in st, f"the squeeze says its nudges against the start's ({st})")

    pg.check('input[name="brush"][value="1"]', force=True)
    tap(pg, 0.24, 0.62)  # a toy among the not-toys
    print("break read-out:", pg.inner_text("#settle-line"))
    check("No straight line" in pg.inner_text("#settle-line"), "the page says no line can split them")
    st = says(pg, "No line splits these")
    check(st.startswith("No line splits these: round 0 of 3"), f"breaking her counts the rounds ({st})")
    play_until(pg, "document.querySelector('[data-tick=broken]').dataset.done === 'true'", 8000)
    print("broken:", pg.inner_text("#st-more"), "| face:", pg.get_attribute("#tour-face", "src"))
    check(pg.get_attribute('[data-tick="broken"]', "data-done") == "true", "tick 3 (break)")
    print("status:", pg.inner_text("#challenge-status"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:perceptron')"))
    check(pg.inner_text("#challenge-status").startswith("All three"), "all three done")

    # eraser removes the troublemaker; the line can settle again
    pg.check('input[name="brush"][value="erase"]', force=True)
    tap(pg, 0.24, 0.62)
    check("No straight line" not in pg.inner_text("#settle-line"), "erasing it makes the points splittable again")

    # keyboard: focus the map, move the cursor, add a point
    pg.check('input[name="brush"][value="0"]', force=True)
    n_before = pg.locator('[data-layer="points"] .pt-g').count()
    pg.focus(".plane-svg"); pg.keyboard.press("ArrowRight"); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    check(pg.locator('[data-layer="points"] .pt-g').count() == n_before + 1, "keyboard: Enter adds a point")

    # instructor view and the helper guide
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')"), "instructor view")
    r = pg.request.get(U + "/perceptron/agents.md")
    check(r.ok and "Siggy's Perceptron" in r.text() and "def " not in r.text(), "agents.md serves the guide")
    pg.goto(U + "/"); pg.wait_for_timeout(200)
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()
sys.exit(1 if fails else 0)
