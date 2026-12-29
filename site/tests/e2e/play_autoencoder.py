# tests/e2e/play_autoencoder.py · play Toy 3.3 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.2: right or not after each try)
# v0.1 · 23DEC2026 · Flame Johnson (plane builder)
# Run: pnpm build, serve dist/ (python -m http.server 4411 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_autoencoder.py 4411
# It walks the tour, reads the box under the first guess, trains the squeezer until it settles on
# Pearson's line, checks the ring on the box, swings the line with a crowd of four odd things, then
# makes a new odd one in free play. Lines to read: the tour titles, the angle, the three ticks,
# "All three", and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4411"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
BOX = {"left": 44, "top": 30, "size": 348}
CROWD = [(0.05, 0.95), (0.95, 0.05), (0.15, 0.85), (0.9, 0.1)]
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
    pg.evaluate("""() => { const s = document.querySelector('.plane-svg').getBoundingClientRect();
      if (s.top < 0 || s.bottom > innerHeight) document.querySelector('.plane-svg').scrollIntoView({ block: 'center' }); }""")
    sx, sy = BOX["left"] + x * BOX["size"], BOX["top"] + (1 - y) * BOX["size"]
    return pg.evaluate("""([sx, sy]) => { const s = document.querySelector('.plane-svg');
      const p = new DOMPoint(sx, sy).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", [sx, sy])

def tap(pg, x, y):
    sx, sy = screen(pg, x, y); pg.mouse.click(sx, sy); pg.wait_for_timeout(80)

def play_until(pg, cond_js, ms):
    pg.select_option("[data-plane-speed]", "fast"); pg.click("[data-plane-play]")
    try: pg.wait_for_function(cond_js, timeout=ms)
    except Exception: pass
    if pg.inner_text("[data-plane-play]") == "Pause": pg.click("[data-plane-play]")
    pg.wait_for_timeout(150)

SETTLED = "document.querySelector('#st-mistakes').textContent === 'Settled'"
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/autoencoder/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i < 6: pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(len(titles) == 7 and titles[-1] == "Your turn", "seven tour steps")
    pg.click("#reset"); pg.wait_for_timeout(900)  # the reset link scrolls the bench back smoothly

    # step 2: the first guess keeps the size and guesses a middling weight
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".ov-dot.rebuild").count() == 12 and pg.locator(".ov-seg.rebuild-gap").count() == 12, "a rebuild and a gap for each of the twelve things")
    tap(pg, 0.8, 0.22)
    print("box, first guess:", pg.inner_text("#sq-who"), "|", pg.inner_text(".sq-vals"), "|", pg.inner_text("#sq-miss"))
    check(pg.inner_text("#sq-out1") == "0.80" and pg.inner_text("#sq-out2") == "0.50", "the first guess keeps the size and guesses 0.50")
    tap(pg, 0.9, 0.9)
    check("the worst" in pg.inner_text("#sq-miss"), "the first guess rebuilds the big dog worst")

    # step 3: train until settled
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    st = says(pg, "Not yet: press Play")
    check(st.startswith("Not yet: press Play until the status says Settled."), f"untrained: not yet ({st})")
    play_until(pg, SETTLED, 20000)
    print("trained:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"), "| angle", pg.inner_text("#n-angle"))
    check(pg.inner_text("#st-mistakes") == "Settled", "the squeezer settles")
    check(float(pg.inner_text("#n-angle").rstrip("°")) < 0.1, "within a tenth of a degree of Pearson's line")
    check(pg.get_attribute('[data-tick="close"]', "data-done") == "true", "tick 1 (squeeze it)")
    st = says(pg, "Squeezed")
    check(st.startswith("\u2713 Squeezed:") and "Next: a new odd one" in st, f"the squeeze says so ({st})")

    # step 4: Pearson's line on top; step 5: the ring on the box
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".hint.pca").count() == 1, "Pearson's line is drawn")
    print("step 4 card:", pg.inner_text("#tour-say")[:60])
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    ring = pg.get_attribute(".ov-ring.odd", "cx")
    bx = BOX["left"] + 0.8 * BOX["size"]
    check(ring is not None and abs(float(ring) - bx) < 1, "the ring is on the box")
    print("step 5 card:", pg.inner_text("#tour-say")[:70])
    check("times as long as the next longest" in pg.inner_text("#tour-say"), "Siggy gives the ratio")

    # step 6: a crowd of four odd things swings the line
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    for xy in CROWD: tap(pg, *xy)
    check(pg.locator(".pt-g").count() == 16, "four odd things added")
    play_until(pg, SETTLED, 30000)
    print("crowd:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"), "| card:", pg.inner_text("#tour-say")[:80])
    check(pg.inner_text("#tour-say").startswith("There it goes"), "the line swings over, and Siggy says who's worst now")
    check(pg.get_attribute('[data-tick="swing"]', "data-done") == "true", "tick 3 (swing the line)")

    # free play: a new odd one of the learner's own
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(100)
    print("mode:", pg.get_attribute("[data-bench]", "data-mode"))
    pg.click("#restore-points"); pg.wait_for_timeout(80)
    pg.check('input[name="brush"][value="1"]', force=True); pg.wait_for_timeout(50)
    tap(pg, 0.5, 0.5)  # an ordinary new thing, in the middle of the cloud: not the odd one
    play_until(pg, SETTLED, 20000)
    st = says(pg, "worst")
    check(st.startswith("Not yet: I rebuild a cardboard box worst. Put yours farther out."), f"an ordinary new thing: not yet, and who's worst ({st})")
    check(st in stage_line(pg), f"free play's stage shows the same line ({stage_line(pg)})")
    tap(pg, 0.05, 0.95)
    play_until(pg, SETTLED, 20000)
    print("new odd one:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"))
    check(pg.get_attribute('[data-tick="odd"]', "data-done") == "true", "tick 2 (a new odd one)")
    print("status:", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#challenge-status").startswith("All three"), "all three done")

    # the keyboard drag: G, arrows, G moves a thing
    pg.check('input[name="brush"][value="probe"]', force=True)
    pg.focus(".plane-svg"); pg.wait_for_timeout(50)
    before = pg.evaluate("[...document.querySelectorAll('.pt-g')].map(g => g.getAttribute('transform')).join('|')")
    pg.keyboard.press("g"); pg.keyboard.press("ArrowUp"); pg.keyboard.press("g"); pg.wait_for_timeout(100)
    after = pg.evaluate("[...document.querySelectorAll('.pt-g')].map(g => g.getAttribute('transform')).join('|')")
    check(before != after, "keyboard: G, arrows, G moves a thing")

    # a saddle: two things stacked one above the other, from the flat first guess, get "Stuck"
    pg.click("#restore-points"); pg.wait_for_timeout(80)
    pg.check('input[name="brush"][value="erase"]', force=True); pg.wait_for_timeout(50)
    for x in [(0.18, 0.19), (0.26, 0.28), (0.35, 0.35), (0.42, 0.43), (0.5, 0.49), (0.57, 0.58), (0.66, 0.65), (0.74, 0.76), (0.82, 0.81), (0.8, 0.22)]:
        tap(pg, *x)
    check(pg.locator(".pt-g").count() == 2, "erased down to two things")
    pg.check('input[name="brush"][value="probe"]', force=True); pg.wait_for_timeout(50)  # (with the eraser on, a drag would erase)
    # stack them exactly (a knife edge a hand can't hit): the keyboard drag moves in steps of 0.05
    pg.focus(".plane-svg"); pg.wait_for_timeout(50)
    keys = lambda k, n: [pg.keyboard.press(k) for _ in range(n)]
    keys("ArrowLeft", 20); keys("ArrowDown", 20)          # the cursor to the corner (it stops at 0.02)
    keys("ArrowRight", 2); keys("ArrowUp", 2)             # near the mouse at (0.1, 0.12)
    pg.keyboard.press("g"); keys("ArrowRight", 8); keys("ArrowUp", 3); pg.keyboard.press("g")   # mouse to (0.5, 0.27)
    keys("ArrowRight", 8); keys("ArrowUp", 13)            # near the dog at (0.9, 0.9)
    pg.keyboard.press("g"); keys("ArrowLeft", 8); keys("ArrowDown", 3); pg.keyboard.press("g")  # dog to (0.5, 0.75)
    pg.wait_for_timeout(100)
    for _ in range(7): pg.click("#new-start"); pg.wait_for_timeout(30)  # back round to the flat first guess
    play_until(pg, "['Stuck', 'Settled'].includes(document.querySelector('#st-mistakes').textContent)", 10000)
    print("stacked pair:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more")[:90], "| card:", pg.inner_text("#tour-say")[:40])
    check(pg.inner_text("#st-mistakes") == "Stuck" and pg.inner_text("#tour-say").startswith("Stuck!"), "a saddle start says Stuck")
    pg.click("#new-start"); pg.wait_for_timeout(50)
    play_until(pg, SETTLED, 20000)
    print("turned first guess:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more")[:70])
    check(pg.inner_text("#st-mistakes") == "Settled", "a turned first guess gets off the saddle")

    r = pg.request.get(U + "/autoencoder/agents.md")
    check(r.ok and "Squeeze and Rebuild" in r.text() and "Pearson" in r.text(), "agents.md serves the guide")
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()
sys.exit(1 if fails else 0)
