# tests/e2e/play_optimizers.py · play Toy 4.6 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson
#   v0.3 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (reviews/optimizers-gemini/): before a race the six tokens wait on a grid beside the paw print (all
#   six and the paw print visible); an upset can be earned against a tour race she watched.
# Run: pnpm build, serve dist/ (python -m http.server 4412 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_optimizers.py 4412
# It prints what a learner would see at each beat: the tour titles, each race's winner, each trophy
# as it ticks, "4 of 4", the blep face, and "errors: []". It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4412"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def said(pg, text, sel="#challenge-status", timeout=8000):
    """Poll until `sel` contains `text` (the verdict line, 24DEC2026). Returns True or False."""
    try:
        pg.wait_for_function("([s, t]) => (document.querySelector(s)?.textContent || '').includes(t)", arg=[sel, text], timeout=timeout)
        return True
    except Exception:
        return False


def race(pg, skip=True):
    """Press Race; skip to the end (or wait for the replay); return the status line."""
    pg.click("#race-btn")
    if skip:
        pg.wait_for_timeout(300)
        pg.click("#skip-btn")
    pg.wait_for_function("() => document.querySelector('#skip-btn').disabled", timeout=60000)
    pg.wait_for_timeout(150)
    return pg.inner_text("#race-status")


def pick(pg, key):
    pg.click(f'.hill-acts input[value="{key}"]')
    pg.wait_for_timeout(150)


