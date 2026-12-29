# tests/e2e/play_forgetting.py · play Toy 8.3 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the plain verdict after a wrong and a partial try, polling;
#   exits non-zero on a failed check or a page error)
# v0.1 · 24DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4423 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_forgetting.py 4423
# The lines to read: the six tour titles; 0.0999 after 10 steps, 0.0105 after 30; step 2's factor 0.5813; the held
# memory (0.86) with step 1 at 1 in 31 million, then past 30 steps; the knife edge's 86.5 fizzling at 0.05; "0 of 4"
# at the challenge, then all four missions; missions kept after a reload; a tap on the tape picking its step; the
# phone shape, no page overflow, and "errors: []".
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
def big(pg):
    return pg.inner_text("#fg-big").replace("\n", " ") + " | " + pg.inner_text("#fg-mem").replace("\n", " ")

def nxt(pg):
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/forgetting/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    titles = []
    for i in range(6):
        titles.append(pg.inner_text("#tour-title")); nxt(pg)
    print("tour:", " | ".join(titles))
    pg.click("#reset"); pg.wait_for_timeout(200)
    print("step1:", big(pg), "| w hidden:", pg.is_hidden("#fg-w"))
    slide(pg, "#fg-length", 30)
    print("step1 at 30:", big(pg))
    nxt(pg)
    print("step2 line:", pg.inner_text("#fg-line").replace("\n", " "))
    print("step2 look:", pg.inner_text("#fg-look-say"))
    nxt(pg); nxt(pg)
    print("step4:", big(pg))
    slide(pg, "#fg-length", 32)
    print("step4 at 32:", big(pg))
    nxt(pg)
    print("step5:", big(pg))
    slide(pg, "#fg-first", 0.05); slide(pg, "#fg-length", 30)
    print("step5 first 0.05, 30 steps:", big(pg))
    nxt(pg)
    print("challenge start:", pg.inner_text("#challenge-status"), "|", pg.inner_text("#tracker-count"))
    check(pg.inner_text('[data-mission="washed"]').startswith("washed out"), "the mission chips have names, not numbers")
    slide(pg, "#fg-w", 0.4); slide(pg, "#fg-first", 1)
    check(says(pg, ".stage-say", "Not yet, Washed out: 10 steps (needs 20+)", "of 4 done"), f"wrong: {pg.inner_text('#challenge-status')}")
    slide(pg, "#fg-length", 20)
    print("washed:", big(pg), "|", pg.inner_text("#tracker-count"))
    check(says(pg, ".stage-say", "\u2713 Washed out!", "of 4 done", "Next:"), f"partial: {pg.inner_text('#challenge-status')}")
    slide(pg, "#fg-w", 1)
    check(says(pg, ".stage-say", "Not yet, Steady for 30:"), f"the next mission says what it lacks: {pg.inner_text('#challenge-status')}")
    slide(pg, "#fg-w", 1); slide(pg, "#fg-first", 0); slide(pg, "#fg-length", 30)
    print("steady:", big(pg), "|", pg.inner_text("#tracker-count"))
    slide(pg, "#fg-w", 2); slide(pg, "#fg-length", 12)
    print("boom:", big(pg), "|", pg.inner_text("#tracker-count"))
    slide(pg, "#fg-w", 1.5); slide(pg, "#fg-first", -1); slide(pg, "#fg-length", 40)
    print("latch:", big(pg), "|", pg.inner_text("#tracker-count"))
    print("solved:", pg.inner_text("#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    pg.reload(); pg.wait_for_timeout(400)
    print("after reload:", pg.inner_text("#tracker-count"))
    pg.locator("#fg-tape .tp-hit").nth(4).click(); pg.wait_for_timeout(80)
    print("tap step 5:", pg.inner_text("#fg-look-out"))
    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    m.goto(U + "/forgetting/"); m.wait_for_timeout(500)
    print("phone shape:", m.get_attribute("#fg-tape .tp-svg", "data-shape"),
          "| page overflow:", m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"),
          "| stage height:", m.evaluate("Math.round(document.querySelector('.tp-stage-col').getBoundingClientRect().height)"))
    print("errors:", errs)
    if errs: fails.append("page errors")
    b.close()
print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
