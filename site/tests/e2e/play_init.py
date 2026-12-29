# tests/e2e/play_init.py · play Toy 2.7 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.3: right or not after each try, in the challenge
#   line the stage mirrors; it exits non-zero if a check fails)
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (reviews/init-gemini/): the challenge's fresh starts come from the "Back to twins" button,
#   and the whisper part is played after a big first nudge (the trap Gemini found).
# Run: pnpm build, serve dist/ (python -m http.server 4414 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_init.py 4414
# The lines to read: the eight tour titles; twins stuck at 3 of 4 with a twin gap of 0; equal
# blame for A and B; a random start solving; 5 flat ends on the big start; the challenge done by
# hand (one nudge of 0.05 on a pull, train, copy A into B, train); "3 of 3"; and "errors: []".
import sys
from playwright.sync_api import sync_playwright
ARG = sys.argv[1] if len(sys.argv) > 1 else "4414"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: fails.append(what)

# Right or not, in words (24 Dec): #challenge-status is the sentence a player sees after every try
# (tour.js mirrors it into the pinned stage on the last step and in free play). Poll it, don't sleep.
def says(pg, *bits, ms=6000):
    try:
        pg.wait_for_function("(bits) => { const t = document.querySelector('#challenge-status').textContent; return bits.every((b) => t.includes(b)); }", arg=list(bits), timeout=ms)
    except Exception:
        pass
    return pg.inner_text("#challenge-status")
def stage_line(pg):
    s = pg.locator(".stage-say")
    return s.inner_text() if s.count() and s.is_visible() else ""

def txt(pg, sel):
    return (pg.text_content(sel) or "").strip()

