# tests/e2e/play_bias.py · play Toy 1.3 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.2: right or not after each try; the best
#   counts where the line is let go, not mid-drag)
# v0.1 · 23DEC2026 · Flame Johnson (plane builder)
# Run: pnpm build, serve dist/ (python -m http.server 4401 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_bias.py [port or base-url]
# It turns the pinned line's knob with the mouse, trains with the mood off (never settles) and on
# (settles), then erases points until the pin doesn't matter. Lines to read: the tour titles, the
# three ticks, "All three", and "errors: []". Exits non-zero if a check fails.
import math, sys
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
    sx, sy = BOX["left"] + x * BOX["size"], BOX["top"] + (1 - y) * BOX["size"]
    return pg.evaluate("""([sx, sy]) => { const s = document.querySelector('.plane-svg');
      const p = new DOMPoint(sx, sy).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", [sx, sy])

def tap(pg, x, y):
    px, py = screen(pg, x, y); pg.mouse.click(px, py); pg.wait_for_timeout(60)

def drag(pg, a, b):
    ax, ay = screen(pg, *a); bx, by = screen(pg, *b)
    pg.mouse.move(ax, ay); pg.mouse.down()
    for k in range(1, 11): pg.mouse.move(ax + (bx - ax) * k / 10, ay + (by - ay) * k / 10); pg.wait_for_timeout(15)
    pg.mouse.up(); pg.wait_for_timeout(80)

def knob(pg):
    """The pinned knob's map position, read from the SVG."""
    t = pg.get_attribute('[data-knob="0"]', "transform")
    sx, sy = [float(v) for v in t.replace("translate(", "").replace(")", "").split()]
    return ((sx - BOX["left"]) / BOX["size"], 1 - (sy - BOX["top"]) / BOX["size"])

def play_for(pg, ms):
    pg.select_option("[data-plane-speed]", "fast"); pg.click("[data-plane-play]"); pg.wait_for_timeout(ms)
    if pg.inner_text("[data-plane-play]") == "Pause": pg.click("[data-plane-play]")
    pg.wait_for_timeout(100)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/bias/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    pg.click("#reset"); pg.wait_for_timeout(100)

    # step 2: the pinned line and its one knob
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".pin").count() == 1, "step 2: the pin is drawn at the corner")
    check(pg.locator("[data-knob]").count() == 1, "step 2: one knob (it turns about the pin)")
    print("start:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"))
    st = says(pg, "Not yet: 6 wrong")
    check(st.startswith("Not yet: 6 wrong. A stuck line can get down to 3 here."), f"the start says the count and the target ({st})")
    k0 = knob(pg)
    target = (0.62 * math.cos(math.radians(50)), 0.62 * math.sin(math.radians(50)))
    # hold the knob at the best: it counts when it's let go there, not on the way (the 24 Dec audit)
    ax, ay = screen(pg, *k0); bx, by = screen(pg, *target)
    pg.mouse.move(ax, ay); pg.mouse.down()
    for k in range(1, 11): pg.mouse.move(ax + (bx - ax) * k / 10, ay + (by - ay) * k / 10); pg.wait_for_timeout(15)
    held = pg.inner_text("#st-mistakes")
    st = says(pg, "Let go here")
    check(held.startswith("3 mistakes") and pg.get_attribute('[data-tick="best"]', "data-done") == "false" and "Let go here to keep it" in st,
          f"held at the best: not ticked yet, and the line says to let go ({held} | {st})")
    pg.mouse.up(); pg.wait_for_timeout(80)
    st = says(pg, "a stuck line's best")
    check(st.startswith("\u2713 3 wrong: a stuck line's best.") and "Next: switch my mood on" in st, f"let go there: ticked, and the next part named ({st})")
    print("after turning to ~50°:", pg.inner_text("#st-mistakes"), "| card:", pg.inner_text("#tour-say")[:80])
    check(pg.inner_text("#st-mistakes").startswith("3 mistakes"), "the pinned line's best is 3 wrong")
    check(pg.get_attribute('[data-tick="best"]', "data-done") == "true", "tick 1 (pinned best)")

    # step 4: training with the pin never settles
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(100)
    print("step 4:", pg.inner_text("#tour-title"))
    play_for(pg, 1500)
    print("after 1.5 s of play:", pg.inner_text("#st-mistakes"), "| nudges", pg.inner_text("#n-nudges"))
    check(pg.inner_text("#st-mistakes") != "No mistakes" and int(pg.inner_text("#n-nudges")) > 20, "pinned training keeps nudging, never settles")

    # step 5: pull the pin
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    pg.check('input[name="mood"][value="on"]', force=True); pg.wait_for_timeout(100)
    check(pg.locator(".pin").count() == 0 and pg.locator("[data-knob]").count() == 2, "mood on: the pin goes, two knobs")
    play_for(pg, 1500)
    print("unpinned:", pg.inner_text("#st-mistakes"), "| b =", pg.inner_text("#n-b"), "| card:", pg.inner_text("#tour-say")[:60])
    check(pg.inner_text("#st-mistakes") == "No mistakes", "with a mood, every point right")
    check(pg.get_attribute('[data-tick="unpinned"]', "data-done") == "true", "tick 2 (pull the pin)")
    st = says(pg, "Free:")
    check(st.startswith("\u2713 Free: every thing on its own side.") and "2 of 3 done" in st, f"pulling the pin says so ({st})")

    # mood off again: the line jumps back to the corner
    pg.check('input[name="mood"][value="off"]', force=True); pg.wait_for_timeout(100)
    check(pg.inner_text("#n-b") == "0.00" and pg.locator(".pin").count() == 1, "mood off: b back to 0, pinned again")

    # the challenge: a room where the pin doesn't matter
    pg.click("#tour-free"); pg.click("#tour-back"); pg.wait_for_timeout(100)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#pinned-best"))
    pg.check('input[name="brush"][value="erase"]', force=True)
    for xy in [(0.64, 0.86), (0.34, 0.10), (0.44, 0.30)]: tap(pg, *xy)
    print("after erasing three:", pg.inner_text("#pinned-best"))
    check("no mood needed" in pg.inner_text("#pinned-best"), "now a pinned line can get them all")
    st = says(pg, "A stuck line can get them all here")
    check(st.startswith("A stuck line can get them all here:") and "wrong now" in st, f"the new room's not-yet names the count ({st})")
    check(st in stage_line(pg), f"the pinned stage shows the same line ({stage_line(pg)})")
    play_for(pg, 2500)
    print("pinned and right:", pg.inner_text("#st-mistakes"))
    check(pg.get_attribute('[data-tick="harmless"]', "data-done") == "true", "tick 3 (no pin needed)")
    print("status:", pg.inner_text("#challenge-status"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:bias')"))
    check(pg.inner_text("#challenge-status").startswith("All three"), "all three done")

    # keyboard turns the hand line
    before = pg.inner_text("#n-w1")
    pg.focus(".plane-svg"); pg.keyboard.press(","); pg.wait_for_timeout(80)
    check(pg.inner_text("#n-w1") != before and pg.inner_text("#n-b") == "0.00", "keyboard: comma turns the pinned line about the pin")

    r = pg.request.get(U + "/bias/agents.md")
    check(r.ok and "Why Bias?" in r.text(), "agents.md serves the guide")
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()
sys.exit(1 if fails else 0)
