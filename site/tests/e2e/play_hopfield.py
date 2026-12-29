# tests/e2e/play_hopfield.py · play Toy 7.1 end to end in Chromium: spoil, remember, haunt, overfill.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: the verdict line: the tour's own cue doesn't count, a
#   cue too tidy says the rule it missed, a rebuild says ✓ and names the next part)
# v0.1 · 24DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4422 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_hopfield.py 4422
# It walks the tour, rubs out half of Siggy's face with the mouse and rebuilds it, hunts a ghost
# from static, overfills the shelf, checks the keyboard path and a phone with a finger, and exits
# non-zero on any failed check or page error.
# Philosophical: a memory toy has to be playable by hand, not just by test. This script spoils
# pictures the way a learner would, with a pointer, and checks the memory still finds them.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4422"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def cell(box, c, r):
    return box["x"] + (c + 0.5) / 10 * box["width"], box["y"] + (r + 0.5) / 10 * box["height"]

def rub_left_half(pg):
    pg.check('input[name="tool"][value="eraser"]', force=True)
    box = pg.locator("#cue").bounding_box()
    for r in range(10):
        pg.mouse.move(*cell(box, 0, r)); pg.mouse.down()
        pg.mouse.move(*cell(box, 4.2, r), steps=6); pg.mouse.up()
    pg.wait_for_timeout(100)

def says(pg, sel, *bits, timeout=6000):
    # poll, don't sleep: the verdict lands when the recall finishes
    try:
        pg.wait_for_function("([s, b]) => { const e = document.querySelector(s); return e && b.every((x) => e.textContent.includes(x)); }", arg=[sel, list(bits)], timeout=timeout)
        return True
    except Exception: return False

