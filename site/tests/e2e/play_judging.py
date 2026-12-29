# tests/e2e/play_judging.py · play toy 5.3 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: the status is #challenge-status, mirrored
#   under the dots; checks the words on arrival, after a near miss (94% caught) and after a case;
#   exits non-zero if one of those breaks)
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4416 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_judging.py 4416
# Lines to read: the tour titles; the matrix moving with the cutoff; 87.5% then 95% at the cat show;
# PPV 86.7% -> 25.5% with sensitivity unchanged; then 87.5% and 95% at the cat show; the ROC note; 21 of 59 above 0.9 at the cat show;
# the update's note; "3 of 3"; a keyboard step and a mouse drag on the dots; a finger drag on a
# phone with the dots, the cutoff and the matrix all on screen together; "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4416"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def cells(pg):
    return {k: pg.inner_text(f'#matrix [data-cell="{k}"] [data-n]') for k in ("caught", "falseAlarm", "missed", "cleared")}


fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def status_is(pg, pred, what, tries=40):
    # poll, don't sleep
    for _ in range(tries):
        t = pg.inner_text("#challenge-status")
        if pred(t):
            break
        pg.wait_for_timeout(50)
    check(pred(t), f"{what}: {t!r}")
    return t


def num(pg, k):
    return pg.inner_text(f'#nums [data-measure="{k}"] [data-pct]') + " (" + pg.inner_text(f'#nums [data-measure="{k}"] [data-frac]') + ")"


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/judging/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            print("step 1 start:", cells(pg), "|", pg.inner_text("#cut-out"))
            setv(pg, "#cut", 5)
            print("  cutoff to 5:", cells(pg), "|", pg.inner_text("#cut-out"))
        if i == 1:
            setv(pg, "#cut", 7)
            print("step 2 at cut 7:", num(pg, "sensitivity"), num(pg, "specificity"))
        if i == 3:
            print("step 4 cat show:", pg.inner_text("#place-out"), "| accuracy", num(pg, "accuracy"))
            setv(pg, "#cut", 13)
            print("  flag no cat:", num(pg, "accuracy"), "| caught", cells(pg)["caught"], "| note:", pg.inner_text("#tour-note")[:90])
        if i == 2:
            print("step 3 clinic: PPV", num(pg, "ppv"), "| sens", num(pg, "sensitivity"))
            setv(pg, "#common", 5)
            print("  cat show:    PPV", num(pg, "ppv"), "| sens", num(pg, "sensitivity"), "| spec", num(pg, "specificity"))
        if i == 4:
            print("step 5 roc:", pg.inner_text("#roc-note"))
            setv(pg, "#common", 20)
            print("  at 20%:", pg.inner_text("#roc-note"), "| note:", pg.inner_text("#tour-note")[:60])
        if i == 5:
            print("step 6 clinic:", pg.inner_text("#cal-note"))
            setv(pg, "#common", 5)
            print("  cat show:", pg.inner_text("#cal-note"))
        if i == 6:
            pg.click('label:has(input[name="update"][value="on"])'); pg.wait_for_timeout(60)
            print("step 7 update on:", pg.inner_text("#cal-note"), "| roc:", pg.inner_text("#roc-note"))
            print("  note:", pg.inner_text("#tour-note")[:140])
        if i == 7:
            print("step 8:", pg.inner_text("#case-count"), "| presets solve:", pg.inner_text("#challenge-status"))
            status_is(pg, lambda t: t.startswith("Move the cutoff or the place") and t.endswith("0 of 3 cases."), "on arrival the line says your settings count from here")
            check(pg.is_visible(".stage-say") and "Move the cutoff" in pg.inner_text(".stage-say"), "and it shows under the dots")
        if i < 7:
            pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))

    # the three cases, by hand, in the challenge step
    # a near miss first: at cutoff 3 the table says 94% caught, which looks like 9 in 10, and isn't the case
    setv(pg, "#cut", 3)
    status_is(pg, lambda t: t == "Not yet: 94% caught, but a higher cutoff still catches 9 in 10. 0 of 3 cases.", "a near miss says why it isn't case 1")
    setv(pg, "#cut", 5); print("  case 1 (cut 5):", pg.inner_text("#case-count"), "| say:", pg.inner_text("#tour-say")[:70])
    status_is(pg, lambda t: t.startswith("\u2713 Catch 9 in 10! 1 of 3 cases. Next: a positive"), "a partial: the case named, the count, and what's next")
    setv(pg, "#common", 15)
    status_is(pg, lambda t: t.startswith("Not yet:") and "of flagged cats are sick; a coin flip is 45% to 55%" in t, "moving the place: the coin flip's near miss, in numbers")
    setv(pg, "#common", 15); setv(pg, "#cut", 8); print("  case 2 (15%, cut 8): PPV", num(pg, "ppv"), "|", pg.inner_text("#case-count"))
    setv(pg, "#common", 5); setv(pg, "#cut", 13); print("  the tour's lazy test (5%, flag none) is not a case:", num(pg, "accuracy"), "|", pg.inner_text("#case-count"))
    setv(pg, "#common", 95); setv(pg, "#cut", 0); print("  case 3 (95%, flag every cat):", num(pg, "accuracy"), "|", pg.inner_text("#case-count"), "| say:", pg.inner_text("#tour-say")[:60])
    print("status:", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#challenge-status").startswith("All three cases."), "the win line")
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:judging')"))

    # free play, keyboard on the cutoff, a mouse drag on the dots
    pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("free play:", pg.inner_text("#tour-title"), "|", pg.inner_text("#tour-say")[:60])
    setv(pg, "#common", 50); setv(pg, "#cut", 8)
    pg.focus("#cut"); pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(60)
    print("key left on cutoff:", pg.inner_text("#cut-out"), "|", pg.get_attribute("#cut", "aria-valuetext"))
    box = pg.locator("#dots").bounding_box()
    y = box["y"] + box["height"] / 2
    pg.mouse.move(box["x"] + box["width"] * 0.9, y); pg.mouse.down()
    pg.mouse.move(box["x"] + box["width"] * 0.25, y, steps=8); pg.mouse.up(); pg.wait_for_timeout(80)
    print("mouse drag on the dots:", pg.inner_text("#cut-out"), "|", cells(pg))
    print("guide:", pg.request.get(U + "/judging/agents.md").text()[:60].replace("\n", " "))
    b.close()

    # a phone: a finger on the cutoff, with the dots, the cutoff and the matrix in view together
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/judging/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    for _ in range(2):
        ph.click("#tour-next"); ph.wait_for_timeout(120)
    ph.evaluate("document.querySelector('#tour-task').scrollIntoView({block:'center'})"); ph.wait_for_timeout(300)
    vis = ph.evaluate("""() => ['#dots', '#cut', '#matrix', '#tour-task'].map(s => {
        const r = document.querySelector(s).getBoundingClientRect();
        return s + ':' + (r.top >= 0 && r.bottom <= innerHeight ? 'in view' : `OUT (${Math.round(r.top)}..${Math.round(r.bottom)})`); })""")
    print("phone step 3, reading the task:", vis, "| stage height", ph.evaluate("Math.round(document.querySelector('.stage-col').getBoundingClientRect().height)"))
    sl = ph.locator("#cut").bounding_box()
    sy = sl["y"] + sl["height"] / 2
    x0 = sl["x"] + 12 + (sl["width"] - 24) * 8 / 13
    cdp = ctx.new_cdp_session(ph)
    def touch(kind, x):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [] if kind == "touchEnd" else [{"x": x, "y": sy}]})
    before = ph.inner_text("#cut-out")
    touch("touchStart", x0)
    for k in range(1, 9): touch("touchMove", x0 - (sl["width"] - 24) * 3 / 13 * k / 8)
    touch("touchEnd", x0 - (sl["width"] - 24) * 3 / 13)
    ph.wait_for_timeout(150)
    print("phone finger drag on the cutoff:", before, "->", ph.inner_text("#cut-out"), "| PPV margin:", ph.inner_text('#matrix [data-margin="ppv"]'))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
    check(not errs, "no page errors")

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