def train(pg, presses=1):
    for _ in range(presses):
        pg.click("#train"); pg.wait_for_function("!document.querySelector('#train').disabled", timeout=20000); pg.wait_for_timeout(60)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/init/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(800)
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))

    pg.click("#reset"); pg.wait_for_timeout(400)
    print("step 1 before:", txt(pg, "#right-count"), "| gap", txt(pg, "#twin-gap"), "| steps", txt(pg, "#step-count"))
    train(pg, 3)
    print("step 1 after 1,500:", txt(pg, "#right-count"), "| gap", txt(pg, "#twin-gap"), "| steps", txt(pg, "#step-count"), "|", txt(pg, "#hist-text"))
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    a = [txt(pg, f'[data-print="0:{k}"]') for k in ["sock", "feather", "bag", "vacuum"]]
    bb = [txt(pg, f'[data-print="1:{k}"]') for k in ["sock", "feather", "bag", "vacuum"]]
    print("step 2 prints A", a, "B", bb, "| same:", a == bb, "| gap", txt(pg, "#twin-gap"))
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    pg.click("#one-step"); pg.wait_for_timeout(100)
    ba = [txt(pg, f'[data-blame="0:{i}"]') for i in range(4)]; bbl = [txt(pg, f'[data-blame="1:{i}"]') for i in range(4)]
    print("step 3 blame A", ba, "B", bbl, "| same:", ba == bbl)
    pg.fill("#value", "1.3"); pg.dispatch_event("#value", "input"); pg.wait_for_timeout(60); train(pg, 2)
    print("step 3 twins at 1.3 after 1,000:", txt(pg, "#right-count"), "| gap", txt(pg, "#twin-gap"))
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    train(pg)
    print("step 4 random:", txt(pg, "#right-count"), "| gap", txt(pg, "#twin-gap"), "|", txt(pg, "#dice-no"))
    pg.click("#roll"); pg.wait_for_timeout(60); print("rolled:", txt(pg, "#dice-no"))
    pg.click("#tour-next"); pg.wait_for_timeout(200); train(pg, 4)
    print("step 5 tiny after 2,000:", txt(pg, "#right-count"), "| gap", txt(pg, "#twin-gap"))
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    print("step 6 big: flat ends", txt(pg, "#flat-count"), "of 8"); train(pg, 4)
    print("step 6 after 2,000:", txt(pg, "#right-count"), "| flat ends", txt(pg, "#flat-count"))
    pg.click("#tour-next"); pg.wait_for_timeout(200); train(pg)
    print("step 7 Glorot:", txt(pg, "#right-count"), "|", txt(pg, "#glorot-line"))

    # the challenge, by hand
    pg.click("#tour-next"); pg.wait_for_timeout(300)
    print("challenge:", txt(pg, "#tour-title"), "|", txt(pg, "#tracker-count"), "|", txt(pg, "#changed-line"))
    st = says(pg, "Twins:")
    check(st.startswith("Twins: tap a line or a helper, change one number, Train.") and st in stage_line(pg), f"the challenge opens with what to do, in the stage too ({st})")
    train(pg)
    st = says(pg, "still twins")
    check(st.startswith("Not yet: still twins, 3 of 4."), f"training untouched twins: not yet, and why ({st})")
    print("untouched twins trained:", txt(pg, "#right-count"), "|", txt(pg, "#tracker-count"), "| card:", txt(pg, "#tour-say")[:80])
    pg.click("#to-twins"); pg.wait_for_timeout(150)  # back to a fresh twin start, by the button
    print("back to twins:", txt(pg, "#changed-line"), "| steps", txt(pg, "#step-count"))
    pg.click('#net [data-knob="e0:0:0"] .knob-hit'); pg.wait_for_timeout(100)
    print("picked:", txt(pg, "#edit-what"))
    for _ in range(4): pg.click('[data-nudge="0.05"]'); pg.wait_for_timeout(60)  # a big first nudge, +0.20
    print("nudged:", txt(pg, "#changed-line"))
    train(pg)
    print("after one press:", txt(pg, "#right-count"), "| tracker", txt(pg, "#tracker-count"), "| card:", txt(pg, "#tour-say")[:90])
    st = says(pg, "came apart")
    check(st.startswith("\u2713 One number, and the helpers came apart.") and "1 of 3 done" in st and "Next: a nudge of 0.05 or less" in st, f"one number: a part done ({st})")
    pg.click("#restart"); pg.wait_for_timeout(100)
    print("rewind keeps the edit:", txt(pg, "#changed-line"), "| steps", txt(pg, "#step-count"))
    pg.click("#to-twins"); pg.wait_for_timeout(100); pg.click('[data-nudge="-0.05"]'); pg.wait_for_timeout(100)
    print("whisper:", txt(pg, "#changed-line"))
    train(pg)
    print("after one press:", txt(pg, "#right-count"), "| tracker", txt(pg, "#tracker-count"))
    blames = [txt(pg, f'[data-blame="{j}:{i}"]') for j in range(2) for i in range(4)]
    print("blames now:", blames, "| no '-under':", not any("under 0.0001" in x for x in blames))
    pg.click("#copy-ab"); pg.wait_for_timeout(100); print("copied: gap", txt(pg, "#twin-gap"), "|", txt(pg, "#right-count"))
    train(pg)
    print("after copy + 500:", txt(pg, "#right-count"), "| gap", txt(pg, "#twin-gap"), "| tracker", txt(pg, "#tracker-count"))
    print("status:", txt(pg, "#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:init')"))

    # a tap on Siggy's mood: still twins
    pg.click("#to-twins"); pg.wait_for_timeout(200)
    pg.click('#net [data-key="n2:0"]'); pg.wait_for_timeout(80); pg.click('[data-nudge="0.05"]'); pg.wait_for_timeout(80); train(pg)
    print("Siggy's mood nudged:", txt(pg, "#right-count"), "| gap", txt(pg, "#twin-gap"), "| card:", txt(pg, "#tour-say")[:80])

    # keyboard: Enter on a line opens it
    pg.focus('#net [data-key="e1:0:1"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    print("keyboard:", txt(pg, "#edit-what"))

    r = pg.goto(U + "/init/agents.md")
    print("agents.md:", r.status, r.headers.get("content-type"), "| has code:", "export function trainStep" in pg.content())

    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/init/"); ph.wait_for_timeout(600)
    print("phone shape:", ph.get_attribute("#net", "data-shape"), "| overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    print("errors:", errs)
    b.close()
check(not errs, "no page errors")
sys.exit(1 if fails else 0)
