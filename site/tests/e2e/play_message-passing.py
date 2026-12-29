# tests/e2e/play_message-passing.py · play Toy 10.1 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: checks the verdict after a wrong try, a cut with a way around and a partial find)
# v0.2 · 24DEC2026 · Flame Johnson (graph builder; v0.2: the friendship switch moved under the map)
# Run: pnpm build, serve dist/ (python -m http.server 4431 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_message-passing.py 4431
# Lines to read: the tour titles; who has heard after round 1; when Pip hears; Pepper's sum; the
# shares inside Siggy's number; the spread after 30 rounds; a cut with a way around; all three jobs
# ("3 of 3"); free play; the keyboard on the map; a phone; and "errors: []".
# Every check waits for the page to answer (up to 3 seconds) instead of pausing a fixed time.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4431"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
NODE = '#mp-map [data-node="{}"]'
CAT = {"Siggy": 0, "Mochi": 1, "Pepper": 2, "Biscuit": 3, "Luna": 4, "Tofu": 5, "Nori": 6, "Olive": 7, "June": 8, "Waffle": 9, "Clove": 10, "Pip": 11}


def wait_text(pg, sel, want, timeout=3000):
    """Wait until the element's text contains `want`; return the text either way (the caller prints it)."""
    try:
        pg.wait_for_function("([s, w]) => (document.querySelector(s)?.textContent || '').includes(w)", arg=[sel, want], timeout=timeout)
    except Exception:
        pass
    return pg.inner_text(sel)


def press(pg, sel, times=1):
    for _ in range(times):
        before = pg.inner_text("#mp-round")
        pg.click(sel)
        pg.wait_for_function("(b) => document.querySelector('#mp-round').textContent !== b", arg=before, timeout=3000)


