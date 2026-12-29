# tests/e2e/play_stride.py · play Toy 9.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (conv builder, batch 3) (v0.2: the readout's corners; rounds labeled R1-R5)
# Run: pnpm build, serve dist/ (python -m http.server 4421 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_stride.py 4421
# It walks the tour (the map hides after every change and comes back with Slide; the counts and
# the "how often" numbers match each step), plays all five prediction rounds (one miss first, to
# see the new numbers arrive), checks the settings lock during a round, the AI-helper guide, and
# the phone layout. Exits non-zero on any failed check or page error.
# Philosophical: the challenge is "say it before it slides", so the script checks that the page
# never says it first.
import json, re, sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4421"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def slid(pg):
    pg.wait_for_function("document.querySelector('#map-cap').textContent !== '? × ?' && !document.querySelector('#map').hidden", timeout=8000)
    pg.wait_for_timeout(80)
def do_slide(pg):
    pg.click("#slide"); slid(pg)
def setting(pg, name, v):
    pg.check(f'input[name="{name}"][value="{v}"]', force=True); pg.wait_for_timeout(60)
def answer_of(text):
    m = re.search(r"A picture (\d+) wide, a window (\d+) wide, (no padding|(\d) rings? of padding), steps of (\d)", text)
    n, k, p, s = int(m.group(1)), int(m.group(2)), int(m.group(4) or 0), int(m.group(5))
    return (n + 2 * p - k) // s + 1

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/stride/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("tour")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 7 and pg.is_hidden("#tour-next"), "seven steps, then free play")

    pg.click("#reset"); pg.wait_for_timeout(150)
    check(pg.is_visible("#map-hold") and pg.inner_text("#map-cap") == "? × ?", "step 1: the map is hidden until Slide")
    hold_w = pg.locator("#map-hold").bounding_box()["width"]; pic_w = pg.locator("#pic").bounding_box()["width"]
    check(abs(hold_w - pic_w) < 2, f"the hidden map's box is as wide as the picture, so it gives nothing away ({hold_w:.0f} vs {pic_w:.0f})")
    do_slide(pg)
    check(pg.inner_text("#map-cap") == "6 × 6", f"8 wide, a 3-wide window: {pg.inner_text('#map-cap')}")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check(pg.inner_text("#map-cap") == "? × ?", "a new step hides the map again")
    setting(pg, "k", 5); do_slide(pg)
    check(pg.inner_text("#map-cap") == "4 × 4" and "8 − 5 = 3" in pg.inner_text("#count-rule"), f"a 5-wide window: {pg.inner_text('#count-rule')}")
    check("starts at square 1, 2, 3 and 4" in pg.inner_text("#count-spots"), pg.inner_text("#count-spots"))

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    do_slide(pg)
    check(pg.inner_text("#map-cap") == "8 × 8" and pg.inner_text("#pic-cap") == "8 × 8, padded to 10 × 10", "one ring keeps the map 8 wide")
    setting(pg, "k", 5); setting(pg, "p", 2); do_slide(pg)
    check(pg.inner_text("#map-cap") == "8 × 8", "two rings keep it 8 wide with a 5-wide window")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    read = pg.inner_text("#visits-read")
    check(pg.is_checked("#visits") and "Top-left corner: looked at 1 time. A middle square: 9 times." in read, read)
    setting(pg, "p", 2)
    check("Top-left corner: looked at 9 times" in pg.inner_text("#visits-read"), pg.inner_text("#visits-read"))

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    do_slide(pg)
    check(pg.inner_text("#map-cap") == "4 × 4", f"steps of 2 on 9 wide: {pg.inner_text('#map-cap')}")

    pg.click("#tour-next"); pg.wait_for_timeout(120)
    check("15 squares are never looked at" in pg.inner_text("#visits-read"), pg.inner_text("#visits-read"))
    do_slide(pg)
    check("(1 left over)" in pg.inner_text("#count-rule"), pg.inner_text("#count-rule"))
    check("bottom-right corner: 0 times" in pg.inner_text("#visits-read"), "the readout names the corner that gets no looks")
    pg.fill("#n", "9"); pg.dispatch_event("#n", "input"); pg.wait_for_timeout(80)
    check("Every square is looked at" in pg.inner_text("#visits-read"), "9 wide: steps of 2 leave nothing out")

    print("the rounds")
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.is_visible("#round-name") and pg.inner_text("#round-name").startswith("Round 1 of 5"), pg.inner_text("#round-name"))
    check(pg.is_disabled("#n") and pg.is_hidden("#slide") and pg.inner_text("#map-cap") == "? × ?", "a round locks the settings and hides the map")
    first = answer_of(pg.inner_text("#round-setting"))
    pg.fill("#guess", str(first + 1)); pg.click("#check")
    slid(pg); pg.wait_for_timeout(150)
    check(f"It came out {first} wide, not {first + 1}" in pg.inner_text("#round-result"), pg.inner_text("#round-result"))
    check(pg.inner_text("#goal-count") == "0 of 5" and pg.is_visible("#another"), "a miss earns nothing and offers another try")
    pg.click("#another"); pg.wait_for_timeout(100)
    second = answer_of(pg.inner_text("#round-setting"))
    check(second != first and pg.inner_text("#map-cap") == "? × ?", f"the next try has new numbers ({first} -> {second}) and a hidden map")
    for rnd in range(5):
        a = answer_of(pg.inner_text("#round-setting"))
        pg.fill("#guess", str(a)); pg.press("#guess", "Enter")
        slid(pg); pg.wait_for_timeout(150)
        check(pg.inner_text("#round-result").startswith("Right!"), f"round {rnd + 1}: {a} -> {pg.inner_text('#round-result')[:60]}")
        if rnd < 4: pg.click("#next-round"); pg.wait_for_timeout(100)
    check(pg.inner_text("#goal-count") == "5 of 5" and "All five predicted" in pg.inner_text("#challenge-status"), pg.inner_text("#challenge-status"))
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps")
    stored = json.loads(pg.evaluate("localStorage.getItem('trcl-toys:stride')") or "{}")
    check(stored.get("solved") is True and all(stored.get("rounds", [])), "progress saved as solved")
    rows = pg.eval_on_selector_all("[data-round-row][data-right='true']", "els => els.length")
    check(rows == 5, f"all five rows ticked below ({rows})")
    pg.click("#leave"); pg.wait_for_timeout(80)
    check(not pg.is_disabled("#n") and pg.is_visible("#slide"), "leaving the round unlocks the settings")

    print("instructor view")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')") and pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/stride/agents.md")
    md = pg.inner_text("body")
    # (ASCII only: python's http.server sends .md without a charset, so the browser garbles "−")
    check("Padding and Strides" in md and "export function mapSize" in md and "floor((n + 2p" in md, "agents.md has the goal, the code and the rule")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/stride/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.click("#tour-free"); ph.wait_for_timeout(150)
    ph.check('input[name="p"][value="2"]', force=True); ph.fill("#n", "12"); ph.dispatch_event("#n", "input"); ph.wait_for_timeout(100)
    ph.click("#slide"); ph.wait_for_timeout(3000)
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll at the biggest setting")
    st = ph.locator(".stage-col").bounding_box()
    check(st["height"] < 844 * 0.45, f"the pinned stage leaves room for the panel ({st['height']:.0f}px)")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
