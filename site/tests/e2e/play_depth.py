# tests/e2e/play_depth.py · play Toy 4.1, "Why Go Deep?", end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
#   v0.2: GPT's and Gemini's reviews (reviews/depth-v1/): the wide layer's first-neuron rule said plainly; one neuron at 0 plus one per corner; a later neuron bends its input once but switches many times across the strip; repetition makes this zigzag cheap, not the only way depth helps; jiggle counts aren't likenesses; mode-scoped controls.
# Run: pnpm build, serve dist/ (python -m http.server 4433 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_depth.py 4433
# It walks every tour step (folding, the paper step, the wide layer, the bill, the jiggle), solves
# all three "Your turn" rows by hand, checks free play and the keyboard, then plays on a phone with
# taps. It waits for results by polling the page, never for a fixed pause. Lines to read: the tour
# titles, the counts after each fold, "Copied", "3 of 3", the phone's pinned stage, "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4433"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []


def check(cond, what):
    print(("  ok  " if cond else "  FAIL ") + what)
    if not cond:
        fails.append(what)


def wait_text(pg, sel, want, timeout=4000):
    """Poll until the element's text contains `want` (a fold animates for about a second)."""
    try:
        pg.wait_for_function("([s, w]) => (document.querySelector(s)?.textContent || '').includes(w)", arg=[sel, want], timeout=timeout)
        return True
    except Exception:
        return False


def counts(pg):
    return {k: pg.inner_text(f"#r-{k}") for k in ("neurons", "pieces", "corners", "teeth")}


def fold(pg, times=1):
    for _ in range(times):
        before = int(pg.inner_text("#folds-out"))
        pg.click("#fold")
        pg.wait_for_function("(b) => Number(document.querySelector('#folds-out').textContent) === b + 1 && !document.querySelector('#fold').disabled || Number(document.querySelector('#folds-out').textContent) === 10", arg=before, timeout=4000)


def unfold(pg, times=1):
    for _ in range(times):
        before = int(pg.inner_text("#folds-out"))
        pg.click("#unfold")
        pg.wait_for_function("(b) => Number(document.querySelector('#folds-out').textContent) === b - 1", arg=before, timeout=4000)


