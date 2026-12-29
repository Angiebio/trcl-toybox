# tests/e2e/play_minibatch.py · play Toy 2.4 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4405 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_minibatch.py [port]
# The lines to read: the tour titles, the handful lit on the growth chart, the jitters (off the
# cushion after step 20), the solve with settings the learner chose, the blep, and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4405"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
SIZES = [0.002, 0.005, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.18, 0.2]
BATCHES = [1, 2, 3, 4, 6, 9, 12, 18, 36]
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


def slide(pg, sel, idx):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{idx}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")


def walk_to_end(pg):
    pg.click("#walk-btn")
    pg.wait_for_function("() => /^80 of|^\\d+ of/.test(document.querySelector('#r-step').textContent) && (document.querySelector('#r-step').textContent.startsWith('80 of') || document.querySelector('#walk-status').dataset.state === 'flew')", timeout=40000)
    pg.wait_for_timeout(150)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/minibatch/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(400)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    pg.click("#reset"); pg.wait_for_timeout(700)

    # step 1: the whole litter, 36 weigh-ins a step
    pg.click("#step-btn"); pg.click("#step-btn"); pg.wait_for_timeout(100)
    check(pg.inner_text("#r-looked") == "72", "two full-batch steps look at 72 weigh-ins")

    # step 2: a few at a time; the handful lights up
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    pg.click("#step-btn"); pg.wait_for_timeout(120)
    lit = pg.evaluate("document.querySelectorAll('#fit .fit-dots .lit').length")
    print("handful lit:", lit, "|", pg.inner_text("#fit-line"))
    check(lit == 4, "a batch of 4 lights 4 weigh-ins")

    # step 5: the jitters
    for _ in range(3):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("step 5:", pg.inner_text("#tour-title"))
    walk_to_end(pg)
    print("  after 80:", pg.inner_text("#walk-status"), "|", pg.inner_text("#challenge-status"))
    check(pg.get_attribute('.ls-foot [data-check-item="stay"]', "data-done") == "false", "the jitters: she hops off after step 20")
    check(pg.evaluate("document.querySelector('#trace .tr-path') !== null"), "Fig. 3 traces her typical miss")

    # the challenge, with settings the learner chooses
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    # keyboard: arrows move the start, and the page says the checklist counts from the paw print
    pg.focus("#map"); pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(80)
    check("paw print" in pg.inner_text("#challenge-status"), "moving the start says the checklist counts from the paw print")
    pg.click("#paw-btn"); pg.wait_for_timeout(60)
    # the verdict line: a jittery walk, then a settled one with too big a batch
    check(said(pg, "the tour's don't count"), "the challenge opens saying the tour's settings don't count")
    slide(pg, "#batch", BATCHES.index(4)); slide(pg, "#size", SIZES.index(0.1)); walk_to_end(pg)
    check(said(pg, "Not yet: ") and said(pg, "of 3 checks"), "a jittery walk: 'Not yet', what it missed, and the checks")
    check(said(pg, "Not yet", ".stage-say"), "the verdict shows in the pinned stage")
    check(pg.get_attribute("#walk-status", "data-verdict") == "short", "a failed walk isn't a green 'Finished'")
    slide(pg, "#batch", BATCHES.index(6)); pg.check("#decay"); walk_to_end(pg)
    check(said(pg, "6 weigh-ins a step is more than 4"), "too big a batch is named, even when she stays put")
    pg.uncheck("#decay")
    slide(pg, "#batch", BATCHES.index(4))
    slide(pg, "#size", SIZES.index(0.11))
    pg.check("#decay")
    solved = False
    for attempt in range(5):
        walk_to_end(pg)
        status = pg.inner_text("#challenge-status")
        print(f"  shuffle {pg.inner_text('#seed-out')}: {pg.inner_text('#walk-status')} | {pg.inner_text('#check-count')} | {status}")
        if status.startswith("Settled"):
            solved = True
            break
        pg.click("#shuffle-btn"); pg.wait_for_timeout(80)
    check(solved, "batch 4, step size 0.11, shrinking steps: settled within five shuffles")
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps when it's solved")
    check(pg.is_visible("#found"), "'What we found' opens after a solve")
    check('"solved":true' in pg.evaluate("localStorage.getItem('trcl-toys:minibatch')"), "progress saved as solved")

    # a constant step on the same shuffle doesn't settle (the lesson)
    pg.uncheck("#decay"); pg.wait_for_timeout(60)
    walk_to_end(pg)
    print("  constant 0.11:", pg.inner_text("#walk-status"), "|", pg.inner_text("#check-count"))
    check(pg.inner_text("#walk-status") != "Settled!", "the same settings without shrinking steps don't settle")

    # instructor view
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')"), "instructor view")

    # phone + reduced motion: no errors, map pinned while the sliders are in reach
    rm = b.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    rm.on("pageerror", lambda e: errs.append("rm: " + str(e)))
    rm.goto(U + "/minibatch/"); rm.wait_for_timeout(300)
    rm.click("#tour-free"); rm.click("#step-btn"); rm.wait_for_timeout(100)
    check(rm.evaluate("getComputedStyle(document.querySelector('#map .ls__walker')).transitionDuration").startswith("0s"), "reduced motion: no gliding")
    rm.evaluate("document.querySelector('#batch').scrollIntoView({block:'center'})"); rm.wait_for_timeout(200)
    top = rm.evaluate("document.querySelector('#map').getBoundingClientRect().top")
    check(-5 <= top < 120, f"phone: the map stays in view while the batch slider is in reach (map top {top:.0f}px)")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
