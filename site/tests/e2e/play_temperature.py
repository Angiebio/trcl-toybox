# tests/e2e/play_temperature.py · play Toy 12.3 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: the verdict line on arrival, after a
#   sentence that isn't a new kind (why not, by count), after each kind, and the win; exits non-zero
#   if one of those breaks)
# v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
# Run: pnpm build, serve dist/ (python -m http.server 4427 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_temperature.py 4427
# Lines to read: the tour titles; always-the-top's loop; the dart's roll; the same sentence twice
# with the same seed; a hot sentence with long shots; the cut keeping 2 words; "3 of 3"; the word
# table on a phone; overflow 0; and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4427"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
TEMPS = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5]  # world.js TEMPS


fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def status(pg):
    return pg.inner_text("#challenge-status")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def settemp(pg, t):
    setv(pg, "#nw-temp", TEMPS.index(float(t)))


def sentence(pg):
    return pg.inner_text("#sentence").replace("\n", " ")


def nxt(pg):
    pg.locator("#tour-next").click()
    pg.wait_for_timeout(80)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/temperature/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)

    titles = [pg.inner_text("#tour-title")]
    for _ in range(4): pg.click("#next"); pg.wait_for_timeout(40)
    print("step 1 four top words:", sentence(pg), "| say:", pg.inner_text("#tour-say")[:80])
    print("  top tag on:", pg.evaluate("[...document.querySelectorAll('.bars__row')].filter(r=>r.dataset.pick==='true').map(r=>r.dataset.key)"))
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    pg.click("#finish"); pg.wait_for_timeout(80)
    print("step 2 finish:", sentence(pg), "|", pg.inner_text("#nw-status"), "| next disabled:", pg.is_disabled("#next"))
    print("  say:", pg.inner_text("#tour-say")[:90])
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    pg.check('input[name="by"][value="dice"]', force=True)
    pg.click("#next"); pg.wait_for_timeout(60)
    print("step 3 dice:", sentence(pg), "| roll:", pg.inner_text("#roll"), "| dart shown:", pg.is_visible("#dart"))
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    pg.click("#finish"); s1 = sentence(pg)
    pg.click("#again"); pg.click("#finish"); s2 = sentence(pg)
    print("step 4 seed", pg.inner_text("#seed"), ":", s1, "| again:", s2, "| same:", s1 == s2)
    print("  say:", pg.inner_text("#tour-say")[:90])
    pg.click("#new-dice"); pg.click("#finish")
    print("  new dice", pg.inner_text("#seed"), ":", sentence(pg))
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    settemp(pg, 4)
    for _ in range(3):
        pg.click("#new-dice"); pg.click("#finish"); pg.wait_for_timeout(40)
        print("step 5 T=4:", sentence(pg), "|", pg.inner_text("#nw-status"))
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    settemp(pg, 3)
    pg.check('input[name="cut"][value="k"]', force=True); setv(pg, "#k", 2)
    print("step 6 T=3, top 2:", pg.inner_text("#cut-note"), "| cut rows:", pg.evaluate("[...document.querySelectorAll('.bars__row')].filter(r=>r.dataset.cut==='true').length"))
    pg.click("#finish"); print("  sentence:", sentence(pg), "| say:", pg.inner_text("#tour-say")[:80])
    pg.check('input[name="cut"][value="p"]', force=True); setv(pg, "#p", 0.5)
    print("  nucleus 0.5 at T=3:", pg.inner_text("#cut-note"))
    nxt(pg); titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))

    # the challenge: three sentences
    print("challenge start:", pg.inner_text("#tracker-count"), "| seed", pg.inner_text("#seed"), "| T", pg.inner_text(".bars__temp output"))
    t0 = status(pg)
    check(t0.startswith("Now it counts: try") and t0.endswith("0 of 3 written."), f"on arrival the line says your sentences count from here: {t0!r}")
    check(pg.is_visible(".stage-say"), "and it shows in the stage")
    first = None
    for _ in range(12):  # fresh: dice at T=1
        pg.click("#finish"); pg.wait_for_timeout(30)
        if first is None:
            first = status(pg)
            check(first.startswith("Not ") or first.startswith("\u2713 "), f"the first finished sentence gets a verdict in words: {first!r}")
        if pg.get_attribute('[data-tick="fresh"]', "data-done") == "true": break
        pg.click("#new-dice")
    print("  fresh:", sentence(pg), "|", pg.inner_text("#tracker-count"))
    t1 = status(pg)
    check(t1.startswith("\u2713 Out of the loop! ") and "Next:" in t1, f"a partial: the kind named, the count, and what's next: {t1!r}")
    settemp(pg, 5)
    for _ in range(12):
        pg.click("#new-dice"); pg.click("#finish"); pg.wait_for_timeout(30)
        if pg.get_attribute('[data-tick="runaway"]', "data-done") == "true": break
    print("  runaway:", sentence(pg), "|", pg.inner_text("#tracker-count"))
    settemp(pg, 2.5); pg.check('input[name="cut"][value="k"]', force=True); setv(pg, "#k", 2)
    missed = None
    for _ in range(20):
        pg.click("#new-dice"); pg.click("#finish"); pg.wait_for_timeout(30)
        if pg.get_attribute('[data-tick="tidy"]', "data-done") == "true": break
        missed = missed or status(pg)
    print("  tidy:", sentence(pg), "|", pg.inner_text("#tracker-count"), "|", pg.inner_text("#challenge-status"))
    if missed:
        check(missed.startswith("Not hot but tidy yet: ") and missed.endswith("of 3 written."), f"a hot sentence that isn't tidy says why, by count: {missed!r}")
    check(status(pg).startswith("All three."), "the win line")
    print("  say:", pg.inner_text("#tour-say")[:90])
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:temperature')"))
    pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("free play:", pg.inner_text("#tour-title"))
    print("guide:", pg.request.get(U + "/temperature/agents.md").text()[:70].replace("\n", " "))
    b.close()

    # a phone: the word table, the ruler, and a finish
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/temperature/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(300)
    ph.locator("#next").tap(); ph.wait_for_timeout(80)
    print("phone tap Next word:", sentence(ph))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
    check(not errs, "no page errors")

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
