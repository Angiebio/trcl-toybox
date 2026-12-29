# tests/e2e/play_som.py · play Toy 12.6 end to end in Chromium: train, step, read, hurry, untwist.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: checks the verdict on a partial find and on a tidy map that isn't the twisted one)
# v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
#   v0.2: the challenge keeps the hurried map; the shelf's "again" button; v0.2's words.
# Run: pnpm build, serve dist/ (python -m http.server 4437 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_som.py 4437
# It walks the tour, trains and steps maps, reads squares by tap and by keyboard, makes two maps
# laid out differently, twists a map by hurrying it and untwists the same map number, checks free
# play, instructor view, the AI-helper guide, a phone with a finger and reduced motion, and exits
# non-zero on any failed check or page error. Every wait polls for a result; none is a fixed pause.
# Philosophical: a map that sorts itself has to sort itself for a real hand on a real screen, not
# just inside a test runner.
import re
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4437"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def train_done(pg, timeout=30000):
    pg.click("#train")
    pg.wait_for_function("() => document.querySelector('#train').textContent === 'Train again'", timeout=timeout)

def set_range(pg, sel, key, presses=0):
    """Move a slider with the keyboard, the way a learner without a mouse would."""
    pg.focus(sel)
    pg.keyboard.press(key)
    for _ in range(presses): pg.keyboard.press("ArrowRight")

def wait_text(pg, sel, pattern, timeout=3000):
    pg.wait_for_function("([s, p]) => new RegExp(p).test(document.querySelector(s).textContent)", arg=[sel, pattern], timeout=timeout)