def status_has(pg, want, timeout=3000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds want; fail loud if not."""
    pg.wait_for_function("w => document.querySelector('#challenge-status').textContent.includes(w)", arg=want, timeout=timeout)
    return pg.inner_text("#challenge-status")


def cat(pg, name):
    pg.click(NODE.format(CAT[name]))


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/message-passing/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready='true']")

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            press(pg, "#mp-one")
            print("step 1 round 1:", pg.inner_text("#mp-read"), "| note:", wait_text(pg, "#tour-note", "After round 1"))
        if i == 1:
            print("step 2 tags on:", pg.is_visible('#mp-map [data-node="11"] .gn-badge'), "| Pip's tag:", pg.text_content('#mp-map [data-node="11"] .gn-badge'))
            press(pg, "#mp-one", 7)
            print("  after 7 rounds:", pg.inner_text("#mp-read"), "| note:", wait_text(pg, "#tour-note", "Pip heard"))
        if i == 2:
            press(pg, "#mp-one")
            print("step 3 Pepper's sum:", wait_text(pg, "#mp-sum", "4.60"), "| note:", pg.inner_text("#tour-note")[:80])
            cat(pg, "Pip")
            print("  tap Pip ->", wait_text(pg, "#mp-cat", "Pip"), "|", pg.inner_text("#mp-sum"))
        if i == 3:
            press(pg, "#mp-one", 3)
            print("step 4 reach:", pg.inner_text("#mp-reach"), "| note:", wait_text(pg, "#tour-note", "Pepper's 0.25"))
            print("  rings:", pg.locator("#mp-map .gn-node.is-ringed").count(), "| shares rows:", pg.locator("#mp-shares tr").count())
        if i == 4:
            press(pg, "#mp-ten", 3)
            print("step 5 round 30:", pg.inner_text("#mp-read"), "| note:", wait_text(pg, "#tour-note", "round 25"))
            print("  settle:", pg.inner_text("#mp-settle")[:90])
        if i == 5:
            pg.check("#editing")
            cat(pg, "Siggy"); cat(pg, "Pepper")
            print("step 6 cut:", wait_text(pg, "#mp-last-edit", "no longer friends"), "| changes:", pg.inner_text("#mp-changes"))
            press(pg, "#mp-ten")
            print("  after 10 rounds:", pg.inner_text("#mp-read"), "| note:", pg.inner_text("#tour-note")[:90])
            pg.click("#mp-reset-friends")
            print("  put back:", wait_text(pg, "#mp-changes", "as they were"))
        if i == 6:
            print("step 7 start:", pg.inner_text("#mp-job-count"), "| tracker shown:", pg.is_visible(".mp-tracker"), "|", status_has(pg, "Ready: news from Siggy"))
            # a wrong try: news from Mochi, run until everyone has heard
            cat(pg, "Mochi"); pg.click("#mp-start-here"); press(pg, "#mp-one", 3)
            print("  Mochi, round 3:", status_has(pg, "have heard after round 3. Press One round."))
            press(pg, "#mp-ten")
            print("  wrong:", status_has(pg, "Not yet: Mochi's news took 7 rounds"), "| stage line:", pg.inner_text(".stage-say"))
            assert "the best is 4" in pg.inner_text("#challenge-status")
            # fastest gossip: start the news at Tofu, four rounds
            cat(pg, "Tofu"); pg.click("#mp-start-here"); press(pg, "#mp-one", 4)
            print("  gossip from Tofu:", wait_text(pg, "#mp-job-count", "1 of 3"), "| say:", pg.inner_text("#tour-say")[:70])
            print("  partial:", status_has(pg, "\u2713 Fastest gossip! 1 of 3 done. Next:"))
            # matchmaker: news back at Siggy, then a new friendship Siggy-Waffle
            cat(pg, "Siggy"); pg.click("#mp-start-here")
            pg.check("#editing"); cat(pg, "Siggy"); cat(pg, "Waffle")
            print("  added:", wait_text(pg, "#mp-changes", "new"))
            press(pg, "#mp-one", 3)
            print("  matchmaker:", wait_text(pg, "#mp-job-count", "2 of 3"), "|", pg.inner_text("#mp-read"))
            # two camps: put things back, cut Luna-Tofu, opinions, 50 rounds
            pg.click("#mp-reset-friends")
            # a cut with a way around doesn't split anyone, and it says so
            cat(pg, "Siggy"); cat(pg, "Pepper")
            print("  cut with a way around:", status_has(pg, "still a way around"))
            pg.click("#mp-reset-friends"); cat(pg, "Luna"); cat(pg, "Tofu")
            pg.check('input[name="mp-mode"][value="opinions"]')
            press(pg, "#mp-one")
            print("  two groups, settling:", status_has(pg, "still settling"))
            press(pg, "#mp-fifty")
            print("  camps:", wait_text(pg, "#mp-job-count", "3 of 3"), "| settle:", pg.inner_text("#mp-settle")[:100])
            pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
            print("status:", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
            assert pg.is_visible("#win-banner")
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    print("free play:", pg.inner_text("#tour-title"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:message-passing')"))
    pg.uncheck("#editing")
    pg.focus(NODE.format(0)); pg.keyboard.press("ArrowRight"); pg.keyboard.press("Enter")
    print("keyboard: right from Siggy, Enter ->", wait_text(pg, "#mp-cat", "Pepper"), "| focused:", pg.evaluate("document.activeElement.getAttribute('aria-label')")[:60])
    pg.click("#mp-new-set")
    print("new opinions:", pg.inner_text("#mp-set"))
    pg.uncheck("#count-self")
    print("count itself off:", pg.inner_text("#mp-settle")[:70])
    print("words list:", pg.locator("#mp-words li").count(), "items; first:", pg.inner_text("#mp-words li:first-child"))
    print("guide:", pg.request.get(U + "/message-passing/agents.md").text()[:60].replace("\n", " "))
    b.close()

    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/message-passing/"); ph.evaluate("localStorage.clear()"); ph.reload()
    ph.wait_for_selector("[data-bench][data-ready='true']")
    ph.tap("#mp-one")
    ph.wait_for_function("document.querySelector('#mp-round').textContent === '1'", timeout=3000)
    ph.tap(NODE.format(CAT["Clove"]))
    ph.wait_for_function("document.querySelector('[data-node=\"10\"]').getAttribute('aria-pressed') === 'true'", timeout=3000)
    box = ph.locator(NODE.format(CAT["Clove"]) + " .gn-hit").bounding_box()
    print("phone: round", ph.inner_text("#mp-round"), "| tapped Clove:", ph.get_attribute(NODE.format(10), "aria-pressed"), "| tap target", round(box["width"]), "px",
          "| overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()

    # reduced motion: no dots run along the friendships, and the round still counts
    b = p.chromium.launch()
    rm = b.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce").new_page()
    rm.goto(U + "/message-passing/"); rm.evaluate("localStorage.clear()"); rm.reload()
    rm.wait_for_selector("[data-bench][data-ready='true']")
    rm.click("#mp-one")
    rm.wait_for_function("document.querySelector('#mp-round').textContent === '1'", timeout=3000)
    print("reduced motion: moving dots", rm.locator(".gn-msg").count(), "| round", rm.inner_text("#mp-round"), "|", rm.inner_text("#mp-read"))
    b.close()
    print("errors:", errs)
