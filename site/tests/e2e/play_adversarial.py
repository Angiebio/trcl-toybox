# tests/e2e/play_adversarial.py · play Toy 12.4, "Fool the Reader", end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
#   v0.2: GPT's and Gemini's reviews (reviews/adversarial-v1/): taps described as they really cycle; the gradient is an estimate of where the loss rises, not an oracle; visibility as an expectation, not a law; the reader as 32 hidden signals, not fixed sums; rows 1 and 2 capped at 4 squares so fooling can't mean redrawing; pushes and shown answers say they don't tick; 84 explained; the term's 2013 preprint.
# Run: pnpm build, serve dist/ (python -m http.server 4433 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_adversarial.py 4433
# It walks every tour step, taps real squares on the digit with the mouse (and on a phone with a
# finger), finds the one square that fools the 1 and the one that makes the 9 a sure 5, peeks at a
# record (which must not tick anything), pushes with the gradient, then solves all three "Your turn"
# rows by hand and checks the keyboard. It polls for results, never fixed pauses. Lines to read: the
# tour titles, "Fooled", "3 of 3", the phone's pinned stage, "errors: []".
import json
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4433"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []


def check(cond, what):
    print(("  ok  " if cond else "  FAIL ") + what)
    if not cond:
        fails.append(what)


def wait_text(pg, sel, want, timeout=4000):
    try:
        pg.wait_for_function("([s, w]) => (document.querySelector(s)?.textContent || '').includes(w)", arg=[sel, want], timeout=timeout)
        return True
    except Exception:
        return False


