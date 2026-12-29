# tests/e2e/play_ensembles.py · play Toy 5.6 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.2: right or not after each tap and New world;
#   it exits non-zero if a check fails)
# v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
# Run: pnpm build, serve dist/ (python -m http.server 4427 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_ensembles.py 4427
# Lines to read: the tour titles; the lone kitten's mistakes on new things; a handful's left-out
# count; the litter learning and its tally; litter sizes 1 and 25; new worlds; straight kittens;
# the three finds by tapping the map and pressing "New world"; a tap on a phone; overflow 0; and
# "errors: []".
import sys
import time
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4427"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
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
BOX = {"left": 44, "top": 30, "size": 348}  # geometry.js


def at(pg, x, y):
    return pg.evaluate("""([sx, sy]) => { const s = document.querySelector('.plane-svg');
      const p = new DOMPoint(sx, sy).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", [BOX["left"] + x * BOX["size"], BOX["top"] + (1 - y) * BOX["size"]])


def tap(pg, x, y):
    px, py = at(pg, x, y)
    pg.mouse.move(px, py); pg.mouse.down(); pg.mouse.up()


def settle(pg, timeout=60):
    t0 = time.time()
    pg.wait_for_function("document.querySelector('[data-bench]').dataset.busy === 'false'", timeout=timeout * 1000)
    return round(time.time() - t0, 2)


def tally(pg):
    return {k: pg.inner_text(f"#t-{k}") for k in ("lone-notes", "lone-new", "litter-notes", "litter-new")}


def nxt(pg):
    pg.locator("#tour-next").click()
    pg.wait_for_timeout(100)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/ensembles/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)

    titles = [pg.inner_text("#tour-title")]
    pg.check("#fresh"); pg.wait_for_timeout(100)
    print("step 1 new things shown:", tally(pg), "| status:", pg.inner_text("#st-line"))
    print("  say:", pg.inner_text("#tour-say")[:110])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    print("step 2:", pg.inner_text("#handful-line"))
    pg.click("#next-handful"); pg.wait_for_timeout(60)
    print("  next:", pg.inner_text("#handful-line"), "| faded notes:", pg.locator(".pt-g.out").count(), "| x2 labels:", pg.locator(".hint-label.copies").count())
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    pg.click("#ask"); pg.wait_for_timeout(120)
    print("step 3 asked:", pg.inner_text("#st-line"))
    print("  learned in", settle(pg), "s:", tally(pg), "| kitten borders:", pg.locator(".ov-path.kitten").count(), "| say:", pg.inner_text("#tour-say")[:100])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    settle(pg)
    for i in (0, 1, 3, 5):
        pg.eval_on_selector("#size", f"(el)=>{{el.value='{i}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}"); pg.wait_for_timeout(80)
        print(f"step 4 size {pg.inner_text('#size-out')}:", tally(pg))
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    settle(pg)
    for _ in range(3):
        pg.click("#new-world"); settle(pg)
        print("step 5 world", pg.inner_text("#world-n"), ":", tally(pg), "|", pg.inner_text("#tour-say")[:90])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    settle(pg)
    pg.check('input[name="kind"][value="straight"]', force=True); print("step 6 straight learned in", settle(pg), "s:", tally(pg), "|", pg.inner_text("#tour-say")[:120])
    pg.check('input[name="kind"][value="bendy"]', force=True); settle(pg)
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))

    # the challenge
    settle(pg)
    print("challenge start:", pg.inner_text("#tracker-count"), "| world", pg.inner_text("#world-n"), tally(pg))
    st = says(pg, "Next: a 12-to-13 split")
    check(st.startswith("Next: a 12-to-13 split.") and st in stage_line(pg), f"the hunt opens with what to find, in the stage too ({st})")
    tap(pg, 0.5, 0.5)
    st = says(pg, "of 3 found")
    check(st.startswith(("Not yet:", "Both get", "Other way")) and "0 of 3 found" in st, f"a first tap in the middle: not yet, with the vote ({st})")
    found = False
    for j in range(24):
        for i in range(24):
            tap(pg, 0.03 + 0.94 * i / 23, 0.03 + 0.94 * j / 23)
            if pg.get_attribute('[data-tick="split"]', "data-done") == "true": found = True; break
        if found: break
    print("  split:", pg.inner_text("#tracker-count"), "|", pg.inner_text("#probe-line"))
    st = pg.inner_text("#challenge-status")
    check(st.startswith("\u2713 A split decision:") and "of 25 say toy" in st, f"the split says so ({st})")
    found = False
    for j in range(31):
        for i in range(31):
            tap(pg, 0.02 + 0.96 * i / 30, 0.02 + 0.96 * j / 30)
            if pg.get_attribute('[data-tick="wiser"]', "data-done") == "true": found = True; break
        if found: break
    print("  wiser:", pg.inner_text("#tracker-count"), "|", pg.inner_text("#probe-line"))
    for _ in range(12):
        pg.click("#new-world"); settle(pg)
        if pg.get_attribute('[data-tick="loses"]', "data-done") == "true": break
    print("  loses: world", pg.inner_text("#world-n"), tally(pg), "|", pg.inner_text("#tracker-count"), "|", pg.inner_text("#challenge-status"))
    print("  say:", pg.inner_text("#tour-say")[:110])
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:ensembles')"))
    pg.check("#truth"); pg.wait_for_timeout(100)
    print("truth on: circle drawn:", pg.locator(".ov-poly.truth").count(), "| wrong notes ringed:", pg.locator(".pt-g.flipped").count())
    pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("free play:", pg.inner_text("#tour-title"))
    print("guide:", pg.request.get(U + "/ensembles/agents.md").text()[:70].replace("\n", " "))
    b.close()

    # a phone: tap the map with a finger
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/ensembles/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-free"); ph.wait_for_timeout(200); settle(ph)
    x, y = at(ph, 0.5, 0.5)
    ph.touchscreen.tap(x, y); ph.wait_for_timeout(150)
    print("phone tap at the middle:", ph.inner_text("#probe-line"))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
check(not errs, "no page errors")
sys.exit(1 if fails else 0)