def tap(pg, x, y, win=3):
    """Tap the map at weight coordinates (x, y) on a −win..win window."""
    box = pg.query_selector("#map .ls__plot").bounding_box()
    pg.mouse.click(box["x"] + box["width"] * (x + win) / (2 * win), box["y"] + box["height"] * (1 - (y + win) / (2 * win)))
    pg.wait_for_timeout(150)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/optimizers/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(400)
    check("wins everywhere" in pg.inner_text(".goal-line"), "the goal line says what to show")

    def fanned(pg):
        """Before a race: six tokens, none stacked on another, none covering the paw print."""
        boxes = [t.bounding_box() for t in pg.query_selector_all("#map .ls__token") if t.is_visible()]
        paw = pg.query_selector("#map .ls__paw").bounding_box()
        c = lambda b: (b["x"] + b["width"] / 2, b["y"] + b["height"] / 2)
        far = lambda a, b, d: ((c(a)[0] - c(b)[0]) ** 2 + (c(a)[1] - c(b)[1]) ** 2) ** 0.5 >= d
        apart = all(far(boxes[i], boxes[j], 14) for i in range(len(boxes)) for j in range(i + 1, len(boxes)))
        clear = all(far(b, paw, 24) for b in boxes)
        return len(boxes), apart, clear

    n, apart, clear = fanned(pg)
    check(n == 6 and apart and clear, f"before the race, six tokens wait beside a visible paw print ({n}, apart {apart}, paw clear {clear})")

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    pg.click("#reset"); pg.wait_for_timeout(600)
    check(pg.is_hidden('[data-group="hill"]'), "step 1: no hill picker yet")
    # step 1: a real replay, watched to the end
    st = race(pg, skip=False)
    print("  step 1, the round bowl, watched:", st)
    check("Plain" in st, "plain gradient descent wins the round bowl")
    check(pg.inner_text("#notes-count").startswith("0"), "a tour preset earns no trophy")
    check(pg.get_attribute('[data-racer="plain"]', "data-winner") == "true", "the board marks the winner")

    # the tour's hills, each skipped to the end
    expect = {2: "Nesterov", 3: "Nesterov", 4: "AdaGrad", 5: "Nesterov"}
    for dot, who in expect.items():
        pg.click(f"[data-dot]:nth-child({dot + 1})"); pg.wait_for_timeout(150)
        st = race(pg)
        print(f"  tour step {dot + 1} ({pg.inner_text('#r-hill')}):", st)
        check(who in st, f"{who} wins tour step {dot + 1}")
    board = pg.inner_text('[data-racer="plain"] [data-status]')
    print("  GD on the bumpy hill:", board)
    check("caught" in board, "GD is caught in the dip")
    check(pg.inner_text("#notes-count").startswith("0"), "still no trophies from tour presets")

    # the challenge: the learner picks hills and taps starts
    pg.click("[data-dot]:nth-child(7)"); pg.wait_for_timeout(150)
    check(pg.is_visible('[data-group="hill"]'), "the challenge shows the hill picker")
    # the verdict line: the tour's own race doesn't count, and the page says so where you're looking
    check(said(pg, "The tour's race doesn't count"), "the challenge opens saying the tour's race doesn't count")
    race(pg)
    check(said(pg, "but this race doesn't count") and said(pg, "doesn't count", ".stage-say"), "a race on the tour's setup: who won, and that it doesn't count, in the stage too")
    check(pg.get_attribute("#race-status", "data-verdict") == "short", "an uncounted win isn't painted green")
    plays = [("round", None, "plain"), ("valley", None, "momentum"), ("plateau", None, "own")]
    for hill, at, key in plays:
        pick(pg, hill)
        st = race(pg)
        done = pg.eval_on_selector(f'.note[data-note="{key}"]', "e => e.dataset.done")
        print(f"  {hill}: {st}; trophy {key}: {done}")
        check(done == "true", f"the {key} trophy ticks")
    check(said(pg, "\u2713 Trophy: Own step sizes win!") and said(pg, "Still to win: Upset"), "a new trophy is named, and what's still to win")
    # an upset on the plateau: from near the hole, plain wins
    tap(pg, -1.29, 0.0)
    st = race(pg)
    done = pg.eval_on_selector('.note[data-note="upset"]', "e => e.dataset.done")
    print(f"  plateau from a tapped start near the hole: {st}; upset: {done}")
    check(done == "true", "the upset trophy ticks")
    check(pg.inner_text("#notes-count") == "4 of 4", "4 of 4 trophies")
    check("blep" in pg.get_attribute("#tour-face", "src"), "Siggy bleps at four trophies")
    check(pg.is_visible("#found"), "What we found opens")

    # an upset against a tour race (v0.2): the tour's bumpy-hill race from the paw print (Nesterov),
    # then a start she taps where GD wins
    u = b.new_page(viewport={"width": 1280, "height": 900})
    u.on("pageerror", lambda e: errs.append(str(e)))
    u.goto(U + "/optimizers/"); u.evaluate("localStorage.clear()"); u.reload(); u.wait_for_timeout(400)
    u.click("[data-dot]:nth-child(6)"); u.wait_for_timeout(150)
    st = race(u)
    check("Nesterov" in st and u.inner_text("#notes-count").startswith("0"), f"tour's bumpy race: {st}, no trophy")
    tap(u, 1.5, 1.5)
    st = race(u)
    up = u.eval_on_selector('.note[data-note="upset"]', "e => e.dataset.done")
    gd = u.eval_on_selector('.note[data-note="plain"]', "e => e.dataset.done")
    print(f"  bumpy hill from a tapped start after the tour's race: {st}; upset {up}, plain {gd}")
    check(up == "true" and gd == "true", "a tapped start that changes the tour race's winner earns the upset")
    u.click("#paw-btn"); u.wait_for_timeout(150)
    n, apart, clear = fanned(u)
    check(n == 6 and apart and clear, "back at the paw print, the tokens line up again")
    for w in (390,):
        u.set_viewport_size({"width": w, "height": 844}); u.wait_for_timeout(200)
        u.click("[data-dot]:nth-child(5)"); u.wait_for_timeout(200)
        n, apart, clear = fanned(u)
        check(n == 6 and apart and clear, f"on a phone ({w}px), the plateau's paw print near the edge stays visible ({n}, apart {apart}, paw clear {clear})")
    u.close()

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append(str(e)))
    m.goto(U + "/optimizers/"); m.wait_for_timeout(400)
    for w in (360, 390, 768, 1440, 1920):
        m.set_viewport_size({"width": w, "height": 900}); m.wait_for_timeout(150)
        ov = m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(ov <= 0, f"no sideways scroll at {w}px ({ov})")
    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

if fails:
    print(f"{len(fails)} FAILED"); sys.exit(1)
print("all good")
