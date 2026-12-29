# tests/e2e/play_gradcheck.py · play Toy 2.5 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4413 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_gradcheck.py 4413
# The lines to read: the seven tour titles, step 2's check (moved 0.002083, measured 0.2083), the
# chart appearing at step 3, both ways at step 4, the gray digits at step 5, the clue's flat line at
# step 6, "0 of 4" at the challenge, the pull passing at the start and failing at mood -1, all four
# missions done, the blep, missions and grades kept after a reload, the phone shape, and "errors: []".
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

def pick(pg, i):
    pg.click(f'#graph-relay [data-id="{i}"]'); pg.wait_for_timeout(60)

def slide(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)

def verdict(pg):
    return pg.inner_text(".gc-verdict") if pg.is_visible(".gc-verdict") else "(none)"

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/gradcheck/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.locator("#tour-next").click(); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    print("after last Next:", pg.inner_text("#tour-step"))

    pg.click("#reset"); pg.wait_for_timeout(200)
    print("step1 head:", pg.inner_text("#gc-head"), "| nudge hidden:", pg.is_hidden("#gc-nudge"), "| homework on pull:", pg.text_content('#graph-relay [data-id="w"] .blame'))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("step2 rows:", pg.inner_text("#gc-out").replace("\n", " / "))
    print("step2 chart hidden:", pg.is_hidden(".gc-chartfig"))
    slide(pg, "#gc-k", 3)
    print("step2 a thousandth:", verdict(pg))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("step3 chart shown:", pg.is_visible("#gc-chart"), "| one-way dots:", pg.eval_on_selector_all("#gc-chart .ec-series.one .ec-dot", "e=>e.length"))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("step4 way:", pg.eval_on_selector('input[name="gc-way"]:checked', "e=>e.value"), "|", verdict(pg))
    slide(pg, "#gc-k", 3)
    print("step4 a thousandth, both ways:", verdict(pg))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("step5 say:", pg.inner_text("#gc-say"))
    slide(pg, "#gc-k", 15)
    print("step5 a quadrillionth:", verdict(pg), "|", pg.inner_text("#gc-say"))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(150)
    print("step6 head:", pg.inner_text("#gc-head"), "|", verdict(pg))

    # the challenge
    pg.locator("#tour-next").click(); pg.wait_for_timeout(200)
    print("challenge start:", pg.inner_text("#challenge-status"), "| tracker:", pg.inner_text("#tracker-count"))
    # the verdict line: grading answers right under the sheet; a mission line under the tracker
    check(said(pg, "Next, \u201cToo big a nudge\u201d", "#mission-say"), "the mission line names the first mission")
    for i in ("a", "b", "x", "w"):
        pg.check(f'input[name="gc-v-{i}"][value="right"]', force=True); pg.wait_for_timeout(40)
    check(said(pg, "Not yet: at least one grade is off", "#gc-sheet-say") and said(pg, "Not yet for \u201cGrade the homework\u201d"), "four grades, two wrong: 'Not yet' under the sheet and in the mission line")
    pick(pg, "b")
    pg.check('input[name="gc-way"][value="one"]', force=True); slide(pg, "#gc-k", 1)
    print("mood, one way, a tenth:", verdict(pg), "| tracker:", pg.inner_text("#tracker-count"))
    check(said(pg, "\u2713 Too big a nudge! 2 of 4 missions done."), "a mission done: named and counted (the tour's step 5 already earned one)")
    slide(pg, "#gc-k", 12)
    print("mood, one way, a trillionth:", verdict(pg), "| tracker:", pg.inner_text("#tracker-count"))
    pg.check('input[name="gc-way"][value="both"]', force=True); slide(pg, "#gc-k", 4)
    print("mood, both ways, a ten-thousandth:", verdict(pg), "| tracker:", pg.inner_text("#tracker-count"))
    pick(pg, "w")
    print("pull at the start:", verdict(pg))
    pick(pg, "b"); slide(pg, "#gc-slider", -1); pick(pg, "w")
    print("pull at mood -1:", verdict(pg))
    for i, v in (("a", "right"), ("b", "right"), ("x", "wrong"), ("w", "wrong")):
        pg.check(f'input[name="gc-v-{i}"][value="{v}"]', force=True); pg.wait_for_timeout(40)
    print("challenge solved:", pg.inner_text("#challenge-status"), "| tracker:", pg.inner_text("#tracker-count"))
    check(said(pg, "\u2713 All four grades right.", "#gc-sheet-say"), "the right grades say so under the sheet")
    print("face:", pg.get_attribute("#tour-face", "src"))
    pg.reload(); pg.wait_for_timeout(400)
    print("after reload:", pg.inner_text("#tracker-count"), "| pull grade kept:", pg.eval_on_selector('input[name="gc-v-w"][value="wrong"]', "e=>e.checked"))

    # keyboard: Enter on a step picks it and moves focus to its control
    pg.locator("#tour-back").click(); pg.wait_for_timeout(150)
    pg.focus('#graph-relay [data-id="b"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(100)
    print("keyboard pick:", pg.inner_text("#gc-head").split("=")[0].strip(), "| focus:", pg.evaluate("document.activeElement.id"))

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    m.goto(U + "/gradcheck/"); m.wait_for_timeout(500)
    print("phone shape:", m.get_attribute("#graph-relay", "data-shape"), "| chart:", m.get_attribute("#gc-chart", "data-shape"),
          "| overflow:", m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    print("errors:", errs)
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
