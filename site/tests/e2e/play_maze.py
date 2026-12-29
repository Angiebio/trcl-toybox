# tests/e2e/play_maze.py · play toy 11.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the verdict after a try that isn't a find and after a partial one)
# v0.1 · 24DEC2026 · Flame Johnson (rl builder)
# Run: pnpm build, serve dist/ (python -m http.server 4424 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_maze.py 4424
# Lines to read: the first trip's ending; colored squares after ~20 trips; stuck at the door treat
# after 200 trips at 10% exploring; the 6-move route after wandering at 100%; the door treat at
# patience 0.60; arrows flickering at learning rate 1 on the mopped floor and settling at 0.20;
# the three things taught ("3 of 3"); a phone with the maze and the task in view; "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4424"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def trips(pg):
    return int(pg.inner_text("#t-trips"))


def ff(pg, n):
    # fast-forward until n more trips are done, then pause
    goal = trips(pg) + n
    pg.click("[data-rl-fast]")
    pg.wait_for_function(f"+document.querySelector('#t-trips').textContent >= {goal}", timeout=60000)
    pg.click("[data-rl-fast]"); pg.wait_for_timeout(80)


def status_has(pg, want, timeout=5000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds want; fail loud if not."""
    pg.wait_for_function("w => document.querySelector('#challenge-status').textContent.includes(w)", arg=want, timeout=timeout)
    return pg.inner_text("#challenge-status")


def route(pg):
    return pg.inner_text("#route-out").split(": ", 1)[1]


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/maze/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = [pg.inner_text("#tour-title")]
    for _ in range(3):
        pg.click("[data-rl-step]"); pg.wait_for_timeout(30)
    print("step 1, three Steps:", pg.inner_text("#status").split("\n")[0], "| trips", trips(pg))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    ff(pg, 20)
    print("step 2, after ~20 trips: squares with an arrow:", pg.evaluate("document.querySelectorAll('.rl-mz-arrow').length"), "|", pg.inner_text("#log-out"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    ff(pg, 200)
    print("step 3, 10% exploring, 200 trips:", route(pg), "| note:", pg.inner_text("#tour-note")[:120])
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    setv(pg, "#eps", "1"); ff(pg, 100)
    print("step 4, 100% exploring, 100 trips:", route(pg), "| note:", pg.inner_text("#tour-note")[:90])
    setv(pg, "#eps", "0"); pg.click("[data-rl-play]"); pg.wait_for_timeout(1800); pg.click("[data-rl-play]")
    print("  exploring 0, Play:", pg.inner_text("#status").split("\n")[0])
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    setv(pg, "#gamma", "0.6"); ff(pg, 50)
    print("step 5, patience 0.60:", route(pg), "| note:", pg.inner_text("#tour-note")[:110])
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    ff(pg, 40)
    print("step 6, learning rate 1, mopped:", pg.inner_text("#flick-out"))
    setv(pg, "#alpha", "0.2"); ff(pg, 300)
    print("  learning rate 0.20, +300 trips:", pg.inner_text("#flick-out"), "|", route(pg))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))

    print("step 7 starts:", pg.inner_text("#case-count"), "| route", route(pg), "|", status_has(pg, "A new Siggy."))
    # a first try at the preset dials: whatever her route does, the verdict says why it isn't a find
    ff(pg, 60)
    st = pg.inner_text("#challenge-status")
    print("  wrong (preset dials, 60 trips):", route(pg), "|", st, "| stage line:", pg.inner_text(".stage-say"))
    assert pg.inner_text("#case-count") == "0 of 3" and st.startswith(("Stuck, not short-sighted", "Not yet:", "Her route goes")), st
    pg.click("#replay"); pg.wait_for_timeout(60)
    setv(pg, "#eps", "1"); ff(pg, 150)
    print("  teach 1 (explore 100%, 150 trips):", route(pg), "|", pg.inner_text("#case-count"))
    print("  partial:", status_has(pg, "\u2713 The bowl in 6 moves! 1 of 3 done. Next:"))
    setv(pg, "#gamma", "0.6"); pg.click("#new-siggy"); ff(pg, 50)
    print("  teach 2 (patience 0.60, new Siggy):", route(pg), "|", pg.inner_text("#case-count"))
    setv(pg, "#gamma", "0.9"); setv(pg, "#alpha", "0.2"); pg.check("#mopped"); pg.click("#new-siggy"); ff(pg, 450)
    print("  teach 3 (mopped, rate 0.20, new Siggy):", route(pg), "|", pg.inner_text("#flick-out"), "|", pg.inner_text("#case-count"))
    pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
    print("status:", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
    assert pg.is_visible("#win-banner")
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:maze')"))
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("free play:", pg.inner_text("#tour-title"), "|", pg.inner_text("#tour-say")[:80])
    pg.focus("#gamma"); pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(60)
    print("key left on patience:", pg.inner_text("#gamma-out"))
    print("guide:", pg.request.get(U + "/maze/agents.md").text()[:60].replace("\n", " "))
    b.close()

    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/maze/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    for _ in range(3):
        ph.click("#tour-next"); ph.wait_for_timeout(150)
    ph.wait_for_timeout(400)
    ph.evaluate("document.querySelector('#tour-task').scrollIntoView({block:'center'})"); ph.wait_for_timeout(300)
    vis = ph.evaluate("""() => ['#maze', '[data-rl-play]', '#tour-task'].map(s => {
        const r = document.querySelector(s).getBoundingClientRect();
        return s + ':' + (r.top >= 0 && r.bottom <= innerHeight ? 'in view' : `OUT (${Math.round(r.top)}..${Math.round(r.bottom)})`); })""")
    print("phone step 4, reading the task:", vis, "| stage height", ph.evaluate("Math.round(document.querySelector('.stage-col').getBoundingClientRect().height)"))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
