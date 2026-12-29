# tests/e2e/play_policy.py · play toy 11.3 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the verdict after a kitten that isn't a find, a litter miss and a partial find)
# v0.1 · 24DEC2026 · Flame Johnson (policy builder)
# Run: pnpm build, serve dist/ (python -m http.server 4435 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_policy.py 4435
# Lines to read: ten single dips on kitten 9 with Siggy's notes; her moon habit (dip 39); against 0
# a heart habit (dip 34); the 4 points against 0, then with her usual (the same dips as step 2);
# 200 kittens with her usual and against 0, the note and the nudge check; the exact next nudge
# behind the lids (equal averages); kitten 53 stuck on the heart jar at 3; the 200 kittens at 3;
# the comparison with Toy 11.1; the three finds ("3 of 3"); free play; a phone with the jars and
# the tour's task in view; "errors: []". Every wait polls for a result rather than pausing blind.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4435"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
STOP = {"0.15": 2, "0.20": 3, "0.30": 5, "0.40": 6, "0.60": 8, "0.80": 9, "3.00": 15}


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_function(f"document.querySelector('{sel}').value === '{v}'", timeout=2000)


def finish_run(pg):
    # fast-forward until all 1,000 dips are done (the play buttons disable themselves)
    if pg.is_enabled("[data-rl-fast]"):
        pg.click("[data-rl-fast]")
    pg.wait_for_function("document.querySelector('#t-dips').textContent.startsWith('1,000 of')", timeout=30000)
    pg.wait_for_function("document.querySelector('[data-rl-fast]').disabled", timeout=5000)


def run_litter(pg):
    before = pg.evaluate("document.querySelector('#litter-rows').innerHTML")
    pg.click("#run-litter")
    pg.wait_for_function(f"!document.querySelector('#run-litter').disabled && document.querySelector('#litter-rows').innerHTML !== {before!r}", timeout=90000)
    return pg.inner_text("#litter-rows tr:nth-child(1)").replace("\t", " | ")


