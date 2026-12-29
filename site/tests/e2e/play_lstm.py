# tests/e2e/play_lstm.py · play Toy 8.4 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: checks the plain verdict after a wrong and a partial try, polling;
#   exits non-zero on a failed check or a page error)
# v0.1 · 24DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4423 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_lstm.py 4423
# The lines to read: the six tour titles; half-open gates losing the squeak; keep 1 letting rustles pile up
# (-0.4998); shut, then write and show open (0.75); step 1 mattering exactly 1, then 0.135 at keep 0.95; the woof
# that cancels and the keep-on-a-sound that frees it; "0 of 5" at the challenge, then all five and "Solved"; solved
# kept after a reload; the inspector; the phone shape, the strip scrolling inside itself, no page overflow, and
# "errors: []".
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
    return pg.inner_text("#ls-say").replace("\n", " ")

def nxt(pg):
    pg.locator("#tour-next").click(); pg.wait_for_timeout(120)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/lstm/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    titles = []
    for i in range(6):
        titles.append(pg.inner_text("#tour-title")); nxt(pg)
    print("tour:", " | ".join(titles))
    pg.click("#reset"); pg.wait_for_timeout(200)
    print("step1:", say(pg), "| write hidden:", pg.is_hidden("#ls-wR"), "| matters row:", pg.eval_on_selector_all("#ls-tape .tp-log", "e=>e.length"))
    slide(pg, "#ls-kR", 1)
    print("step1 keep 1:", say(pg))
    nxt(pg); slide(pg, "#ls-wR", 0)
    print("step2 write 0:", say(pg))
    nxt(pg); slide(pg, "#ls-wS", 1); slide(pg, "#ls-o", 1)
    print("step3 open:", say(pg))
    nxt(pg)
    print("step4 matters row:", pg.eval_on_selector_all("#ls-tape .tp-log", "e=>e.length"), "| note:", pg.text_content("#ls-tape .tp-lognote"))
    slide(pg, "#ls-kR", 0.95)
    print("step4 keep 0.95:", say(pg), "| step 1:", pg.text_content("#ls-tape .tp-lognote"))
    nxt(pg)
    print("step5:", say(pg))
    slide(pg, "#ls-kS", 0)
    print("step5 keep on a sound 0:", say(pg))
    print("step5 look:", pg.inner_text("#ls-look-say"))
    nxt(pg)
    print("challenge start:", pg.inner_text("#challenge-status"), "|", pg.inner_text("#tracker-count"))
    seen = {}
    for k, v in [("kS", 0), ("kR", 1), ("wS", 1), ("wR", 0), ("o", 1)]:
        slide(pg, f"#ls-{k}", v)
        n = int(pg.inner_text("#tracker-count").split()[0])
        if n < 5: seen.setdefault("wrong" if n == 0 else "partial", (n, pg.inner_text("#challenge-status")))
    for kind, (n, cs) in seen.items():
        check(f"{n} of 5 tapes right" in cs and "till wrong: " in cs, f"{kind}: {cs}")
    check(len(seen) >= 1, f"at least one not-yet setting on the way to all five ({list(seen)})")
    check(says(pg, ".stage-say", "All five") and say(pg).startswith("Tape "), f"solved, and Siggy's line names its tape: {say(pg)[:50]}")
    print("challenge:", pg.inner_text("#challenge-status"), "|", pg.inner_text("#tracker-count"), "| face:", pg.get_attribute("#tour-face", "src"))
    pg.reload(); pg.wait_for_timeout(400)
    print("after reload:", pg.inner_text("#challenge-status"))
    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    m.goto(U + "/lstm/"); m.wait_for_timeout(500)
    print("phone shape:", m.get_attribute("#ls-tape .tp-svg", "data-shape"),
          "| strip scrolls:", m.evaluate("(()=>{const s=document.querySelector('#ls-tape .tp-scroll');return s.scrollWidth>s.clientWidth})()"),
          "| page overflow:", m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"),
          "| stage height:", m.evaluate("Math.round(document.querySelector('.tp-stage-col').getBoundingClientRect().height)"))
    print("errors:", errs)
    if errs: fails.append("page errors")
    b.close()
print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
