# tests/e2e/play_self-attention.py · play Toy 12.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the verdict after a wrong try, a near miss and a partial find)
# v0.1 · 24DEC2026 · Flame Johnson (attention builder)
# Run: pnpm build, serve dist/ (python -m http.server 4425 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_self-attention.py 4425
# Lines to read: the tour titles; "chased"'s row before and after a flip (same numbers, new order);
# each word looking at itself once places are on; the √d box at 512 with and without dividing; a
# look-back head failing without places; all three jobs ("3 of 3"); a phone; and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4425"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def row(pg, grid="#sa-grid1", r=None):
    sel = f"{grid} tbody tr" + (f'[data-row="{r}"]' if r is not None else '[data-picked="true"]')
    return pg.inner_text(sel).replace("\t", " ").replace("\n", " ")


def status_has(pg, text, timeout=5000):
    """Poll #challenge-status (the sentence the stage's challenge line mirrors) until it holds text."""
    pg.wait_for_function("t => document.querySelector('#challenge-status').textContent.includes(t)", arg=text, timeout=timeout)
    return pg.inner_text("#challenge-status")


def head(pg, k, meaning, place, turn):
    setv(pg, f"#h{k}-meaning", meaning); setv(pg, f"#h{k}-place", place); setv(pg, f"#h{k}-turn", turn)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/self-attention/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)

    titles = []
    for i in range(6):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            print("step 1 chased row:", row(pg), "| picked:", pg.inner_text("#sa-row-name"), "| note:", pg.inner_text("#tour-note"))
            pg.click("#sa-sentence [data-word-i='0']"); pg.wait_for_timeout(50)
            print("  tap Siggy ->", pg.inner_text("#sa-row-name"), "|", pg.inner_text("#sa-qkv").replace("\n", " ")[:90])
        if i == 1:
            setv(pg, "#h1-meaning", -1)
            print("step 2 meaning -1, chased row:", row(pg))
        if i == 3:
            before = row(pg)
            pg.check('input[name="sentence"][value="b"]'); pg.wait_for_timeout(60)
            print("step 4 chased, a:", before, "| b:", row(pg), "| note:", pg.inner_text("#tour-note"))
        if i == 4:
            print("step 5 before places: place row inactive:", pg.get_attribute('[data-needs-places]', "data-inactive"), "| note shown:", pg.is_visible("#places-note"))
            pg.check("#places"); head(pg, 1, 0, 4, 0)
            print("  places on, own place:", [row(pg, r=r) for r in range(4)], "| clocks:", pg.locator(".sa-clock").count())
            setv(pg, "#h1-turn", -1); print("  turn back one tick:", [row(pg, r=r) for r in range(4)])
            setv(pg, "#h1-turn", 0); pg.check('input[name="sentence"][value="b"]'); pg.wait_for_timeout(40)
            print("  flipped, chased:", row(pg), "| note:", pg.inner_text("#tour-note")[:60])
        if i == 2:
            setv(pg, "#sq-dim", 4)
            print("step 3 d=512 raw: top", pg.inner_text("#sq-top"), "| slope", pg.inner_text("#sq-slope"), "| rms", pg.inner_text("#sq-rms"), "vs", pg.inner_text("#sq-root"))
            pg.check("#sq-scaled"); pg.wait_for_timeout(40)
            print("  divided: top", pg.inner_text("#sq-top"), "| slope", pg.inner_text("#sq-slope"), "| rms", pg.inner_text("#sq-rms"))
            pg.click("#sq-new"); pg.wait_for_timeout(40); print("  new draw no.", pg.inner_text("#sq-draw-no"), "top", pg.inner_text("#sq-top"))
        if i == 5:
            print("step 6 start:", pg.inner_text("#sa-job-count"), "| head 2 shown:", pg.is_visible("#sa-grid2"))
            head(pg, 1, 0, 6, -1)
            print("  look back without places:", pg.inner_text("#sa-job-count"))
            print("  wrong (places off):", status_has(pg, "Not yet: places are off"), "| stage line:", pg.inner_text(".stage-say"))
            pg.check("#places"); pg.wait_for_timeout(40)
            print("  with places:", pg.inner_text("#sa-job-count"), "| say:", pg.inner_text("#tour-say")[:60])
            print("  partial:", status_has(pg, "1 of 3 done. Next: a head that looks one word ahead."))
            head(pg, 2, 0, 2, 1)
            print("  near miss:", status_has(pg, "Not yet: head 2,"))
            assert "needs 0.50. Try more Place." in pg.inner_text("#challenge-status")
            assert "A look-back head" not in pg.inner_text("#tour-say"), "a find's words don't stay up through the next try"
            head(pg, 2, 0, 6, 1)
            print("  head 2 ahead:", pg.inner_text("#sa-job-count"), "| say:", pg.inner_text("#tour-say")[:60])
            print("  head 1 rows:", [row(pg, r=r) for r in range(4)])
            pg.wait_for_selector("#win-banner", state="visible", timeout=3000)  # it shows a beat after the last find
            print("status:", pg.inner_text("#challenge-status"), "| banner:", pg.is_visible("#win-banner"))
            assert pg.is_visible("#win-banner")
        pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    print("free play:", pg.inner_text("#tour-title"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:self-attention')"))
    pg.focus("#h1-turn"); pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(40)
    print("keyboard on turn:", pg.inner_text('[data-out="h1-turn"]'))
    pg.click("#sa-grid1 tbody tr[data-row='3']"); pg.wait_for_timeout(40)
    print("tap a grid row ->", pg.inner_text("#sa-row-name"))
    print("guide:", pg.request.get(U + "/self-attention/agents.md").text()[:60].replace("\n", " "))
    b.close()

    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page()
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/self-attention/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(300)
    ph.tap("#sa-sentence [data-word-i='3']"); ph.wait_for_timeout(60)
    print("phone tap mouse ->", ph.inner_text("#sa-row-name"), "| overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    b.close()
    print("errors:", errs)
