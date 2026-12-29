# tests/e2e/play_rbm.py · play Toy 7.2 end to end in Chromium: study, dream, copy, dream anew.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: caught or not, in words: an unstudied dream doesn't count,
#   a copy says so, a catch says ✓ and what's next, in #challenge-status and the stage's line)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: three different new dreams of one digit fill the slots)
# Run: pnpm build, serve dist/ (python -m http.server 4422 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_rbm.py 4422
# It walks the tour, studies 30 sevens and dreams new ones, replays a dream by its number, studies
# 3 sevens and catches a copy, fills the three slots with different new 4s, checks the keyboard path and
# a phone, and exits non-zero on any failed check or page error.
# Philosophical: the toy's claim is about what happens when you press the buttons, so the test
# presses the buttons, waits for the dreams like a learner would, and reads what the page says.
import re, sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4422"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)

def idle(pg):
    pg.wait_for_function("() => !document.querySelector('#study').disabled", timeout=60000)
    pg.wait_for_timeout(80)

def study(pg): pg.click("#study"); idle(pg)
def dream(pg): pg.click("#dream-btn"); idle(pg); return pg.inner_text("#status")

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/rbm/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)

    print("tour")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("   ", " | ".join(titles))
    check(len(titles) == 7 and pg.is_hidden("#tour-next"), "seven steps, then free play")

    pg.click("#reset"); pg.wait_for_timeout(150)
    check("30 real 7s" in pg.inner_text("#status"), f"step 1 sets 30 sevens: {pg.inner_text('#status')}")
    check(pg.is_hidden('[data-group="lessons"]'), "step 1 shows only the pile, the dream and the buttons")
    first = dream(pg)
    check("hasn't studied yet" in first, f"dreaming before studying says so: {first[:90]}")
    study(pg)
    check("Studied 30 7s" in pg.inner_text("#status"), f"Study finishes: {pg.inner_text('#status')}")
    st = dream(pg)
    check(": new," in st and "reads it as 7" in st, f"a dream after studying 30 is new and reads as 7: {st}")
    check(pg.get_attribute('[data-slot="0"]', "data-done") == "true" and pg.inner_text("#goal-count") == "1 of 3", "the new 7 fills the first slot")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    box = pg.locator("#pile").bounding_box()
    pg.mouse.click(box["x"] + box["width"] * 0.45, box["y"] + box["height"] * 0.5); pg.wait_for_timeout(100)
    check("hidden units are more likely on than off" in pg.inner_text("#lights-cap"), f"tapping a lesson lights its hidden units: {pg.inner_text('#lights-cap')}")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    pg.click("#show-one"); pg.wait_for_timeout(100)
    check("squares differ by more than half" in pg.inner_text("#cmp-cap"), f"dream and compare shows one lesson: {pg.inner_text('#cmp-cap')[:70]}")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.is_visible('[data-group="tiles"]') and "After studying 30" in pg.inner_text("#tiles-cap"), "the tiles show what was learned")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    a = dream(pg); num = re.search(r"Dream no\. (\d+)", a).group(1)
    pg.click("#again"); idle(pg); again = pg.inner_text("#status")
    check(f"Dream no. {num} again: the same dream." in again and a.split(": ", 1)[1].lower() in again.lower(), f"Dream it again replays dream no. {num} exactly")
    check(pg.locator("#gallery li").count() >= 3, "the gallery keeps the dreams")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check("3 real 7s" in pg.inner_text("#status"), f"step 6 sets 3 sevens: {pg.inner_text('#status')}")
    study(pg)
    copies = sum("a copy of lesson" in dream(pg) for _ in range(4))
    check(copies >= 3, f"from 3 lessons her dreams are copies ({copies} of 4)")

    pg.click("#tour-next"); pg.wait_for_timeout(150)
    check(pg.inner_text("#tour-title") == "Your turn" and "3 real 4s" in pg.inner_text("#status"), "the challenge step sets 3 fours")
    dream(pg)
    check("Not caught: she hasn't studied" in pg.inner_text(".stage-say"), f"a dream before Study doesn't count, and says so: {pg.inner_text('#challenge-status')}")
    study(pg)
    for _ in range(4): dream(pg)
    check(pg.inner_text("#goal-count") == "0 of 3", f"3 lessons fill no slots: {pg.inner_text('#goal-count')}")
    cs = pg.inner_text("#challenge-status")
    check(cs.startswith("Not caught:") and "0 of 3 caught" in cs and pg.is_visible(".stage-say") and cs in pg.inner_text(".stage-say"), f"wrong: a copy says not caught, and why: {cs}")
    pg.check('input[name="count"][value="30"]', force=True); pg.wait_for_timeout(100)
    check("30 real 4s" in pg.inner_text("#status"), "choosing 30 lessons starts a fresh pile")
    study(pg)
    partial = ""
    for _ in range(40):
        dream(pg)
        if not partial and pg.inner_text("#goal-count") == "1 of 3": partial = pg.inner_text(".stage-say")
        if pg.inner_text("#goal-count") == "3 of 3": break
    check("\u2713 Caught a new 4! 1 of 3. Next: Dream again" in partial, f"partial: {partial}")
    check(pg.inner_text("#goal-count") == "3 of 3" and "Siggy is delighted" in pg.inner_text("#challenge-status"), f"three different new 4s: {pg.inner_text('#goal-count')}")
    check("3 of 3 different new 4s caught" in pg.inner_text('[data-row="4"]'), "the row below says so")
    check("30 lessons" in pg.inner_text("#gallery"), "the gallery labels each dream with its pile")
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps")

    print("keyboard")
    pg.focus("#pile"); pg.keyboard.press("ArrowRight"); pg.keyboard.press("ArrowDown"); pg.wait_for_timeout(80)
    check("Lesson 8 of the pile" in pg.inner_text("#lights-cap"), f"arrow keys pick a lesson: {pg.inner_text('#lights-cap')[:30]}")

    print("instructor view")
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/rbm/agents.md")
    md = pg.inner_text("body")
    check("Dream a Little Dream" in md and "export function learn" in md and "undefined" not in md, "agents.md has the goal and the code, and no undefined")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/rbm/"); ph.evaluate("localStorage.clear()"); ph.reload(); ph.wait_for_timeout(400)
    ph.evaluate("document.querySelector('#play').scrollIntoView()"); ph.wait_for_timeout(150)
    ph.tap("#study"); idle(ph); ph.tap("#dream-btn"); idle(ph)
    check("reads it as" in ph.inner_text("#status"), f"study and dream by tapping: {ph.inner_text('#status')[:60]}")
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    check(ph.eval_on_selector(".stage-col", "e => e.getBoundingClientRect().height") < 844 * 0.5, "the pinned stage takes under half the phone's height")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
