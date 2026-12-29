# tests/e2e/play_fading.py · play Toy 4.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4413 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_fading.py 4413
# The lines to read: the seven tour titles, 0.012 then 1 in 2.87 million at the clue, the knife edge's 25.6
# fizzling at clue 0.55, ReLU's 57.7, "0 of 4" at the challenge, all four missions done, the blep, the
# missions kept after a reload, a bead tap picking its layer, the phone shape, and "errors: []".
import sys
from playwright.sync_api import sync_playwright
ARG = sys.argv[1] if len(sys.argv) > 1 else "4413"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")

fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def said(pg, text, sel="#challenge-status", timeout=8000):
    """Poll until `sel` contains `text` (the verdict line, 24DEC2026). Returns True or False."""
    try:
        pg.wait_for_function("([s, t]) => (document.querySelector(s)?.textContent || '').includes(t)", arg=[sel, text], timeout=timeout)
        return True
    except Exception:
        return False

def slide(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)

def bottom(pg):
    return pg.inner_text("#fd-bottom")

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/fading/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.locator("#tour-next").click(); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))

    pg.click("#reset"); pg.wait_for_timeout(200)
    print("step1:", bottom(pg), "| pull hidden:", pg.is_hidden("#fd-pull"))
    slide(pg, "#fd-depth", 10)
    print("step1 at 10 layers:", bottom(pg), "| dots:", pg.eval_on_selector_all("#ladder .ld-dot", "e=>e.length"))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)
    print("step2 line:", pg.inner_text("#fd-line").replace("\n", " "))
    print("step2 layer:", pg.inner_text("#fd-layer-say"))
    for _ in range(3): pg.locator("#tour-next").click(); pg.wait_for_timeout(100)
    print("step5:", bottom(pg))
    slide(pg, "#fd-clue", 0.55); slide(pg, "#fd-depth", 20)
    print("step5 clue 0.55, 20 layers:", bottom(pg))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)
    print("step6:", bottom(pg), "| bend:", pg.eval_on_selector('input[name="fd-bend"]:checked', "e=>e.value"))

    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("challenge start:", pg.inner_text("#challenge-status"))
    # the verdict line: a mission line under the tracker answers every change
    check(said(pg, "Next, \u201cSteady, with an S\u201d", "#mission-say"), "the mission line names the first mission")
    slide(pg, "#fd-depth", 20); slide(pg, "#fd-pull", 2)
    check(said(pg, "Not yet for \u201cSteady, with an S\u201d: the signal at the clue is 1 in 211 billion"), "a stack that fades: 'Not yet', the number and the target")
    # 1. steady with an S: the knife edge at pull 4
    slide(pg, "#fd-pull", 4); slide(pg, "#fd-mood", -2); slide(pg, "#fd-clue", 0.5); slide(pg, "#fd-depth", 20)
    check(said(pg, "\u2713 Steady, with an S! 1 of 4 missions done.", "#mission-say"), "a mission done: named, counted, and the next one")
    print("pull 4, mood -2, 20 layers:", bottom(pg), "|", pg.inner_text("#tracker-count"))
    # 4. explode it with an S
    slide(pg, "#fd-pull", 8); slide(pg, "#fd-mood", -4); slide(pg, "#fd-depth", 10)
    print("pull 8, mood -4, 10 layers:", bottom(pg), "|", pg.inner_text("#tracker-count"))
    # 2. steady with ReLU, 3. switch one off
    pg.check('input[name="fd-bend"][value="relu"]', force=True); pg.wait_for_timeout(40)
    slide(pg, "#fd-pull", 1); slide(pg, "#fd-mood", 0); slide(pg, "#fd-depth", 20)
    print("ReLU, pull 1, 20 layers:", bottom(pg), "|", pg.inner_text("#tracker-count"))
    slide(pg, "#fd-mood", -1)
    print("ReLU, mood -1:", bottom(pg), "| crosses:", pg.eval_on_selector_all("#ladder .ld-zero", "e=>e.length"))
    print("challenge solved:", pg.inner_text("#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    pg.reload(); pg.wait_for_timeout(400)
    print("after reload:", pg.inner_text("#tracker-count"))
    pg.click('#ladder .ld-bead[data-i="3"]'); pg.wait_for_timeout(80)
    print("bead tap:", pg.inner_text("#fd-layer-out"))

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    m.goto(U + "/fading/"); m.wait_for_timeout(500)
    print("phone shape:", m.get_attribute("#ladder", "data-shape"),
          "| overflow:", m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    print("errors:", errs)
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
