# tests/e2e/play_digits.py · play Toy 1.9 end to end in Chromium, drawing digits the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 23DEC2026 · Flame Johnson (v0.2: the first move earns a tick; the pad's hint; sizing re-judges; no pinning mid-tour)
# Run: pnpm build, serve dist/ (python -m http.server 4404 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_digits.py [port or base-url]
# It draws with the mouse from tests/fixtures/digit-strokes.json, draws with a finger through
# Chrome's touch events (and checks the page didn't scroll), draws with the keyboard, walks the
# tour, solves the challenge, pins a mistake, and exits non-zero on any failed check or page error.
# Philosophical: a drawing toy is only as good as its worst input device. Mouse, finger and
# keyboard each get a turn, and the reader has to read all three.
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4404"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
STROKES = json.loads((Path(__file__).resolve().parents[1] / "fixtures" / "digit-strokes.json").read_text())["strokes"]
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def to_px(box, p):
    return box["x"] + p[0] / 32 * box["width"], box["y"] + p[1] / 32 * box["height"]

def draw(pg, key, k=1.0, dx=0, dy=0):
    box = pg.locator("#pad").bounding_box()
    for s in STROKES[key]:
        pts = [[16 + (x - 16) * k + dx, 16 + (y - 16) * k + dy] for x, y in s["pts"]]
        pg.mouse.move(*to_px(box, pts[0])); pg.mouse.down()
        for p in pts[1:]: pg.mouse.move(*to_px(box, p), steps=2)
        pg.mouse.up()
    pg.wait_for_timeout(120)

