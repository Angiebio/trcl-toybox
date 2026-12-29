# tests/e2e/play_graph-conv.py · play Toy 10.2 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: checks the verdict after a wrong try, a wrong rule and a partial find)
# v0.2 · 24DEC2026 · Flame Johnson (graph builder; v0.2: step 5 starts on member 32)
# Run: pnpm build, serve dist/ (python -m http.server 4431 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_graph-conv.py 4431
# Lines to read: the tour titles; round 1's ties and round 2's one miss; the real clubs view; the
# lopsided pair under adding up (20) and averaging (21); member 12's weights three ways; over-
# smoothing at round 80 (16); all three jobs ("3 of 3"); free play; the keyboard; a phone; "errors: []".
# Every check waits for the page to answer (up to 3 seconds) instead of pausing a fixed time.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4431"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
NODE = '#gc-map [data-node="{}"]'


def wait_text(pg, sel, want, timeout=3000):
    try:
        pg.wait_for_function("([s, w]) => (document.querySelector(s)?.textContent || '').includes(w)", arg=[sel, want], timeout=timeout)
    except Exception:
        pass
    return pg.inner_text(sel)


def status_has(pg, want, timeout=3000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds want; fail loud if not."""
    pg.wait_for_function("w => document.querySelector('#challenge-status').textContent.includes(w)", arg=want, timeout=timeout)
    return pg.inner_text("#challenge-status")


def press(pg, sel, times=1):
    for _ in range(times):
        before = pg.inner_text("#gc-round")
        pg.click(sel)
        pg.wait_for_function("(b) => document.querySelector('#gc-round').textContent !== b", arg=before, timeout=3000)


def pick(pg, sel, member):
    pg.select_option(sel, str(member - 1))


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/graph-conv/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready='true']")

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            press(pg, "#gc-one")
            print("step 1 round 1:", pg.inner_text("#gc-read"), "| note:", wait_text(pg, "#tour-note", "tie"))
        if i == 1:
            press(pg, "#gc-one", 2)
            print("step 2 round 2:", pg.inner_text("#gc-read"), "| wrong:", pg.inner_text("#gc-wrong"), "| ✗ tags:", pg.locator("#gc-map .gn-badge").filter(has_text="\u2717").count())
            pg.check('input[name="gc-view"][value="real"]')
            print("  real clubs: purple", pg.locator("#gc-map .gn-tint.side-a").count(), "orange", pg.locator("#gc-map .gn-tint.side-b").count())
            pg.check('input[name="gc-view"][value="guess"]')
        if i == 2:
            press(pg, "#gc-one", 2)
            print("step 3 add up, 1 & 25, round 2:", pg.inner_text("#gc-read"))
            press(pg, "#gc-one", 3)
            print("  round 5:", pg.inner_text("#gc-read"), "|", pg.inner_text("#gc-big"))
        if i == 3:
            press(pg, "#gc-one", 3)
            print("step 4 average, round 3:", pg.inner_text("#gc-read"), "| note:", pg.inner_text("#tour-note")[:60])
            pg.eval_on_selector("#gc-self", "(el)=>{el.value='0.3';el.dispatchEvent(new Event('input',{bubbles:true}))}")
            print("  own weight 0.3:", wait_text(pg, '[data-out="gc-self"]', "0.3"), "|", pg.inner_text("#gc-read"))
        if i == 4:
            print("step 5 member 32 (GCN), 1 and 26:", pg.inner_text("#gc-who"), "| note:", wait_text(pg, "#tour-note", "0.189"))
            press(pg, "#gc-one")
            print("  round 1:", wait_text(pg, "#tour-note", "round 1"))
            pg.check('input[name="gc-how"][value="mean"]')
            print("  average:", wait_text(pg, "#tour-note", "average"))
            pg.check('input[name="gc-how"][value="gcn"]')
            pg.click(NODE.format(11))
            print("step 5 member 12 (GCN):", wait_text(pg, "#gc-who", "member 12"), "| note:", wait_text(pg, "#tour-note", "0.171"))
            pg.check('input[name="gc-how"][value="sum"]')
            print("  add up:", wait_text(pg, "#tour-note", "1.000"))
            pg.check('input[name="gc-how"][value="gcn"]')
            print("  own weight dial off in GCN:", pg.is_disabled("#gc-self"), "| label:", pg.inner_text("#gc-friend-label"))
        if i == 5:
            press(pg, "#gc-ten", 8)
            print("step 6 average, round 80:", pg.inner_text("#gc-read"), "| note:", pg.inner_text("#tour-note"))
        if i == 6:
            print("step 7 start:", pg.inner_text("#gc-job-count"))
            # a wrong earshot try: members 2 and 10 leave some out at round 2, and it names them
            pick(pg, "#gc-hi", 2); pick(pg, "#gc-off", 10)
            press(pg, "#gc-one", 2)
            print("  wrong (2 and 10, round 2):", status_has(pg, "haven't heard by round 2. Try a nearer clue."), "| stage line:", pg.inner_text(".stage-say"))
            pg.click("#gc-restart")
            pick(pg, "#gc-hi", 5); pick(pg, "#gc-off", 24)
            press(pg, "#gc-one", 2)
            print("  earshot (5 and 24, round 2):", wait_text(pg, "#gc-job-count", "1 of 3"), "|", pg.inner_text("#gc-read"))
            print("  partial:", status_has(pg, "\u2713 Within earshot! 1 of 3 done. Next:"))
            pick(pg, "#gc-hi", 1); pick(pg, "#gc-off", 25)
            print("  quiet under adding up:", status_has(pg, "Try the rule that turns popular voices down."))
            pg.check('input[name="gc-how"][value="gcn"]')
            pg.click("#gc-restart"); press(pg, "#gc-one", 4)
            print("  quiet (1 and 25, GCN, round 4):", wait_text(pg, "#gc-job-count", "2 of 3"), "|", pg.inner_text("#gc-read"))
            pick(pg, "#gc-hi", 4); pick(pg, "#gc-off", 24); pg.check('input[name="gc-how"][value="sum"]')
            pg.click("#gc-restart"); press(pg, "#gc-one", 4)
            print("  perfect (4 and 24, add up, round 4):", wait_text(pg, "#gc-job-count", "3 of 3"), "|", pg.inner_text("#gc-read"))
            pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
            print("status:", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
            assert pg.is_visible("#win-banner")
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    print("free play:", pg.inner_text("#tour-title"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:graph-conv')"))
    pg.focus(NODE.format(0)); pg.keyboard.press("ArrowUp"); pg.keyboard.press("Enter")
    print("keyboard: up from Mr. Hi, Enter ->", pg.inner_text("#gc-who"), "| focused:", pg.evaluate("document.activeElement.getAttribute('aria-label')")[:70])
    pg.click("#gc-reveal-this")
    print("reveal picked:", pg.input_value("#gc-hi"), pg.input_value("#gc-off"), "|", pg.inner_text("#gc-read"))
    print("guide:", pg.request.get(U + "/graph-conv/agents.md").text()[:60].replace("\n", " "))
    b.close()

    b = p.chromium.launch()
    ph = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2).new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/graph-conv/"); ph.evaluate("localStorage.clear()"); ph.reload()
    ph.wait_for_selector("[data-bench][data-ready='true']")
    ph.tap("#gc-one")
    ph.wait_for_function("document.querySelector('#gc-round').textContent === '1'", timeout=3000)
    ph.tap(NODE.format(16))
    ph.wait_for_function("document.querySelector('#gc-map [data-node=\"16\"]').getAttribute('aria-pressed') === 'true'", timeout=3000)
    box = ph.locator(NODE.format(16) + " .gn-hit").bounding_box()
    print("phone: round", ph.inner_text("#gc-round"), "|", ph.inner_text("#gc-read"), "| tapped member 17:", ph.get_attribute(NODE.format(16), "aria-pressed"),
          "| tap target", round(box["width"]), "px | overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
