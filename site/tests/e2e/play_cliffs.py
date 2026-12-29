# tests/e2e/play_cliffs.py · play Toy 4.3 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson
#   v0.3 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.2 · 23DEC2026 · Flame Johnson (v0.2: the leash slider runs short to long; Tiptoe needs 0.1 or less)
# Run: pnpm build, serve dist/ (python -m http.server 4412 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_cliffs.py 4412
# It prints what a learner would see at each beat; the lines to read are the tour titles, the
# fling, each field note as it ticks, "4 of 4", the blep face, the tap that moves the paw print, and
# "errors: []". It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4412"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
RATES = [0.05, 0.1, 0.2, 0.4, 0.6, 0.8, 1, 1.2]
LEASHES = [0.25, 0.5, 1, 2, 3, 5, 10, 30, 0]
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


def slide(pg, sel, i):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{i}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")


def walk(pg):
    """Press Walk and wait until she's home, flung, or tired."""
    pg.click("#walk-btn")
    pg.wait_for_function("() => ['arrived','flew','tired'].includes(document.querySelector('#walk-status').dataset.state)", timeout=60000)
    pg.wait_for_timeout(120)
    return pg.inner_text("#walk-status"), pg.inner_text("#r-step")


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/cliffs/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(400)
    check("leash" in pg.inner_text(".goal-line"), "the goal line names the leash")

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    pg.click("#reset"); pg.wait_for_timeout(700)
    check(pg.is_hidden('[data-group="walk"]'), "step 1: just the map, no walk controls yet")
    # a tap on the cliff band changes "Steepness here"
    before = pg.inner_text("#r-steep")
    box = pg.query_selector("#map .ls__plot").bounding_box()
    pg.mouse.click(box["x"] + box["width"] * 0.5, box["y"] + box["height"] * 0.47)
    pg.wait_for_timeout(200)
    after = pg.inner_text("#r-steep")
    print("  steepness at the paw print:", before, "· after a tap near the cliff:", after)
    check(before != after, "a tap moves the paw print and the steepness readout follows")

    # step 2: big strides, stepped by hand until she's flung
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    for k in range(8):
        pg.click("#step-btn"); pg.wait_for_timeout(80)
        if pg.eval_on_selector("#walk-status", "e => e.dataset.state") == "flew":
            break
    st = pg.inner_text("#walk-status")
    print("  step 2, stepped by hand:", st, "at step", pg.inner_text("#r-step"))
    check("Flung" in st, "Big strides: she's flung off the map")
    check(pg.inner_text("#notes-count").startswith("0"), "a tour preset earns no field note")

    # step 5: the leash holds; the dotted circle and Fig. 2 are there
    for _ in range(3):
        pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.inner_text("#tour-title") == "A leash", "step 5 is the leash")
    s, n = walk(pg)
    print("  the leash (0.8, leash 1):", s, "in", n)
    check("cushion" in s, "with the leash she gets home")
    check(pg.query_selector_all("#steep .st-cut") != [], "Fig. 2 marks the steps the leash cut")

    # the challenge, with settings the learner picks
    pg.click("[data-dot]:nth-child(7)"); pg.wait_for_timeout(150)
    check(pg.inner_text("#tour-title") == "Your turn", "the last step is the challenge")
    # the verdict line: every walk gets a plain answer, in the pinned stage too
    check(said(pg, "Move the learning rate or the leash"), "the challenge opens saying to choose settings (the tour's don't count)")
    slide(pg, "#rate", RATES.index(0.4)); walk(pg)
    check(said(pg, "Not yet: home in 20 steps") and said(pg, "Try a bigger learning rate and a leash"), "a slow walk: 'Not yet', and the nearest setting that works")
    check(said(pg, "Not yet", ".stage-say"), "the verdict shows in the pinned stage")
    check(pg.get_attribute("#walk-status", "data-verdict") == "short" and pg.inner_text("#walk-status") == "Home in 20 steps", "a 20-step arrival says its count and isn't painted green")
    slide(pg, "#rate", RATES.index(1.2)); slide(pg, "#leash", LEASHES.index(30)); walk(pg)
    check(said(pg, "Not yet: flung off the map") and said(pg, "Try a shorter leash") and said(pg, "\u2713 New field note: Flung off"), "flung with a long leash: 'Not yet', which knob, and the new note")
    plays = [(0.8, 0, "flew"), (0.05, 0, "tiptoe"), (0.8, 0.5, "short"), (0.8, 2, "right")]
    for rate, m, key in plays:
        slide(pg, "#rate", RATES.index(rate)); slide(pg, "#leash", LEASHES.index(m))
        s, n = walk(pg)
        done = pg.eval_on_selector(f'.note[data-note="{key}"]', "e => e.dataset.done")
        print(f"  rate {rate}, leash {m or 'off'}: {s} at step {n}; note {key}: {done}")
        check(done == "true", f"the {key} note ticks")
    check(pg.inner_text("#notes-count") == "4 of 4", "4 of 4 field notes")
    check(said(pg, "past the cliff! That's the challenge"), "the win says so in words")
    check("blep" in pg.get_attribute("#tour-face", "src"), "Siggy bleps when she's home in 8")
    check(pg.is_visible("#found"), "What we found opens once she's home in 8")
    check(pg.query_selector('[data-note-row="right"]').get_attribute("data-right") == "true", "Try this ticks too")

    # phone: no overflow, the map stays pinned
    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append(str(e)))
    m.goto(U + "/cliffs/"); m.wait_for_timeout(400)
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