def guess(pg): return pg.inner_text("#guess").strip()

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/digits/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("tour")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 7 and pg.is_hidden("#tour-next"), "seven steps, then free play")

    pg.click("#reset"); pg.wait_for_timeout(150)
    check(pg.is_hidden('[data-group="eye"]') and pg.is_hidden('[data-group="shares"]'), "step 1 shows only the pad")
    check(pg.is_visible("#pad-hint") and pg.inner_text("#pad-hint").replace("\n", " ") == "Draw a 0 here", f"the pad says what to draw: {pg.inner_text('#pad-hint')!r}")
    check(pg.get_attribute('[data-pick="0"]', "aria-pressed") == "true", "step 1 picks 0, the goal's first digit")
    draw(pg, "0")
    check(guess(pg) == "0" and pg.is_hidden("#pad-hint"), f"step 1: a drawn 0 reads as {guess(pg)}, and the hint steps aside")
    check(pg.inner_text("#goal-count") == "1 of 10" and pg.inner_text("#guess-note").startswith("Tick!"), f"the first drawing earns the first tick: {pg.inner_text('#goal-count')}, {pg.inner_text('#guess-note')}")
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(pg.is_visible('[data-group="eye"]') and pg.is_visible(".dg-mini"), "step 2 shows what it sees")
    check(pg.inner_text("#guess") == "0", "step 2 keeps the drawing")
    check("tidied copy" in pg.inner_text("#eye-from"), f"Fig. 1 says the tidied copy is what's counted: {pg.inner_text('#eye-from')}")
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    check(guess(pg) == "?", "step 3 clears the pad")
    draw(pg, "3"); g1 = guess(pg)
    box = pg.locator("#pad").bounding_box()
    pg.mouse.move(*to_px(box, [9, 7])); pg.mouse.down(); pg.mouse.move(*to_px(box, [9, 25]), steps=8); pg.mouse.up(); pg.wait_for_timeout(120)
    check(g1 == "3" and guess(pg) == "8", f"step 3: a 3 ({g1}) becomes an 8 ({guess(pg)}) when its left side is closed")
    tops = pg.eval_on_selector_all(".px-bars li[data-top='true']", "els => els.map(e => e.dataset.k)")
    check(tops == ["8"], f"the orange bar is the 8 ({tops})")
    check(pg.is_hidden("#pin") and "Drawing a 3?" in pg.inner_text("#guess-note"), f"no pinning a deliberate 8 mid-tour: {pg.inner_text('#guess-note')}")

    ticks = pg.inner_text("#goal-count")
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(guess(pg) == "7" and "never met" in pg.inner_text("#guess-note"), f"step 4 puts a stranger's 7 on the pad: {pg.inner_text('#guess-note')}")
    pg.click('[data-pick="7"]'); pg.wait_for_timeout(80)
    check(pg.inner_text("#goal-count") == ticks and pg.get_attribute('[data-pick="7"]', "data-solved") == "false", f"a stranger's 7 earns no tick ({ticks})")
    pg.click("#misread"); pg.wait_for_timeout(120)
    check("reads it wrong" in pg.inner_text("#guess-note"), f"one it gets wrong: {pg.inner_text('#guess-note')}")
    pg.click('[data-example="0"]'); pg.wait_for_timeout(100)
    check(guess(pg) == "0", "a stranger's 0 reads as 0")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(not pg.is_checked("#fit"), "step 5 turns sizing off")
    check("as it sits" in pg.inner_text("#eye-from") and "darker lines" in pg.inner_text("#fit-state"), "with sizing off, the pad's own blocks are what's counted")
    before = pg.inner_text("#goal-count")
    draw(pg, "4", k=0.5, dx=-7, dy=-7); off = guess(pg)
    pg.click("#fit"); pg.wait_for_timeout(120); on = guess(pg)
    check(off != "4" and on == "4", f"a small 4 in a corner: {off} with sizing off, {on} with it on")
    check(pg.inner_text("#goal-count") != before, f"switching sizing back on re-judges your own 4: {before} -> {pg.inner_text('#goal-count')}")
    check("20 wide" in pg.inner_text("#fit-state"), "the sizing caption says what it does")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    draw(pg, "0")
    lit = pg.inner_text("#lit")
    quiet = pg.get_attribute('[data-tile="7"]', "data-on")
    check("hidden neurons are lit" in lit and quiet == "false", f"step 6: {lit} The quiet neuron is dark: {quiet == 'false'}")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    picked = pg.eval_on_selector_all('[data-pick][aria-pressed="true"]', "els => els.map(e => e.dataset.pick)")
    check(pg.inner_text("#tour-title") == "Your turn" and picked == ["1"], f"the challenge step picks the first digit without a tick ({picked})")
    print("challenge")
    for d in range(10):
        pg.click(f'[data-pick="{d}"]'); pg.click("#clear"); pg.wait_for_timeout(60)
        draw(pg, str(d))
        check(guess(pg) == str(d), f"drew {d}, it read {guess(pg)} ({pg.inner_text('#guess-share')})")
    check(pg.inner_text("#goal-count") == "10 of 10", f"tracker: {pg.inner_text('#goal-count')}")
    check("All ten" in pg.inner_text("#challenge-status"), pg.inner_text("#challenge-status"))
    stored = json.loads(pg.evaluate("localStorage.getItem('trcl-toys:digits')") or "{}")
    check(stored.get("solved") is True and all(stored.get("digits", [])), "progress saved as solved")
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps")
    rows = pg.eval_on_selector_all("[data-digit-row][data-right='true']", "els => els.length")
    check(rows == 10, f"all ten rows ticked below ({rows})")

    print("catch the reader out")
    pg.click('[data-pick="1"]'); pg.click("#clear"); draw(pg, "heart")
    check(pg.is_visible("#pin"), f"a heart for a 1 reads as {guess(pg)}: the pin button shows")
    pg.click("#pin"); pg.wait_for_timeout(100)
    check(pg.inner_text("#mistake-count").startswith("1 of 3"), f"mistakes: {pg.inner_text('#mistake-count')}")
    pg.click("#pin") if pg.is_visible("#pin") else None
    check(pg.inner_text("#mistake-count").startswith("1 of 3"), "the same mistake isn't pinned twice")

    print("keyboard")
    pg.click("#clear"); pg.focus("#pad")
    pg.keyboard.press("ArrowUp"); pg.keyboard.press("Shift+ArrowUp"); pg.keyboard.press("Shift+ArrowUp")
    pg.keyboard.press("Space")
    for _ in range(22): pg.keyboard.press("ArrowDown")
    pg.keyboard.press("Space"); pg.wait_for_timeout(150)
    check(guess(pg) == "1", f"a keyboard line down the middle reads as {guess(pg)}")
    check("reads it as" in pg.inner_text("#announce"), f"announced: {pg.inner_text('#announce')}")
    pg.click("#undo"); pg.wait_for_timeout(100)
    check(guess(pg) == "?", "undo takes the stroke back")

    print("eraser")
    pg.click("#clear"); draw(pg, "7")
    pg.check('input[name="tool"][value="eraser"]', force=True)
    box = pg.locator("#pad").bounding_box()
    for a, z in [([6, 5], [20, 5]), ([6, 7], [19, 7])]:
        pg.mouse.move(*to_px(box, a)); pg.mouse.down(); pg.mouse.move(*to_px(box, z), steps=6); pg.mouse.up()
    pg.wait_for_timeout(120)
    check(guess(pg) == "1", f"rubbing out a 7's top bar turns it into a 1: {guess(pg)}")
    pg.check('input[name="tool"][value="pen"]', force=True)

    print("instructor view")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')") and pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/digits/agents.md")
    md = pg.inner_text("body")
    check("Draw a Digit" in md and "96.8%" in md and "export function read" in md, "agents.md has the goal, the accuracy and the code")
    pg.goto(U + "/"); pg.wait_for_timeout(200)
    badge = pg.query_selector('[data-solved-slug="digits"]')
    print("    home badge:", badge.inner_text() if badge else "(not listed: the registry still says planned)")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone, finger")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/digits/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-free"); ph.wait_for_timeout(150)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    # Wait for the page to stop moving: Skip to free play starts the tour's smooth scroll, and on a
    # busy machine it can still be gliding when the finger lands (24 Dec: one run in two failed).
    last, still = None, 0
    for _ in range(60):
        yy = ph.evaluate("window.scrollY")
        still = still + 1 if yy == last else 0
        last = yy
        if still >= 3: break
        ph.wait_for_timeout(100)
    y0 = ph.evaluate("window.scrollY")
    check(ph.eval_on_selector("#pad", "el => getComputedStyle(el).touchAction") == "none", "the pad has touch-action: none")
    cdp = ctx.new_cdp_session(ph)
    box = ph.locator("#pad").bounding_box()
    for s in STROKES["2"]:
        pts = [to_px(box, q) for q in s["pts"]]
        cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": pts[0][0], "y": pts[0][1]}]})
        for x, y in pts[1:]:
            cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": y}]})
        cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    ph.wait_for_timeout(200)
    check(ph.evaluate("window.scrollY") == y0, f"drawing with a finger doesn't scroll the page ({y0} -> {ph.evaluate('window.scrollY')})")
    check(guess(ph) == "2", f"a finger-drawn 2 reads as {guess(ph)}")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
