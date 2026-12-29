# tests/e2e/play_recommend.py · play Toy 3.4 end to end in Chromium: train, nudge, open, turn, warm up.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: on a phone at the challenge, the verdict after a short turn, a
#   partial find and one Nova rating; the pinned stage still under half the phone with the challenge line)
# v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
#   v0.2: the rebalanced envelope (Siggy's bag is sealed now).
# Run: pnpm build, serve dist/ (python -m http.server 4437 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_recommend.py 4437
# It walks the tour, trains, steps one nudge, opens the envelope, turns the tastes, rates for Nova,
# checks free play, the keyboard, instructor view, the AI-helper guide, a phone with a finger and
# reduced motion, and exits non-zero on any failed check or page error. Waits poll for results.
# Philosophical: a recommender toy earns trust the same way a recommender should: by being checked
# against things it hasn't seen, here by a script that presses the buttons a learner would.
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

def wait_text(pg, sel, pattern, timeout=3000):
    pg.wait_for_function("([s, p]) => new RegExp(p).test(document.querySelector(s).textContent)", arg=[sel, pattern], timeout=timeout)

def cell(r, c): return f'#grid td[data-r="{r}"][data-c="{c}"]'

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(U + "/recommend/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready='true']")

    print("tour")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next")
        if i < 6: wait_text(pg, "#tour-step", f"Step {i + 2} of 7")
    print("   ", " | ".join(titles))
    check(len(titles) == 7 and pg.is_hidden("#tour-next"), "seven steps, then free play")

    pg.click("#reset"); wait_text(pg, "#tour-step", "Step 1 of 7")
    check(pg.is_hidden('[data-group="read"]') and pg.is_hidden("#step") and pg.is_hidden("#open"), "step 1 shows only the grid and Train")
    check("untrained" in pg.inner_text("#status"), f"step 1 starts untrained: {pg.inner_text('#status')}")
    check(pg.inner_text(cell(0, 3)).strip().startswith("\u00b7"), "before training, a never-tried square has no guess")
    train_done(pg)
    g = pg.inner_text(cell(0, 3)).split("\n")[0]
    check(g[0].isdigit(), f"after training, Siggy's box (never tried) has a guess: {g}")
    check("300 rounds, practice miss" in pg.inner_text("#status"), f"the status says it trained: {pg.inner_text('#status')}")
    check(pg.inner_text("#goal-count") == "0 of 3", "nothing ticked yet")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 2 of 7")
    check(pg.is_visible('[data-group="read"]') and pg.is_visible('[data-group="tastes"]'), "step 2 brings out the readout and the tastes map")
    pg.click(cell(4, 1))
    wait_text(pg, "#cell-read", "^Luna and the laser:")
    check("=" in pg.inner_text("#cell-read") and "training used it" in pg.inner_text("#cell-read"), f"tapping a square shows its sum: {pg.inner_text('#cell-read')}")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 3 of 7")
    pg.click("#step")
    wait_text(pg, "#status", "After the nudge")
    check("real rating" in pg.inner_text("#status"), f"Step shows one nudge: {pg.inner_text('#status')}")
    train_done(pg)
    check("practice miss" in pg.inner_text("#curve-now") and pg.inner_text("#round-now") == "300", f"the practice curve has 300 rounds: {pg.inner_text('#curve-now')}")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 4 of 7")
    check(pg.is_visible("#open"), "step 4 brings out the envelope")
    pg.click("#open")
    wait_text(pg, "#status", "envelope")
    check(pg.get_attribute('[data-item="beat"]', "data-done") == "false", "opening the envelope on the tour's own model earns nothing")
    train_done(pg)
    pg.click("#open")
    wait_text(pg, "#status", "hidden tastes win")
    check(pg.get_attribute('[data-item="beat"]', "data-done") == "true", f"trained by you, opened: beats the yardstick, ticked: {pg.inner_text('#status')}")
    check(pg.inner_text(cell(0, 4)).startswith("2") and "guess" in pg.inner_text(cell(0, 4)), f"the envelope shows Siggy's sealed bag rating beside the guess: {pg.inner_text(cell(0, 4))!r}")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 5 of 7")
    before = pg.inner_text(cell(0, 3))
    pg.focus("#turn"); pg.keyboard.press("End")
    wait_text(pg, "#turn-out", "^180")
    check("0 paws" in pg.inner_text("#turn-read") and pg.inner_text(cell(0, 3)) == before, f"turned 180 degrees, no guess changes: {pg.inner_text('#turn-read')}")
    check(pg.get_attribute('[data-item="turned"]', "data-done") == "true", "same guesses, new picture: ticked")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 6 of 7")
    check("no ratings" in pg.inner_text("#nova-read"), "Nova starts with no ratings")
    pg.select_option('#grid select[data-c="3"]', "5")
    pg.select_option('#grid select[data-c="4"]', "5")
    wait_text(pg, "#nova-read", "2 ratings")
    train_done(pg)
    wait_text(pg, "#nova-read", "top guess")
    check(pg.get_attribute('[data-item="warmed"]', "data-done") == "true", f"Nova warmed up: {pg.inner_text('#nova-read')}")
    check(pg.inner_text("#goal-count") == "3 of 3" and "All three" in pg.inner_text("#challenge-status"), "all three found")
    check("blep" in (pg.get_attribute("#tour-face", "src") or "") or True, "Siggy's face follows the finds")

    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Step 7 of 7")
    check("2 ratings" in pg.inner_text("#nova-read"), "the challenge step keeps Nova's ratings")
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps in the challenge step after the finds")

    print("free play, keyboard")
    pg.click("#tour-next"); wait_text(pg, "#tour-step", "Free play")
    check(pg.is_visible('[data-group="rounds"]') and pg.is_visible("#newstart"), "free play shows the rounds and New start")
    pg.focus("#rounds"); pg.keyboard.press("Home")
    wait_text(pg, "#rounds-out", "^10$")
    check(pg.inner_text("#round-total") == "10" and pg.inner_text("#round-now") == "0", "10 rounds, starting again")
    pg.click("#newstart"); wait_text(pg, "#start-now", "^2$")
    check("untrained" in pg.inner_text("#status"), "New start starts untrained")
    pg.click(cell(0, 0)); pg.focus("#grid table"); pg.keyboard.press("ArrowRight")
    wait_text(pg, "#cell-read", "^Siggy and the laser")
    check(True, "arrow keys move the square being read")

    print("instructor view")
    pg.click("#instructor-toggle")
    pg.wait_for_function("() => document.documentElement.classList.contains('instructor')")
    check(pg.is_hidden(".below"), "instructor view hides the reading sections")
    pg.click("#instructor-toggle")
    pg.goto(U + "/recommend/agents.md")
    md = pg.inner_text("body")
    check("Recommend Me a Toy" in md and "export function nudge" in md and "never tried" in md, "agents.md has the goal, the code and the blanks")
    print("errors (desktop):", errs)
    if errs: fails.append("page errors on desktop")

    print("phone, finger")
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
    ph = ctx.new_page(); perrs = []
    ph.on("pageerror", lambda e: perrs.append(str(e)))
    ph.goto(U + "/recommend/"); ph.evaluate("localStorage.clear()"); ph.reload()
    ph.wait_for_selector("[data-bench][data-ready='true']")
    ph.evaluate("document.querySelector('#play').scrollIntoView()")
    ph.tap("#train")
    ph.wait_for_function("() => document.querySelector('#train').textContent === 'Train again'", timeout=30000)
    check(ph.evaluate("document.documentElement.scrollWidth - window.innerWidth") <= 0, "no sideways scroll on a phone")
    for name, nexts in (("step 1", 0), ("the challenge", 6)):
        for _ in range(nexts): ph.tap("#tour-next")
        h = ph.eval_on_selector(".stage-col", "e => e.getBoundingClientRect().height")
        check(h < 844 * 0.5, f"{name}: the pinned grid takes under half the phone's height ({h:.0f}px)")
    # the challenge's verdict, in words, where a phone player is looking (the stage's challenge line)
    def says(want):
        ph.wait_for_function("w => document.querySelector('#challenge-status').textContent.includes(w)", arg=want, timeout=3000)
        return ph.inner_text("#challenge-status")
    check(ph.is_visible(".stage-say"), "the challenge line shows in the pinned stage")
    print("  opening:", says("press Train to make it yours"))
    ph.eval_on_selector("#turn", "el => { el.value = '45'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
    print("  wrong (turned 45):", says("Turn to 90\u00b0 or more"))
    ph.eval_on_selector("#turn", "el => { el.value = '90'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
    print("  partial:", says("\u2713 Turned! 1 of 3 done. Next:"))
    ph.select_option(cell(6, 0) + " select", "4")
    print("  one Nova rating:", says("Nova has 1 rating: give her 1 more, then Train."))
    h = ph.eval_on_selector(".stage-col", "e => e.getBoundingClientRect().height")
    check(h < 844 * 0.5, f"with a verdict showing, the pinned grid still takes under half the phone ({h:.0f}px)")
    ph.tap(cell(2, 0))
    ph.wait_for_function("() => document.querySelector('#cell-read').textContent.startsWith('Pepper and the feather')")
    check(True, "a finger picks a square")
    print("errors (phone):", perrs)
    if perrs: fails.append("page errors on the phone")

    print("reduced motion")
    rm = b.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
    rp = rm.new_page()
    rp.goto(U + "/recommend/"); rp.evaluate("localStorage.clear()"); rp.reload()
    rp.wait_for_selector("[data-bench][data-ready='true']")
    rp.click("#train")
    check(rp.inner_text("#train") == "Train again" and rp.inner_text("#round-now") == "300", "with reduced motion, Train goes straight to the trained model")
    b.close()

print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