def remember(pg):
    pg.click("#remember")
    pg.wait_for_function("() => !document.querySelector('#remember').disabled", timeout=15000)
    pg.wait_for_timeout(100)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/hopfield/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("tour")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 7 and pg.is_hidden("#tour-next"), "seven steps, then free play")

    pg.click("#reset"); pg.wait_for_timeout(150)
    check(pg.is_hidden('[data-group="shelf"]') and pg.is_hidden('[data-group="votes"]'), "step 1 shows only the two grids")
    check("toy mouse, unspoiled" in pg.inner_text("#status"), f"step 1 puts the mouse on the grid: {pg.inner_text('#status')}")
    pg.click("#smudge"); pg.click("#smudge"); pg.click("#smudge"); pg.wait_for_timeout(80)
    check("squares wrong" in pg.inner_text("#status"), f"smudging spoils the cue: {pg.inner_text('#status')}")
    remember(pg)
    check("She remembered the toy mouse" in pg.inner_text("#status"), f"step 1: she rebuilds the mouse: {pg.inner_text('#status')}")
    check(pg.inner_text("#goal-count") == "0 of 3", "a cue under 30 squares off earns no tick")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.is_visible('[data-group="votes"]'), "step 2 shows the votes map")
    pg.click("#step"); pg.wait_for_timeout(80)
    check(pg.inner_text("#status").startswith("Asking the square in row"), f"Step asks one square: {pg.inner_text('#status')}")
    check("They add up to" in pg.inner_text("#map-cap"), "the map's caption gives the sum of the votes")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    remember(pg)
    cap = pg.inner_text("#energy-cap-n")
    check("It never went up" in cap and "feather" in pg.inner_text("#status"), f"step 3: the energy only falls, and the feather comes back: {cap}")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    pg.check('input[name="map"][value="links"]', force=True)
    box = pg.locator("#mem").bounding_box()
    pg.mouse.click(*cell(box, 2, 4)); pg.wait_for_timeout(80)
    check("row 5, column 3" in pg.inner_text("#map-cap") and "no link to itself" in pg.inner_text("#map-cap"), f"tapping a square shows its links: {pg.inner_text('#map-cap')[:80]}")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.is_visible("#static"), "step 5 brings out Static")
    kinds = set()
    for _ in range(25):
        pg.click("#static"); remember(pg)
        st = pg.inner_text("#status")
        kinds.add("ghost" if st.startswith("A ghost") else "negative" if "inside out" in st else "memory" if "remembered" in st else "?")
        if pg.get_attribute('[data-item="ghost"]', "data-done") == "true": break
    check(pg.get_attribute('[data-item="ghost"]', "data-done") == "true", f"a ghost from static is ticked (saw {sorted(kinds)})")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.is_visible('[data-group="shelf"]'), "step 6 shows the shelf")
    check(pg.inner_text('[data-holds="siggy"]').startswith("holds still"), "the stored pictures hold still")
    pg.check('[data-store="fish"]'); pg.check('[data-store="heart"]'); pg.wait_for_timeout(100)
    check("won't hold still" in pg.inner_text('[data-holds="heart"]'), "add the fish and the heart: the heart won't hold still")
    check(pg.get_attribute('[data-item="overfilled"]', "data-done") == "true", "overfilling is ticked")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.inner_text("#tour-title") == "Your turn", "the challenge step")
    pg.click('[data-cue="siggy"]'); pg.wait_for_timeout(80)
    rub_left_half(pg)
    st = pg.inner_text("#status")
    import re
    wrong = int(re.search(r"with (\d+) squares wrong", st).group(1)) if "squares wrong" in st else 0
    check(wrong >= 30, f"rubbing out the left half of her face leaves at least 30 squares wrong: {st}")
    remember(pg)
    check("She remembered Siggy's face" in pg.inner_text("#status"), f"she rebuilds her face: {pg.inner_text('#status')}")
    check(pg.inner_text("#goal-count") == "3 of 3" and "All three" in pg.inner_text("#challenge-status"), f"all three found: {pg.inner_text('#goal-count')}")
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps at the find")

    print("verdicts, from a fresh start on Your turn")
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.locator("[data-dot]").last.click(); pg.wait_for_timeout(150)
    remember(pg)
    check(says(pg, ".stage-say", "the tour's own cue, so it doesn't count"), f"the preset cue doesn't count, and says so: {pg.inner_text('#challenge-status')}")
    pg.click("#smudge"); pg.click("#smudge"); pg.wait_for_timeout(80)
    remember(pg)
    check(says(pg, ".stage-say", "Not yet: your cue had", "a rebuild needs 30", "0 of 3 found"), f"wrong: {pg.inner_text('#challenge-status')}")
    check("the challenge needs 30" in pg.inner_text("#status") and pg.get_attribute("[data-bench]", "data-short") == "true", f"the status keeps the rule, and isn't green: {pg.inner_text('#status')}")
    pg.click('[data-cue="siggy"]'); pg.wait_for_timeout(80)
    rub_left_half(pg)
    remember(pg)
    check(says(pg, ".stage-say", "\u2713 Rebuilt from a badly smudged cue!", "1 of 3 found", "Next: catch her settling on a ghost"), f"partial: {pg.inner_text('#challenge-status')}")
    pg.check('[data-store="fish"]'); pg.wait_for_timeout(100)
    check(says(pg, "#challenge-status", "Not yet: all 4 stored pictures still hold still") or says(pg, "#challenge-status", "\u2713 Overfilled!"), f"a shelf change gets an answer: {pg.inner_text('#challenge-status')}")
    pg.uncheck('[data-store="fish"]'); pg.wait_for_timeout(100)

    print("all at once")
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    pg.check('[data-store="fish"]'); pg.uncheck('[data-store="fish"]'); pg.uncheck('[data-store="heart"]')
    pg.check('input[name="order"][value="all"]', force=True)
    pg.click("#static"); remember(pg)
    check("all-at-once steps" in pg.inner_text("#energy-cap-n"), f"all at once counts steps: {pg.inner_text('#energy-cap-n')}")
    pg.check('input[name="order"][value="one"]', force=True)

    print("keyboard")
    pg.click("#clear"); pg.focus("#cue")
    pg.keyboard.press("Space")
    for _ in range(3): pg.keyboard.press("ArrowRight")
    pg.keyboard.press("Space"); pg.wait_for_timeout(100)
    check("ready" in pg.inner_text("#status").lower(), f"a keyboard stroke makes a cue: {pg.inner_text('#status')}")
    pg.focus("#mem"); pg.keyboard.press("ArrowDown"); pg.wait_for_timeout(80)
    check("row 6" in pg.inner_text("#map-cap"), f"arrow keys move the votes map's square: {pg.inner_text('#map-cap')[:40]}")

    print("instructor view")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/hopfield/agents.md")
    md = pg.inner_text("body")
    check("Siggy Remembers" in md and "export function store" in md and "ghost" in md, "agents.md has the goal, the code and the ghosts")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone, finger")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/hopfield/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    y0 = ph.evaluate("window.scrollY")
    check(ph.eval_on_selector("#cue", "el => getComputedStyle(el).touchAction") == "none", "the cue grid has touch-action: none")
    cdp = ctx.new_cdp_session(ph)
    box = ph.locator("#cue").bounding_box()
    for r in range(0, 10):
        a, z = cell(box, 0, r), cell(box, 4.2, r)
        cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": a[0], "y": a[1]}]})
        for k in range(1, 7):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": a[0] + (z[0] - a[0]) * k / 6, "y": a[1]}]})
        cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    ph.wait_for_timeout(200)
    check(ph.evaluate("window.scrollY") == y0, f"rubbing out with a finger doesn't scroll the page ({y0} -> {ph.evaluate('window.scrollY')})")
    check("squares wrong" in ph.inner_text("#status"), f"a finger rubs out the mouse: {ph.inner_text('#status')}")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    check(ph.eval_on_selector(".stage-col", "e => e.getBoundingClientRect().height") < 844 * 0.5, "the pinned grids take under half the phone's height")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