def status_has(pg, want, timeout=5000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds want; fail loud if not."""
    pg.wait_for_function("w => document.querySelector('#challenge-status').textContent.includes(w)", arg=want, timeout=timeout)
    return pg.inner_text("#challenge-status")


def note(pg):
    return pg.inner_text("#tour-note") if pg.is_visible("#tour-note") else "(no note)"


def wait_note(pg, text, timeout=5000):
    pg.wait_for_function(f"document.querySelector('#tour-note').textContent.includes({text!r})", timeout=timeout)


def next_step(pg, titles):
    old = pg.inner_text("#tour-title")
    pg.click("#tour-next")
    pg.wait_for_function(f"document.querySelector('#tour-title').textContent !== {old!r}", timeout=3000)
    titles.append(pg.inner_text("#tour-title"))


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/policy/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready='true']")

    titles = [pg.inner_text("#tour-title")]
    for k in range(10):
        pg.click("[data-rl-step]")
        pg.wait_for_function(f"document.querySelector('#t-dips').textContent.startsWith('{k + 1} of')", timeout=2000)
        if k in (0, 1, 3, 4):
            print(f"step 1, dip {k + 1}:", pg.inner_text("#status").split("\n")[0], "|", note(pg)[:90])
    print("  odds after 10 dips:", [pg.inner_text(f'[data-jar="{j}"] [data-odds]') for j in range(4)], "| usual", pg.inner_text("#t-usual"))

    next_step(pg, titles)
    finish_run(pg)
    print("step 2, habit:", pg.inner_text("#t-habit"), "|", note(pg))
    pg.check("#lids"); wait_note(pg, "best jar")
    print("  lids:", [pg.inner_text(f'[data-jar="{j}"] [data-true]') for j in range(4)], "| missed", pg.inner_text("#t-missed"), "|", note(pg))

    next_step(pg, titles)
    finish_run(pg)
    print("step 3, against 0:", pg.inner_text("#t-habit"), "|", note(pg))
    pg.check("#bonus"); pg.click("[data-rl-step]")
    pg.wait_for_function("document.querySelector('#t-dips').textContent.startsWith('1 of')", timeout=2000)
    print("  +4 points against 0, dip 1:", pg.inner_text("#status").split("\n")[0], "|", note(pg))
    finish_run(pg)
    pg.check("#compare"); finish_run(pg)
    print("  her usual again, +4 points:", pg.inner_text("#t-habit"), "|", note(pg))

    next_step(pg, titles)
    print("step 4, 200 kittens with her usual:", run_litter(pg))
    pg.uncheck("#compare")
    print("  against 0:", run_litter(pg))
    print("  note:", note(pg))
    print("  nudge check:", pg.inner_text("#nudge-check"))
    print("  squares:", pg.get_attribute("#squares-a", "aria-label"))
    for _ in range(12):
        pg.click("[data-rl-step]")
    pg.wait_for_function("document.querySelector('#t-dips').textContent.startsWith('12 of')", timeout=2000)
    print("  exact (lids, against 0 now):", pg.inner_text("#exact"))

    next_step(pg, titles)
    for k in range(3):
        pg.click("[data-rl-step]")
    pg.wait_for_function("document.querySelector('#t-dips').textContent.startsWith('3 of')", timeout=2000)
    print("step 5, kitten", pg.inner_text("#kitten-no"), "dip 3:", note(pg))
    finish_run(pg)
    print("  after 1,000 dips:", pg.inner_text("#t-habit"), "|", note(pg))
    print("  200 kittens at 3:", run_litter(pg))
    print("  note:", note(pg))

    next_step(pg, titles)
    print("step 6, 200 kittens at 0.80:", run_litter(pg))
    print("  note:", note(pg))
    print("  Toy 11.1 line:", pg.inner_text(".pg-ref"))

    next_step(pg, titles)
    print("tour:", " | ".join(titles))

    # the challenge, by hand
    print("step 7 starts:", pg.inner_text("#case-count"), "| kitten", pg.inner_text("#kitten-no"), "| nudge", pg.inner_text("#nudge-out"))
    finish_run(pg)
    print("  kitten 1 at 0.80 (no worse-jar habit, so no tick):", pg.inner_text("#case-count"))
    print("  wrong:", status_has(pg, "Not yet: a moon habit (the best jar)."), "| stage line:", pg.inner_text(".stage-say"))
    head = pg.inner_text("#status").split("\n")[0]
    print("  headline:", head)
    assert head.startswith("All 1,000 dips done.") and "A treat!" not in head, "a finished run's headline is her habit, not the last dip"
    setv(pg, "#nudge", str(STOP["3.00"]))
    tries = 0
    while pg.inner_text("#case-count").startswith("0") and tries < 12:
        finish_run(pg)
        if pg.inner_text("#case-count").startswith("0"):
            pg.click("#next-kitten"); tries += 1
    print("  find 1 after", tries, "more kittens at 3.00:", pg.inner_text("#case-count"), "| say:", pg.inner_text("#tour-say")[:120])
    print("  partial:", status_has(pg, "1 of 3 done. Next:"))
    run_litter(pg)
    print("  litter at 3.00:", status_has(pg, "moon habits (2 needs 199)"))
    assert "Try a smaller nudge." in pg.inner_text("#challenge-status")
    setv(pg, "#nudge", str(STOP["0.20"])); run_litter(pg)
    pg.wait_for_function("document.querySelector('#case-count').textContent.startsWith('2')", timeout=3000)
    print("  find 2 (0.20):", pg.inner_text("#case-count"), "|", pg.inner_text("#tour-say")[:100])
    setv(pg, "#nudge", str(STOP["0.60"])); run_litter(pg)
    pg.wait_for_function("document.querySelector('#case-count').textContent.startsWith('3')", timeout=3000)
    pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
    print("  find 3 (0.60):", pg.inner_text("#case-count"), "|", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
    assert pg.is_visible("#win-banner")
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:policy')"))
    pg.click("#tour-next")
    pg.wait_for_function("document.querySelector('#tour-title').textContent.includes('bench')", timeout=3000)
    print("free play:", pg.inner_text("#tour-title"), "|", pg.inner_text("#tour-say")[:80])
    pg.focus("#nudge"); pg.keyboard.press("ArrowLeft")
    pg.wait_for_function("document.querySelector('#nudge-out').textContent === '0.50'", timeout=2000)
    print("keyboard on the nudge slider:", pg.inner_text("#nudge-out"), "| row:", pg.get_attribute("#nudge", "aria-valuetext"))
    print("guide:", pg.request.get(U + "/policy/agents.md").text()[:60].replace("\n", " "))
    b.close()

    # a phone: the jars and the tour's task in view together, no sideways scroll
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/policy/"); ph.evaluate("localStorage.clear()"); ph.reload()
    ph.wait_for_selector("[data-bench][data-ready='true']")
    ph.click("#tour-next"); ph.wait_for_function("document.querySelector('#tour-title').textContent.includes('usual')", timeout=3000)
    ph.evaluate("document.querySelector('#tour-task').scrollIntoView({block:'center'})")
    ph.wait_for_timeout(400)  # let the pinned stage settle after the scroll (layout, not a result)
    vis = ph.evaluate("""() => ['[data-pg-jars]', '[data-rl-play]', '#tour-task'].map(s => {
        const r = document.querySelector(s).getBoundingClientRect();
        return s + ':' + (r.top >= 0 && r.bottom <= innerHeight ? 'in view' : `OUT (${Math.round(r.top)}..${Math.round(r.bottom)})`); })""")
    print("phone step 2, reading the task:", vis, "| stage height", ph.evaluate("Math.round(document.querySelector('.stage-col').getBoundingClientRect().height)"))
    ph.tap("[data-rl-play]")
    ph.wait_for_function("parseInt(document.querySelector('#t-dips').textContent) >= 3", timeout=5000)
    print("phone tap Play:", ph.inner_text("#t-dips"))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
