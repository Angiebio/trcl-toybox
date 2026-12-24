# tests/e2e/play_downhill.py · play Toy 2.3 end to end in Chromium, the way a learner would.
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4405 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_downhill.py [port]
# It prints what a learner would see at each beat; the lines to read are the tour titles, each
# field note as it ticks, "4 of 4", the blep face, the tap that moves the paw print, and
# "errors: []". It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

PORT = sys.argv[1] if len(sys.argv) > 1 else "4405"
U = f"http://127.0.0.1:{PORT}"
SIZES = [0.002, 0.005, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2]
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def size(pg, s):
    pg.eval_on_selector("#size", f"(el)=>{{el.value='{SIZES.index(s)}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")


def walk(pg):
    """Press Walk and wait until she arrives, flies off, tires, or has taken 31 steps."""
    pg.click("#walk-btn")
    pg.wait_for_function("""() => { const s = document.querySelector('#walk-status').dataset.state;
      return s === 'arrived' || s === 'flew' || s === 'tired' || +document.querySelector('#r-step').textContent >= 31; }""", timeout=30000)
    pg.wait_for_timeout(120)
    return pg.inner_text("#walk-status"), pg.inner_text("#r-step")


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/downhill/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(400)

    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title"))
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    # step 1 hides the walk controls; step 2 shows them
    pg.click("#reset"); pg.wait_for_timeout(900)
    check(pg.evaluate("document.querySelector('#map').getBoundingClientRect().top") >= -1, "Start the tour again brings the map back into view")
    check(pg.is_hidden('[data-group="walk"]') and pg.is_visible('[data-group="fit"]'), "step 1: the map and growth chart, no walk controls yet")

    # a finger tap on the map moves the paw print and changes the line on the growth chart
    before = pg.inner_text("#fit-line")
    box = pg.locator("#map .ls__plot").bounding_box()
    pg.mouse.click(box["x"] + box["width"] * 0.7, box["y"] + box["height"] * 0.3)
    pg.wait_for_timeout(150)
    after = pg.inner_text("#fit-line")
    print("tap:", before, "->", after)
    check(before != after, "tapping the map changes the guess")

    # the tour's demonstrations
    pg.click("#tour-next"); pg.wait_for_timeout(80)  # fog
    check(pg.is_visible('[data-group="walk"]'), "step 2: walk controls appear")
    pg.click("#step-btn"); pg.click("#step-btn"); pg.wait_for_timeout(100)
    check(pg.inner_text("#r-step") == "2", "two Steps, two strides")
    for _ in range(4):
        pg.click("#tour-next"); pg.wait_for_timeout(60)  # -> fly (step 6)
    st, n = walk(pg)
    print("step 6 (too big):", pg.inner_text("#tour-title"), "|", st, n, "| face:", pg.get_attribute("#map .ls__walker", "src"))
    check(st.startswith("Flew off"), "the 'too big' preset flies off the map")
    check(pg.inner_text("#notes-count") == "0 of 4", "a tour preset earns no field note")

    # the challenge: four notes, each with a step size the learner picks
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    for s, note in [(0.02, "timid"), (0.14, "zigzag"), (0.18, "flew"), (0.12, "right")]:
        size(pg, s)
        st, n = walk(pg)
        done = pg.get_attribute(f'#map ~ * [data-note="{note}"], .ls-foot [data-note="{note}"]', "data-done")
        print(f"  size {s}: {st} at step {n} | note {note}: {done} | {pg.inner_text('#notes-count')}")
        check(done == "true", f"size {s} earns the '{note}' note")
    check(pg.inner_text("#notes-count") == "4 of 4", "all four field notes")
    print("status:", pg.inner_text("#challenge-status"))
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps when it's solved")
    check(pg.is_visible("#found"), "'What we found' opens after a solve")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:downhill')")
    check('"solved":true' in stored, "progress saved as solved")

    # a walk that doesn't start at the paw print earns nothing (and says so)
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.click("#tour-free"); pg.wait_for_timeout(80)
    pg.evaluate("document.querySelector('#map').scrollIntoView()"); pg.wait_for_timeout(100)
    box = pg.locator("#map .ls__plot").bounding_box()
    pg.mouse.click(box["x"] + box["width"] * 0.2, box["y"] + box["height"] * 0.8); pg.wait_for_timeout(100)
    size(pg, 0.12)
    walk(pg)
    check(pg.inner_text("#notes-count") == "0 of 4" and "paw print" in pg.inner_text("#challenge-status"), "away from the paw print: no notes, and the page says why")

    # keyboard: arrows on the focused map move the start
    pg.focus("#map")
    before = pg.inner_text("#fit-line")
    pg.keyboard.press("ArrowUp"); pg.wait_for_timeout(100)
    check(pg.inner_text("#fit-line") != before, "arrow keys move the start")

    # fog toggle, instructor view, home badge
    pg.uncheck("#fog"); pg.wait_for_timeout(60)
    check(not pg.is_checked("#fog"), "fog lifts")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')"), "instructor view")

    # reduced motion: Siggy jumps instead of gliding
    rm = b.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    rm.on("pageerror", lambda e: errs.append("rm: " + str(e)))
    rm.goto(U + "/downhill/"); rm.wait_for_timeout(300)
    rm.click("#tour-free"); rm.click("#step-btn"); rm.wait_for_timeout(100)
    check(rm.evaluate("getComputedStyle(document.querySelector('#map .ls__walker')).transitionDuration") in ("0s", "0s, 0s"), "reduced motion: no gliding")
    # on a phone the map stays pinned while the step size is dragged
    rm.evaluate("document.querySelector('#size').scrollIntoView({block:'center'})"); rm.wait_for_timeout(200)
    top = rm.evaluate("document.querySelector('#map').getBoundingClientRect().top")
    check(-5 <= top < 120, f"phone: the map stays in view while the slider is in reach (map top {top:.0f}px)")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
