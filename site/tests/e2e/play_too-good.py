# tests/e2e/play_too-good.py · play Toy 5.1 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: the verdict line after a wrong move, a note earned and the
#   tour's own setting; full note names on a phone)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: the days note is polled for, not waited on)
# Run: pnpm build, serve dist/ (python -m http.server 4415 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_too-good.py 4415
# It prints what a learner would see at each beat: the tour titles, the 0.00 practice miss at wiggle
# 11, a dragged dot swinging the curve, each field note as it ticks, "4 of 4", the blep face, and
# "errors: []". It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4415"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def wiggle(pg, d):
    pg.eval_on_selector("#wiggle", f"(el)=>{{el.value='{d}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(80)


def note(pg, key):
    return pg.get_attribute(f'.fit-foot [data-note="{key}"]', "data-done")


def status_is(pg, pred, what, tries=40):
    # poll, don't sleep: the line is written on the next animation frame after a slider moves
    for _ in range(tries):
        t = pg.inner_text("#challenge-status")
        if pred(t):
            break
        pg.wait_for_timeout(50)
    check(pred(t), f"{what}: {t!r}")
    return t


def curve_d(pg):
    return pg.get_attribute("#plot .fp-curve--main", "d") or ""


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/too-good/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(400)

    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title"))
        if i == 3:
            check(pg.inner_text("#r-prac") == "0.00", "step 4 (wiggle 11): practice miss 0.00")
            check(float(pg.inner_text("#r-hid")) > 3, f"step 4: the hidden miss is bad ({pg.inner_text('#r-hid')})")
            check(pg.locator("#plot .fp-off path").count() > 0, "step 4: the curve leaves the paper, and the plot marks it")
            # drag the 7:15 am practice dot up a little: the wild curve swings
            before = curve_d(pg)
            hit = pg.locator("#plot .fp-hit").nth(3)
            box = hit.bounding_box()
            pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
            pg.mouse.down(); pg.mouse.move(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2 - 25, steps=5); pg.mouse.up()
            pg.wait_for_timeout(150)
            check(curve_d(pg) != before, "dragging a practice dot moves the curve")
            check(pg.inner_text("#tour-step").startswith("Step 4"), "dragging a dot keeps you in the tour")
        pg.click("#tour-next")
        pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")
    check(pg.inner_text("#notes-count") == "0 of 4", "no field note from the tour's presets")

    # the challenge, from the last tour step
    pg.click("#reset"); pg.wait_for_timeout(300)
    check(pg.is_hidden('[data-group="chart"]') and pg.is_visible('[data-group="wiggle"]'), "step 1 shows only the wiggle")
    for _ in range(7):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    status_is(pg, lambda t: "doesn't count" in t and t.endswith("0 of 4 notes."), "on arrival the line says the tour's wiggle doesn't count")
    check(pg.is_visible(".stage-say") and "doesn't count" in pg.inner_text(".stage-say"), "and the stage's Your turn line says it too")
    # a wrong move: wiggle 4 is no note, and the line says what's wrong with it, in numbers
    wiggle(pg, 4)
    status_is(pg, lambda t: t.startswith("Not yet: wiggle 4's hidden miss is") and "the best here is" in t and t.endswith("0 of 4 notes."), "a wrong move gets a not-yet in words")
    wiggle(pg, 11); check(note(pg, "perfect") == "true", "wiggle 11 by hand: perfect practice")
    status_is(pg, lambda t: t.startswith("\u2713 Perfect practice! 1 of 4 notes. Next: Too stiff"), "a partial: the note named, the count, and what's next")
    wiggle(pg, 2); check(note(pg, "stiff") == "true", "wiggle 2: too stiff")
    status_is(pg, lambda t: t.startswith("\u2713 Too stiff! 2 of 4 notes."), "the next note named too")
    wiggle(pg, 6); check(note(pg, "sweet") == "true", f"wiggle 6: sweet spot ({pg.inner_text('#fit-word')})")
    wiggle(pg, 2); pg.click("#days-btn"); pg.wait_for_timeout(150)
    ghosts = pg.locator("#plot .fp-curve--ghost").count()
    check(ghosts >= 4, f"Ten more days: faint curves on the paper ({ghosts})")
    wiggle(pg, 10)
    # poll for the note rather than trusting a fixed pause: on a busy machine the redraw after the
    # slider (one animation frame, eleven refits) can take longer than 100 ms (BUILDING-A-TOY v1.2)
    for _ in range(40):
        if note(pg, "days") == "true":
            break
        pg.wait_for_timeout(50)
    check(note(pg, "days") == "true", "five days stiff, then five days wild")
    print("status:", pg.inner_text("#challenge-status"), "|", pg.inner_text("#notes-count"))
    check(pg.inner_text("#challenge-status").startswith("All four field notes!"), "the win line")
    pg.wait_for_selector("#win-banner", timeout=3000)
    check("All four field notes!" in pg.inner_text("#win-banner"), "the win banner quotes it")
    pg.click("#win-banner .win-close"); pg.wait_for_timeout(300)
    check(pg.inner_text("#notes-count") == "4 of 4", "all four field notes")
    check(pg.is_visible("#found"), "'What we found' opens after a solve")
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps in free play once it's solved")
    check("5.2" in pg.inner_text("#tour-say"), "free play points to Toy 5.2 (the hidden dots were used to choose)")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:too-good')")
    check('"solved":true' in stored, "progress saved as solved")

    # truth and the average curve
    pg.check("#truth"); pg.wait_for_timeout(80)
    check(pg.locator("#plot .fp-curve--truth").count() == 1 and pg.locator("#plot .fp-curve--mean").count() == 1, "real rhythm and average curve drawn")

    # editing: clear, tap three dots, ask for too much wiggle
    pg.click("#clear-dots"); pg.wait_for_timeout(80)
    check("No practice dots" in pg.inner_text("#fit-warn"), "cleared: the toy says there are no dots")
    box = pg.locator("#plot .fp__svg").bounding_box()
    for fx in (0.25, 0.5, 0.75):
        pg.mouse.click(box["x"] + box["width"] * fx, box["y"] + box["height"] * 0.4); pg.wait_for_timeout(60)
    check(pg.locator("#plot .fp-dot--practice").count() == 3, "three taps, three practice dots")
    wiggle(pg, 5)
    check("Can't draw" in pg.inner_text("#fit-warn"), "wiggle 5 on three dots: refuses to draw, and says why")
    wiggle(pg, 2)
    check(pg.inner_text("#r-prac") == "0.00" and pg.inner_text("#fit-warn") == "", "wiggle 2 on three dots: through all three")
    # drag a dot off the paper to remove it
    hit = pg.locator("#plot .fp-hit").nth(0).bounding_box()
    pg.mouse.move(hit["x"] + hit["width"] / 2, hit["y"] + hit["height"] / 2)
    pg.mouse.down(); pg.mouse.move(hit["x"] + hit["width"] / 2, box["y"] + box["height"] + 60, steps=6); pg.mouse.up()
    pg.wait_for_timeout(100)
    check(pg.locator("#plot .fp-dot--practice").count() == 2, "dragging a dot off the paper removes it")
    # keyboard: focus the plot, add a dot, move it
    pg.focus("#plot"); pg.keyboard.press("a"); pg.wait_for_timeout(60)
    check(pg.locator("#plot .fp-dot--practice").count() == 3, "A on the focused plot adds a dot")
    pg.keyboard.press("ArrowUp"); pg.wait_for_timeout(60)
    check("Dot moved" in pg.inner_text("#plot .fp__live"), "arrow keys move the chosen dot, and say so")
    pg.click("#reset-dots"); pg.wait_for_timeout(60)
    check(pg.locator("#plot .fp-dot--practice").count() == 12, "Back to day 1 restores the twelve checks")

    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')"), "instructor view")

    # phone: the paper stays in view while the wiggle slider is in reach
    ph = b.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/too-good/"); ph.wait_for_timeout(300)
    ph.evaluate("document.querySelector('#wiggle').scrollIntoView({block:'center'})"); ph.wait_for_timeout(200)
    top = ph.evaluate("document.querySelector('#plot').getBoundingClientRect().top")
    sl = ph.evaluate("document.querySelector('#wiggle').getBoundingClientRect().top")
    plot_bottom = ph.evaluate("document.querySelector('#plot').getBoundingClientRect().bottom")
    check(-5 <= top < 120 and sl > plot_bottom, f"phone: the paper stays pinned above the slider (paper top {top:.0f}px, slider {sl:.0f}px)")
    check(ph.is_visible('.fit-foot [data-note="perfect"] .nl') and ph.is_hidden('.fit-foot [data-note="perfect"] .ns'), "phone: the field notes show their full names")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
