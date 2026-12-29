# tests/e2e/play_multiclass.py · play Toy 3.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.2: right or not after each try; a probe
#   dragged to a tie counts when it's let go)
# v0.1 · 23DEC2026 · Flame Johnson (plane builder)
# Run: pnpm build, serve dist/ (python -m http.server 4411 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_multiclass.py 4411
# It walks the tour, reads the dead heat with the probe, trains softmax to a solution, finds the
# three-way tie by dragging the probe toward the borders' meeting point, hides a chase toy inside
# the nap things' rubber band and trains past the deadline, then settles the multiclass
# perceptron. Lines to read: the tour titles, the shares, the three ticks, "All three", "errors: []".
import re, sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4411"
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
    pg.evaluate("""() => { const s = document.querySelector('.plane-svg').getBoundingClientRect();
      if (s.top < 0 || s.bottom > innerHeight) document.querySelector('.plane-svg').scrollIntoView({ block: 'center' }); }""")
    sx, sy = BOX["left"] + x * BOX["size"], BOX["top"] + (1 - y) * BOX["size"]
    return pg.evaluate("""([sx, sy]) => { const s = document.querySelector('.plane-svg');
      const p = new DOMPoint(sx, sy).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", [sx, sy])

def tap(pg, x, y):
    sx, sy = screen(pg, x, y); pg.mouse.click(sx, sy); pg.wait_for_timeout(80)

def shares(pg):
    return [pg.inner_text(f'[data-share="{k}"] output') for k in range(3)]

def pctval(s):
    try: return float(s.rstrip("%").replace("<", ""))
    except ValueError: return float("nan")

def play_until(pg, cond_js, ms):
    pg.select_option("[data-plane-speed]", "fast"); pg.click("[data-plane-play]")
    try: pg.wait_for_function(cond_js, timeout=ms)
    except Exception: pass
    if pg.inner_text("[data-plane-play]") == "Pause": pg.click("[data-plane-play]")
    pg.wait_for_timeout(120)

def junction(pg):
    """Where the three borders meet: the point shared by the most border ends."""
    segs = pg.evaluate("""() => [...document.querySelectorAll('.edge')].map(l => [+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')])""")
    ends = [(s[0], s[1]) for s in segs] + [(s[2], s[3]) for s in segs]
    best = max(ends, key=lambda e: sum(1 for f in ends if abs(f[0] - e[0]) < 0.5 and abs(f[1] - e[1]) < 0.5))
    return ((best[0] - BOX["left"]) / BOX["size"], 1 - (best[1] - BOX["top"]) / BOX["size"])

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/multiclass/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title"))
        if i < 7: pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(len(titles) == 8 and titles[-1] == "Your turn", "eight tour steps")
    pg.click("#reset"); pg.wait_for_timeout(900)  # the reset link scrolls the bench back smoothly

    # step 2: a dead heat everywhere
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".pt-g.wrong").count() == 0, "no mistake rings before there's any guess")
    tap(pg, 0.2, 0.8)
    print("dead heat:", shares(pg), "| card:", pg.inner_text("#tour-say")[:50])
    check(shares(pg) == ["1/3", "1/3", "1/3"], "a third each, everywhere")
    check(pg.inner_text("#tour-say").startswith("A third, a third"), "Siggy notices the dead heat")

    # step 3: train softmax to a solution
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    st = says(pg, "press Play until")
    check(st.startswith("Not yet: press Play until every thing is in its territory."), f"untrained: not yet, and what to do ({st})")
    play_until(pg, "document.querySelector('#st-more').textContent.startsWith('solved')", 20000)
    print("trained:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"), "| ouch", pg.inner_text("#n-ouch"))
    check(pg.inner_text("#st-more").startswith("solved"), "softmax solves the three kinds")
    check(float(pg.inner_text("#n-ouch")) < 0.15, "and the ouch shown is under 0.15")
    check(pg.locator(".wash.c0").count() == 1 and pg.locator(".wash.c1").count() == 1 and pg.locator(".wash.c2").count() == 1, "three territories")
    check(pg.locator(".edge").count() == 3, "three straight borders")
    check(pg.get_attribute('[data-tick="sort"]', "data-done") == "true", "tick 1 (sort)")
    st = says(pg, "Sorted")
    check(st.startswith("\u2713 Sorted, sure enough, in") and "Next: a near-tie" in st, f"the sort says so ({st})")

    # step 5: find the three-way tie (the model from step 3 is kept)
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(100)
    jx, jy = junction(pg)
    print("borders meet near", round(jx, 3), round(jy, 3))
    tap(pg, 0.2, 0.8)  # a first probe deep in one territory: not a tie, and the line says by how much
    st = says(pg, "% here")
    check(st.startswith("Not yet:") and "% here (40% at most)" in st, f"a probe far from the tie says its biggest share and the ceiling ({st})")
    pg.mouse.move(*screen(pg, jx - 0.15, jy - 0.15)); pg.mouse.down()
    for k in range(1, 21):
        pg.mouse.move(*screen(pg, jx - 0.15 + 0.15 * k / 20, jy - 0.15 + 0.15 * k / 20)); pg.wait_for_timeout(15)
    st = says(pg, "Let go at")
    check(pg.get_attribute('[data-tick="tie"]', "data-done") == "false" and "Let go at 25% to 40% each" in st, f"held at the tie: not ticked until it's let go ({st})")
    pg.mouse.up(); pg.wait_for_timeout(150)
    st = says(pg, "near-tie:")
    check(st.startswith("\u2713 A near-tie:") and "2 of 3 done" in st, f"let go there: the tie says its shares ({st})")
    vals = [pctval(s) for s in shares(pg)]
    print("at the meeting point:", shares(pg), "| card:", pg.inner_text("#tour-say")[:40])
    check(all(v >= 25 for v in vals) and abs(sum(vals) - 100) < 0.05, "every kind at least a quarter, shares adding to 100")
    check(pg.get_attribute('[data-tick="tie"]', "data-done") == "true", "tick 2 (tie)")

    # step 6: hide a chase toy inside the nap things' rubber band, and train past the deadline
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".ov-poly.band").count() == 3, "three rubber bands")
    tap(pg, 0.2, 0.2)
    st = says(pg, "Hidden in another band")
    check(st.startswith("Hidden in another band: 0 of 300 steps."), f"the stump counts its steps ({st})")
    play_until(pg, "+document.querySelector('#n-steps').textContent >= 320", 30000)
    print("island:", pg.inner_text("#st-mistakes"), "| steps", pg.inner_text("#n-steps"), "| card:", pg.inner_text("#tour-say")[:50])
    check(pg.inner_text("#st-mistakes") != "No mistakes", "the hidden toy stays wrong")
    check(pg.get_attribute('[data-tick="island"]', "data-done") == "true", "tick 3 (no island)")
    print("status:", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#challenge-status").startswith("All three"), "all three done")

    # step 7: the multiclass perceptron settles, and shows scores, not shares
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    play_until(pg, "document.querySelector('#st-more').textContent.startsWith('settled')", 20000)
    print("perceptron:", pg.inner_text("#st-mistakes"), "|", pg.inner_text("#st-more"))
    check(pg.inner_text("#st-more").startswith("settled"), "the multiclass perceptron settles")
    tap(pg, 0.5, 0.5)
    check("percentages" in pg.inner_text("#share-head") and "%" not in "".join(shares(pg)), "it reports raw scores, not percentages")

    # free play: switch brains, add a run-away thing with the keyboard
    pg.click("#tour-free"); pg.wait_for_timeout(80)
    pg.check('input[name="brain"][value="softmax"]', force=True); pg.wait_for_timeout(80)
    check(pg.inner_text("#n-steps") == "0", "switching brains starts fresh")
    pg.check('input[name="brush"][value="2"]', force=True); pg.wait_for_timeout(50)
    n0 = pg.locator(".pt-g.c2").count()
    pg.focus(".plane-svg"); pg.keyboard.press("ArrowUp"); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    check(pg.locator(".pt-g.c2").count() == n0 + 1, "keyboard: Enter adds a run-away thing")

    r = pg.request.get(U + "/multiclass/agents.md")
    check(r.ok and "More Than Two Kinds" in r.text() and "softmax" in r.text(), "agents.md serves the guide")
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()
sys.exit(1 if fails else 0)
