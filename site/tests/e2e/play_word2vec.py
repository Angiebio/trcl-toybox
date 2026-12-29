# tests/e2e/play_word2vec.py · play Toy 3.5 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the verdict line after a wrong try, a partial one and mixed company)
# v0.1 · 24DEC2026 · Flame Johnson (attention builder)
# Run: pnpm build, serve dist/ (python -m http.server 4425 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_word2vec.py 4425
# Lines to read: the tour titles; "21 of 21" after Play in step 1; salmon's company; a nudge's
# scores; ate's cosines by group; a new random start; blorp landing in all three groups ("3 of
# 3"); keyboard on the word picker; a phone with no overflow; and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4425"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def status_has(pg, text, timeout=8000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds text."""
    pg.wait_for_function("t => document.querySelector('#challenge-status').textContent.includes(t)", arg=text, timeout=timeout)
    return pg.inner_text("#challenge-status")


def train(pg, wait=200):
    """Press Play and wait for the 200-pass run to finish (it ends by putting the label back)."""
    before = int(pg.inner_text("#st-pass"))
    pg.click("#train")
    pg.wait_for_function(f"Number(document.querySelector('#st-pass').textContent) >= {before + 200} && !document.querySelector('#train').textContent.includes('Pause')", timeout=30000)
    pg.wait_for_timeout(wait)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/word2vec/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    titles = []
    for i in range(6):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            print("step 1 start: pass", pg.inner_text("#st-pass"), "| own group:", pg.inner_text("#st-same"))
            train(pg)
            print("  after Play: pass", pg.inner_text("#st-pass"), "| own group:", pg.inner_text("#st-same"))
        if i == 1:
            print("step 2:", pg.input_value("#pick"), "|", pg.inner_text("#word-company"))
            pg.select_option("#pick", label="tuna"); pg.wait_for_timeout(80)
            print("  tuna:", pg.inner_text("#word-company"), "| lit lines:", pg.locator('[data-line][data-lit="true"]').count())
        if i == 2:
            for _ in range(3):
                pg.click("#one-nudge"); pg.wait_for_timeout(60)
            print("step 3 nudge:", pg.inner_text("#nudge-body").replace("\n", " ")[:160], "| note:", pg.inner_text("#tour-note"))
            print("  move:", pg.inner_text("#nudge-move"))
        if i == 3:
            print("step 4 ate:", pg.inner_text("#word-near").replace("\n", " "), "|", pg.inner_text("#word-nearest"))
        if i == 4:
            pg.click("#new-start"); pg.wait_for_timeout(80)
            train(pg)
            print("step 5 new start no.", pg.inner_text("#st-seed"), "| own group:", pg.inner_text("#st-same"))
        if i == 5:
            print("step 6 tracker:", pg.inner_text("#job-count"), "| blorp:", pg.inner_text("#blorp-near"))
            # a wrong first try: Play with no lines. The verdict says why nothing happened.
            print("  wrong (no lines):", status_has(pg, "Not yet: blorp has no lines"))
            train(pg)
            print("  after Play, no lines:", status_has(pg, "Not yet: blorp has no lines"), "| stage line:", pg.inner_text(".stage-say"))
            assert pg.inner_text("#job-count") == "0 of 3"
            # lines added but not trained: no credit yet, and it says to press Play
            pg.click('[data-add="ate"]'); pg.wait_for_timeout(60)
            print("  one meal line, untrained:", status_has(pg, "Press Play to see where it lands"))
            pg.click("#blorp-clear"); pg.wait_for_timeout(60)
            for adds, clear in ((["ate", "licked"], False), (["chased", "batted"], True), (["napped", "slept"], True)):
                if clear:
                    pg.click("#blorp-clear"); pg.wait_for_timeout(60)
                for a in adds:
                    pg.click(f'[data-add="{a}"]'); pg.wait_for_timeout(60)
                train(pg)
                print(f"  lines {adds}: {pg.inner_text('#blorp-near')} | {pg.inner_text('#job-count')} | say: {pg.inner_text('#tour-say')[:70]}")
                if adds[0] == "ate":
                    # a partial: one group done, and the line names what's next
                    print("  partial:", status_has(pg, "1 of 3 done. Next:"))
                    assert "\u2713 Among the meals!" in pg.inner_text("#challenge-status")
                    # mixed company (the audit's case): it doesn't count, and it says so
                    pg.click("#blorp-clear"); pg.click('[data-add="chased"]'); pg.click('[data-add="napped"]'); pg.wait_for_timeout(60)
                    train(pg)
                    print("  mixed company:", status_has(pg, "Mixed company"), "|", pg.inner_text("#job-count"))
                    assert pg.inner_text("#job-count") == "1 of 3", "mixed company ticks nothing"
            pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
            print("status:", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
            assert pg.is_visible("#win-banner") and "All three" in pg.inner_text("#win-banner")
            print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:word2vec')"))
        pg.click("#tour-next"); pg.wait_for_timeout(120)
    print("tour:", " | ".join(titles))
    print("free play:", pg.inner_text("#tour-title"), "| tracker still:", pg.inner_text("#job-count"))

    # keyboard on the word picker, and a tap on the map
    pg.focus("#pick"); pg.keyboard.press("ArrowDown"); pg.wait_for_timeout(80)
    print("keyboard picker ->", pg.input_value("#pick"), "|", pg.inner_text("#word-company")[:60])
    pg.eval_on_selector('#wmap .pt[data-word="9"]', "el => el.dispatchEvent(new MouseEvent('click', {bubbles: true}))"); pg.wait_for_timeout(80)
    print("tap on the map ->", pg.input_value("#pick"))
    print("guide:", pg.request.get(U + "/word2vec/agents.md").text()[:60].replace("\n", " "))
    b.close()

    # a phone
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/word2vec/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.tap("#train"); ph.wait_for_timeout(5000)
    print("phone after Play:", ph.inner_text("#st-same"), "| overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
