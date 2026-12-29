# tests/e2e/play_bandits.py · play toy 11.1 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: checks the verdict after a run that isn't a find, a 200-kitten miss and a partial find)
# v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: the tour's new order, from the reviews)
# Run: pnpm build, serve dist/ (python -m http.server 4424 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_bandits.py 4424
# Lines to read: 20 dips by hand (missed treats hidden till the lids lift); the lids' true chances;
# greedy stuck on the heart jar (kitten 53) and Siggy's note; curious finding the moon jar; UCB1's
# printed scores; 200 kittens' table and note;
# the long summer's last-stretch costs; the three finds ("3 of 3"); a phone with the jars and the
# tour's task in view; "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4424"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def finish_run(pg):
    # fast-forward until all 100 dips are done (the play buttons disable themselves)
    if pg.is_enabled("[data-rl-fast]"):
        pg.click("[data-rl-fast]")
    pg.wait_for_function("document.querySelector('#t-dips').textContent.startsWith('100 of')", timeout=20000)
    pg.wait_for_timeout(80)


def status_has(pg, want, timeout=5000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds want; fail loud if not."""
    pg.wait_for_function("w => document.querySelector('#challenge-status').textContent.includes(w)", arg=want, timeout=timeout)
    return pg.inner_text("#challenge-status")


def run_kittens(pg, summer):
    pg.click(f'label:has(input[name="summer"][value="{summer}"])')
    pg.click("#run-kittens")
    pg.wait_for_function("!document.querySelector('#run-kittens').disabled && !document.querySelector('#kitten-table').hidden", timeout=60000)
    pg.wait_for_timeout(80)
    return " / ".join(pg.inner_text(f"#kitten-rows tr:nth-child({i})").replace("\t", " ") for i in (1, 2, 3))


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/bandits/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = [pg.inner_text("#tour-title")]
    for k in range(20):
        pg.click(f'[data-pick="{k % 4}"]'); pg.wait_for_timeout(20)
    print("step 1, 20 dips by hand:", pg.inner_text("#t-dips"), "| treats", pg.inner_text("#t-treats"), "| missed:", pg.inner_text("#t-missed"), "| guesses", [pg.inner_text(f'[data-jar="{j}"] [data-guess]') for j in range(4)])
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    pg.check("#lids"); pg.wait_for_timeout(60)
    print("step 2, lids lifted:", [pg.inner_text(f'[data-jar="{j}"] [data-true-label]') for j in range(4)], "| dips kept:", pg.inner_text("#t-dips"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    finish_run(pg)
    print("step 3, greedy kitten", pg.inner_text("#kitten-no"), ":", pg.inner_text("#status").split("\n")[0], "| note:", pg.inner_text("#tour-note"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    finish_run(pg)
    print("step 4, curious 0.25:", pg.inner_text("#tour-note"))
    setv(pg, "#eps", "0.10"); pg.click("#replay"); finish_run(pg)
    print("  dial 0.10, replay:", pg.inner_text("#tour-note"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    for _ in range(12):
        pg.click("[data-rl-step]"); pg.wait_for_timeout(15)
    print("step 5, UCB1 after 12 dips: stripes shown on", pg.evaluate("[...document.querySelectorAll('[data-doubt]')].filter(e => !e.hidden).length"), "jars | jar labels:", pg.get_attribute('[data-pick="2"]', "aria-label"), "| scores:", [pg.inner_text(f'[data-jar="{j}"] .rl-score') for j in range(4)])
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    print("step 6, 200 kittens, 1,000 dips:", run_kittens(pg, "short"))
    print("  note:", pg.inner_text("#tour-note"))
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    print("step 7, 200 kittens, 10,000 dips:", run_kittens(pg, "long"))
    print("  note:", pg.inner_text("#tour-note")[:200])
    pg.click("#tour-next"); pg.wait_for_timeout(80); titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))

    # the challenge, by hand
    print("step 8 starts:", pg.inner_text("#case-count"), "| kitten", pg.inner_text("#kitten-no"), "|", status_has(pg, "Greedy, kitten no. 1: press Play"))
    finish_run(pg)
    print("  kitten", pg.inner_text("#kitten-no"), "greedy (not stuck, so no tick):", pg.inner_text("#case-count"))
    print("  wrong:", status_has(pg, "Not stuck: kitten no. 1's favorite is the moon jar, the best one."), "| stage line:", pg.inner_text(".stage-say"))
    head = pg.inner_text("#status").split("\n")[0]
    print("  headline:", head)
    assert "A treat!" not in head and head.startswith("All 100 dips done. Favorite:"), "a finished run's headline is her favorite, not the last dip"
    tries = 0
    while pg.inner_text("#case-count").startswith("0") and tries < 15:
        pg.click("#next-kitten"); finish_run(pg); tries += 1
    print("  find 1 after", tries, "more kittens:", pg.inner_text("#case-count"), "| say:", pg.inner_text("#tour-say")[:110])
    print("  partial:", status_has(pg, "1 of 3 done. Next:"))
    assert pg.inner_text("#challenge-status").startswith("\u2713 Stuck: kitten no.")
    pg.click('label:has(input[name="rule"][value="epsilon"])')
    run_kittens(pg, "short")
    print("  200 kittens at the tour's 0.25:", status_has(pg, "missed on average at 0.25; goal under 40."))
    assert "Try a smaller dial." in pg.inner_text("#challenge-status")
    setv(pg, "#eps", "0.06")
    print("  dial moved:", status_has(pg, "The dial moved since that run"))
    run_kittens(pg, "short"); print("  find 2 (0.06, short):", pg.inner_text("#case-count"), "|", pg.inner_text("#kitten-progress"))
    setv(pg, "#eps", "0.03")
    run_kittens(pg, "long"); pg.wait_for_selector("#win-banner", state="visible", timeout=3000); print("  find 3 (0.03, long):", pg.inner_text("#case-count"), "|", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
    assert pg.is_visible("#win-banner")
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:bandits')"))
    pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("free play:", pg.inner_text("#tour-title"), "|", pg.inner_text("#tour-say")[:80])
    pg.click('label:has(input[name="rule"][value="you"])'); pg.focus('[data-pick="1"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(60)
    print("keyboard dip on the star jar:", pg.inner_text("#status").split("\n")[0])
    print("guide:", pg.request.get(U + "/bandits/agents.md").text()[:60].replace("\n", " "))
    b.close()

    # a phone: the jars and the tour's task in view together, no sideways scroll
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/bandits/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-next"); ph.wait_for_timeout(120); ph.click("#tour-next"); ph.wait_for_timeout(500)
    ph.evaluate("document.querySelector('#tour-task').scrollIntoView({block:'center'})"); ph.wait_for_timeout(300)
    vis = ph.evaluate("""() => ['[data-rl-jars]', '[data-rl-play]', '#tour-task'].map(s => {
        const r = document.querySelector(s).getBoundingClientRect();
        return s + ':' + (r.top >= 0 && r.bottom <= innerHeight ? 'in view' : `OUT (${Math.round(r.top)}..${Math.round(r.bottom)})`); })""")
    print("phone step 3, reading the task:", vis, "| stage height", ph.evaluate("Math.round(document.querySelector('.stage-col').getBoundingClientRect().height)"))
    ph.tap("[data-rl-play]"); ph.wait_for_timeout(900)
    print("phone tap Play:", ph.inner_text("#t-dips"))
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
