# tests/e2e/play_batchnorm.py · play Toy 4.8 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3, verdict fixer vC: the verdict line on arrival, after a
#   training move without steadying, through the streak, at the undo gap and the win; exits non-zero
#   if one of those breaks)
# v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder; v0.2: her own S, "different answers", the newcomer after training)
# Run: pnpm build, serve dist/ (python -m http.server 4427 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_batchnorm.py 4427
# Lines to read: the tour titles; different answers falling as the layers before her learn and staying
# 6 of 6 once steady; a new batch changing a kept thing's steady number; the dials setting the
# steadied average and spread; the lone bumblebee stuck at beta, then moving with running
# averages; "3 of 3"; a finger drag on a total on a phone; overflow 0; and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4427"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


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


def apart(pg):
    return pg.inner_text("#bn-apart")


def nxt(pg):
    pg.locator("#tour-next").click()
    pg.wait_for_timeout(80)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/batchnorm/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)

    titles = [pg.inner_text("#tour-title")]
    # step 1: the ground moves
    print("step 1 start: different answers", apart(pg), "| right column visible:", pg.is_visible(".bars__right"))
    seen = []
    for _ in range(3):
        pg.click("#learn"); pg.wait_for_timeout(60); seen.append(apart(pg))
    print("  3 presses ->", seen, "| say:", pg.inner_text("#tour-say")[:90])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    # step 2: keep it steady
    pg.click("#steady"); pg.wait_for_timeout(60)
    before = pg.inner_text('.bars__row[data-key="mouse"] .bars__out--right')
    seen = []
    for _ in range(3):
        pg.click("#learn"); pg.wait_for_timeout(60); seen.append(apart(pg))
    after = pg.inner_text('.bars__row[data-key="mouse"] .bars__out--right')
    print("step 2 steady: mouse steadied", before, "->", after, "| different answers", seen, "| out stats", pg.inner_text("#out-mean"), pg.inner_text("#out-sd"))
    print("  say:", pg.inner_text("#tour-say")[:100])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    # step 3: batch-mates
    rows = ["mouse", "feather", "laser"]
    b4 = [pg.inner_text(f'.bars__row[data-key="{k}"] .bars__out--right') for k in rows]
    setv(pg, "#bn-laser", 6)
    af = [pg.inner_text(f'.bars__row[data-key="{k}"] .bars__out--right') for k in rows]
    print("step 3 drag laser to 6: steadied", b4, "->", af)
    pg.click("#new-batch"); pg.wait_for_timeout(60)
    print("  new batch say:", pg.inner_text("#tour-say")[:140])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    # step 4: dials
    setv(pg, "#gamma", 2); setv(pg, "#beta", 1)
    print("step 4 gamma 2 beta 1: steadied average", pg.inner_text("#out-mean"), "spread", pg.inner_text("#out-sd"), "| say:", pg.inner_text("#tour-say")[:80])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    # step 5: in use
    pg.check('input[name="mode"][value="use"]', force=True); pg.wait_for_timeout(60)
    a0 = apart(pg); setv(pg, "#bn-bee", 5); a1 = apart(pg); setv(pg, "#bn-bee", -5); a2 = apart(pg)
    print("step 5 alone: bee answers", a0, a1, a2, "| visible rows:", pg.locator(".bars__row:not([hidden])").count(), "| learn disabled:", pg.is_disabled("#learn"))
    pg.check('input[name="how"][value="running"]', force=True); pg.wait_for_timeout(60)
    setv(pg, "#bn-bee", 5); r1 = apart(pg); setv(pg, "#bn-bee", -5); r2 = apart(pg)
    print("  running:", r1, r2, "| running line:", pg.inner_text("#run-line"))
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))

    # the challenge
    print("challenge start:", pg.inner_text("#tracker-count"), "| different answers", apart(pg))
    status_is(pg, lambda t: t.startswith("Now it counts: try") and t.endswith("0 of 3 done."), "on arrival the line says your moves count from here")
    check(pg.is_visible(".stage-say"), "and it shows in the stage")
    # a wrong move first: train without steadying (a teen's first press)
    pg.click("#learn"); pg.wait_for_timeout(50)
    status_is(pg, lambda t: (t.startswith("Not yet: only") and "Switch on Keep it steady" in t) or t.startswith("Streak 1 of 3"), "a training move without steadying says the streak broke and what to switch on")
    pg.click("#steady"); pg.wait_for_timeout(40)
    pg.click("#learn"); pg.wait_for_timeout(50)
    status_is(pg, lambda t: (t.startswith("Streak ") and "different answers. Press it again." in t) or t.startswith("\u2713 Steady"), "steadied, the streak counts out loud")
    for _ in range(4):  # until the streak completes (a lucky unsteadied press may have started it)
        if pg.inner_text("#tracker-count") != "0 of 3":
            break
        pg.click("#learn"); pg.wait_for_timeout(50)
    print("  storm:", pg.inner_text("#tracker-count"), "| say:", pg.inner_text("#tour-say")[:60])
    status_is(pg, lambda t: t.startswith("\u2713 Steady through the storm! 1 of 3 done. Next:"), "a partial: the part named, the count, and what's next")
    m, s = float(pg.inner_text("#st-mean").replace("\u2212", "-")), float(pg.inner_text("#st-sd"))
    setv(pg, "#gamma", round(s, 1))
    if pg.inner_text("#tracker-count") == "1 of 3":
        status_is(pg, lambda t: t.startswith("Not yet: the biggest gap is") and "Undo it needs 0.2 or less" in t, "half an undo: the gap against its 0.2")
    setv(pg, "#beta", round(m, 1))
    print(f"  undo with gamma {round(s, 1)} beta {round(m, 1)}:", pg.inner_text("#tracker-count"))
    pg.check('input[name="mode"][value="use"]', force=True)
    pg.check('input[name="how"][value="running"]', force=True); pg.wait_for_timeout(40)
    setv(pg, "#bn-bee", -6); setv(pg, "#bn-bee", 6)
    print("  one at a time with the undo dials still set:", pg.inner_text("#tracker-count"), "| say:", pg.inner_text("#tour-say")[:110])
    setv(pg, "#gamma", 1); setv(pg, "#beta", 0)
    setv(pg, "#bn-bee", -2); setv(pg, "#bn-bee", 2)
    print("  one at a time:", pg.inner_text("#tracker-count"), "|", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#challenge-status").startswith("All three."), "the win line")
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:batchnorm')"))
    pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("free play:", pg.inner_text("#tour-title"), "| groups hidden:", pg.evaluate("[...document.querySelectorAll('[data-group]')].filter(g=>g.hidden).map(g=>g.dataset.group)"))
    print("guide:", pg.request.get(U + "/batchnorm/agents.md").text()[:70].replace("\n", " "))
    b.close()

    # a phone: drag a total's thumb with a finger
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/batchnorm/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(300)
    row = ph.locator('.bars__row[data-key="yarn"] .bars__score')
    row.scroll_into_view_if_needed()
    box = row.bounding_box()
    y = box["y"] + box["height"] / 2
    x0 = box["x"] + box["width"] * 0.51  # yarn's total is 0.2: the thumb sits near the middle
    cdp = ctx.new_cdp_session(ph)
    def touch(kind, x):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [] if kind == "touchEnd" else [{"x": x, "y": y}]})
    before = ph.inner_text('.bars__row[data-key="yarn"] .bars__out')
    touch("touchStart", x0)
    for k in range(1, 9): touch("touchMove", x0 + box["width"] * 0.25 * k / 8)
    touch("touchEnd", x0 + box["width"] * 0.25)
    ph.wait_for_timeout(150)
    print("phone finger drag on yarn:", before, "->", ph.inner_text('.bars__row[data-key="yarn"] .bars__out'))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
    check(not errs, "no page errors")

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