def tap_cell(pg, s, touch=False):
    """Tap square s (0..63, row by row) on the digit canvas, then wait for the count to settle."""
    box = pg.locator("#grid").bounding_box()
    x = box["x"] + box["width"] * ((s % 8) + 0.5) / 8
    y = box["y"] + box["height"] * ((s // 8) + 0.5) / 8
    before = pg.inner_text("#announce")
    if touch:
        pg.touchscreen.tap(x, y)
    else:
        pg.mouse.click(x, y)
    pg.wait_for_function("(b) => document.querySelector('#announce').textContent !== b", arg=before, timeout=2000)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/adversarial/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready=true]")
    records = json.loads(pg.inner_text("#records"))
    examples = pg.evaluate("[...document.querySelectorAll('[data-pick]')].map(b => b.dataset.pick)")
    check(len(examples) == 20 and len(records) == 20, "twenty digits, twenty records handed to the page")

    print("goal:", pg.inner_text(".goal-line"))
    titles = [pg.inner_text("#tour-title")]
    # step 1: tap a square, watch it change
    check(pg.inner_text("#r-read") == "5" and pg.inner_text("#r-changed") == "0 of 64", "step 1: a 5, read as 5, nothing changed")
    tap_cell(pg, 27)
    check(pg.inner_text("#r-changed") == "1 of 64", "a tap changes one square: " + pg.inner_text("#announce"))
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "one square")
    titles.append(pg.inner_text("#tour-title"))
    check(pg.inner_text("#r-changed") == "0 of 64", "a new step starts from the writer's digit")

    # step 2: the 1's one weak square (from the record), by hand
    rec = records["d1b"]["wrong"]["example"]["set"]
    s, v = rec[0]
    # the record's square holds 15 in this 1, so blanking it takes two taps: 16, then 0
    tap_cell(pg, s); tap_cell(pg, s)
    check(pg.inner_text("#r-read") == "3", f"the 1's weak square ({s}) blanked: reads {pg.inner_text('#r-read')}")
    check("That's the one" in pg.inner_text("#tour-say"), "Siggy: " + pg.inner_text("#tour-say")[:50])
    check(pg.inner_text("#goal-count") == "1 of 3", "fooled the reader: 1 of 3 (" + pg.inner_text("#goal-count") + ")")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "Sure")
    titles.append(pg.inner_text("#tour-title"))

    # step 3: the 9's square, blank it (its count is 16, so one tap does it, or two if not)
    s9 = records["d9b"]["sure"]["example"]["set"][0][0]
    tap_cell(pg, s9)
    if pg.inner_text("#r-read") == "9":
        tap_cell(pg, s9)
    check(pg.inner_text("#r-read") == "5" and pg.get_attribute("#r-verdict", "data-state") == "sure", f"the 9 is a sure 5: {pg.inner_text('#r-verdict')}")
    check(pg.inner_text("#goal-count") == "2 of 3", "sure and wrong: 2 of 3")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "hold out")
    titles.append(pg.inner_text("#tour-title"))

    # step 4: the stubborn 0; peek at the fewest (which must not tick the record)
    check("3 squares" in pg.inner_text("#rec-wrong") and "4,817" in pg.inner_text("#rec-wrong-proof"), "the 0's record: " + pg.inner_text("#rec-wrong") + " · " + pg.inner_text("#rec-wrong-proof"))
    pg.click("#show-fewest"); wait_text(pg, "#r-changed", "3 of 64")
    check(pg.get_attribute("#r-verdict", "data-state") in ("fooled", "sure") and pg.is_visible("#rec-assist"), "Show me: fooled with 3, marked as shown")
    check(pg.inner_text("#goal-count") == "2 of 3", "a shown answer ticks nothing")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "shortcut")
    titles.append(pg.inner_text("#tour-title"))

    # step 5: the push, by slider
    pg.fill("#eps", "2"); pg.dispatch_event("#eps", "input")
    check(pg.inner_text("#r-read") == "5", "push of 2: still 5")
    pg.fill("#eps", "3"); pg.dispatch_event("#eps", "input")
    check(pg.inner_text("#r-read") != "5", f"push of 3: reads {pg.inner_text('#r-read')}, {pg.inner_text('#push-note')[:60]}")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "see it")
    titles.append(pg.inner_text("#tour-title"))
    check(pg.is_visible("#diff"), "step 6: the change map is showing")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "Your turn")
    titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))
    check(len(titles) == 7, "seven steps")

    # Your turn: the 2 (record 2 squares, only one way): its record set, then its sure set
    pg.click("[data-pick='d2b']")
    for s, v in records["d2b"]["wrong"]["example"]["set"]:
        for _ in range(2):
            tap_cell(pg, s)
            if v == 16 and pg.evaluate(f"document.querySelector('#announce').textContent.includes('full ink')"):
                break
            if v == 0 and pg.evaluate(f"document.querySelector('#announce').textContent.includes('blank')"):
                break
    check(pg.inner_text("#r-changed") == "2 of 64" and wait_text(pg, "#goal-count", "3 of 3"), f"matched the 2's record: {pg.inner_text('#r-verdict')} ({pg.inner_text('#goal-count')})")
    print("status:", pg.inner_text("#challenge-status"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:adversarial')"))
    check(pg.get_attribute(".trow[data-row='record']", "data-right") == "true", "the challenge rows tick too")

    # free play, keyboard
    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Free play")
    groups = pg.eval_on_selector_all("[data-group]", "els => els.filter(e => !e.hidden).map(e => e.dataset.group)")
    check(set(groups) == {"pick", "tools", "push", "record", "diff"}, f"free play shows everything: {groups}")
    pg.click("#start-over")
    pg.focus("#grid"); pg.keyboard.press("ArrowRight"); pg.keyboard.press("Enter")
    check(pg.inner_text("#r-changed") == "1 of 64", "keyboard: arrow then Enter changes a square: " + pg.inner_text("#announce"))
    pg.reload(); pg.wait_for_selector("[data-bench][data-ready=true]")
    check(pg.inner_text("#goal-count") == "3 of 3", "progress survives a reload")
    r = pg.request.get(U + "/adversarial/agents.md")
    check(r.ok and "Fool the Reader" in r.text() and "| d0a | 0 | 3 (reads" in r.text(), "agents.md serves with the records")
    print("errors:", errs)
    check(not errs, "no page errors on desktop")

    # ---------- a phone ----------
    ph = b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
    perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/adversarial/"); ph.evaluate("localStorage.clear()"); ph.reload()
    ph.wait_for_selector("[data-bench][data-ready=true]")
    ph.tap("a.btn.orange[href='#play']")
    ph.evaluate("document.querySelectorAll('[data-dot]')[2].click()")
    wait_text(ph, "#tour-title", "Sure")
    tap_cell(ph, s9, touch=True)
    if ph.inner_text("#r-read") == "9":
        tap_cell(ph, s9, touch=True)
    check(ph.inner_text("#r-read") == "5", "phone: a finger on the 9's square makes it a 5")
    stage = ph.locator(".stage-col").bounding_box()
    check(stage["height"] < 844 * 0.5, f"phone: the pinned stage is under half the screen ({stage['height']:.0f}px)")
    ph.evaluate("window.scrollTo(0, document.querySelector('.controls').offsetTop)")
    ph.wait_for_function("document.querySelector('.stage-col').getBoundingClientRect().top <= 1", timeout=3000)
    check(ph.locator("#grid").bounding_box()["y"] < 60, "phone: the digit stays pinned while scrolling the controls")
    sw = ph.evaluate("document.documentElement.scrollWidth")
    check(sw <= 390, f"phone: no sideways scroll ({sw}px)")
    print("phone errors:", perrs)
    check(not perrs, "no page errors on the phone")
    b.close()

print("FAILED:" if fails else "ALL OK", fails if fails else "")
sys.exit(1 if fails else 0)
