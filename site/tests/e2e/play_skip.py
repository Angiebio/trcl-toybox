# tests/e2e/play_skip.py · play Toy 4.5 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4413 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_skip.py 4413
# The lines to read: the seven tour titles, the plain line alone at step 1 and both at step 2, the block's two
# roads adding to 1.235, the road bars at step 5, "0 of 4" at the challenge, all four missions done, the blep,
# missions kept after a reload, the phone shapes, and "errors: []".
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

def bottoms(pg):
    return pg.inner_text("#sk-bottoms").replace("\n", " | ")

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/skip/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.locator("#tour-next").click(); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))

    pg.click("#reset"); pg.wait_for_timeout(200)
    print("step1:", bottoms(pg), "| lines:", pg.eval_on_selector_all("#ladder .ld-series", "e=>e.map(x=>x.dataset.key).join(',')"))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)
    print("step2:", bottoms(pg), "| lines:", pg.eval_on_selector_all("#ladder .ld-series", "e=>e.map(x=>x.dataset.key).join(',')"))
    slide(pg, "#sk-depth", 30)
    print("step2 at 30 layers:", bottoms(pg))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("step3 view block:", pg.is_visible("#sk-block"), "| lit roads:", pg.eval_on_selector_all("#sk-block .gr-edge.on-path", "e=>e.length"))
    print("step3 roads:", pg.inner_text("#sk-block-line").replace("\n", " "))
    slide(pg, "#sk-depth", 10)
    pg.locator("#tour-next").click(); pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("step5 bars:", pg.eval_on_selector_all("#sk-bars .rb-bar", "e=>e.length"), "|", pg.inner_text("#sk-roads-cap"))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)
    print("step6:", bottoms(pg))

    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("challenge start:", pg.inner_text("#challenge-status"))
    # the verdict line: a mission line under the tracker answers every change
    # (the tour's step 2, 30 layers, already earned "Through thirty": missions count during the tour)
    check(said(pg, "Next, \u201cOnly the skip road\u201d", "#mission-say"), "the mission line names the next mission")
    slide(pg, "#sk-depth", 2); slide(pg, "#sk-pull", 0)
    check(said(pg, "Not yet for \u201cOnly the skip road\u201d: 2 layers; it needs 3 or more"), "too few layers: 'Not yet', by name and number")
    slide(pg, "#sk-depth", 10)
    check(said(pg, "\u2713 Only the skip road! 2 of 4 missions done.", "#mission-say"), "a mission done: named, counted, and the next one")
    slide(pg, "#sk-pull", 1)
    slide(pg, "#sk-depth", 30)
    print("30 layers:", bottoms(pg), "|", pg.inner_text("#tracker-count"))
    slide(pg, "#sk-depth", 10); slide(pg, "#sk-pull", 0)
    print("pull 0:", bottoms(pg), "|", pg.inner_text("#tracker-count"))
    slide(pg, "#sk-pull", -4); slide(pg, "#sk-mood", 2)
    print("pull -4, mood 2:", bottoms(pg), "|", pg.inner_text("#tracker-count"))
    print("layer 1 says:", pg.inner_text("#sk-layer-say"))
    pg.check('input[name="sk-bend"][value="relu"]', force=True); pg.wait_for_timeout(40)
    slide(pg, "#sk-pull", 1); slide(pg, "#sk-mood", 0)
    print("ReLU pull 1:", bottoms(pg), "|", pg.inner_text("#tracker-count"))
    print("challenge solved:", pg.inner_text("#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    pg.check('input[name="sk-view"][value="block"]', force=True); pg.wait_for_timeout(80)
    print("block view in free play:", pg.inner_text("#sk-block-line").replace("\n", " "))
    pg.reload(); pg.wait_for_timeout(400)
    print("after reload:", pg.inner_text("#tracker-count"))

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    m.goto(U + "/skip/"); m.wait_for_timeout(500)
    print("phone shape:", m.get_attribute("#ladder", "data-shape"),
          "| overflow:", m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    print("errors:", errs)
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
