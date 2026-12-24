# tests/e2e/play_four-lines.py · play Toy 3.1 end to end in Chromium, the way a learner would.
# v0.1 · 23DEC2026 · Flame Johnson (plane builder)
# Run: pnpm build, serve dist/ (python -m http.server 4411 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_four-lines.py 4411
# It walks the tour, drags a point the SVM ignores, drags the yarn into the toy corner (least squares
# flinches, the SVM doesn't), then among the not-toys (least squares gives up good points, the
# perceptron wanders), then trips least squares with far toys in free play. Lines to read: the tour
# titles, the "moved" numbers, the three ticks, "All three", and "errors: []".
import re, sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4411"
U = f"http://127.0.0.1:{ARG}" if ARG.isdigit() else ARG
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

def drag(pg, a, b, steps=14):
    ax, ay = screen(pg, *a); bx, by = screen(pg, *b)
    pg.mouse.move(ax, ay); pg.mouse.down()
    for k in range(1, steps + 1): pg.mouse.move(ax + (bx - ax) * k / steps, ay + (by - ay) * k / steps); pg.wait_for_timeout(15)
    pg.mouse.up(); pg.wait_for_timeout(120)

def tap(pg, x, y):
    sx, sy = screen(pg, x, y); pg.mouse.click(sx, sy); pg.wait_for_timeout(60)

def row(pg, t):
    w = pg.inner_text(f'[data-row-t="{t}"] [data-wrong]'); m = pg.inner_text(f'[data-row-t="{t}"] [data-moved]')
    return w, m

def num(s):
    try: return float(s)
    except ValueError: return float("nan")

