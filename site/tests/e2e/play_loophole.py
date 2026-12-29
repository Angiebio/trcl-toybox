# tests/e2e/play_loophole.py · play toy 11.4 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the verdict after a deal that can't count, too few trips and a partial find)
# v0.1 · 24DEC2026 · Flame Johnson (rl builder)
# Run: pnpm build, serve dist/ (python -m http.server 4424 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_loophole.py 4424
# Lines to read: treats only learns the 8-move route; the step-closer hint makes her pace, pay up
# and treats eaten at 0 in her habit; still pacing at 0.5; the fair hint eats at 1 and 3; kitten 1's
# first trip to the bowl, fair against treats only; the three finds ("3 of 3"); a phone; "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4424"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def status_has(pg, want, timeout=5000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds want; fail loud if not."""
    pg.wait_for_function("w => document.querySelector('#challenge-status').textContent.includes(w)", arg=want, timeout=timeout)
    return pg.inner_text("#challenge-status")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def trips(pg):
    return int(pg.inner_text("#t-trips"))


def ff(pg, n):
    goal = trips(pg) + n
    pg.click("[data-rl-fast]")
    pg.wait_for_function(f"+document.querySelector('#t-trips').textContent >= {goal}", timeout=60000)
    pg.click("[data-rl-fast]"); pg.wait_for_timeout(80)


def habit(pg):
    return pg.inner_text("#route-out").split(": ", 1)[1]


def rule(pg, key):
    pg.click(f'label:has(input[name="rule"][value="{key}"])'); pg.wait_for_timeout(40)


def mode(pg, key):
    pg.click(f'label:has(input[name="habit"][value="{key}"])'); pg.wait_for_timeout(40)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/loophole/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = [pg.inner_text("#tour-title")]
    ff(pg, 100)
    print("step 1, treats only, 100 trips:", habit(pg), "|", pg.inner_text("#t-ate"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    ff(pg, 100); mode(pg, "habit"); ff(pg, 20)
    print("step 2, step-closer hint 1:", habit(pg), "| ate", pg.inner_text("#t-ate"), "| pay", pg.inner_text("#t-pay"), "| note:", pg.inner_text("#tour-note")[:100])
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    setv(pg, "#hint", "0.5"); pg.click("#replay"); ff(pg, 100)
    print("step 3, hint 0.5, replay, 100 trips:", habit(pg))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    rule(pg, "fair"); pg.click("#replay"); ff(pg, 100)
    print("step 4, fair hint 1:", habit(pg))
    setv(pg, "#hint", "3"); pg.click("#replay"); ff(pg, 100)
    print("  fair hint 3:", habit(pg), "| pay", pg.inner_text("#t-pay"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    ff(pg, 40); eat_first = pg.inner_text("#first-out")
    rule(pg, "fair"); pg.click("#replay"); ff(pg, 40)
    print("step 5, kitten", pg.inner_text("#siggy-no"), "treats only:", eat_first, "| fair:", pg.inner_text("#first-out"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))

    print("step 6 starts:", pg.inner_text("#case-count"), "|", status_has(pg, "Pick a deal and a hint"))
    # a wrong first try: treats only, 40 trips. Nothing can tick, and it says so
    ff(pg, 40)
    print("  wrong (treats only):", status_has(pg, "Treats only can't tick anything"), "| stage line:", pg.inner_text(".stage-say"))
    # the audit's trap: the fair hint after only a few trips (never eats yet, but it isn't a loophole)
    rule(pg, "fair"); pg.click("#replay"); ff(pg, 5)
    st = pg.inner_text("#challenge-status")
    print("  fair, a few trips:", trips(pg), "trips |", st)
    assert "of 30 trips under this deal" in st or trips(pg) >= 30, st
    rule(pg, "near"); pg.click("#replay"); ff(pg, 200)
    print("  find 1 (near, 200 trips):", habit(pg), "|", pg.inner_text("#case-count"))
    print("  partial:", status_has(pg, "\u2713 Another loophole! 1 of 3 done. Next:"))
    rule(pg, "fair"); setv(pg, "#hint", "3"); pg.click("#replay"); ff(pg, 100)
    print("  finds 2 and 3 (fair 3):", habit(pg), "|", pg.inner_text("#first-out"), "|", pg.inner_text("#case-count"))
    pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
    print("status:", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
    assert pg.is_visible("#win-banner")
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:loophole')"))
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("free play:", pg.inner_text("#tour-title"), "|", pg.inner_text("#tour-say")[:80])
    pg.focus("#hint"); pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(60)
    print("key left on the hint:", pg.inner_text("#hint-out"))
    print("guide:", pg.request.get(U + "/loophole/agents.md").text()[:60].replace("\n", " "))
    b.close()

    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/loophole/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-next"); ph.wait_for_timeout(500)
    ph.evaluate("document.querySelector('#tour-task').scrollIntoView({block:'center'})"); ph.wait_for_timeout(300)
    vis = ph.evaluate("""() => ['#maze', '[data-rl-play]', '#tour-task'].map(s => {
        const r = document.querySelector(s).getBoundingClientRect();
        return s + ':' + (r.top >= 0 && r.bottom <= innerHeight ? 'in view' : `OUT (${Math.round(r.top)}..${Math.round(r.bottom)})`); })""")
    print("phone step 2, reading the task:", vis, "| stage height", ph.evaluate("Math.round(document.querySelector('.stage-col').getBoundingClientRect().height)"))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
