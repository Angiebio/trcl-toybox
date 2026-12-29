# tests/e2e/play_rnn.py · play Toy 8.1 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the challenge step's verdict is now tour.js's shared .stage-say
#   line; exactly one on the page, never two)
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the five-tape verdict: not yet with the tapes still wrong, by
#   number; Siggy's line names its tape; exits non-zero on a failed check or a page error)
# v0.1 · 24DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4423 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_rnn.py 4423
# The lines to read: the seven tour titles; hearing tape 1 one sound at a time with no memory pull (0.76, then
# 0.00, "can't remember"); 0.8 fading; 1.5 holding; the stuck woof and the ear pull that frees it; "0 of 5" at
# the challenge, then all five by hand and "Solved"; solved kept after a reload; learning: ten lessons twice and
# the tracker; a tap on the tape picking its step; the phone shape, no page overflow, and "errors: []".
import sys
from playwright.sync_api import sync_playwright
ARG = sys.argv[1] if len(sys.argv) > 1 else "4423"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")

def slide(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)

fails = []
def check(ok, what):
    print(("  ok  " if ok else "  FAIL") + " " + what)
    if not ok: fails.append(what)
def says(pg, sel, *bits, timeout=5000):
    # poll, don't sleep: the verdict is written on the next draw
    try:
        pg.wait_for_function("([s, b]) => { const e = document.querySelector(s); return e && b.every((x) => e.textContent.includes(x)); }", arg=[sel, list(bits)], timeout=timeout)
        return True
    except Exception: return False
def say(pg):
    return pg.inner_text("#rn-say").replace("\n", " ")

def nxt(pg):
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/rnn/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); nxt(pg)
    print("tour:", " | ".join(titles))

    pg.click("#reset"); pg.wait_for_timeout(200)
    print("step1 start:", say(pg), "| knobs hidden:", pg.is_hidden("#rn-w"))
    heard = []
    for i in range(8):
        pg.click("#rn-next"); pg.wait_for_timeout(60); heard.append(say(pg))
    print("step1 heard 1:", heard[0]); print("step1 heard 2:", heard[1]); print("step1 end:", heard[-1])
    print("step1 next disabled at the end:", pg.is_disabled("#rn-next"))
    nxt(pg)
    slide(pg, "#rn-w", 0.8)
    print("step2 w 0.8:", say(pg), "| chips:", pg.eval_on_selector_all("#rn-tape .tp-chip", "e=>e.length"))
    nxt(pg); nxt(pg)
    slide(pg, "#rn-w", 1.5)
    print("step4 w 1.5:", say(pg))
    print("step4 look:", pg.inner_text("#rn-look-say"))
    nxt(pg)
    print("step5 stuck:", say(pg))
    slide(pg, "#rn-u", 3)
    print("step5 u 3:", say(pg))
    nxt(pg)
    print("challenge start:", pg.inner_text("#challenge-status"), "|", pg.inner_text("#tracker-count"))
    check(pg.locator(".stage-say").count() == 1, f"exactly one stage line on the page (no copy of our own): {pg.locator('.stage-say').count()}")
    check(pg.is_visible(".stage-say") and says(pg, ".stage-say", pg.inner_text("#challenge-status")), "the challenge step (6 of 7) shows the five-tape verdict in the stage")
    slide(pg, "#rn-w", 0)
    check(says(pg, ".stage-say", "of 5 tapes right") and "till wrong: " in pg.inner_text(".stage-say"), f"wrong: {pg.inner_text('#challenge-status')}")
    part = None
    for w, u in [(0.5, 1), (1, 1), (1.2, 1), (0.8, 2), (1.5, 1), (2, 2)]:
        slide(pg, "#rn-w", w); slide(pg, "#rn-u", u)
        n = int(pg.inner_text("#tracker-count").split()[0])
        if 0 < n < 5: part = (w, u, n); break
    check(part is not None and says(pg, ".stage-say", f"{part[2]} of 5 tapes right") and "till wrong: tape" in pg.inner_text(".stage-say"), f"partial {part}: {pg.inner_text('#challenge-status')}")
    if not pg.is_disabled("#rn-all"): pg.click("#rn-all"); pg.wait_for_timeout(60)
    check(say(pg).startswith("Tape ") and ", at the end:" in say(pg), f"Siggy's line names its tape: {say(pg)[:60]}")
    slide(pg, "#rn-w", 1.5); slide(pg, "#rn-u", 3)
    print("challenge w 1.5 u 3:", pg.inner_text("#challenge-status"), "|", pg.inner_text("#tracker-count"), "| face:", pg.get_attribute("#tour-face", "src"))
    pg.reload(); pg.wait_for_timeout(400)
    print("after reload:", pg.inner_text("#challenge-status"))
    check(pg.is_hidden(".stage-say") or "Solved" in pg.inner_text(".stage-say") or "All five" in pg.inner_text(".stage-say"), "after a reload the line agrees with the win")
    nxt(pg)
    print("learn step:", pg.inner_text("#tour-title"), "|", pg.inner_text("#rn-learn-out"))
    pg.click("#rn-learn10"); pg.wait_for_timeout(80)
    print("learn 10:", pg.inner_text("#rn-learn-out"), "|", pg.inner_text("#tracker-count"))
    pg.click("#rn-learn10"); pg.wait_for_timeout(80)
    print("learn 20:", pg.inner_text("#rn-learn-out"), "|", pg.inner_text("#tracker-count"))
    print("shares:", pg.inner_text("#rn-share-out"), "| blame bars:", pg.eval_on_selector_all("#rn-tape .tp-blame", "e=>e.length"))
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)
    print("free play:", pg.inner_text("#tour-title"))
    check(pg.locator(".stage-say").count() == 1 and pg.is_visible(".stage-say"), "in free play the one shared stage line shows (no double)")
    pg.locator('[data-tape="3"]').click(); pg.wait_for_timeout(80)
    pg.locator("#rn-tape .tp-hit").nth(2).click(); pg.wait_for_timeout(80)
    print("tap step 3 of tape 4:", pg.inner_text("#rn-look-out"))

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    m.goto(U + "/rnn/"); m.wait_for_timeout(500)
    print("phone shape:", m.get_attribute("#rn-tape .tp-svg", "data-shape"),
          "| page overflow:", m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"),
          "| stage height:", m.evaluate("Math.round(document.querySelector('.tp-stage-col').getBoundingClientRect().height)"))
    print("errors:", errs)
    if errs: fails.append("page errors")
    b.close()
print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
