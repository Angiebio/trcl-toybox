# tests/e2e/play_backprop.py · play Toy 2.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 23DEC2026 · Flame Johnson (v0.2: the step waits for the blanks; mood nudge checks)
# Run: pnpm build, serve dist/ (python -m http.server 4403 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_backprop.py [port or base-url]
# The lines to read: the eight tour titles, the blame appearing stage by stage, a nudge check that
# agrees to six digits, the ouch falling after a step, the dog's blame hidden at the challenge,
# a wrong answer refused, four right answers and the ouch halved, the blep, and "errors: []".
import sys
from playwright.sync_api import sync_playwright
ARG = sys.argv[1] if len(sys.argv) > 1 else "4403"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")

def tc(pg, sel):
    return pg.text_content(sel) or ""

def blames(pg):
    return pg.eval_on_selector_all("#net .gtag text", "els=>els.map(e=>e.textContent).filter(Boolean).length")

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/backprop/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(1500)
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))

    # the walk backward, stage by stage: blame labels on lines grow 0, 0, 2, 2, 6
    pg.click("#reset"); pg.wait_for_timeout(1500)
    print("step1:", pg.inner_text("#out-val"), "ouch", pg.inner_text("#ouch-val"), "| line blames:", blames(pg), "| walk btn hidden:", pg.is_hidden("#walk-back"))
    counts = []
    for i in range(4):
        pg.click("#tour-next"); pg.wait_for_timeout(1900)
        counts.append(f"{pg.inner_text('#tour-title')}: {blames(pg)} line blames, Siggy {tc(pg, '#net [data-key=\"n2:0\"] .blame')}")
    print("walk:", " / ".join(counts))
    print("inspector:", pg.inner_text("#bp-what").replace("\n", " "))
    pg.click('#net [data-knob="e0:1:1"] .knob-hit'); pg.wait_for_timeout(80)
    print("huge->B:", pg.inner_text("#bp-what").replace("\n", " "))

    # the nudge check
    pg.click("#tour-next"); pg.wait_for_timeout(300)
    pg.click("#check-nudge"); pg.wait_for_timeout(80)
    print("check:", pg.inner_text("#check-out"))
    pg.click('#net [data-key="n1:0"]'); pg.wait_for_timeout(60); pg.click("#check-nudge"); pg.wait_for_timeout(60)
    print("check helper A:", pg.inner_text("#check-out"))

    # one step downhill, then more
    pg.click("#tour-next"); pg.wait_for_timeout(300)
    before = pg.inner_text("#ouch-val")
    pg.click("#take-step"); pg.wait_for_timeout(80)
    print("step: ouch", before, "->", pg.inner_text("#ouch-val"), "|", pg.inner_text("#hist-text"))
    for _ in range(3): pg.click("#take-step"); pg.wait_for_timeout(40)
    print("after 4 steps:", pg.inner_text("#hist-text"))
    pg.click("#start-over"); pg.wait_for_timeout(60)
    print("start over:", pg.inner_text("#ouch-val"), "|", pg.inner_text("#hist-text"))

    # the challenge: the dog, blame hidden, four blanks, halve the ouch
    pg.click("#tour-next"); pg.wait_for_timeout(400)
    print("challenge:", pg.inner_text("#ex-name"), "| answer", pg.inner_text("#out-val"), "| line blames:", blames(pg), "|", pg.inner_text("#challenge-status"))
    print("step waits for the blanks:", pg.is_disabled("#take-step"), "|", pg.inner_text("#step-wait"))
    pg.fill("#blank-dOut", "0.5"); pg.wait_for_timeout(60)
    print("wrong answer:", pg.inner_text('[data-blank="dOut"] .mark'))
    pg.fill("#blank-dOut", "abc"); pg.wait_for_timeout(60)
    print("junk:", pg.inner_text('[data-blank="dOut"] .mark'))
    # by hand, from the numbers on screen
    o = float(pg.inner_text("#out-val"))
    hA = float(tc(pg, '#net [data-key="n1:0"] .val'))
    d1 = round(o * o * (1 - o), 3); d2 = round(d1 * hA, 3); d3 = round(d1 * 1.5 * hA * (1 - hA), 3); d4 = round(d3 * 0.5, 3)
    for k, v in [("dOut", d1), ("dV1", d2), ("dA", d3), ("dW11", d4)]:
        pg.fill(f"#blank-{k}", str(v)); pg.wait_for_timeout(50)
    print("by hand:", d1, d2, d3, d4, "| marks:", " / ".join(pg.inner_text(f'[data-blank="{k}"] .mark') for k in ["dOut", "dV1", "dA", "dW11"]))
    print("blame revealed after four:", blames(pg), "| tracker:", pg.inner_text("#tracker-count"))
    for _ in range(3): pg.click("#take-step"); pg.wait_for_timeout(50)
    print("halve:", pg.inner_text("#halve-line"))
    print("status:", pg.inner_text("#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:backprop')"))

    # keyboard: Enter on a line opens its inspector
    pg.focus('#net [data-key="e1:0:1"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    print("keyboard:", pg.inner_text("#bp-what")[:60])

    r = pg.goto(U + "/backprop/agents.md")
    print("agents.md:", r.status, r.headers.get("content-type"), "| has code:", "export function backward" in pg.content())

    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/backprop/"); ph.wait_for_timeout(600)
    print("phone shape:", ph.get_attribute("#net", "data-shape"), "| overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    print("errors:", errs)
    b.close()