def pegs(pg, on):
    """Set the pegs to exactly `on` (indexes) by tapping the ones that differ."""
    for j in range(8):
        pressed = pg.get_attribute(f"[data-peg='{j}']", "aria-pressed") == "true"
        if pressed != (j in on):
            pg.click(f"[data-peg='{j}']")
            pg.wait_for_function("([j, v]) => document.querySelector(`[data-peg='${j}']`).getAttribute('aria-pressed') === v", arg=[j, "true" if j in on else "false"], timeout=2000)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/depth/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready=true]")

    print("goal:", pg.inner_text(".goal-line"))
    titles = []
    # step 1: a straight line, then one fold
    titles.append(pg.inner_text("#tour-title"))
    check(counts(pg) == {"neurons": "0", "pieces": "1", "corners": "0", "teeth": "0"}, f"step 1 starts as one straight piece: {counts(pg)}")
    fold(pg)
    check(counts(pg) == {"neurons": "2", "pieces": "2", "corners": "1", "teeth": "1"}, f"one fold is a tent: {counts(pg)}")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "Two neurons")
    # step 2: fold again (animated), counts double
    titles.append(pg.inner_text("#tour-title"))
    fold(pg)
    check(counts(pg)["pieces"] == "4" and counts(pg)["teeth"] == "2", f"two folds: {counts(pg)}")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "doubles")
    # step 3: fold to 16 teeth
    titles.append(pg.inner_text("#tour-title"))
    fold(pg, 3)
    c = counts(pg)
    check(c["teeth"] == "16" and c["neurons"] == "10", f"16 teeth for 10 neurons: {c}")
    check(wait_text(pg, "#tour-say", "Sixteen teeth"), "Siggy notices the 16 teeth: " + pg.inner_text("#tour-say")[:60])
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "Real paper")
    # step 4: unfold to 3, 7 creases
    titles.append(pg.inner_text("#tour-title"))
    unfold(pg, 2)
    check(counts(pg)["corners"] == "7", f"three folds: 7 corners: {counts(pg)}")
    check("7, one at every corner" in pg.inner_text("#r-verdict"), "the strip's crease count: " + pg.inner_text("#r-verdict"))
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "spread out")
    # step 5: the wide layer, copy the tent
    titles.append(pg.inner_text("#tour-title"))
    check(pg.is_visible("#pegs") and pg.get_attribute("[data-bench]", "data-view") == "wide", "the pegs appear in wide mode")
    pegs(pg, [4])
    check("flat start" in pg.inner_text("#tour-say"), "a peg at 4/8 alone: flat start: " + pg.inner_text("#tour-say")[:50])
    pegs(pg, [0])
    check("One neuron bends once" in pg.inner_text("#tour-say"), "a peg at 0 alone can't climb: " + pg.inner_text("#tour-say")[:50])
    pegs(pg, [0, 4])
    check(pg.inner_text("#r-verdict").startswith("Copied, with 2"), "pegs 0 and 4/8 copy the tent: " + pg.inner_text("#r-verdict"))
    pegs(pg, [0, 2, 4])
    check("1 bend nothing" in pg.inner_text("#r-verdict"), "a spare neuron bends nothing: " + pg.inner_text("#r-verdict"))
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "bill")
    # step 6: the bill, fold to 10
    titles.append(pg.inner_text("#tour-title"))
    check(pg.get_attribute("[data-bench]", "data-view") == "deep" and pg.inner_text("#folds-out") == "3", "the bill step starts stacked at 3 folds")
    fold(pg, 7)
    check(counts(pg)["pieces"] == "1,024" and counts(pg)["neurons"] == "20", f"ten folds: {counts(pg)}")
    check(pg.get_attribute("[data-bill-row='10']", "data-here") == "true", "the bill marks the 10-fold row")
    check(pg.is_disabled("#fold"), "Fold stops at 10")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "free")
    # step 7: the jiggle
    titles.append(pg.inner_text("#tour-title"))
    check(counts(pg)["pieces"] == "35" and pg.inner_text("#jiggle-no") == "jiggle no. 1", f"jiggle no. 1 at 6 folds leaves 35: {counts(pg)}")
    pg.click("#rejiggle"); wait_text(pg, "#jiggle-no", "no. 2")
    print("  jiggle no. 2:", counts(pg)["pieces"], "pieces |", pg.inner_text("#tour-say")[:60])
    pg.click("#rejiggle"); pg.click("#rejiggle"); wait_text(pg, "#jiggle-no", "no. 4")
    check(counts(pg)["pieces"] == "1", f"jiggle no. 4 leaves one straight piece: {counts(pg)}")
    check("quiet" in pg.inner_text("#tour-say"), "Siggy says why: " + pg.inner_text("#tour-say")[:60])
    pg.uncheck("#jiggle"); wait_text(pg, "#r-pieces", "64")
    check(counts(pg)["pieces"] == "64", "jiggle off: back to 64")
    pg.click("#tour-next"); wait_text(pg, "#tour-title", "Your turn")
    # step 8: your turn
    titles.append(pg.inner_text("#tour-title"))
    print("tour:", " | ".join(titles))
    check(len(titles) == 8, "eight steps")
    check(pg.inner_text("#goal-count") == "0 of 3", "nothing ticked by the tour: " + pg.inner_text("#goal-count"))
    check(all(pg.get_attribute(f"[data-peg='{j}']", "aria-pressed") == "false" for j in range(8)), "the last step starts with every peg off")
    # 1. two teeth, a spare first, then lean
    pegs(pg, [7])  # the spare first, so the lean four never sit alone on the way
    pegs(pg, [0, 2, 4, 6, 7])
    check(pg.inner_text("#goal-count") == "0 of 3" and pg.inner_text("#r-verdict").startswith("Copied, with 5"), "copied with a spare: no tick yet")
    pegs(pg, [0, 2, 4, 6])
    check(wait_text(pg, "#goal-count", "1 of 3"), "two teeth, lean: ticked")
    # 2. four teeth: pick the target, then all eight pegs
    pg.check('input[name="target"][value="3"]', force=True)
    pegs(pg, list(range(8)))
    check(wait_text(pg, "#goal-count", "2 of 3"), "four teeth: ticked")
    # 3. the guess: a slip first, then right
    pg.fill("#guess", "4095"); pg.click("#guess-form button")
    check(wait_text(pg, "#guess-out", "So close"), "4,095 gets the starter nudge: " + pg.inner_text("#guess-out")[:50])
    pg.fill("#guess", "4,096"); pg.click("#guess-form button")
    check(wait_text(pg, "#goal-count", "3 of 3"), "the 12-fold prediction: ticked")
    print("status:", pg.inner_text("#challenge-status"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:depth')"))
    check(pg.get_attribute(".trow[data-row='guess']", "data-right") == "true", "the challenge rows tick too")

    # free play: everything shows
    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Free play")
    groups = pg.eval_on_selector_all("[data-group]", "els => els.filter(e => !e.hidden).map(e => e.dataset.group)")
    check(set(groups) == {"mode", "wide", "bill", "net"}, f"free play, wide mode: the wide layer's controls, not the fold's: {groups}")
    pg.check('input[name="mode"][value="deep"]', force=True)
    pg.wait_for_function("document.querySelector('[data-bench]').dataset.view === 'deep'", timeout=2000)
    groups = pg.eval_on_selector_all("[data-group]", "els => els.filter(e => !e.hidden).map(e => e.dataset.group)")
    check(set(groups) == {"mode", "fold", "jiggle", "bill", "net"}, f"free play, stacked: the fold and jiggle controls: {groups}")
    pg.check('input[name="mode"][value="wide"]', force=True)
    # keyboard: pegs are buttons
    pg.focus("[data-peg='5']"); pg.keyboard.press("Enter")
    check(pg.get_attribute("[data-peg='5']", "aria-pressed") == "false", "Enter on a peg switches it (5/8 off)")
    # a reload keeps the ticks
    pg.reload(); pg.wait_for_selector("[data-bench][data-ready=true]")
    check(pg.inner_text("#goal-count") == "3 of 3", "progress survives a reload")
    # the AI-helper guide
    r = pg.request.get(U + "/depth/agents.md")
    check(r.ok and "Why Go Deep?" in r.text() and "| 10 | 20 | 512 | 1,024 | 1,024 |" in r.text(), "agents.md serves with the bill")
    print("errors:", errs)
    check(not errs, "no page errors on desktop")

    # ---------- a phone ----------
    ph = b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
    perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/depth/"); ph.evaluate("localStorage.clear()"); ph.reload()
    ph.wait_for_selector("[data-bench][data-ready=true]")
    ph.tap("a.btn.orange[href='#play']")
    ph.tap("#fold")
    ph.wait_for_function("document.querySelector('#folds-out').textContent === '1' && !document.querySelector('#fold').disabled", timeout=4000)
    ph.tap("#fold")
    ph.wait_for_function("document.querySelector('#folds-out').textContent === '2' && !document.querySelector('#fold').disabled", timeout=4000)
    check(ph.inner_text("#r-pieces") == "4", "phone: two taps on Fold, four pieces")
    ph.evaluate("document.querySelectorAll('[data-dot]')[4].click()")
    wait_text(ph, "#tour-title", "spread out")
    ph.tap("[data-peg='0']"); ph.tap("[data-peg='4']")
    check(wait_text(ph, "#r-verdict", "Copied, with 2"), "phone: tapping pegs copies the tent")
    stage = ph.locator(".stage-col").bounding_box()
    check(stage["height"] < 844 * 0.5, f"phone: the pinned stage is under half the screen ({stage['height']:.0f}px)")
    ph.evaluate("window.scrollTo(0, document.querySelector('.controls').offsetTop)")
    ph.wait_for_function("document.querySelector('.stage-col').getBoundingClientRect().top <= 1", timeout=3000)
    check(ph.locator("#plot").bounding_box()["y"] < 60, "phone: the plot stays pinned while scrolling the controls")
    sw = ph.evaluate("document.documentElement.scrollWidth")
    check(sw <= 390, f"phone: no sideways scroll ({sw}px)")
    print("phone errors:", perrs)
    check(not perrs, "no page errors on the phone")
    b.close()

print("FAILED:" if fails else "ALL OK", fails if fails else "")
sys.exit(1 if fails else 0)