def tw(pg): return int(pg.inner_text("#tw-now"))

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/som/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready='true']")

    print("tour")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next")
        if i < 6: wait_text(pg, "#tour-step", f"Step {i + 2} of 7")
    print("   ", " | ".join(titles))
    check(len(titles) == 7 and pg.is_hidden("#tour-next"), "seven steps, then free play")

    pg.click("#reset"); wait_text(pg, "#tour-step", "Step 1 of 7")
    check(pg.is_hidden('[data-group="read"]') and pg.is_hidden('[data-group="dials"]') and pg.is_hidden("#step"), "step 1 shows only the map and Train")
    check("Map no. 1, messy" in pg.inner_text("#status"), f"step 1 starts from map no. 1, messy: {pg.inner_text('#status')}")
    check(tw(pg) > 100, f"a messy map has most crayons twisted ({tw(pg)})")
    train_done(pg)
    check("none of the 200 crayons is twisted" in pg.inner_text("#status") and tw(pg) == 0, f"step 1: the map sorts itself: {pg.inner_text('#status')}")
    check(pg.inner_text("#goal-count") == "0 of 3", "a tour preset's map earns nothing")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 2 of 7")
    check(pg.is_visible('[data-group="read"]') and pg.is_visible("#step"), "step 2 brings out Step and the map reader")
    for _ in range(3): pg.click("#step")
    wait_text(pg, "#t-now", "^3$")
    st = pg.inner_text("#status")
    check(st.startswith("Crayon:") and "Best match: row" in st and "went 0.50 of its way" in st and "of its own way" in st, f"Step shows one crayon and its pull: {st}")
    check(pg.inner_text("#reach-now") == "5.0" and pg.inner_text("#pull-now") == "0.50", "the reach and pull shown are the step just taken")
    check(pg.inner_text("#train") == "Keep going", "after stepping, Train says Keep going")
    check(pg.eval_on_selector(".som-reach", "g => g.style.display !== 'none'"), "the reach circle shows after a step")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 3 of 7")
    check(pg.is_visible(".som-nt") and pg.is_visible('[data-group="schedule"]'), "step 3 shows the net and the schedule")
    pg.click("#train")
    pg.wait_for_function("() => Number(document.querySelector('#t-now').textContent.replace(/,/g, '')) >= 150", timeout=10000)
    pg.click("#train")
    wait_text(pg, "#train", "^Keep going$")
    t = int(pg.inner_text("#t-now").replace(",", ""))
    check(0 < t < 3000 and "Step" in pg.inner_text("#sched-now"), f"Pause stops part way (step {t}) and the schedule says where")
    train_done(pg)

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 4 of 7")
    check(tw(pg) == 0 and "orange toward the top right" in pg.inner_text("#layout-read") and "corner squares themselves" in pg.inner_text("#layout-read"), f"step 4: map no. 1, trained, no twisted crayons: {pg.inner_text('#layout-read')}")
    pg.click('#map td[data-i="0"]')
    wait_text(pg, "#pick-read", "^Row 1, column 1:")
    check("Home to" in pg.inner_text("#pick-read") and "pink" in pg.inner_text("#pick-read"), f"tapping a square reads it: {pg.inner_text('#pick-read')}")
    pg.check("#codes")
    check(pg.is_visible('#map td[data-i="0"] .som-code') and pg.inner_text('#map td[data-i="0"] .som-code') == "pnk", "Names puts a name on every square")
    pg.uncheck("#codes")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 5 of 7")
    check(pg.is_visible("#newmap") and pg.is_visible('[data-group="shelf"]'), "step 5 brings out New map and the shelf")
    pg.click("#newmap"); wait_text(pg, "#seed-now", "^2$")
    train_done(pg)
    check(tw(pg) == 0 and "orange toward the top left" in pg.inner_text("#layout-read"), f"map no. 2 is sorted too, orange somewhere else: {pg.inner_text('#layout-read')}")
    check(pg.get_attribute('[data-item="two"]', "data-done") == "false", "one map of your own isn't two right answers yet")
    pg.click("#newmap"); wait_text(pg, "#seed-now", "^3$")
    train_done(pg)
    check(pg.get_attribute('[data-item="two"]', "data-done") == "true", "two sorted maps laid out differently: ticked")
    check(pg.locator("#shelf li").count() >= 3, f"the shelf holds the maps ({pg.locator('#shelf li').count()})")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 6 of 7")
    check(pg.is_visible('[data-group="dials"]') and pg.inner_text("#seed-now") == "10", "step 6 brings out the dials, on map no. 10")
    set_range(pg, "#order", "Home")
    wait_text(pg, "#order-out", "^10 steps$")
    train_done(pg)
    n = tw(pg)
    check(n >= 10 and pg.get_attribute('[data-item="twisted"]', "data-done") == "true", f"hurried to 10 steps, map no. 10 twists ({n} crayons): ticked")
    check(pg.locator(".som-twists line.ink").count() > 0, "dark lines join the twisted crayons' best squares")
    check("puzzled" in (pg.get_attribute("#tour-face", "src") or "") or "blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy reacts to the twisted map")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 7 of 7")
    check(pg.inner_text("#tour-title") == "Your turn" and pg.inner_text("#seed-now") == "10", "the challenge step keeps the hurried map no. 10")
    check(pg.inner_text("#order-out") == "10 steps" and tw(pg) >= 10, "and its dials and its twists")
    st = pg.inner_text("#challenge-status")
    print("  partial:", st, "| stage line:", pg.inner_text(".stage-say"))
    check(st.startswith("\u2713 Twisted! 2 of 3 done. Next: untwist that same map number (no. 10)"), "the challenge opens on the partial find, naming the map to untwist")
    set_range(pg, "#order", "Home", presses=6)
    wait_text(pg, "#order-out", "^1,000 steps$")
    # a wrong try: a different map, gently. Whatever it does, the verdict says why it isn't untwisted
    pg.click("#newmap"); wait_text(pg, "#seed-now", "^11$")
    train_done(pg)
    st = pg.inner_text("#challenge-status")
    print("  wrong (map no. 11):", st)
    check(st.startswith(("Tidy, but Untwisted needs the same map as your twisted one (no. 10)", "Not yet:", "Twisted again")) and pg.get_attribute('[data-item="untwisted"]', "data-done") == "false", "a different map gets a not-yet in words")
    pg.click('#shelf [data-again="10"]'); wait_text(pg, "#seed-now", "^10$")
    train_done(pg)
    check(tw(pg) == 0 and pg.get_attribute('[data-item="untwisted"]', "data-done") == "true", "the same map no. 10, slower: untwisted, ticked")
    check(pg.inner_text("#goal-count") == "3 of 3" and "All three" in pg.inner_text("#challenge-status"), f"all three found: {pg.inner_text('#goal-count')}")
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps at the find")

    print("free play and keyboard")
    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Free play")
    check(pg.is_visible('[data-group="dials"]') and pg.is_visible("#newmap"), "free play shows everything")
    pg.focus("#map table")
    pg.keyboard.press("ArrowDown")
    wait_text(pg, "#pick-read", "^Row 2, column 1:")
    check(True, "arrow keys move the square being read")
    pg.click("#newmap"); wait_text(pg, "#seed-now", "^11$")
    pg.click('#shelf [data-again="10"]'); wait_text(pg, "#seed-now", "^10$")
    check(pg.inner_text("#t-now") == "0", "the shelf brings map no. 10 back, messy, to train again")
    set_range(pg, "#start", "Home")
    wait_text(pg, "#start-out", "^1 square$")
    check(pg.inner_text("#t-now") == "0", "moving a dial starts the map again from its messy start")

    print("instructor view")
    pg.click("#instructor-toggle")
    pg.wait_for_function("() => document.documentElement.classList.contains('instructor')")
    check(pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/som/agents.md")
    md = pg.inner_text("body")
    check("A Map That Sorts Itself" in md and "export function step" in md and "twisted" in md, "agents.md has the goal, the code and the twists")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone, finger")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/som/"); ph.evaluate("localStorage.clear()"); ph.reload()
    ph.wait_for_selector("[data-bench][data-ready='true']")
    ph.evaluate("document.querySelector('#play').scrollIntoView()")
    ph.tap("#train")
    ph.wait_for_function("() => document.querySelector('#train').textContent === 'Train again'", timeout=30000)
    check(ph.inner_text("#tw-now") == "0", "a finger trains map no. 1 to no twisted crayons")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    h = ph.eval_on_selector(".stage-col", "e => e.getBoundingClientRect().height")
    check(h < 844 * 0.5, f"the pinned map takes under half the phone's height ({h:.0f}px)")
    ph.tap("#tour-next"); ph.tap("#tour-next")
    ph.wait_for_function("() => document.querySelector('#tour-step').textContent.startsWith('Step 3')")
    check(ph.is_visible(".som-viewpick") and ph.is_visible(".som-sq") and ph.is_hidden(".som-nt"), "on a phone, step 3 offers Squares or Net, one at a time")
    ph.tap('.som-viewpick label:has(input[value="net"])')
    ph.wait_for_function("() => document.querySelector('[data-bench]').dataset.view === 'net'")
    check(ph.is_visible(".som-nt") and ph.is_hidden(".som-sq"), "Net swaps the picture")
    h3 = ph.eval_on_selector(".stage-col", "e => e.getBoundingClientRect().height")
    check(h3 < 844 * 0.5, f"with the net, still under half the height ({h3:.0f}px)")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")

    print("reduced motion")
    rm = b.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
    rp = rm.new_page()
    rp.goto(U + "/som/"); rp.evaluate("localStorage.clear()"); rp.reload()
    rp.wait_for_selector("[data-bench][data-ready='true']")
    rp.click("#train")
    check(rp.inner_text("#train") == "Train again" and rp.inner_text("#t-now") == "3,000", "with reduced motion, Train goes straight to the finished map")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