YARN = (0.72, 0.40)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/four-lines/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title"))
        if i < 7: pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(len(titles) == 8 and titles[-1] == "Your turn", "eight tour steps")
    pg.click("#reset"); pg.wait_for_timeout(900)  # "Start the tour again" scrolls the bench back smoothly; let it land

    # step 1: the goal's first move right away: all four lines, drag the yarn
    check(pg.locator(".edge").count() == 1 and pg.locator(".hint.teacher").count() == 3, "step 1 shows all four lines")
    drag(pg, YARN, (0.9, 0.1))
    print("step 1 drag: LS", row(pg, "squares"), "SVM", row(pg, "svm"), "| card:", pg.inner_text("#tour-say")[:70])
    check(pg.inner_text("#tour-say").startswith("Look at the table"), "Siggy answers the first drag")
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".edge.t-perceptron").count() == 1, "step 2: the perceptron's line in ink")
    print("perceptron:", row(pg, "perceptron"), "|", pg.inner_text("#tally-note"))

    # step 3: least squares with halos, some dashed (too right)
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    pulls = pg.locator(".ov-arrow.pull").count(); halos = pg.locator(".ov-dot.tug").count()
    print("least squares halos:", halos, "arrows:", pulls)
    check(halos == 12 and pulls >= 3, "least squares hears all 12, and some points pull it toward them")

    # step 4: the SVM; drag a point with no halo deeper into its side
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.locator(".ov-dot.tug").count() == 3 and pg.locator(".hint.street").count() == 2, "SVM: three support vectors and its street")
    drag(pg, (0.34, 0.72), (0.12, 0.92))  # the big dog, no halo
    print("dragged the dog: SVM", row(pg, "svm"), "LS", row(pg, "squares"), "| card:", pg.inner_text("#tour-say")[:60])
    check(row(pg, "svm")[1] == "0.000", "the SVM's line didn't move")
    check(num(row(pg, "squares")[1]) > 0.01, "least squares' line did")
    check(pg.inner_text("#tour-say").startswith("Not a twitch"), "Siggy notices")

    # step 6: the yarn into the toy corner
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(120)
    print("step:", pg.inner_text("#tour-title"))
    drag(pg, YARN, (0.97, 0.03), steps=20)
    for t in ("perceptron", "squares", "svm", "logistic"): print("  ", t, row(pg, t))
    check(num(row(pg, "squares")[1]) > 0.2, "least squares flinched (moved > 0.2)")
    check(row(pg, "svm")[1] == "0.000", "the SVM didn't move")
    check(num(row(pg, "logistic")[1]) < 0.05, "logistic regression barely moved")
    check(pg.inner_text("#tour-say").startswith("Least squares flinched"), "Siggy says who flinched")
    check(pg.get_attribute('[data-tick="ignore"]', "data-done") == "true", "tick 2 (a point the SVM ignores)")
    pg.check('input[name="teacher"][value="svm"]', force=True); pg.wait_for_timeout(80)
    check(pg.locator(".edge.t-svm").count() == 1, "the SVM can go in ink")

    # step 7: the bad apple
    pg.click("#tour-next"); pg.wait_for_timeout(120)
    drag(pg, YARN, (0.15, 0.9), steps=20)
    for t in ("perceptron", "squares", "svm", "logistic"): print("  ", t, row(pg, t))
    ls, sv = int(row(pg, "squares")[0]), int(row(pg, "svm")[0])
    check(ls > sv, f"least squares gives up more ({ls}) than the SVM ({sv})")
    check(row(pg, "perceptron")[1] == "wanders" and "never settles" in pg.inner_text("#tally-note"), "the perceptron never settles")
    w0 = pg.get_attribute(".hint.teacher.t-perceptron", "x1"); pg.wait_for_timeout(1300); w1 = pg.get_attribute(".hint.teacher.t-perceptron", "x1")
    check(w0 != w1, "and its line visibly wanders")
    check(pg.get_attribute('[data-tick="apple"]', "data-done") == "true", "tick 3 (one bad apple)")
    check(pg.get_attribute('[data-tick="trip"]', "data-done") == "false", "dragging the yarn across the street doesn't count as tripping least squares")

    # free play: trip up least squares with toys that are only too right
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(120)
    print("mode:", pg.get_attribute("[data-bench]", "data-mode"))
    pg.click("#restore-points"); pg.wait_for_timeout(80)
    pg.check('input[name="brush"][value="1"]', force=True)
    drag(pg, YARN, (0.97, 0.03))
    tap(pg, 0.84, 0.03)  # one more far toy, a fingertip from the yarn (a tap closer than that would pick the yarn up)
    print("yarn and two far toys:", row(pg, "squares"), "|", pg.inner_text("#st-more"))
    check(pg.inner_text("#st-more") == "a straight line can get them all", "still splittable")
    check(int(row(pg, "squares")[0]) >= 1, "least squares gets one wrong anyway")
    check(pg.get_attribute('[data-tick="trip"]', "data-done") == "true", "tick 1 (trip up least squares)")
    print("status:", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#challenge-status").startswith("All three"), "all three done")

    # the keyboard drag: G picks up the point nearest the cursor, arrows carry it, G puts it down
    pg.click("#restore-points"); pg.wait_for_timeout(80)
    pg.focus(".plane-svg"); pg.wait_for_timeout(50)
    before = pg.evaluate("[...document.querySelectorAll('.pt-g')].map(g => g.getAttribute('transform')).join('|')")
    pg.keyboard.press("g"); pg.keyboard.press("ArrowLeft"); pg.keyboard.press("ArrowLeft"); pg.keyboard.press("g"); pg.wait_for_timeout(100)
    after = pg.evaluate("[...document.querySelectorAll('.pt-g')].map(g => g.getAttribute('transform')).join('|')")
    print("keyboard drag: LS moved", row(pg, "squares")[1])
    check(before != after and row(pg, "squares")[1] != "–", "keyboard: G, arrows, G drags a point (and the table measures it)")

    # the keyboard: arrows and Enter add a point
    n0 = pg.locator(".pt-g").count()
    pg.focus(".plane-svg"); pg.keyboard.press("ArrowLeft"); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    check(pg.locator(".pt-g").count() == n0 + 1, "keyboard: Enter adds a point")

    r = pg.request.get(U + "/four-lines/agents.md")
    check(r.ok and "Four Ways to Draw a Line" in r.text() and "least squares" in r.text(), "agents.md serves the guide")
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()
sys.exit(1 if fails else 0)
